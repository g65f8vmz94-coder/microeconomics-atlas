const app = document.querySelector('#app');
const unit = enterpriseUnit;
const paths = unit.routes;
const stageKey = 'me-lesson-step';

function link(path, label, style = 'btn btn-primary') {
  return `<a class="${style}" href="${path}">${label}</a>`;
}

function citation(key, articles = '') {
  const [name, url] = unit.sources[key];
  return `<a href="${url}" target="_blank" rel="noopener">${name}${articles}</a>`;
}

function header(section, title, description) {
  return `<header class="page-head"><div class="container">
    <p class="eyebrow">第一章　绪论 <span>/</span> ${section}</p>
    <h1>${title}</h1><p>${description}</p>
  </div></header>`;
}

function sources() {
  return `<details class="fold sources"><summary>本节课件与核对依据</summary>
    <div class="fold-body"><p>《管理经济学》第一章《绪论》，按 PDF 封面为第 1 页计，与原始幻灯片同页。第 3 页为节标题，第 4—9 页讲制度演变与产权，第 10—16 页讲治理、组织与管理，第 17—21 页比较企业类型。</p>
    <p>课件第 10—14 页使用当时的治理模型和条文编号。网页按课件讲解该模型，现行法的条文另列。</p>
    <ul class="citation-list"><li>公司财产、股东责任与股东人数　${citation('company', '第 3、4、42 条')}</li>
    <li>个人独资与委托经营　${citation('sole', '第 2、19 条')}</li>
    <li>合伙财产、责任与事务执行　${citation('partnership', '第 2、20、26、38—39、67—68 条')}</li>
    <li>第 20 页所引法律的废止决定　${citation('repeal')}</li></ul>${sourceLinks(directory[0])}</div></details>`;
}

function moveTo(element) {
  if (!element) return;
  element.focus({ preventScroll: true });
  element.scrollIntoView({ block: 'start', behavior: 'instant' });
}

function home() {
  app.innerHTML = `<section class="hero"><div class="container hero-inner">
    <div><p class="eyebrow">管理经济学 <span>/</span> 决策书房</p>
    <h1>一家企业，<br>怎样作决策？</h1>
    <p class="hero-lede">从茶饮店如何出资、工厂在哪里落脚，到产品如何定价、同行如何回应，再算清融资成本，判断新项目能给企业增加多少价值。换一个条件，看看经营者的选择会怎样改变。</p>
    <div class="actions">${link('#/contents', '查看课程目录')}${link(paths.lesson, '进入第一节', 'btn btn-quiet')}${link('#/materials','查看课件与题库','btn btn-quiet')}</div></div>
    <div class="hero-map" aria-hidden="true"><div class="decision-orbit"><div class="orbit-center">企业<br>决策</div>
    <span class="orbit-node">制度</span><span class="orbit-node">选址</span><span class="orbit-node">定价</span><span class="orbit-node">竞争</span></div></div>
  </div></section>
  <section class="section"><div class="container catalog">${catalogSections()}${scopeNote()}</div></section>`;
}

function roles() {
  return `<div class="roles"><dl>${unit.roles.map(([name, power, description]) => `
    <div><dt>${name}<small>${power}</small></dt><dd>${description}</dd></div>`).join('')}</dl>
    <p class="source-note">课件第 10—14 页的治理模型。第 10 页的「经营权」对应经理层负责的日常经营。</p></div>`;
}

function readStage() {
  try {
    const stored = sessionStorage.getItem(stageKey);
    const index = stored === null ? 0 : Number(stored);
    if (Number.isInteger(index) && index >= 0 && index < unit.stages.length) return index;
  } catch { /* The lesson also works when browser storage is unavailable. */ }
  return 0;
}

