const SHA256 = /^[a-f0-9]{64}$/;
const MIME = {'.html':'text/html; charset=utf-8','.css':'text/css; charset=utf-8','.js':'text/javascript; charset=utf-8','.mjs':'text/javascript; charset=utf-8','.json':'application/json; charset=utf-8','.txt':'text/plain; charset=utf-8','.svg':'image/svg+xml','.png':'image/png','.jpg':'image/jpeg','.jpeg':'image/jpeg','.webp':'image/webp','.gif':'image/gif','.ico':'image/x-icon','.pdf':'application/pdf','.wasm':'application/wasm','.woff':'font/woff','.woff2':'font/woff2','.ttf':'font/ttf','.otf':'font/otf','.pfb':'application/x-font-type1','.bcmap':'application/octet-stream','.mp3':'audio/mpeg','.mp4':'video/mp4','.webm':'video/webm','.zip':'application/zip'};
const encoder = new TextEncoder();

function json(value, status = 200, extra = {}) {
  return new Response(JSON.stringify(value), {status, headers:{'content-type':'application/json; charset=utf-8','x-content-type-options':'nosniff',...extra}});
}
function mimeFor(name) { return MIME[/\.[^.\/]+$/.exec(name.toLowerCase())?.[0]] || 'application/octet-stream'; }
function cleanEtag(value) { if (!value) return null; const tag=String(value).replace(/^W\//,''); return tag.startsWith('"')?tag:`"${tag}"`; }
function etagMatches(header, etag) { return !!header && !!etag && header.split(',').some(v=>v.trim()==='*'||cleanEtag(v.trim())===etag); }
function decodePath(pathname) {
  try { const value=pathname.split('/').map(decodeURIComponent).join('/'); return value.includes('\\')||value.includes('\0')||value.split('/').some(v=>v==='.'||v==='..')?null:value; }
  catch { return null; }
}
function base64Bytes(value) { const raw=atob(value), out=new Uint8Array(raw.length); for(let i=0;i<raw.length;i++)out[i]=raw.charCodeAt(i); return out; }
function disposition(name, download) {
  const safe=name.replace(/[\r\n"\\]/g,'_'), ascii=safe.replace(/[^\x20-\x7e]/g,'_')||'file';
  const utf8=encodeURIComponent(safe).replace(/['()*]/g,c=>'%'+c.charCodeAt(0).toString(16).toUpperCase());
  return `${download?'attachment':'inline'}; filename="${ascii}"; filename*=UTF-8''${utf8}`;
}
function rangeOf(header,size) {
  if(!header)return null; const match=/^bytes=(\d*)-(\d*)$/.exec(header.trim()); if(!match||(!match[1]&&!match[2]))return false;
  let start,end; if(!match[1]){const suffix=Number(match[2]);if(!Number.isSafeInteger(suffix)||suffix<=0)return false;start=Math.max(0,size-suffix);end=size-1;}
  else{start=Number(match[1]);end=match[2]?Number(match[2]):size-1;if(!Number.isSafeInteger(start)||!Number.isSafeInteger(end)||start>=size||end<start)return false;end=Math.min(end,size-1);}
  return {offset:start,length:end-start+1,start,end};
}
function authorized(request,secret){
  if(!secret)return false;const a=encoder.encode(request.headers.get('authorization')||''),b=encoder.encode(`Bearer ${secret}`),n=Math.max(a.length,b.length);let different=a.length^b.length;
  for(let i=0;i<n;i++)different|=(a[i]||0)^(b[i]||0);return different===0;
}
async function verifiedBody(request,expected,maxBytes=8*1024*1024){
  const declared=request.headers.get('content-length');if(declared&&Number(declared)>maxBytes)throw new Error('请求体超过 8 MiB');
  const buffer=await request.arrayBuffer();if(buffer.byteLength>maxBytes)throw new Error('请求体超过 8 MiB');
  const digest=new Uint8Array(await crypto.subtle.digest('SHA-256',buffer));
  const actual=[...digest].map(v=>v.toString(16).padStart(2,'0')).join('');
  if(actual!==expected)throw new Error('内容 SHA-256 校验失败');return buffer;
}
function validateCatalog(value){
  if(!value||value.version!==1||!Array.isArray(value.items))throw new Error('目录必须是 version:1 和 items 数组');const ids=new Set(),itemsById=new Map();
  for(const item of value.items){if(!item||typeof item!=='object'||Array.isArray(item))throw new Error('目录条目必须是对象');for(const key of ['id','course','kind','title','name','type'])if(typeof item[key]!=='string'||!item[key].trim())throw new Error(`目录条目缺少 ${key}`);
    if(ids.has(item.id))throw new Error(`目录 id 重复：${item.id}`);ids.add(item.id);itemsById.set(item.id,item);if(!SHA256.test(item.sha256||''))throw new Error(`目录哈希无效：${item.id}`);if(!Number.isSafeInteger(item.size)||item.size<0)throw new Error(`目录大小无效：${item.id}`);
    if(item.note!=null&&typeof item.note!=='string')throw new Error(`目录说明无效：${item.id}`);if(item.lessonUrl!=null&&typeof item.lessonUrl!=='string')throw new Error(`课程链接无效：${item.id}`);if(item.related!=null&&(!Array.isArray(item.related)||item.related.some(v=>typeof v!=='string')))throw new Error(`关联资料无效：${item.id}`);
    if(item.hidden!=null&&typeof item.hidden!=='boolean')throw new Error('隐藏标识无效');if(item.previewId!=null&&typeof item.previewId!=='string')throw new Error('阅读副本标识无效');
    if(item.images!=null){if(!item.images||typeof item.images!=='object'||Array.isArray(item.images))throw new Error('内嵌图片映射无效');for(const [name,id]of Object.entries(item.images))if(!name||name.includes('/')||name.includes('\\')||name.includes(':')||typeof id!=='string'||!id)throw new Error('内嵌图片映射无效');}
  }
  for (const item of value.items) {
    if (item.supersededBy == null) continue;
    const replacement = itemsById.get(item.supersededBy);
    if (!item.hidden || !replacement || replacement.hidden || replacement.course !== item.course || replacement.id === item.id) {
      throw new Error('修订版必须指向本科目可见的现行资料');
    }
  }
  for(const item of value.items){if(item.previewId&&!ids.has(item.previewId))throw new Error('阅读副本不存在');for(const id of Object.values(item.images||{})){const image=itemsById.get(id);if(!image||!/^image\/(?:png|jpeg|gif|webp)$/i.test(image.type||'')||!/\.(?:png|jpe?g|gif|webp)$/i.test(image.name||''))throw new Error('内嵌图片不存在或格式无效');}}return value;
}
async function getCatalog(bucket){const object=await bucket.get('library/catalog.json');if(!object)return json({version:1,items:[]});try{return json(validateCatalog(JSON.parse(await object.text())),200,{'cache-control':'private, max-age=60'});}catch{return json({error:'资料目录损坏'},500);}}

async function serveFile(request,bucket,sha,name,url){
  if(!SHA256.test(sha))return json({error:'文件地址无效'},404);const key=`files/${sha}`,meta=await bucket.head(key);if(!meta)return json({error:'找不到资料'},404);
  const size=Number(meta.size),etag=cleanEtag(meta.httpEtag||meta.etag||sha),headers=new Headers({'accept-ranges':'bytes','content-type':meta.httpMetadata?.contentType||mimeFor(name),'content-disposition':disposition(name,url.searchParams.get('download')==='1'),'x-content-type-options':'nosniff','x-content-sha256':meta.customMetadata?.sha256||sha,'etag':etag,'cache-control':'private, max-age=31536000, immutable'});
  if(etagMatches(request.headers.get('if-none-match'),etag))return new Response(null,{status:304,headers});const range=rangeOf(request.headers.get('range'),size);if(range===false){headers.set('content-range',`bytes */${size}`);return new Response(null,{status:416,headers});}
  if(range){headers.set('content-range',`bytes ${range.start}-${range.end}/${size}`);headers.set('content-length',String(range.length));}else headers.set('content-length',String(size));if(request.method==='HEAD')return new Response(null,{status:range?206:200,headers});
  const object=await bucket.get(key,range?{range:{offset:range.offset,length:range.length}}:undefined);return object?new Response(object.body,{status:range?206:200,headers}):json({error:'找不到资料'},404);
}
async function createMultipart(request,bucket,sha){
  if(!SHA256.test(sha))return json({error:'SHA-256 无效'},400);let body={};try{body=await request.json();}catch{}
  const name=typeof body.name==='string'&&body.name.trim()?body.name:'file',type=typeof body.type==='string'&&body.type.trim()?body.type:'application/octet-stream';
  const upload=await bucket.createMultipartUpload(`files/${sha}`,{httpMetadata:{contentType:type},customMetadata:{sha256:sha,name}});return json({uploadId:upload.uploadId,sha256:sha},201);
}
async function putObject(request,bucket,sha){
  if(!SHA256.test(sha)||!request.body)return json({error:'文件参数无效'},400);let body;try{body=await verifiedBody(request,sha);}catch(error){return json({error:error.message},400);}
  let name='file';try{name=decodeURIComponent(request.headers.get('x-file-name')||'file');}catch{}const type=request.headers.get('content-type')||'application/octet-stream';
  const object=await bucket.put(`files/${sha}`,body,{httpMetadata:{contentType:type},customMetadata:{sha256:sha,name}});return json({sha256:sha,size:Number(object.size)},201);
}
function multipart(bucket,sha,uploadId){return bucket.resumeMultipartUpload(`files/${sha}`,uploadId);}
async function uploadPart(request,bucket,sha,url){
  const uploadId=url.searchParams.get('uploadId'),partNumber=Number(url.searchParams.get('partNumber'));if(!SHA256.test(sha)||!uploadId||!Number.isInteger(partNumber)||partNumber<1||partNumber>10000||!request.body)return json({error:'分段参数无效'},400);
  const expected=request.headers.get('x-part-sha256');if(!SHA256.test(expected||''))return json({error:'缺少分段 SHA-256'},400);let body;try{body=await verifiedBody(request,expected);}catch(error){return json({error:error.message},400);}
  const part=await multipart(bucket,sha,uploadId).uploadPart(partNumber,body);return json({partNumber:part.partNumber,etag:part.etag,sha256:expected});
}
async function composePart(request,bucket,sha){
  if(!SHA256.test(sha))return json({error:'目标 SHA-256 无效'},400);let input;try{input=await request.json();}catch{return json({error:'云内分段 JSON 无效'},400);}
  const {uploadId,partNumber,expectedSha256,segments}=input||{};
  if(typeof uploadId!=='string'||!uploadId||!Number.isInteger(partNumber)||partNumber<1||partNumber>10000||!SHA256.test(expectedSha256||'')||!Array.isArray(segments)||!segments.length)return json({error:'云内分段参数无效'},400);
  let total=0;
  for(const segment of segments){
    if(!segment||!SHA256.test(segment.sha256||'')||!Number.isSafeInteger(segment.offset)||segment.offset<0||!Number.isSafeInteger(segment.length)||segment.length<=0||!Number.isSafeInteger(segment.offset+segment.length))return json({error:'来源分段参数无效'},400);
    total+=segment.length;if(!Number.isSafeInteger(total)||total>8*1024*1024)return json({error:'云内分段超过 8 MiB'},400);
  }
  const output=new Uint8Array(total);let cursor=0;
  for(const segment of segments){
    const source=await bucket.head(`files/${segment.sha256}`);if(!source)return json({error:`来源对象不存在：${segment.sha256}`},409);
    if(segment.offset+segment.length>Number(source.size))return json({error:`来源范围越界：${segment.sha256}`},409);
    const object=await bucket.get(`files/${segment.sha256}`,{range:{offset:segment.offset,length:segment.length}});if(!object)return json({error:`来源对象不存在：${segment.sha256}`},409);
    const bytes=new Uint8Array(await new Response(object.body).arrayBuffer());if(bytes.length!==segment.length)return json({error:`来源范围读取不完整：${segment.sha256}`},409);
    output.set(bytes,cursor);cursor+=bytes.length;
  }
  const digest=new Uint8Array(await crypto.subtle.digest('SHA-256',output)),actual=[...digest].map(value=>value.toString(16).padStart(2,'0')).join('');
  if(actual!==expectedSha256)return json({error:'云内分段 SHA-256 校验失败'},400);
  const part=await multipart(bucket,sha,uploadId).uploadPart(partNumber,output);return json({partNumber:part.partNumber,etag:part.etag,sha256:actual});
}
async function completeMultipart(request,bucket,sha,url){
  const uploadId=url.searchParams.get('uploadId');if(!SHA256.test(sha)||!uploadId)return json({error:'分段参数无效'},400);let body;try{body=await request.json();}catch{return json({error:'完成信息无效'},400);}
  if(!Array.isArray(body.parts)||!body.parts.length||body.parts.some((p,i)=>!Number.isInteger(p?.partNumber)||p.partNumber<1||typeof p.etag!=='string'||(i&&p.partNumber<=body.parts[i-1].partNumber)))return json({error:'分段清单无效'},400);
  const object=await multipart(bucket,sha,uploadId).complete(body.parts);return json({sha256:sha,size:Number(object.size),etag:object.etag||null});
}
async function abortMultipart(bucket,sha,url){const uploadId=url.searchParams.get('uploadId');if(!SHA256.test(sha)||!uploadId)return json({error:'分段参数无效'},400);await multipart(bucket,sha,uploadId).abort();return new Response(null,{status:204});}
async function putCatalog(request,bucket){
  let value;try{value=validateCatalog(await request.json());}catch(error){return json({error:error instanceof Error?error.message:'目录 JSON 无效'},400);}const unique=new Map(value.items.map(v=>[v.sha256,v.size]));
  for(const [sha,size]of unique){const object=await bucket.head(`files/${sha}`);if(!object)return json({error:`目录引用的文件不存在：${sha}`},409);if(Number(object.size)!==size)return json({error:`目录引用的文件大小不符：${sha}`},409);}
  await bucket.put('library/catalog.json',JSON.stringify(value),{httpMetadata:{contentType:'application/json; charset=utf-8'}});return json({version:1,items:value.items.length});
}
function serveStatic(request,assets,pathname){let key=decodePath(pathname);if(!key)return json({error:'路径无效'},400);if(key.endsWith('/'))key+='index.html';let asset=assets[key];if(!asset&&!/\.[^/]+$/.test(key))asset=assets[key+'/index.html'];if(!asset)return json({error:'页面不存在'},404);
  const etag=cleanEtag(asset.etag?'raw-v2-'+asset.etag:null),headers=new Headers({'content-type':asset.type||mimeFor(key),'x-content-type-options':'nosniff','cache-control':'private, no-cache'});
  if(etag)headers.set('etag',etag);
  if(etagMatches(request.headers.get('if-none-match'),etag))return new Response(null,{status:304,headers});
  if(request.method==='HEAD'){if(Number.isSafeInteger(asset.rawSize))headers.set('content-length',String(asset.rawSize));return new Response(null,{headers});}
  const body=new Blob([base64Bytes(asset.base64)]).stream().pipeThrough(new DecompressionStream('gzip'));
  return new Response(body,{headers});}


export function createLibraryWorker(assets={}){return{async fetch(request,env){
  const url=new URL(request.url),pathname=decodePath(url.pathname);if(!pathname)return json({error:'路径无效'},400);if(!env?.BUCKET)return json({error:'资料存储尚未配置'},503);
  if(pathname==='/api/materials'&&request.method==='GET')return getCatalog(env.BUCKET);const file=/^\/files\/([a-f0-9]{64})\/([^/]+)$/.exec(pathname);if(file&&(request.method==='GET'||request.method==='HEAD'))return serveFile(request,env.BUCKET,file[1],file[2],url);
  const multi=/^\/api\/library\/multipart\/([a-f0-9]{64})$/.exec(pathname);if(multi){if(!authorized(request,env.LIBRARY_UPLOAD_KEY))return json({error:'无权上传'},403);if(request.method==='POST'&&!url.searchParams.has('uploadId'))return createMultipart(request,env.BUCKET,multi[1]);if(request.method==='PUT')return uploadPart(request,env.BUCKET,multi[1],url);if(request.method==='POST')return completeMultipart(request,env.BUCKET,multi[1],url);if(request.method==='DELETE')return abortMultipart(env.BUCKET,multi[1],url);}
  const composed=/^\/api\/library\/compose-part\/([a-f0-9]{64})$/.exec(pathname);if(composed&&request.method==='POST'){if(!authorized(request,env.LIBRARY_UPLOAD_KEY))return json({error:'无权上传'},403);return composePart(request,env.BUCKET,composed[1]);}
  const object=/^\/api\/library\/objects\/([a-f0-9]{64})$/.exec(pathname);if(object&&request.method==='PUT'){if(!authorized(request,env.LIBRARY_UPLOAD_KEY))return json({error:'无权上传'},403);return putObject(request,env.BUCKET,object[1]);}
  if(pathname==='/api/library/catalog'&&request.method==='PUT'){if(!authorized(request,env.LIBRARY_UPLOAD_KEY))return json({error:'无权更新目录'},403);return putCatalog(request,env.BUCKET);}if(pathname.startsWith('/api/')||pathname.startsWith('/files/'))return json({error:'接口不存在'},404);
  if(request.method!=='GET'&&request.method!=='HEAD')return json({error:'请求方法不支持'},405,{allow:'GET, HEAD'});return serveStatic(request,assets,url.pathname);
}};}
