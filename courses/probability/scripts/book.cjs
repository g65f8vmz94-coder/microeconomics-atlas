'use strict';

const fs = require('node:fs');
const path = require('node:path');
const { esc, rich, math, markdown } = require('./rich-text.cjs');
const course = require('../content/course.json');
const {originals:questionFigures}=require('./book-reading-figures.cjs');
const statReadings=require('./stat-readings.cjs');
const entries = require('../content/book-index.json');
const figures = Object.assign({}, ...[1, 2, 3].map(n => require('./book-visuals-' + n + '.cjs')));
const readingsDir = path.join(__dirname, '../content/readings');
const readingFiles = new Set(fs.readdirSync(readingsDir).filter(name => /^[a-z0-9-]+\.md$/.test(name)).map(name => name.slice(0, -3)));
const entryMap = new Map(entries.map(entry => [entry.id, entry]));
if (entryMap.size !== entries.length) throw Error('教材索引含重复编号');
for (const id of readingFiles) if (!entryMap.has(id)) throw Error('讲稿找不到题号 ' + id);
const cn = ['', '一', '二', '三', '四', '五'];
const groups = course.chapters.flatMap(ch => [
  ...ch.sections.map(s => [s.id, '§' + s.id + ' ' + s.title]),
  ['ch' + Number(ch.number) + '-end', '习题' + cn[Number(ch.number)] + ' · 章末综合题']
]).concat([['homework','第一次作业'],['supp','补充题'],['lecture','课堂笔记']]);
const materials = { homework:'第一次作业', supp:'补充题', lecture:'课堂笔记' };
function ref(e) {
  switch (e.kind) {
    case 'example': return '例 ' + e.group.split('.')[0] + '.' + e.n + (e.suffix || '');
    case 'exercise': return '练习 ' + e.group + ' 第 ' + e.n + ' 题';
    case 'chapter': return '习题' + cn[Number(e.group[2])] + ' 第 ' + e.n + ' 题';
    case 'topic': return '§' + e.group + ' 知识点';
    case 'lecture': return '郭昕 · 第 1 讲';
    default: return materials[e.kind] + ' 第 ' + Number(e.n) + ' 题';
  }
}
function finished(e) { return readingFiles.has(e.id) || e.status === 'full'; }
function readingHref(id) { return 'reading-' + id + '.html'; }
function reviewHref(e) { return 'review-' + e.group.replace('.', '-') + '.html'; }
function sectionId(key) { return 'group-' + key.replace('.', '-'); }
function pages(e) {
  if (!e.page) return esc(e.source);
  const span = offset => String(e.page + offset) + (e.endPage && e.endPage !== e.page ? '–' + (e.endPage + offset) : '');
  return '教材印刷页 ' + span(0) + ' / PDF 页 ' + span(10) + (e.suppSource ? ' · ' + esc(e.suppSource) : '');
}
const probabilityAudit=new Map(require('../docs/PROBABILITY_MANUSCRIPT_REVIEW.json').items.map(item=>[item.id,item]));
function readingSources(e) {
  const audit=probabilityAudit.get(e.id);
  if(!audit || !e.page)return '';
  const answer=audit.answerPages || e.answerPages || [];
  const other=audit.printedPages.filter(page=>page!==e.page);
  if(!other.length && !answer.length)return '';
  const links=(title,numbers)=>numbers.length ? '<p>'+title+' '+numbers.map(number=>'<a href="book.html?pdfPage='+(number+10)+'#local-book">印刷 '+number+' 页</a>').join('、')+'</p>' : '';
  return '<details class="reading-sources"><summary>查阅教材依据</summary>'+links('题面、推导或所引例题',[e.page,...other])+links('书后简答',answer)+'</details>';
}