function lesson(params) {
  const requested = params.get('step');
  let step = /^[1-3]$/.test(requested || '') ? Number(requested) - 1 : readStage();
  function remember() {
    try { sessionStorage.setItem(stageKey, String(step)); } catch { /* Optional progress. */ }
  }
  if (requested) remember();
  app.innerHTML = `${header('理解课', '现代企业制度与企业类型', '沿着同一家茶饮店，追踪出资、设备、货款和经营权。')}
    <section class="section lesson-section"><div class="container">
    <nav class="stage-tabs" aria-label="茶饮店的三个阶段">${unit.stages.map((stage, index) => `<button type="button" data-stage="${index}"><span class="step-num" aria-hidden="true">${index + 1}</span>${stage.name}</button>`).join('')}</nav>
    <div class="lesson-layout"><article class="panel lesson-panel" id="stage-content"></article>
    <aside class="panel side-panel"><p class="overline">原创案例 · 岭南手作茶饮</p><h3>这家店的完整条件</h3>
    <p>人名、金额和门店数均为案例设定。随时展开任一阶段，核对谁出资、谁管理以及数字的来源。</p>
    ${unit.stages.map((stage, index) => `<details class="fold"><summary>${index+1}．${stage.name}</summary><div class="fold-body"><p>${stage.scene}</p>${factList(stage.facts)}</div></details>`).join('')}
    ${sources()}</aside></div></div></section>`;

  function render(focus) {
    const stage = unit.stages[step];
    app.querySelectorAll('[data-stage]').forEach((tab, index) => {
      if (index === step) tab.setAttribute('aria-current', 'step');
      else tab.removeAttribute('aria-current');
    });
    const panel = document.getElementById('stage-content');
    panel.innerHTML = `<p class="overline">本步问题 · 第 ${step+1} / 3 步</p>
      <h2 id="stage-question" tabindex="-1">${stage.question}</h2>
      <p class="scene"><span>原创场景</span>${stage.scene}</p>
      <details class="fold conditions"><summary>本步完整条件与数字来源</summary><div class="fold-body">${factList(stage.facts)}</div></details>
      <figure class="ledger"><figcaption>岭南手作茶饮 <span>${stage.name}</span></figcaption>
      <dl>${unit.ledgerLabels.map((label, i) => `<div><dt>${label}</dt><dd>${stage.ledger[i]}</dd></div>`).join('')}</dl></figure>
      <h3>这一步改变了什么</h3><p>${stage.change}</p>
      ${step === 2 ? `<details class="fold"><summary>查看课件治理图中的四个主体</summary><div class="fold-body">${roles()}</div></details>` : ''}
      <div class="conclusion"><h3>本步结论</h3><p>${stage.conclusion}</p></div>
      <details class="fold"><summary>回看${stage.pages}</summary><div class="fold-body"><p>${stage.reading}</p>
      ${step === 0 ? citation('company', '第 42 条') : step === 1 ? citation('company', '第 3、4 条') : citation('sole', '第 19 条')}</div></details>
      <div class="lesson-controls">${step > 0 ? '<button class="btn btn-outline" id="prev" type="button">上一步</button>' : ''}
      ${step < 2 ? '<button class="btn btn-primary" id="next" type="button">下一步</button>' : `<button class="btn btn-outline" id="next" type="button">回到第一步</button>${link(paths.review,'同节复习')}`}</div>`;
    panel.querySelector('#prev')?.addEventListener('click', () => select(step - 1));
    panel.querySelector('#next').addEventListener('click', () => select((step + 1) % unit.stages.length));
    if (focus) moveTo(document.getElementById('stage-question'));
  }

  function select(index) {
    step = index;
    remember();
    if (location.hash.includes('?')) history.replaceState(null, '', paths.lesson);
    render(true);
  }

  app.querySelectorAll('[data-stage]').forEach(tab => tab.addEventListener('click', () => select(Number(tab.dataset.stage))));
  render(false);
}

function factList(items) {
  return `<dl class="facts">${items.map(([name, value]) => `<div><dt>${name}</dt><dd>${value}</dd></div>`).join('')}</dl>`;
}

function formTable() {
  return `<table class="form-table" role="table"><caption class="sr">五种组织形式的设立与财产、债务与责任、经营与辨认</caption>
    <thead role="rowgroup"><tr role="row"><th scope="col" role="columnheader">企业形式</th>
    ${unit.fields.map((field, i) => `<th scope="col" role="columnheader" data-field="${i}">${field}</th>`).join('')}</tr></thead>
    <tbody role="rowgroup">${unit.forms.map(form => `<tr role="row"><th scope="row" role="rowheader">${form.name}<small>课件第 ${form.pages} 页</small></th>
    ${form.values.map((v, i) => `<td role="cell" data-field="${i}"><span class="field-label" aria-hidden="true">${unit.fields[i]}</span>${v}</td>`).join('')}</tr>`).join('')}</tbody></table>`;
}

