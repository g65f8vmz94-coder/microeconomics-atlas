import test from 'node:test';
import assert from 'node:assert/strict';
import {gzipSync} from 'node:zlib';
import {createHash} from 'node:crypto';
import {createLibraryWorker} from '../worker/library.mjs';
import {resolveMarkdownImage, resolveWikiImage} from '../src/reader-images.mjs';
import {materialsURL, readerURL, returnContext} from '../src/assets/material-navigation.mjs';

const sha='a'.repeat(64),bytes=new TextEncoder().encode('0123456789');
test('历史版只可指向同一课程的一份可见现行资料',async()=>{
  const replacement={id:'reviewed',course:'managerial-economics',kind:'详解',title:'修订讲解',
    name:'讲解.md',sha256:'b'.repeat(64),size:1,type:'text/markdown'};
  const earlier={...replacement,id:'earlier',hidden:true,supersededBy:replacement.id,sha256:'c'.repeat(64)};
  async function read(items) {
    const bucket=new Bucket();
    bucket.seed('library/catalog.json', JSON.stringify({version:1,items}));
    return (await createLibraryWorker().fetch(new Request('https://test.example/api/materials'),{BUCKET:bucket})).status;
  }
  assert.equal(await read([earlier,replacement]),200);
  assert.equal(await read([earlier]),500);
  assert.equal(await read([{...earlier,hidden:false},replacement]),500);
  assert.equal(await read([earlier,{...replacement,hidden:true}]),500);
  assert.equal(await read([earlier,{...replacement,course:'probability'}]),500);
});
class Bucket{
  constructor(){this.objects=new Map();this.uploads=new Map();}
  seed(key,body,options={}){const data=typeof body==='string'?new TextEncoder().encode(body):body;this.objects.set(key,{data,size:data.byteLength,etag:options.etag||sha,httpEtag:`"${options.etag||sha}"`,httpMetadata:options.httpMetadata||{}});}
  async head(key){return this.objects.get(key)||null;}
  async get(key,options){const item=this.objects.get(key);if(!item)return null;const data=options?.range?item.data.slice(options.range.offset,options.range.offset+options.range.length):item.data;return{...item,body:data,text:async()=>new TextDecoder().decode(data)};}
  async put(key,body,options={}){const data=new Uint8Array(await new Response(body).arrayBuffer());this.seed(key,data,{httpMetadata:options.httpMetadata});return this.objects.get(key);}
  async createMultipartUpload(key,options){const uploadId='upload-1';this.uploads.set(uploadId,{key,options,parts:new Map()});return{uploadId,key};}
  resumeMultipartUpload(key,uploadId){const state=this.uploads.get(uploadId);if(!state||state.key!==key)throw new Error('missing upload');return{
    uploadPart:async(number,body)=>{const data=new Uint8Array(await new Response(body).arrayBuffer());state.parts.set(number,data);return{partNumber:number,etag:`part-${number}`};},
    complete:async parts=>{const size=parts.reduce((n,p)=>n+state.parts.get(p.partNumber).length,0),all=new Uint8Array(size);let offset=0;for(const p of parts){const part=state.parts.get(p.partNumber);all.set(part,offset);offset+=part.length;}this.seed(key,all,{httpMetadata:state.options.httpMetadata});return this.objects.get(key);},
    abort:async()=>{this.uploads.delete(uploadId);}
  };}
}
const zipped=gzipSync('<h1>ok</h1>');
const worker=createLibraryWorker({'/index.html':{base64:zipped.toString('base64'),gzipSize:zipped.length,rawSize:11,etag:sha}});
const env=(bucket,key='secret')=>({BUCKET:bucket,LIBRARY_UPLOAD_KEY:key});

