'use strict';
const katex=require('../vendor/katex/katex.js');
const {Marked}=require('../vendor/marked/marked.cjs');
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function normalize(s){return s.replace(/!=/g,'\\ne ').replace(/<=/g,'\\le ').replace(/>=/g,'\\ge ').replace(/(?<!\\)%/g,'\\%').replace(/×/g,'\\times ').replace(/≈/g,'\\approx ');}
function math(s,block=false){
  const source=normalize(s.trim());
  // Equality chains are split only at top-level relations, preserving all tokens.
  let t=source;
  const visualLength=source.replace(/\\[A-Za-z]+/g,'x').replace(/[{}\s]/g,'').length;
  if(block&&!source.includes('\\begin')&&visualLength>45){
    let depth=0, parts=[],start=0;
    for(let i=0;i<source.length;i++){if(source[i]==='{'&&source[i-1]!=='\\')depth++;if(source[i]==='}'&&source[i-1]!=='\\')depth--;if(depth===0&&source[i]==='='&&i>0){parts.push(source.slice(start,i));start=i;}}
    if(parts.length){parts.push(source.slice(start));t='\\begin{gathered}'+parts.join('\\\\')+'\\end{gathered}';}
  }
  let html;
  try{html=katex.renderToString(t,{displayMode:block,throwOnError:true,trust:false,strict:code=>code==='unicodeTextInMathMode'?'ignore':'error',output:'htmlAndMathml'});}
  catch(e){throw new Error(`Math rendering failed: ${JSON.stringify(source)}\n${e.message}`);}
  return `<${block?'div':'span'} class="${block?'math-block':'math-inline'}"${block?' tabindex="0" role="group" aria-label="公式，可横向滚动"':''}>${html}</${block?'div':'span'}>`;
}
// Author JSON uses un-delimited TeX in prose. Only math runs are transformed;
// Chinese remains ordinary wrapping text, never a full unbreakable formula.
function rich(s){
  if(!s)return '';
  const protectedText=[];s=String(s).replace(/\\(?:text|mathrm|operatorname)\{[^{}]*\}/g,t=>{const i=protectedText.length;protectedText.push(t);return 'MATHWORDTOKEN'+i+'END';});
  const restore=t=>t.replace(/MATHWORDTOKEN(\d+)END/g,(_,i)=>protectedText[Number(i)]);
  const chunks=String(s).split(/([\u3400-\u9fff，。；：？！“”‘’、（）「」]+)/u);
  return chunks.map(c=>{
    if(/PDF|[0-9]—[0-9]/.test(c))return esc(c);
    if(!/[A-Za-z0-9\\]/.test(c)||/^[\u3400-\u9fff，。；：？！“”‘’、（）「」]+$/u.test(c))return esc(c);
    if(!/[0-9\\_\^=+<>|]/.test(c)&&!/^\s*[A-Z](?:[A-Z, ]*)\s*$/.test(c))return esc(c);
    const stack=[],unmatched=new Set();
    for(let i=0;i<c.length;i++){if(c[i-1]==='\\')continue;if(c[i]==='{')stack.push(i);if(c[i]==='}'){if(stack.length)stack.pop();else unmatched.add(i);}}
    stack.forEach(i=>unmatched.add(i));
    c=[...c].map((x,i)=>unmatched.has(i)?'\\'+x:x).join('');
    return c.trim()?math(restore(c)):esc(c);
  }).join('');
}
const parser=new Marked({gfm:true,breaks:false});
parser.use({renderer:{html({text}){return esc(text);},link({href,text}){if(!/^(?:#|[a-z0-9-]+\.html(?:[?#].*)?)$/i.test(href))return text;return `<a href="${esc(href)}">${text}</a>`;}}});
function markdown(s){
  const tokens=[];
  s=s.replace(/\$\$([\s\S]+?)\$\$|\$([^$\n]+)\$/g,(all,block,inline)=>{const i=tokens.length;tokens.push(math(block||inline,!!block));return `MATHSLOT${i}END`;});
  let html=parser.parse(s);
  html=html.replace(/<p>(MATHSLOT\d+END)<\/p>/g,'$1');
  return html.replace(/MATHSLOT(\d+)END/g,(_,i)=>tokens[Number(i)]).replace(/<table>/g,'<div class="responsive-table"><table>').replace(/<\/table>/g,'</table></div>');
}
module.exports={esc,math,rich,markdown};