function primary(e) {
  if (readingFiles.has(e.id)) return readingHref(e.id) + '#answer';
  if (e.kind === 'topic' && e.visual) return reviewHref(e) + '#' + e.id;
  return e.href;
}
function figure(key) {
  if (!figures[key]) throw Error('缺少图表 ' + key);
  return '<div class="book-figure">' + figures[key]({math,esc}) + '</div>';
}
function topicExtras(section) {
  const topics = entries.filter(e => e.kind === 'topic' && e.group === section && (e.visual || readingFiles.has(e.id)));
  if (!topics.length) return '';
  return '<section class="book-topics"><h2>教材图解与延伸</h2>' + topics.map(e =>
    `<article id="${esc(e.id)}" class="book-topic"><p class="source-line">${pages(e)}</p><h3>${esc(e.title)}</h3>${e.visual ? figure(e.visual) : ''}${readingFiles.has(e.id) ? '<a href="' + readingHref(e.id) + '#answer">阅读完整讲解 →</a>' : ''}</article>`
  ).join('') + '</section>';
}
function row(e) {
  const url = primary(e), full = finished(e);
  const label = e.kind === 'topic' || e.kind === 'lecture' ? '完整讲解' : '完整答案';
  const answerKey=(probabilityAudit.get(e.id)?.answerPages||e.answerPages||[]).map(page=>'<a href="#local-book" data-pdf-page="'+(page+10)+'">书后简答 · 印刷 '+page+' 页</a>').join('');
  const linked = url ? `<a class="book-reading" href="${esc(url)}">${full ? label : e.visual ? '查看图解' : e.kind==='topic' ? '查公式与条件' : '现有相关讲解'} →</a>` : '';
  return `<li id="${esc(e.id)}" data-book-item data-kind="${e.kind}" data-number="${e.n || ''}" data-ready="${full}" data-title="${esc(e.title)}">
    <div class="book-entry-head"><span class="book-ref">${esc(ref(e))}</span><span class="book-state ${full ? 'is-ready' : ''}">${full ? (e.kind==='topic'||e.kind==='lecture'?'讲解已收录':'答案已收录') : '待补讲解'}</span></div>
    <h3>${esc(e.title || ref(e))}</h3><p class="source-line">${pages(e)}</p>
    ${e.note && e.kind !== 'topic' && !readingFiles.has(e.id) ? '<p class="book-note">' + esc(e.note) + '</p>' : ''}
    <div class="book-links">${linked}${e.page ? '<a href="#local-book" data-pdf-page="'+(e.page+10)+'">查看教材原页</a>' : ''}${answerKey}<a class="book-permalink" href="#${e.id}" aria-label="定位到${esc(ref(e)+' '+e.title)}">定位</a></div></li>`.replace(/[ \t]+$/gm, '');
}
function bookPage(layout) {
  const hasPending = entries.some(e => !finished(e));
  const countKind=k=>entries.filter(e=>e.kind===k).length;
  const numbered=entries.filter(e => ['example','exercise','chapter'].includes(e.kind));
  return layout('教材与题目索引', `<main id="main" class="wrap page-main book-main"><a class="chapter-back" href="contents.html">← 课程目录</a>
    <div class="page-heading"><h1>教材与题目索引</h1><p>龙永红第四版 · 第 1—5 章</p></div>
    <p class="book-intro">${countKind('example')} 道例题、${countKind('exercise')} 道节末练习和 ${countKind('chapter')} 道章末习题均可按原编号定位。其中 <strong>${numbered.filter(finished).length} 道</strong>已有完整解答。课堂作业与补充题按各自原编号另列。</p>
    <section class="book-tools"><form class="js-only" data-book-form role="search"><label for="book-q">查题号或知识点</label>
      <div class="book-controls"><input type="search" name="q" id="book-q" placeholder="例如：习题二第5题、例3.12、条件期望" autocomplete="off" enterkeyhint="search"><label class="sr-only" for="book-filter">收录状态</label><select id="book-filter" name="state"${hasPending ? '' : ' hidden'}><option value="all">全部状态</option><option value="full">有完整讲解</option><option value="pending">待补讲解</option></select><button type="button" data-book-reset>清除</button></div>
      <p role="status" aria-live="polite" data-book-count></p></form>
      <nav class="book-jumps" aria-label="按教材或资料跳转">${[...course.chapters.map(c=>[c.sections[0].id,'第'+Number(c.number)+'章']),['homework','第一次作业'],['supp','补充题'],['lecture','课堂笔记']].map(([k,v])=>'<a href="#'+sectionId(k)+'">'+v+'</a>').join('')}</nav>
    </section><details id="local-book" class="book-source"><summary>用自己的教材 PDF 查看原页</summary><p>此索引使用 323 页清晰版。印刷页 1 对应 PDF 第 11 页。选择本机文件后可直接跳页，文件只在当前浏览器标签内打开。</p><div class="js-only"><label for="book-pdf">选择《概率论与数理统计》第四版清晰版</label><input type="file" accept="application/pdf,.pdf" id="book-pdf"><p role="status" id="book-pdf-status"></p><a id="book-open-pdf" hidden target="_blank" rel="noopener">打开选定原页 ↗</a></div></details>
    <div class="book-groups">${groups.map(([k,title])=>{
      const list=entries.filter(e=>e.group===k).sort((a,b)=>(['topic','example','exercise'].indexOf(a.kind)-['topic','example','exercise'].indexOf(b.kind))||(a.n||0)-(b.n||0));
      return `<details data-book-group="${k}" id="${sectionId(k)}" open><summary>${esc(title)} <span>${list.length} 项</span></summary><ul>${list.map(row).join('')}</ul></details>`;
    }).join('')}</div><p hidden data-book-empty>没有匹配的条目。可用完整题号查找，或清除搜索查看全部。</p>
    </main><script defer src="assets/book.js"></script>`,'','data-page="book"');
}
function extraGraphic(e) {
  if (e.id === 'supp-03') {
    const probs = [22,12,1];
    return '<figure class="book-mini-chart"><figcaption>抽到次品数的分布律</figcaption><div class="mass-bars">' + probs.map((v,k)=>`<div><span>${v}/35</span><i style="height:${v*4}px"></i><b>${k} 只</b></div>`).join('')+'</div></figure>';
  }
  if (e.id === 'homework-10') {
    const circuit=(name,lines,boxes)=>`<svg viewBox="0 0 265 112" role="img" aria-label="${name}"><title>${name}</title><path fill="none" stroke="currentColor" stroke-width="2" d="${lines}"/>${boxes.map(([x,y,n])=>`<rect x="${x-12}" y="${y-9}" width="24" height="18" rx="3" fill="#faf8f2" stroke="currentColor"/><text x="${x}" y="${y+5}" text-anchor="middle" font-size="14">${n}</text>`).join('')}</svg>`;
    return '<figure class="circuit-pair"><figcaption>原题第 34 题 · 两种连通结构</figcaption><div>'+circuit('系统一，元件1与两条并联支路串联','M5 56H85V27H217V85H85V56 M217 56H258',[[44,56,1],[125,27,2],[180,27,3],[151,85,4]])+circuit('系统二，元件3横接两条串联支路的中点','M5 56H32V25H235V87H32V56 M235 56H258 M133 25V87',[[79,25,1],[183,25,2],[133,56,3],[79,87,4],[183,87,5]])+'</div></figure>';
  }
  return '';
}
function splitReading(e) {
  const text=fs.readFileSync(path.join(readingsDir,e.id+'.md'),'utf8').trim();
  const m=/^# ([^\n]+)\n+\s*## (?:题目与条件|问题与条件)\s*\n([\s\S]+?)\n## (?:完整解答|完整讲解)\s*\n([\s\S]+)$/.exec(text);
  if (!m || !m[2].trim() || !m[3].trim()) throw Error('讲稿缺题干或完整解答：'+e.id);
  return {title:m[1],stem:m[2].trim(),answer:m[3].trim()};
}
function publishedIn(group) {
  return entries.filter(e=>e.group===group && readingFiles.has(e.id));
}
const figureReferences={
  'exercise-3-1-10':'topic-3-1-3','exercise-3-1-11':'topic-3-1-3',
  'example-3-16':'topic-3-3-3','exercise-3-3-7':'topic-3-3-3','example-3-20':'topic-3-3-1',
  'exercise-1-3-2':'topic-1-3-1','chapter-1-8':'homework-13','homework-13':'chapter-1-8'
};
function relatedReading(e) {
  const target=entryMap.get(figureReferences[e.id]);
  if(!target || !readingFiles.has(target.id))return '';
  const anchor=target.visual?'diagram':'answer';
  return '<a class="book-ref-link" href="'+readingHref(target.id)+'#'+anchor+'">'+
    (target.visual?'查看相关图表 · ':'对照另一道题 · ')+esc(ref(target)+' '+target.title)+' →</a>';
}
function buildBook(layout) {
  const pagesOut = {'book.html':bookPage(layout)};
  for (const id of readingFiles) {
    const e=entryMap.get(id),reading=splitReading(e), lecture=e.kind==='lecture'||e.kind==='topic';
    const back='book.html#'+id;
    const courseBack=/^[123]\./.test(e.group)?'<a class="chapter-back" href="'+reviewHref(e)+'">§'+esc(e.group)+' 本节复习 →</a>':'';
    const sourceUrl=e.page?' · <a href="book.html?pdfPage='+(e.page+10)+'#local-book">对照教材原页 ↗</a>':'';
    const statsTopic=e.kind==='topic' && /^[45]\./.test(e.group);
    const parts=statsTopic?statReadings.routes.map(([key,label])=>'<a href="#'+key+'">'+label+'</a>').join(''):'';
    const answerBody=statsTopic?statReadings.topicBody(reading.answer,id):markdown(reading.answer).replace('<h3>1. 四个基本概念</h3>','<h3 id="dice-sample">1. 四个基本概念</h3>');
    const body=answerBody.replace(/<strong>(本步问题|核心问题)([：:]?)<\/strong>/g,'<strong class="reading-question-label">$1$2</strong>');
    const stem=reading.stem.replace(/\n(?:---|\*\*\*)\s*$/, '');
    const figureLinks=statReadings.figureNav(e);
    const drawing=questionFigures[id]?questionFigures[id]():(e.visual?figure(e.visual):'');
    const graphic=drawing?'<section id="diagram" class="reading-diagram" tabindex="-1"><h2>图解</h2>'+drawing+'</section>':'';
    const titleMarkup=markdown(reading.title).trim().replace(/^<p>([\s\S]*)<\/p>$/,'$1');
    pagesOut[readingHref(id)]=layout(reading.title,`<main id="main" class="wrap reading-main book-reading-page"><div class="reading-crumbs"><a class="chapter-back" href="${back}">← 教材与题目索引</a>${courseBack}</div><div class="page-heading"><p class="eyebrow">${esc(ref(e))}</p><h1>${titleMarkup}</h1><p class="source-line">${pages(e)}${sourceUrl}</p>${readingSources(e)}</div><nav class="book-reading-nav" aria-label="本页阅读"><a href="#givens">${lecture?'本讲范围':'题目与条件'}</a>${graphic?'<a href="#diagram">看图解</a>':''}${parts||'<a href="#answer">'+(lecture?'完整讲解':'完整答案')+' ↓</a>'}</nav>${figureLinks}<section id="givens" class="book-givens"><h2>${lecture?'本讲范围':'题目与条件'}</h2><div class="prose">${markdown(stem)}</div>${extraGraphic(e)}</section>${graphic}<section id="answer" tabindex="-1"><h2>${lecture?'完整讲解':'完整答案'}</h2><div class="prose">${statReadings.markExamSections(body,id)}</div>${relatedReading(e)}</section><a href="${back}">返回${esc(ref(e))}的索引位置 ↑</a></main>`,'','data-page="book-reading"');
  }
  return pagesOut;
}
module.exports={buildBook,topicExtras,figure,ref,finished,entries,readingFiles,groups,publishedIn};
