'use strict';
const fs=require('node:fs');
const path=require('node:path');
const {esc,math,rich,markdown}=require('./rich-text.cjs');
const {visuals}=require('./chapter-visuals.cjs');
const {heading:splitHeading,formulaReference}=require('./formula-reference.cjs');
const {topicExtras,figure}=require('./book.cjs');
const root=path.resolve(__dirname,'..');
const course=JSON.parse(fs.readFileSync(path.join(root,'content/course.json'),'utf8'));
const list=value=>Array.isArray(value)?value:[];
const text=value=>typeof value==='string'?value:'';
const natural=(a,b)=>a.localeCompare(b,'en',{numeric:true});
function normalizeUnit(raw,section){
 const u={...raw,sectionId:text(raw.sectionId)||section};
 const fail=message=>{throw Error(`Lesson ${u.sectionId}: ${message}`);};
 if(!/^\d+\.\d+$/.test(u.sectionId)||u.sectionId!==section)fail('sectionId must match its numeric directory');
 if(!text(u.knowledgeId))fail('knowledgeId is required');
 u.shortTitle=text(u.shortTitle)||text(u.title)||`§${u.sectionId}`;
 for(const name of ['conditions','symbols','formulas','states','steps','practice','workedSolutions']){
  if(u[name]!=null&&!Array.isArray(u[name]))fail(`${name} must be an array`);
  u[name]=list(u[name]).map(item=>({...item}));
  const ids=new Set();
  for(const item of u[name]){
   if(!text(item.id)||ids.has(item.id))fail(`${name} has a missing or duplicate id: ${item.id}`);
   ids.add(item.id);
  }
 }
 if(!u.steps.length)fail('steps must contain at least one step');
 const ids=name=>new Set(u[name].map(v=>v.id));
 const conditionIds=ids('conditions'),symbolIds=ids('symbols'),formulaIds=ids('formulas'),stateIds=ids('states');
 function refs(item,key,allowed,label){
  if(item[key]!=null&&!Array.isArray(item[key]))fail(`${label}.${key} must be an array`);
  item[key]=[...new Set(list(item[key]))];
  for(const id of item[key])if(!allowed.has(id))fail(`${label}.${key} references unknown id ${id}`);
 }
 for(const c of u.conditions)refs(c,'symbolRefs',symbolIds,c.id);
 for(const s of u.symbols)if(!text(s.tex))fail(`symbol ${s.id} requires tex`);
 for(const f of u.formulas){
  if(!text(f.tex))fail(`formula ${f.id} requires tex`);
  refs(f,'conditionRefs',conditionIds,f.id);refs(f,'symbolRefs',symbolIds,f.id);
 }
 for(const s of u.steps){
  refs(s,'conditionRefs',conditionIds,s.id);refs(s,'symbolRefs',symbolIds,s.id);
  if(s.formulaId&&!formulaIds.has(s.formulaId))fail(`${s.id}.formulaId references unknown id ${s.formulaId}`);
  for(const k of ['fromState','toState'])if(s[k]&&!stateIds.has(s[k]))fail(`${s.id}.${k} references unknown id ${s[k]}`);
  if(s.formulaId){const f=u.formulas.find(f=>f.id===s.formulaId);s.conditionRefs=[...new Set([...s.conditionRefs,...f.conditionRefs])];s.symbolRefs=[...new Set([...s.symbolRefs,...f.symbolRefs])];}
  s.label=text(s.label)||text(s.question)||s.id;
 }
 u.formal={...(u.formal||{})};u.formal.reasoning=list(u.formal.reasoning);
 refs(u.formal,'conditionRefs',conditionIds,'formal');refs(u.formal,'symbolRefs',symbolIds,'formal');
 for(const p of [...u.practice,...u.workedSolutions]){
  p.conditions=list(p.conditions);p.symbols=list(p.symbols||p.variables);p.options=list(p.options);p.steps=list(p.steps);p.commonMistakes=list(p.commonMistakes);
  if(p.options.length){const optionIds=new Set(p.options.map(o=>o.id));if(optionIds.size!==p.options.length||p.options.some(o=>!text(o.id)))fail(`${p.id} has missing or duplicate option ids`);if(!optionIds.has(p.correctOptionId))fail(`${p.id} has unknown correctOptionId`);}
 }
 if(new Set([...u.practice,...u.workedSolutions].map(p=>p.id)).size!==u.practice.length+u.workedSolutions.length)fail('practice and workedSolutions must use distinct ids');
 return u;
}
const units=fs.readdirSync(path.join(root,'content/units')).filter(n=>/^\d+\.\d+$/.test(n)).sort(natural).map(n=>{
 const dir=path.join(root,'content/units',n),u=normalizeUnit(JSON.parse(fs.readFileSync(path.join(dir,'lesson.json'),'utf8')),n);
 u.markdown=fs.readFileSync(path.join(dir,'lesson.md'),'utf8');return u;
});
if(new Set(units.map(u=>u.knowledgeId)).size!==units.length)throw Error('knowledgeId must be unique across course units');
const file=(u,route)=>`${route}-${u.sectionId.replace('.','-')}.html`;
const chapterNumber=u=>Number(u.sectionId.split('.')[0]);
const chapter=u=>list(course.chapters).find(c=>c.id===`ch${chapterNumber(u)}`);
function source(s){
 if(!s)return '';
 const name=s.sourceId==='long-2020-4'?'龙永红第四版':text(s.sourceId).startsWith('guo-')?'郭昕课件 '+s.sourceId.replace('guo-','chap'):text(s.title)||text(s.sourceId);
 return `${name}${s.itemId?' · '+text(s.itemId).replace('（已有样板）','').replace('（新增）',''):''}${list(s.printedPages).length?' · 印刷页'+s.printedPages.join('—'):''}${list(s.pdfPages).length?' / PDF页'+s.pdfPages.join('—'):''}`;
}
function part(md,start,end){const a=md.indexOf(start);if(a<0)return '';const b=end?md.indexOf(end,a+start.length):-1;return md.slice(a+start.length,b<0?undefined:b).replace(/^.*?\n/,'').replace(/\n---\s*$/,'').trim();}
function subsections(md){return [...md.matchAll(/^### (.+)\r?\n([\s\S]*?)(?=^### |$(?![\s\S]))/gm)].map(m=>({title:m[1],body:m[2].trim()}));}
function stepNotes(u,id){const x=[...u.markdown.matchAll(/^#### (.+)\r?\n([\s\S]*?)(?=^#### |^## |^---|$(?![\s\S]))/gm)].find(m=>m[1].includes('`'+id+'`'));if(!x)return '';return x[2].split('\n').filter(l=>!l.includes('**用到哪些条件**')&&!l.includes('**此刻在问什么**')).join('\n');}
function returnStep(u){return `<a class="lookup-return js-only" href="#${esc(u.steps[0].id)}" data-return-step>返回本步问题 ↓</a>`;}
function conditions(u){return `<details class="conditions unit-conditions" id="conditions" open><summary>完整条件 <span>本步使用的条件会高亮</span></summary><ol>${u.conditions.map(c=>`<li id="condition-${esc(c.id)}" data-condition="${esc(c.id)}"><strong>${esc(c.label||c.id)}</strong><span>${rich(c.text)}</span></li>`).join('')}</ol>${returnStep(u)}</details>`;}
function symbols(u){return `<details class="symbols" id="symbols"><summary>查本节符号与适用范围</summary><dl>${u.symbols.map(s=>`<div id="symbol-${esc(s.id)}"><dt>${math(s.tex)}</dt><dd>${rich(s.meaning)}${s.scope?`<small>范围：${esc(s.scope)}</small>`:''}</dd></div>`).join('')}</dl><p class="small">不同例题会重新约定符号；以各题题干为准。</p>${returnStep(u)}</details>`;}
function nav(u,route){return `<nav class="unit-routes" aria-label="本节阅读方式">${[['learn','理解版'],['review','复习版'],['practice','做练习'],['answer','完整答案']].map(([r,label])=>`<a href="${file(u,r)}" ${r===route?'aria-current="page"':''} data-route="${r}">${label}</a>`).join('')}</nav>`;}
function pager(u){
 const i=units.indexOf(u),n=chapterNumber(u),nextChapter=list(course.chapters).find(c=>Number(c.number)>n);
 const previous=i?`<a href="${file(units[i-1],'learn')}">← §${units[i-1].sectionId} ${esc(units[i-1].shortTitle)}</a>`:`<a href="contents.html#ch${n}">← 第${n}章目录</a>`;
 const next=i<units.length-1?`<a href="${file(units[i+1],'learn')}">下一节：§${units[i+1].sectionId} →</a>`:nextChapter?`<a href="contents.html#${esc(nextChapter.id)}">查看第${Number(nextChapter.number)}章目录 →</a>`:'<a href="contents.html">返回课程目录 →</a>';
 return `<nav class="unit-pager" aria-label="教材前后节">${previous}${next}</nav>`;
}
function shell(layout,u,route,body){
 const title=u.shortTitle+({learn:'',review:' · 复习',practice:' · 练习',answer:' · 完整答案'}[route]),c=chapter(u);
 const data={knowledgeId:u.knowledgeId,sectionId:u.sectionId,title:u.shortTitle,route,steps:u.steps.map(s=>({id:s.id,conditionRefs:s.conditionRefs,symbolRefs:s.symbolRefs,toState:s.toState||''})),practices:u.practice.map(p=>({id:p.id,correctOptionId:p.correctOptionId||null}))};
 return layout(title,`<main id="main" class="wrap unit-main" data-knowledge-id="${esc(u.knowledgeId)}"><div class="unit-heading"><a class="chapter-back" href="contents.html#ch${chapterNumber(u)}">第${chapterNumber(u)}章${c?' / '+esc(c.title):''}</a><p class="eyebrow">§${u.sectionId} · ${route==='learn'?'UNDERSTAND':route==='review'?'REVIEW':route==='practice'?'PRACTICE':'SOLUTIONS'}</p><h1>${esc(title)}</h1><p class="source-line">${esc(source(u.source))}</p></div>${nav(u,route)}<a class="book-ref-link" href="book.html#group-${u.sectionId.replace('.','-')}">查本节教材例题、练习和页码 →</a>${u.coverageNote?`<aside class="coverage-note"><strong>本节还有内容待补齐</strong><p>${esc(u.coverageNote)}</p></aside>`:""}${body}${pager(u)}</main><script type="application/json" id="unit-data">${JSON.stringify(data).replace(/</g,'\\u003c')}</script><script defer src="assets/unit.js"></script>`,'',`data-page="unit-${route}" data-unit="${esc(u.knowledgeId)}"`);
}
function formula(u,s){
 const f=u.formulas.find(f=>f.id===s.formulaId);if(!f)return '';
 return `${math(f.tex,true)}${f.symbolRefs.length?`<div class="formula-symbols" aria-label="本式符号">${f.symbolRefs.map(id=>{const v=u.symbols.find(v=>v.id===id);return `<a href="#symbol-${esc(id)}" data-open-symbols>${math(v.tex)}<span>${rich(v.meaning)}</span></a>`;}).join('')}</div>`:''}`;
}
function fallbackVisual(u){
 return u.steps.map(s=>`<section class="reasoning-card" data-visual-step="${esc(s.id)}"><p class="eyebrow">本步论证</p><h3>${rich(s.label)}</h3>${s.persistentObject?`<div class="reasoning-object"><span>关注对象</span><p>${rich(s.persistentObject)}</p></div>`:''}${s.why?`<div class="reasoning-basis"><span>依据</span><p>${rich(s.why)}</p></div>`:''}${s.result?`<div class="visual-readout"><span>得到</span><p>${rich(s.result)}</p></div>`:''}</section>`).join('');
}
function unitVisual(u){try{return visuals(u);}catch(error){if(!/^Unknown visual /.test(error.message))throw error;return fallbackVisual(u);}}
function learn(layout,u){
 return shell(layout,u,'learn',`<p class="unit-objective">${rich(u.objective)}</p>${u.sectionId==='1.4'?'<aside class="foundation-link">刚接触条件概率？<a href="learn.html#read-table">先看两厂四格表样板 →</a></aside>':''}<a class="question-shortcut js-only" data-return-step href="#${esc(u.steps[0].id)}">进入本步问题 ↓</a>${conditions(u)}<div class="unit-tools"><a href="#conditions" data-open-conditions>查完整条件</a><a href="#symbols" data-open-symbols>查符号</a><button type="button" class="quiet-button js-only" data-copy-step>复制本步链接</button><span data-copy-status role="status"></span></div><div class="unit-workspace"><div class="unit-question">${u.steps.map((s,i)=>`<section data-question="${esc(s.id)}"><p class="eyebrow">现在的问题 · ${String(i+1).padStart(2,'0')} / ${u.steps.length}</p><h2 data-step-heading="${esc(s.id)}" tabindex="-1">${rich(s.question||s.label)}</h2><div class="condition-chips">${s.conditionRefs.map(id=>`<a href="#condition-${esc(id)}" data-open-conditions>${esc(u.conditions.find(c=>c.id===id).label||id)}</a>`).join('')}</div></section>`).join('')}</div><figure class="unit-figure" id="unit-figure" data-state="${esc(u.steps[0].toState||'')}">${unitVisual(u)}</figure><div class="unit-explanation">${u.steps.map(s=>{const notes=stepNotes(u,s.id);return `<article data-explanation="${esc(s.id)}"><p class="explain-lead">${rich(s.explanation)}</p>${formula(u,s)}${s.result?`<div class="unit-result"><span>这一步得到</span><p>${rich(s.result)}</p></div>`:''}${s.why?`<p class="step-reason"><strong>为什么成立</strong>${rich(s.why)}</p>`:''}${notes?`<details class="step-detail"><summary>查看数字来由与完整推理</summary><div class="prose">${markdown(notes)}</div></details>`:''}<a class="step-review" href="${file(u,'review')}#formal" data-route="review">查定义、前提与证明 ↗</a></article>`;}).join('')}</div><nav class="unit-step-controls js-only" aria-label="理解步骤"><button type="button" data-prev class="button secondary">← 上一步</button><a class="unit-current-step" data-return-step href="#${esc(u.steps[0].id)}"><small>本步问题</small><span data-step-counter></span></a><a data-next href="${u.steps[1]?'#'+esc(u.steps[1].id):file(u,'practice')}" class="button primary">${u.steps[1]?'下一步':'去做练习'} →</a></nav></div><nav class="step-map unit-step-map" aria-label="跳到理解步骤">${u.steps.map((s,i)=>`<a href="#${esc(s.id)}" data-step="${esc(s.id)}"><span>${i+1}</span><span class="step-label">${rich(s.label)}</span></a>`).join('')}</nav>${symbols(u)}<div class="unit-finish"><a class="button primary" href="${file(u,'practice')}">换题检验 →</a><button type="button" data-unit-unsure class="quiet-button js-only" aria-pressed="false">标记：还没懂</button><span data-unit-note role="status"></span></div><div class="unit-print"><h2>完整理解路线</h2>${conditions(u).replaceAll('id="','data-print-id="').replaceAll('data-condition=','data-print-condition=')}${u.steps.map((s,i)=>`<section><h3 id="${esc(s.id)}">${i+1}. ${rich(s.question||s.label)}</h3><div class="prose">${stepNotes(u,s.id)?markdown(stepNotes(u,s.id)):[s.explanation,s.why,s.result].filter(Boolean).map(t=>`<p>${rich(t)}</p>`).join('')+formula(u,s)}</div></section>`).join('')}</div>`);
}
function reviewSections(u){
 const reviewPart=part(u.markdown,'## 二、','## 三、');
 const sections=subsections(reviewPart);
 if(!sections.length&&reviewPart)sections.push({title:'复习要点',body:reviewPart});
 return sections.map((section,index)=>({...section,anchor:'formal-'+(index+1)}));
}
function review(layout,u){
 const sections=reviewSections(u);
 return shell(layout,u,'review',`<div class="reading-layout"><aside class="reading-toc">${sections.map((s,i)=>`<a href="#${s.anchor}">${rich(splitHeading(s.title).title)}</a>`).join('')}<a href="${file(u,'answer')}">精选习题完整答案 ↗</a><a href="#formula-reference">本节公式与条件</a>${u.sectionId==='1.4'?'<a href="review.html#measure-proof">条件概率的公理证明 ↗</a>':''}</aside><div class="reading-body" id="formal">${sections.map((s,i)=>`<section id="${s.anchor}"><h2>${rich(splitHeading(s.title).title)}</h2>${splitHeading(s.title).source?`<p class="source-line">${esc(splitHeading(s.title).source)}</p>`:''}<div class="prose">${markdown(s.body.replace('（见理解版及下节 JSON 数据）','（见理解版的分步推理）'))}</div></section>`).join('')}${u.formal.statement?`<section><h2>定义与结论</h2><p>${rich(u.formal.statement)}</p></section>`:''}${formulaReference(u)}${topicExtras(u.sectionId)}${u.formal.reasoning.length?`<section id="formal-reasoning"><h2>论证补充</h2><div class="reason-strip">${u.formal.reasoning.map(s=>`<p>${rich(s)}</p>`).join('')}</div></section>`:''}</div></div>`);
}
function stem(u,p){
 return `<div class="problem-givens"><p class="source-line">${esc(source(p.source||u.source))}</p><p class="problem-stem">${rich(p.prompt)}</p>${p.conditions.length||p.symbols.length?`<details class="problem-conditions" open><summary>本题完整条件与符号</summary><ul>${p.conditions.map(c=>`<li>${rich(typeof c==='string'?c:c.text)}</li>`).join('')}</ul><dl>${p.symbols.map(s=>`<div><dt>${s.tex?math(s.tex):esc(s.id||'')}</dt><dd>${rich(s.meaning)}</dd></div>`).join('')}</dl></details>`:''}${p.transferNote?`<p class="transfer-note">${rich(p.transferNote)}</p>`:''}${p.id==='pr-1-5-transfer-system'?'<div class="system-topology"><span>上支路：元件 1 ∥ 元件 2</span><strong>两支路并联</strong><span>下支路：元件 3 — 元件 4</span></div>':''}${p.goal?`<p class="problem-goal"><strong>所求</strong>${rich(p.goal)}</p>`:''}</div>`;
}
function practice(layout,u){
 return shell(layout,u,'practice',`<p class="unit-objective">先按题干条件作答。提示、首次选择与订正分别记录；完整答案可随时打开。</p><nav class="question-index">${u.practice.map((p,i)=>`<a href="#${esc(p.id)}">${i+1}. ${p.isTransfer?'迁移检验':'基础练习'}</a>`).join('')}${u.workedSolutions.length?`<a href="${file(u,'answer')}#worked">例题完整解答 ↗</a>`:''}</nav>${u.practice.map((p,i)=>`<section class="unit-practice" id="${esc(p.id)}" data-practice-id="${esc(p.id)}"><div class="exercise-heading"><p class="eyebrow">${p.isTransfer?'TRANSFER / 迁移检验':'PRACTICE / 基础练习'}</p><h2>${i+1}. ${esc(p.title||'练习')}</h2></div>${stem(u,p)}${p.options.length?`<form data-unit-form="${esc(p.id)}"><fieldset><legend>选择你的答案</legend><div class="unit-options">${p.options.map((o,k)=>`<label class="option"><input type="radio" name="choice" value="${esc(o.id)}" required><span class="option-letter">${String.fromCharCode(65+k)}</span><span class="option-text">${rich(o.tex||o.text)}</span><span class="radio-ring" aria-hidden="true"></span></label>`).join('')}</div></fieldset><button type="submit" class="button primary js-only">提交这次作答 →</button></form><div class="feedback-list" role="status">${p.options.map(o=>`<div class="practice-feedback ${o.id===p.correctOptionId?'correct':''}" data-feedback="${esc(o.id)}" hidden><strong>${o.id===p.correctOptionId?'这次作答正确':'再检查这一点'}</strong>${rich(o.feedback)}</div>`).join('')}</div>`:'<p class="written-practice">请先写下解题过程，再打开完整答案核对。</p>'}<p class="small" data-attempt-record></p>${p.hint?`<details class="hint-box" data-hint><summary>需要一点提示</summary><p>${rich(p.hint)}</p></details>`:''}<a class="direct-answer" href="${file(u,'answer')}#answer-${esc(p.id)}" data-answer-for="${esc(p.id)}">直接查看这题完整答案 ↗</a></section>`).join('')}`);
}
const legacyMapping={'1.1':[0,2,1],'1.2':[1,2,0],'1.3':[0,2,1],'1.4':[0,2,1],'1.5':[0,2,1]};
function hasId(title,id){return title.split(/[^A-Za-z0-9_.-]+/).includes(id);}
function solutionSections(u){
 const sections=subsections(part(u.markdown,'## 四、')),result=new Map(),legacy=legacyMapping[u.sectionId];
 for(const [i,p] of [...u.practice,...u.workedSolutions].entries()){
  const matches=sections.filter(s=>hasId(s.title,p.id));
  if(matches.length>1)throw Error(`Lesson ${u.sectionId}: duplicate answer heading for ${p.id}`);
  const entry=matches[0]||(legacy?sections[legacy[i]]:null);
  if(!entry)throw Error(`Lesson ${u.sectionId}: answer heading must include stable exercise id ${p.id}`);
  result.set(p.id,entry);
 }
 return result;
}
function answer(layout,u){
 const sections=solutionSections(u),solutionTitle=p=>p.title||sections.get(p.id).title.replace(/[（(]\s*`[^`]+`\s*[）)]/g,'').replace(/`[^`]+`/g,'').trim(),clean=body=>body.replace(/- \*\*选项[^\n]*\n[\s\S]*?(?=- \*\*完整答案)/,'').replace(/- \*\*正确答案\*\*[^\n]*\n/g,'');
 return shell(layout,u,'answer',`<p class="unit-objective">完整题干、条件和解题过程集中阅读，无需先完成理解步骤。</p><nav class="question-index">${u.practice.map((p,i)=>`<a href="#answer-${esc(p.id)}">${i+1}. ${esc(p.title||'练习')}</a>`).join('')}${u.workedSolutions.map((p,i)=>`<a href="#answer-${esc(p.id)}">例题 ${i+1}. ${rich(solutionTitle(p))}</a>`).join('')}</nav><div class="solutions-body">${u.practice.map(p=>`<section class="full-solution" id="answer-${esc(p.id)}" data-answer-id="${esc(p.id)}"><h2>${esc(p.title||'完整答案')}</h2>${stem(u,p)}${p.answer||p.check?`<div class="answer-highlight"><span>答案与检验</span>${p.answer?`<p>${rich(p.answer)}</p>`:''}${p.check?`<p>${rich(p.check)}</p>`:''}</div>`:''}<div class="prose">${markdown(clean(sections.get(p.id).body))}</div><a href="${file(u,'practice')}#${esc(p.id)}">回到这题订正 →</a></section>`).join('')}${u.workedSolutions.map((p,i)=>{const ex=sections.get(p.id);return `<section id="${i===0?'worked':'worked-'+esc(p.id)}" class="full-solution"><h2 id="answer-${esc(p.id)}" tabindex="-1">${rich(solutionTitle(p))}</h2>${p.prompt||p.goal||p.conditions.length?stem(u,p):''}${p.id==='sol-2-1-gambling-cdf'?figure('capital-cdf-pair'):''}<div class="prose">${markdown(ex.body)}</div></section>`;}).join('')}</div>`);
}
function buildChapter(layout){const pages={};for(const u of units){pages[file(u,'learn')]=learn(layout,u);pages[file(u,'review')]=review(layout,u);pages[file(u,'practice')]=practice(layout,u);pages[file(u,'answer')]=answer(layout,u);}return pages;}
module.exports={units,file,reviewSections,buildChapter};
