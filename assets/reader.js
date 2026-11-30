import {fileURL, markdownLink, renderWikiLinks} from './reader-links.mjs';
import {resolveMarkdownImage, renderWikiImages} from './reader-images.mjs';
import {materialsURL, readerURL, returnContext} from './material-navigation.mjs';

const status=document.getElementById('status'),paper=document.getElementById('paper'),article=document.getElementById('document');
let pdf, rendering, generation=0;
const field=document.getElementById('page'),zoom=document.getElementById('zoom');
function action(label,url){const a=document.createElement('a');a.textContent=label;a.href=url;document.getElementById('links').append(a);return a;}
async function draw(){
 if(!pdf)return;
 const mine=++generation;if(rendering){rendering.cancel();try{await rendering.promise}catch{}}
 if(mine!==generation)return;
 const p=Math.min(pdf.numPages,Math.max(1,Math.trunc(Number(field.value))||1));field.value=p;
 document.getElementById('prev').disabled=p===1;document.getElementById('next').disabled=p===pdf.numPages;
 status.textContent='正在载入第 '+p+' 页…';
 try{
  const page=await pdf.getPage(p);if(mine!==generation)return;
  const natural=page.getViewport({scale:1}),style=getComputedStyle(paper);
  const available=paper.clientWidth-parseFloat(style.paddingLeft)-parseFloat(style.paddingRight);
  const scale=zoom.value==='fit'?Math.max(.1,available/natural.width):Number(zoom.value);
  const viewport=page.getViewport({scale}),ratio=Math.min(devicePixelRatio||1,2);
  const canvas=document.getElementById('canvas');canvas.width=Math.round(viewport.width*ratio);canvas.height=Math.round(viewport.height*ratio);canvas.style.width=viewport.width+'px';canvas.style.height=viewport.height+'px';
  canvas.setAttribute('aria-label',document.title+'，PDF 第 '+p+' 页');
  rendering=page.render({canvasContext:canvas.getContext('2d'),viewport,transform:ratio===1?null:[ratio,0,0,ratio,0,0]});await rendering.promise;
  if(mine===generation){status.textContent='第 '+p+' 页，共 '+pdf.numPages+' 页';const u=new URL(location.href);u.searchParams.set('page',p);history.replaceState(history.state,'',u);}
 }catch(e){if(mine===generation&&e.name!=='RenderingCancelledException')status.textContent='本页读取失败，可重新选择页码，或在新标签打开 PDF。';}
}
function markdown(text,item,materials){
 const math=[];text=text.replace(/\$\$[\s\S]+?\$\$|\\\[[\s\S]+?\\\]|\\\([\s\S]+?\\\)|(?<!\\)\$[^\n$]+?(?<!\\)\$/g,source=>{math.push(source);return 'MATHPLACEHOLDER'+(math.length-1)+'END';});
 const template=document.createElement('template');template.innerHTML=window.marked.parse(text);
 const doc=template.content;
 const allowed=new Set('P H1 H2 H3 H4 H5 H6 UL OL LI TABLE THEAD TBODY TR TH TD STRONG EM A CODE PRE BLOCKQUOTE HR BR DEL IMG'.split(' '));
 for(const el of [...doc.querySelectorAll('*')]){
  if(!allowed.has(el.tagName)){el.replaceWith(document.createTextNode(el.textContent));continue;}
  if(el.tagName==='IMG'){
   const alt=el.getAttribute('alt')||'',source=el.getAttribute('src')||'',resolved=resolveMarkdownImage(source,item.images,materials);
   if(!resolved){el.replaceWith(document.createTextNode(alt));continue;}
   for(const attribute of [...el.attributes])el.removeAttribute(attribute.name);el.src=resolved;el.alt=alt;el.loading='lazy';el.decoding='async';continue;
  }
  const href=el.getAttribute('href');for(const a of [...el.attributes])el.removeAttribute(a.name);
  if(el.tagName==='A'&&href){const local=markdownLink(href,item,materials);if(local){el.href=local;el.rel='noopener noreferrer';}}
 }
 article.replaceChildren(...doc.childNodes);article.hidden=false;
 renderWikiImages(article,item.images,materials);
 renderWikiLinks(article,item,materials);
 const walker=document.createTreeWalker(article,NodeFilter.SHOW_TEXT);const nodes=[];while(walker.nextNode())nodes.push(walker.currentNode);
 for(const node of nodes){if(!node.textContent.includes('MATHPLACEHOLDER'))continue;const frag=document.createDocumentFragment();let last=0;
  for(const match of node.textContent.matchAll(/MATHPLACEHOLDER(\d+)END/g)){
   frag.append(node.textContent.slice(last,match.index));const raw=math[Number(match[1])];const display=raw.startsWith('$$')||raw.startsWith('\\[');const span=document.createElement('span');frag.append(span);
   const n=raw.startsWith('$')&&!display?1:2;try{window.katex.render(raw.slice(n,-n),span,{displayMode:display,throwOnError:false,trust:false});}catch{span.textContent=raw;}
   last=match.index+match[0].length;
  }frag.append(node.textContent.slice(last));node.replaceWith(frag);
 }
}
async function open(){
 const params=new URLSearchParams(location.search),back=document.getElementById('back');
 if(params.has('from'))back.href=materialsURL(params,params.get('from'));
 try{
  const data=await fetch('./catalog.json').then(r=>{if(!r.ok)throw Error();return r.json()});
  const requested=data.items.find(x=>x.id===params.get('id'));
  const item=requested?.supersededBy ? data.items.find(x=>x.id===requested.supersededBy) : requested;
  if(!item){document.getElementById('title').textContent='未找到这份资料';status.textContent='请返回资料库重新选择。';return;}
  document.title=item.title+' · 课程书房';document.getElementById('title').textContent=item.title;document.getElementById('note').textContent=item.note||'';
  if(requested!==item){
   if(params.get('from')===requested.id)params.set('from',item.id);
   params.set('id',item.id);
   history.replaceState(history.state,'',location.pathname+'?'+params.toString()+location.hash);
   document.getElementById('note').prepend('你打开的讲解已有修订，当前显示修订版。 ');
  }
  const {filters,originId}=returnContext(params,item);
  back.href=materialsURL(filters,originId);
  const original=fileURL(item);
  const readable=data.items.find(x=>x.id===item.previewId)||item;
  const url=fileURL(readable);
  action('下载原件',original+'?download=1').download=item.name;
  action('GitHub 备用下载',item.githubUrl);
  if(readable!==item)document.getElementById('note').append(document.createTextNode(' 在线阅读使用无损整理副本，页码与原件一致。'));
  for(const id of item.related||[]){const other=data.items.find(x=>x.id===id);if(other)action('对应资料 · '+other.title,readerURL(id,filters,originId));}
  if(item.lessonUrl&&item.lessonUrl.startsWith('./courses/'))action('对应课程讲解',item.lessonUrl);
  if(/\.pdf$/i.test(item.name)){
   const source=action(readable===item?'在新标签打开 PDF':'在新标签打开阅读版',url);source.target='_blank';source.rel='noopener noreferrer';const pdfjs=await import('../vendor/pdfjs/pdf.min.mjs');pdfjs.GlobalWorkerOptions.workerSrc=new URL('../vendor/pdfjs/pdf.worker.min.mjs',import.meta.url).href;
   status.textContent='正在读取 PDF 目录…';
   pdf=await pdfjs.getDocument({url,disableAutoFetch:true,disableStream:true,rangeChunkSize:262144,cMapUrl:new URL('../vendor/pdfjs/cmaps/',import.meta.url).href,cMapPacked:true,standardFontDataUrl:new URL('../vendor/pdfjs/standard_fonts/',import.meta.url).href,wasmUrl:new URL('../vendor/pdfjs/wasm/',import.meta.url).href}).promise;
   document.getElementById('controls').hidden=false;paper.hidden=false;document.getElementById('page-count').textContent='/ '+pdf.numPages+' 页';
   field.max=pdf.numPages;field.value=new URLSearchParams(location.search).get('page')||1;await draw();
  }else if(/\.(md|txt)$/i.test(item.name)){const r=await fetch(url);if(!r.ok)throw Error();markdown(await r.text(),item,data.items);status.textContent='';}
  else if(/\.(png|jpe?g)$/i.test(item.name)){const img=document.createElement('img');img.src=url;img.alt=item.title;img.style.maxWidth='100%';article.replaceChildren(img);article.hidden=false;}
  else status.textContent='这份资料保留原始格式，可下载后打开。';
 }catch{status.textContent='资料暂时无法读取，请刷新重试。';}
}
field.addEventListener('change',draw);field.addEventListener('keydown',e=>{if(e.key==='Enter')draw()});zoom.addEventListener('change',()=>pdf&&draw());
for(const [id,delta] of [['prev',-1],['next',1]])document.getElementById(id).addEventListener('click',()=>{field.value=Number(field.value)+delta;draw();});
let resize;addEventListener('resize',()=>{clearTimeout(resize);resize=setTimeout(()=>{if(pdf&&zoom.value==='fit')draw()},180)});open();
