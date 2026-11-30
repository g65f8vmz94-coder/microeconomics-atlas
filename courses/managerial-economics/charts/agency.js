(() => {
  'use strict';

  const conflicts = [
    {
      name: '股东与经理层',
      category: '公司内部第一类代理问题',
      actor: '经理层',
      affected: '股东',
      link: '经营决策影响股东回报',
      control: '股东经公司治理机制委托经营，经理层决定日常经营并选择付出多少努力。',
      information: '经理更清楚自己的努力和用款细节。股东看到的业绩同时受外部环境影响。',
      risk: '努力不足或扩大在职消费可能减少公司价值。股权分散时，监督还容易出现搭便车。',
      tool: '内部可用董事会监督与长期激励，外部可借助经理人市场的声誉约束。',
      reference: '课件第 43—45、48—52、59—60 页',
    },
    {
      name: '大股东与中小股东',
      category: '公司内部第二类代理问题',
      actor: '控股股东',
      affected: '中小股东',
      link: '运用控制权影响其他股东的权益',
      control: '大股东可以影响表决、提名或交易决策。双方同为股东，对企业决策的支配能力有差异。',
      information: '中小股东往往难以掌握关联交易的定价依据或资金占用的实际去向。',
      risk: '非公平关联交易可能让控股方取得私人收益，公司资产受损，中小股东也承受损失。',
      tool: '完善信息披露，结合表决权回避、累积投票等办法，降低控制权被滥用的风险。',
      reference: '课件第 53—59 页',
    },
    {
      name: '股东与债权人',
      category: '公司融资中的利益冲突',
      actor: '股东',
      affected: '债权人',
      link: '项目风险的改变影响本息受偿',
      control: '公司借入资金后，股东可能推动公司改变投资、举债或分配安排，债权人按合同主张本息。',
      information: '债权人在放贷时难以预见公司之后会承担多大风险，也难以在合同里写尽每一种安排。',
      risk: '借款后增加高风险投资可能削弱已有债权的保障。陷入财务困境时，也可能因收益多归债权人而放弃正净现值项目。',
      tool: '债权人可约定资金用途、举债或分配限制，并在后续授信时参考履约记录。',
      reference: '课件第 47、61—65 页',
    },
  ];

  const governanceRows = ['股东', '债权人', '金融市场', '社会'];
  const governanceStates = [
    {
      name: '理想状态',
      page: 70,
      entries: [
        '股东可以聘任或解聘经营者，经营者以股东财富最大化为目标。',
        '债权人提供借款，在这一假设下，企业决策保障其合同权益。',
        '经营者提供信息，在图示假设下，市场价值等于真实价值。',
        '此处假设企业活动没有给社会带来外部成本。',
      ],
    },
    {
      name: '现实偏离',
      page: 71,
      entries: [
        '股东控制有限，经营者可能优先保护自身利益。',
        '资金已借出，经营决策的改变可能让债权人承受额外损失。',
        '信息发布可能滞后或具有误导性，市场估值可能偏离真实价值。',
        '员工权益、产品安全或环境可能受到影响，部分成本难以追溯到企业。',
      ],
    },
    {
      name: '治理工具',
      page: 72,
      entries: [
        '激励机制、大股东监督、代理权争夺或接管压力可以约束经营者。',
        '债权人用合同条款约束可能损及偿付的行为。',
        '对误导性信息的制裁与流动、低成本的交易，有助于改善价格反映信息的能力。',
        '法规约束和企业履行社会责任，有助于把部分社会成本纳入决策。',
      ],
    },
  ];

  function element(tag, content, className) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (content) node.textContent = content;
    return node;
  }

  function fieldList(labels) {
    const list = element('dl', '', 'ag-fields');
    const values = labels.map(label => {
      const row = element('div', '', 'ag-field');
      const value = element('dd');
      row.append(element('dt', label), value);
      list.append(row);
      return value;
    });
    return { list, values };
  }

  function mountConflicts(host) {
    const label = element('label', '', 'ag-select');
    label.append(element('span', '比较哪两方'));
    const menu = element('select');
    conflicts.forEach((conflict, index) => {
      const item = element('option', conflict.name);
      item.value = String(index);
      menu.append(item);
    });
    label.append(menu);

    const category = element('p', '', 'ag-category');
    category.setAttribute('aria-live', 'polite');
    const diagram = element('figure', '', 'ag-flow');
    const from = element('strong');
    const to = element('strong');
    const actor = element('div', '', 'ag-actor');
    const affected = element('div', '', 'ag-actor');
    actor.append(element('span', '行动方'), from);
    affected.append(element('span', '受影响方'), to);
    const arrow = element('span', '→', 'ag-arrow');
    arrow.setAttribute('aria-hidden', 'true');
    const caption = element('figcaption');
    diagram.append(actor, arrow, affected, caption);

    const fields = fieldList(['谁掌握什么权利', '哪些情况难以观察', '谁承受什么风险', '可用的治理办法']);
    const source = element('p', '', 'mini-note ag-source');
    function show() {
      const current = conflicts[menu.selectedIndex];
      category.textContent = current.category;
      from.textContent = current.actor;
      to.textContent = current.affected;
      caption.textContent = current.link;
      [current.control, current.information, current.risk, current.tool].forEach((value, index) => {
        fields.values[index].textContent = value;
      });
      source.textContent = current.reference;
    }
    menu.addEventListener('change', show);
    host.replaceChildren(label, category, diagram, fields.list, source);
    show();
  }

  function mountGovernance(host) {
    const controls = element('div', '', 'ag-states');
    controls.setAttribute('role', 'group');
    controls.setAttribute('aria-label', '选择课件中的治理图');
    const figure = element('figure', '', 'ag-governance');
    const center = element('figcaption', '', 'ag-hub');
    center.append(element('strong', '经营者'), element('span', '选项目　筹资金　付股利'));
    const fields = fieldList(governanceRows);
    figure.append(center, fields.list);
    const source = element('p', '', 'mini-note ag-source');
    source.setAttribute('aria-live', 'polite');
    function show(index) {
      const state = governanceStates[index];
      buttons.forEach((button, i) => button.setAttribute('aria-pressed', String(i === index)));
      fields.values.forEach((node, i) => { node.textContent = state.entries[i]; });
      source.textContent = '课件第 ' + state.page + ' 页 · ' + state.name;
    }
    const buttons = governanceStates.map((state, index) => {
      const button = element('button', state.name);
      button.type = 'button';
      button.addEventListener('click', () => show(index));
      controls.append(button);
      return button;
    });
    host.replaceChildren(controls, figure, source);
    show(0);
  }

  window.studyCharts.push(
    {
      id: 'agency-conflicts', origin: '课件关系整理',
      section: '1.3',
      title: '三组利益冲突',
      question: '谁能作出影响他人回报的决策，谁能约束这种行为？',
      pages: '43—45、47—65',
      source: '关系、风险与治理工具按课件归纳。箭头表示决策产生影响的方向。',
      conditions: [
        '第 47 页并列三组公司决策冲突。第 48、53 页分别把股东与经理层、大股东与中小股东列作公司内部两类基本代理问题。',
        '第一类从所有权与经营权分离出发，第二类从股权控制集中出发。股东与债权人的比较从公司既有债务合同出发。',
        '读信息和风险时分别找出谁知道行动、谁能观察结果、谁承受损失。实际风险分担取决于合同和情境。',
      ],
      mount: mountConflicts,
    },
    {
      id: 'governance-map', origin: '三张课堂治理图对读',
      section: '1.3',
      title: '同一项决策的四方关系',
      question: '经营者仍在做同三件事，哪些条件变化会让结果偏离预期？',
      pages: '59—60、65—72',
      source: '四方关系来自第 70—72 页三张图。社会责任的三个观察角度见第 66—69 页。',
      conditions: [
        '三张图固定经营者的决策与周围四方。第一张给出理想假设，第二张列出可能的偏离，第三张列出治理思路。',
        '社会这一行观察员工权益、社会安全和环境成本。第 47 页把社会责任单列，这些影响要与三组公司决策冲突分别辨认。',
        '治理工具有各自的作用条件，学生可以对照同一行检查它针对哪项偏离。',
      ],
      mount: mountGovernance,
    },
  );
})();
