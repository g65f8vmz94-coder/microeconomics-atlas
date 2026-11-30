const libraryPDFs = {"slides-1": "../../reader.html?id=managerial-economics-a5c7c675d1ef&course=managerial-economics", "slides-2": "../../reader.html?id=managerial-economics-cc50f8a2fc77&course=managerial-economics", "slides-3": "../../reader.html?id=managerial-economics-204d13ace194&course=managerial-economics", "slides-4": "../../reader.html?id=managerial-economics-838e3a364c8d&course=managerial-economics", "slides-5": "../../reader.html?id=managerial-economics-d9377ac30427&course=managerial-economics", "slides-6": "../../reader.html?id=managerial-economics-00c9e7059d34&course=managerial-economics", "finance-homework": "../../reader.html?id=managerial-economics-1ce959bcd9a4&course=managerial-economics", "finance-solutions": "../../reader.html?id=managerial-economics-8e146140e273&course=managerial-economics", "finance-worked": "../../reader.html?id=managerial-economics-ab666e24b649&course=managerial-economics", "bank-2": "../../reader.html?id=managerial-economics-4fd5ae6ef1ab&course=managerial-economics", "bank-6": "../../reader.html?id=managerial-economics-0e85142bd42d&course=managerial-economics", "notes-1": "../../reader.html?id=managerial-economics-9bf42838cebf&course=managerial-economics", "notes-2": "../../reader.html?id=managerial-economics-407698b6284b&course=managerial-economics", "notes-3": "../../reader.html?id=managerial-economics-5dfba100ef64&course=managerial-economics", "notes-4": "../../reader.html?id=managerial-economics-977789001a8d&course=managerial-economics", "notes-5": "../../reader.html?id=managerial-economics-91e5083ec017&course=managerial-economics"};
const materialsById = new Map(courseMaterials.map(item => [item.id, item]));
const sourceForChapter = {
  '第一章':'slides-1','第二章':'slides-2','第三章':'slides-3','第四章':'slides-4','第五章':'slides-5',
  '下半学期 · 第二章':'slides-6'
};

function originalLink(id, label, page) {
  const item = materialsById.get(id);
  const url = libraryPDFs[id] ? libraryPDFs[id] + (page ? '&page='+page : '') : item.file + (page ? '#page='+page : '');
  const primaryLabel = label || item.title;
  const format = item.file.split('.').pop().toUpperCase();
  const isPdf = format === 'PDF';
  return '<a class="text-link material-file" href="'+url+'" '+(isPdf?'target="_blank" rel="noopener"':'download="'+escapeLabel(item.original)+'"')+'>'+
    escapeLabel(primaryLabel)+' <span>'+format+'</span></a>';
}

const investmentSources = {
  'investment-cash-flows':[['paper-budget'],['bank-6','题库 6 · 第 15 题',2]],
  'investment-value':[['bank-6','题库 6 · 第 27 题',3],['bank-1','题库 1 · 第 34 题']],
  'investment-choice':[['bank-6','题库 6 · 第 27 题',3],['bank-5','题库 5 · 第 41 题']],
  'investment-paper':[['paper-budget']],
  'investment-inflation':[['paper-budget']],
  'investment-risk':[['paper-budget'],['bank-5','题库 5 · 第 44 题'],['bank-6','题库 6 · 第 14 题',1],['bank-1','题库 1 · 第 18 题']]
};

function sourceLinks(meta) {
  const primary = sourceForChapter[meta.chapter];
  const items = primary ? [[primary,'打开本节课件',Number(meta.pages.match(/\d+/)[0])]] : investmentSources[meta.id];
  const homeworkPage = {'finance-time-value':4,'finance-debt':5,'finance-equity-value':2,'finance-capital-cost':5}[meta.id];
  if (homeworkPage) items.push(['finance-homework','融资作业原题',homeworkPage],['finance-worked','逐题解答与勘误']);
  return '<nav class="jump-links source-files" aria-label="本节资料">'+items.map(args=>originalLink(...args)).join('')+
    link('#/materials','全部课程资料','text-link')+'</nav>';
}

function materialsPage() {
  const groups = [...new Set(courseMaterials.map(item=>item.group))];
  app.innerHTML = '<header class="page-head"><div class="container"><p class="eyebrow">'+
    link('#/contents','课程目录','text-link')+'</p><h1>课程资料</h1><p>PDF 可直接阅读，Word 题库和 Excel 案例可下载。投资课的表格金额、年份和单元格可以用原工作簿核对。</p></div></header>'+
    '<section class="section"><div class="container reading-stack">'+groups.map(group=>
      '<section class="panel"><h2>'+group+'</h2><ul class="material-list">'+courseMaterials.filter(item=>item.group===group).map(item=>
        '<li>'+originalLink(item.id)+'<small>'+escapeLabel(item.where)+'</small></li>').join('')+'</ul></section>').join('')+
    scopeNote()+'</div></section>';
}