function review() {
  const sections = [['forms', '组织形式'], ['decisions', '做题顺序'], ['governance', '治理分工'], ['ownership', '所有制']];
  app.innerHTML = `${header('同节复习', '怎样辨认一家企业', '从财产归属、债务责任和经营安排，比较题干中的证据。')}
    <section class="section"><div class="container reading-stack"><nav class="jump-links" aria-label="复习页内目录">
    ${sections.map(([id, name]) => `<a href="${paths.review}?part=${id}">${name}</a>`).join('')}</nav>
    <section class="panel" aria-labelledby="forms"><div class="panel-heading"><div><p class="overline">课件第 17—19 页</p><h2 id="forms" tabindex="-1">按组织形式对照</h2></div>
    <label class="filter-label">比较项目 <select id="field-filter"><option value="all">全部项目</option>${unit.fields.map((field, i) => `<option value="${i}">${field}</option>`).join('')}</select></label></div>
    ${formTable()}<p class="source-note">责任用语另据 ${citation('company', '第 3、4、42 条')}、${citation('partnership', '第 2、20、38—39、67—68 条')}、${citation('sole', '第 2、19 条')} 核对。</p></section>
    <section class="panel" aria-labelledby="decisions"><p class="overline">课件第 6、9、17—19 页</p><h2 id="decisions" tabindex="-1">读题时按什么顺序判断</h2>
    <ol class="decision-list">${unit.decisions.map(([name, reason]) => `<li><strong>${name}</strong><p>${reason}</p></li>`).join('')}</ol>${link(paths.practice, '用一道题检验判断')} ${link(paths.practice+'?answer=1','直达本题完整答案','text-link')}</section>
    <section class="panel" aria-labelledby="governance"><p class="overline">课件第 8—16 页</p><h2 id="governance" tabindex="-1">谁决定，谁执行，谁监督</h2>
    ${roles()}<p>这是课件采用的一种治理结构。现行《公司法》也允许符合条件的公司由董事会审计委员会行使监事会职权。${citation('company', '第 69 条')}</p>
    <details class="fold"><summary>展开现代企业制度的五项内容</summary><div class="fold-body">${factList(unit.systems.map(([name, detail, pages]) => [name, detail + '（课件第 ' + pages + ' 页）']))}</div></details>
    ${link(paths.lesson+'?step=3', '回到茶饮店聘经理的场景', 'text-link')}</section>
    <section class="panel" aria-labelledby="ownership"><p class="overline">课件第 20—21 页</p><h2 id="ownership" tabindex="-1">按所有制补充辨认</h2>
    <p>这里回答「财产属于谁」。单凭所有制称谓，仍需另查具体组织形式与债务责任。</p>
    <div class="ownership-grid"><article><h3>全民所有制企业</h3><p>第 20 页历史材料描述全民所有、企业经营管理财产，以及厂长负责与职工民主管理。该页援引的《全民所有制工业企业法》已于 2026 年 3 月 12 日公布废止。</p>${citation('repeal')}</article>
    <article><h3>集体所有制企业</h3><p>第 21 页先区分城镇和乡村，再介绍城镇集体所有制企业。该段写财产归劳动群众集体所有，职工（代表）大会为权力机构，厂长（经理）向其负责。</p></article></div></section>
    ${sources()}</div></section>`;
  for (const jump of app.querySelectorAll('.jump-links a')) {
    jump.addEventListener('click', event => {
      if (jump.hash === location.hash && !event.ctrlKey && !event.metaKey && !event.shiftKey && !event.altKey) {
        event.preventDefault();
        moveTo(document.getElementById(new URLSearchParams(jump.hash.split('?')[1]).get('part')));
      }
    });
  }
  document.getElementById('field-filter').addEventListener('change', event => {
    const field = event.target.value;
    app.querySelectorAll('[data-field]').forEach(cell => {
      cell.hidden = field !== 'all' && cell.dataset.field !== field;
    });
  });
}