test('静态正文先解压，保持 HEAD 与缺失路径语义',async()=>{const bucket=new Bucket();const response=await worker.fetch(new Request('https://site.example/'),env(bucket));assert.equal(response.status,200);assert.equal(response.headers.get('content-encoding'),null);assert.equal(await response.text(),'<h1>ok</h1>');assert.equal(response.headers.get('etag'),`"raw-v2-${sha}"`);assert.equal((await worker.fetch(new Request('https://site.example/',{headers:{'if-none-match':`"${sha}"`}}),env(bucket))).status,200);assert.equal((await worker.fetch(new Request('https://site.example/',{headers:{'if-none-match':`"raw-v2-${sha}"`}}),env(bucket))).status,304);const head=await worker.fetch(new Request('https://site.example/',{method:'HEAD'}),env(bucket));assert.equal(head.status,200);assert.equal(await head.text(),'');assert.equal((await worker.fetch(new Request('https://site.example/%E4%B8%AD%E6%96%87'),env(bucket))).status,404);});

test('文件 GET、HEAD、Range、304 和 416 语义完整',async()=>{const bucket=new Bucket();bucket.seed(`files/${sha}`,bytes,{httpMetadata:{contentType:'text/plain; charset=utf-8'}});const address=`https://site.example/files/${sha}/%E8%AE%B2%E4%B9%89.txt`;const head=await worker.fetch(new Request(address,{method:'HEAD'}),env(bucket));assert.equal(head.status,200);assert.equal(head.headers.get('content-length'),'10');assert.equal(head.headers.get('x-content-sha256'),sha);assert.match(head.headers.get('content-disposition'),/filename\*=UTF-8''%E8%AE%B2%E4%B9%89\.txt/);const ranged=await worker.fetch(new Request(address,{headers:{range:'bytes=2-5'}}),env(bucket));assert.equal(ranged.status,206);assert.equal(ranged.headers.get('content-range'),'bytes 2-5/10');assert.equal(await ranged.text(),'2345');assert.equal((await worker.fetch(new Request(address,{headers:{range:'bytes=99-'}}),env(bucket))).status,416);assert.equal((await worker.fetch(new Request(address,{headers:{'if-none-match':`"${sha}"`}}),env(bucket))).status,304);});

test('目录缺省、文件缺失和管理员未授权均安全失败',async()=>{const bucket=new Bucket();assert.deepEqual(await(await worker.fetch(new Request('https://site.example/api/materials'),env(bucket))).json(),{version:1,items:[]});assert.equal((await worker.fetch(new Request(`https://site.example/files/${sha}/x.pdf`),env(bucket))).status,404);const request=new Request(`https://site.example/api/library/multipart/${sha}`,{method:'POST',headers:{'content-type':'application/json'},body:'{}'});assert.equal((await worker.fetch(request,env(bucket,''))).status,403);});

test('中文名小文件整体校验后上传',async()=>{const bucket=new Bucket(),hash='ba7816bf8f01cfea414140de5dae2223b00361a396177a9cb410ff61f20015ad';const response=await worker.fetch(new Request(`https://site.example/api/library/objects/${hash}`,{method:'PUT',headers:{authorization:'Bearer secret','content-type':'text/plain','x-file-name':'%E8%AE%B2%E4%B9%89.txt'},body:'abc'}),env(bucket));assert.equal(response.status,201);const object=await bucket.head(`files/${hash}`);assert.equal(object.size,3);});

test('分段上传逐段核验内容并可完成对象',async()=>{const bucket=new Bucket(),base=`https://site.example/api/library/multipart/${sha}`,headers={authorization:'Bearer secret','content-type':'application/json'};const created=await(await worker.fetch(new Request(base,{method:'POST',headers,body:JSON.stringify({name:'教材.pdf',type:'application/pdf'})}),env(bucket))).json();assert.equal(created.uploadId,'upload-1');const parts=[];for(const [number,value,hash]of [[1,'abc','ba7816bf8f01cfea414140de5dae2223b00361a396177a9cb410ff61f20015ad'],[2,'def','cb8379ac2098aa165029e3938a51da0bcecfc008fd6795f401178647f96c5b34']]){const response=await worker.fetch(new Request(`${base}?uploadId=upload-1&partNumber=${number}`,{method:'PUT',headers:{authorization:'Bearer secret','x-part-sha256':hash},body:value,duplex:'half'}),env(bucket));assert.equal(response.status,200);parts.push({partNumber:number,etag:`part-${number}`});}const bad=await worker.fetch(new Request(`${base}?uploadId=upload-1&partNumber=3`,{method:'PUT',headers:{authorization:'Bearer secret','x-part-sha256':'0'.repeat(64)},body:'bad',duplex:'half'}),env(bucket));assert.equal(bad.status,400);const done=await worker.fetch(new Request(`${base}?uploadId=upload-1`,{method:'POST',headers,body:JSON.stringify({parts})}),env(bucket));assert.equal(done.status,200);assert.equal((await bucket.head(`files/${sha}`)).size,6);});

test('云内拼接来源 Range 后校验哈希并上传目标分段',async()=>{const bucket=new Bucket(),sourceA='b'.repeat(64),sourceB='c'.repeat(64),target='d'.repeat(64);bucket.seed(`files/${sourceA}`,new TextEncoder().encode('012345'));bucket.seed(`files/${sourceB}`,new TextEncoder().encode('abcdef'));await bucket.createMultipartUpload(`files/${target}`,{});const expected=createHash('sha256').update('234bcd').digest('hex');const body={uploadId:'upload-1',partNumber:1,expectedSha256:expected,segments:[{sha256:sourceA,offset:2,length:3},{sha256:sourceB,offset:1,length:3}]};const response=await worker.fetch(new Request(`https://site.example/api/library/compose-part/${target}`,{method:'POST',headers:{authorization:'Bearer secret','content-type':'application/json'},body:JSON.stringify(body)}),env(bucket));assert.equal(response.status,200);assert.deepEqual(await response.json(),{partNumber:1,etag:'part-1',sha256:expected});assert.equal(new TextDecoder().decode(bucket.uploads.get('upload-1').parts.get(1)),'234bcd');});

test('云内拼接拒绝未授权、越界、超 8 MiB 和错误哈希',async()=>{const bucket=new Bucket(),source='b'.repeat(64),target='d'.repeat(64);bucket.seed(`files/${source}`,new TextEncoder().encode('abcdef'));await bucket.createMultipartUpload(`files/${target}`,{});const url=`https://site.example/api/library/compose-part/${target}`,send=(body,key='secret')=>worker.fetch(new Request(url,{method:'POST',headers:{authorization:`Bearer ${key}`,'content-type':'application/json'},body:JSON.stringify(body)}),env(bucket));const base={uploadId:'upload-1',partNumber:1,expectedSha256:createHash('sha256').update('abc').digest('hex'),segments:[{sha256:source,offset:0,length:3}]};assert.equal((await send(base,'wrong')).status,403);assert.equal((await send({...base,segments:[{sha256:source,offset:5,length:2}]})).status,409);assert.equal((await send({...base,segments:[{sha256:source,offset:0,length:8*1024*1024+1}]})).status,400);assert.equal((await send({...base,expectedSha256:'0'.repeat(64)})).status,400);});

test('目录更新先验证引用文件和大小',async()=>{const bucket=new Bucket(),item={id:'one',course:'概率论',kind:'讲义',title:'第一讲',name:'one.txt',sha256:sha,size:10,type:'text/plain',note:'',related:[],lessonUrl:'/lesson/1'};const request=body=>new Request('https://site.example/api/library/catalog',{method:'PUT',headers:{authorization:'Bearer secret','content-type':'application/json'},body:JSON.stringify(body)});assert.equal((await worker.fetch(request({version:1,items:[item]}),env(bucket))).status,409);bucket.seed(`files/${sha}`,bytes);assert.equal((await worker.fetch(request({version:1,items:[{...item,size:9}]}),env(bucket))).status,409);assert.equal((await worker.fetch(request({version:1,items:[item]}),env(bucket))).status,200);assert.ok(await bucket.head('library/catalog.json'));});