function practice() {
  app.innerHTML = `${header('原创练习', '辨认企业类型', '依据课件第 17—19 页。先独立选择，也可以随时查看提示或完整答案。')}
    <section class="section"><div class="container practice-wrap"><article class="panel practice-panel">
    <h2 id="practice-question">哪一种类型最符合题干？</h2>
    <p class="question" id="practice-stem">某投资人是一个自然人，独自出资设立一家企业，企业财产归其个人所有。投资人可以自行经营，也可以委托或聘用他人管理，并对企业债务承担无限责任。</p>
    <fieldset class="options" aria-describedby="practice-stem"><legend class="sr">请选择企业类型</legend>
    ${unit.options.map(([id,name]) => `<label class="option"><input type="radio" name="answer" value="${id}"><span>${id}．${name}</span></label>`).join('')}</fieldset>
    <p class="feedback" id="feedback" aria-live="polite"></p>
    <details class="fold" id="hint"><summary>给我一点提示</summary><div class="fold-body"><p>先圈出出资人数与财产归属，再写下谁为债务负责。最后检验「可以委托经营」能否单独决定企业形式。</p></div></details>
    <button class="btn btn-outline answer-jump" id="answer-jump" type="button" aria-controls="full-answer">一键展开完整答案</button></article>
    <aside class="panel answer-panel"><h2>完整答案直达</h2><details class="fold" id="full-answer"><summary>查看完整答案</summary>
    <div class="fold-body answer-key"><h3>答案为 A．个人独资企业</h3>
    <h4>四个条件如何支持 A</h4><ol><li>一名自然人独自设立，符合个人独资企业的设立条件。</li>
    <li>财产归投资人个人所有，这一点把它与公司独立拥有财产区分开。</li>
    <li>投资人可以自己经营，也可以委托或聘用他人管理。</li><li>投资人对企业债务承担无限责任。四条合看，符合第 17 页的个人独资企业。</li></ol>
    <h4>为什么排除 B 和 C</h4><p>两者都是企业法人，企业财产属于公司。公司以全部财产清偿自己的债务。B 的股东按认缴的出资额、C 的股东按认购的股份对公司承担责任。题干却给出了个人拥有企业财产并承担无限责任。单看出资人数，还排除不了一人设立的有限公司。</p>
    <p class="source-note">课件第 6、9、19 页。${citation('company', '第 3、4、42 条')}</p>
    <h4>为什么排除 D</h4><p>有限合伙中，普通合伙人同样可能出现「无限」责任，其完整表述是无限连带责任。决定本题的是一名自然人单独设立、财产归其个人。有限合伙须同时有普通合伙人和有限合伙人，形成合伙企业财产。</p>
    <p class="source-note">课件第 18 页。${citation('partnership', '第 2、20 条')}</p>
    <div class="actions">${link(paths.review+'?part=forms','回看企业类型对照','text-link')}${link(paths.lesson+'?step=2','回看设备和货款的案例','text-link')}</div></div></details>
    ${sources()}</aside></div></section>`;
  const choiceKey = 'me:draft:enterprise-form:1';
  function showSelection(input) {
    const chosen = unit.options.find(([id]) => id === input.value);
    app.querySelectorAll('.option').forEach(label => label.classList.remove('correct', 'wrong'));
    input.closest('label').classList.add(input.value === 'A' ? 'correct' : 'wrong');
    document.getElementById('feedback').textContent = chosen[2];
  }
  let saved = drafts.get(choiceKey);
  try { saved = sessionStorage.getItem(choiceKey) ?? saved; } catch {}
  for (const input of app.querySelectorAll('input[name="answer"]')) {
    if (input.value === saved) { input.checked = true; showSelection(input); }
    input.addEventListener('change', () => {
      drafts.set(choiceKey,input.value);
      try { sessionStorage.setItem(choiceKey,input.value); } catch {}
      showSelection(input);
    });
  }
  document.getElementById('answer-jump').addEventListener('click', () => {
    const answer = document.getElementById('full-answer');
    answer.open = true;
    moveTo(answer.querySelector('summary'));
  });
}

let activeRoute;
function route() {
  const [path, query] = (location.hash || paths.home).split('?');
  const params = new URLSearchParams(query);
  const [mode, slug] = path.slice(2).split('/');
  const meta = directory.find(item => Object.hasOwn(modeLabels,mode) && path === unitPath(mode,item.id));
  const resolved = meta ? unitPath(mode,meta.id) : ['#/contents','#/materials'].includes(path) ? path : paths.home;
  const same = activeRoute === resolved;
  let focusId;
  if (!meta) {
    if (resolved === '#/contents') { contents(); const chapter=params.get('chapter'); if (['finance','investment'].includes(chapter)) focusId=chapter+'-catalog'; }
    else if (resolved === '#/materials') materialsPage();
    else home();
  } else if (meta.id === 'enterprise-system') {
    if (mode === 'review') {
      if (!same) review();
      if (['forms','decisions','governance','ownership'].includes(params.get('part'))) focusId = params.get('part');
    } else if (mode === 'lesson') lesson(params);
    else {
      practice();
      if (params.get('answer') === '1') {
        const details=document.getElementById('full-answer');
        details.open=true;details.querySelector('summary').id='first-key-label';focusId='first-key-label';
      }
    }
  } else {
    const u = byId.get(slug);
    if (mode === 'lesson') focusId = readingLesson(meta,u,params) || (same ? 'reading-question' : null);
    if (mode === 'review') {
      if (!same) readingReview(meta,u);
      const index = selection(params,'part',u.review.length,-1);
      if (index >= 0) focusId = 'review-' + (index+1);
    }
    if (mode === 'practice') {
      focusId = readingPractice(meta,u,params) || (same ? 'written-title' : null);
    }
  }
  activeRoute = resolved;
  const context = meta ? meta.title + ' · ' + modeLabels[mode] + ' · ' : resolved === '#/contents' ? '课程目录 · ' : resolved === '#/materials' ? '课程资料 · ' : '';
  document.title = context + '管理经济学 · 决策书房';
  for (const anchor of document.querySelectorAll('.top-nav a')) {
    if (anchor.dataset.mode) anchor.href = unitPath(anchor.dataset.mode,meta?.id || 'enterprise-system');
    if (anchor.getAttribute('href') === resolved) anchor.setAttribute('aria-current','page');
    else anchor.removeAttribute('aria-current');
  }
  if (focusId) moveTo(document.getElementById(focusId));
  else { app.focus({preventScroll:true}); window.scrollTo({top:0,behavior:'instant'}); }
}
window.addEventListener('hashchange', route);
route();