test('Markdown 图片只解析目录白名单中的同源图片对象',()=>{const imageSha='e'.repeat(64),materials=[{id:'image-one',name:'第3题分布律.png',sha256:imageSha,type:'image/png'}],images={'第3题分布律.png':'image-one'},expected=`/files/${imageSha}/%E7%AC%AC3%E9%A2%98%E5%88%86%E5%B8%83%E5%BE%8B.png`;assert.equal(resolveMarkdownImage('第3题分布律.png',images,materials),expected);assert.equal(resolveMarkdownImage('%E7%AC%AC3%E9%A2%98%E5%88%86%E5%B8%83%E5%BE%8B.png',images,materials),expected);for(const source of ['https://evil.example/x.png','../x.png','%2e%2e%2fx.png','/x.png','file:secret.png','未登记.png','%ZZ.png'])assert.equal(resolveMarkdownImage(source,images,materials),null);assert.equal(resolveMarkdownImage('第3题分布律.png',{'第3题分布律.png':'missing'},materials),null);assert.equal(resolveMarkdownImage('第3题分布律.png',images,[{...materials[0],type:'image/svg+xml'}]),null);});

test('目录校验内嵌图片映射及目标格式',async()=>{const bucket=new Bucket(),docSha='f'.repeat(64),imageSha='e'.repeat(64),doc={id:'doc',course:'probability',kind:'详解',title:'答案',name:'answer.md',sha256:docSha,size:3,type:'text/markdown',images:{'第3题分布律.png':'image'}},image={id:'image',course:'probability',kind:'附件',title:'分布律',name:'第3题分布律.png',sha256:imageSha,size:3,type:'image/png',hidden:true};bucket.seed(`files/${docSha}`,new TextEncoder().encode('abc'));bucket.seed(`files/${imageSha}`,new Uint8Array([1,2,3]));const send=items=>worker.fetch(new Request('https://site.example/api/library/catalog',{method:'PUT',headers:{authorization:'Bearer secret','content-type':'application/json'},body:JSON.stringify({version:1,items})}),env(bucket));assert.equal((await send([doc,image])).status,200);assert.equal((await send([{...doc,images:{'../escape.png':'image'}},image])).status,400);assert.equal((await send([doc,{...image,type:'image/svg+xml',name:'image.svg'}])).status,400);assert.equal((await send([{...doc,images:{'第3题分布律.png':'missing'}},image])).status,400);});

test('Obsidian 题图需严格匹配父文档映射和单层 assets 下的登记文件名', () => {
  const name = '第2章-课后题-p39.jpg';
  const image = {id:'image', name, sha256:'f'.repeat(64), type:'image/jpeg'};
  const images = {[name]:image.id};
  assert.equal(resolveWikiImage('assets/' + name, images, [image]), '/files/' + image.sha256 + '/' + encodeURIComponent(name));
  for (const source of [name, '/assets/' + name, 'assets/dir/' + name, 'assets/../' + name,
    'assets%2F' + name, 'assets/' + name + '?x', 'assets/' + name + '|200', 'https://example.com/' + name,
    'assets/unregistered.jpg']) {
    assert.equal(resolveWikiImage(source, images, [image]), null);
  }
  assert.equal(resolveWikiImage('assets/' + name, images, [{...image, name:'别名.jpg'}]), null);
  assert.equal(resolveWikiImage('assets/' + name, images, [{...image, type:'text/html'}]), null);
});

test('从多层对应资料返回首次打开的条目，保留筛选并兼容旧阅览地址', () => {
  const filters = new URLSearchParams({course:'probability', kind:'详解', q:'作业 & 题'});
  const url = new URL(readerURL('doc', filters, 'first'), 'https://example.com');
  const context = returnContext(url.searchParams, {id:'doc', course:'probability'});
  const related = new URL(readerURL('image', context.filters, context.originId), url);
  const returned = returnContext(related.searchParams, {id:'image', course:'probability'});
  assert.equal(materialsURL(returned.filters, returned.originId), '/materials.html?' + filters + '#material-first');
  const standalone = returnContext(new URLSearchParams({id:'old'}), {id:'old', course:'probability'});
  assert.equal(materialsURL(standalone.filters, standalone.originId), '/materials.html?course=probability#material-old');
  const external = returnContext(new URLSearchParams({id:'doc', from:'https://example.com/other', url:'https://example.com'}), {});
  assert.equal(materialsURL(external.filters, external.originId), '/materials.html#material-https%3A%2F%2Fexample.com%2Fother');
});
