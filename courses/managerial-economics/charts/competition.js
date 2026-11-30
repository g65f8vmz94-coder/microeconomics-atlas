(() => {
  'use strict';

  const classifications = [
    ['nature', '竞争性质', '行动产生了什么效果，采用了什么手段？', '研发能缩短出杯时间，可从效率判断其建设性。排他协议是否正当还要看具体条款与影响。课件第 18 页把建设性和正当性列为两个角度。'],
    ['object', '竞争对象', '同一笔早餐预算会花到哪里？', '两家现磨咖啡店直接争客。若顾客也会改买便利店的即饮茶，不同行业的经营者就面临间接竞争。'],
    ['structure', '市场格局', '把市场画到校门外，谁还能供给？', '课件第 18 页列完全竞争、垄断性竞争、寡头垄断。第 5 页另讨论单一供给者。先判断消费者愿换哪些产品、愿走多远，再检查长期进入条件。'],
    ['field', '竞争领域', '同一杯咖啡，可以在哪个环节争？', '柜台促销发生在产品市场。改进烘焙工艺在生产领域，提前包销咖啡豆在生产准备领域。后两者都在销售前发生。'],
  ];
  const forces = [
    ['rivalry','现有企业','需求增长变慢，订单从哪里来？','自然增长带来的订单减少，退出成本较高的同行可能转而争夺原有客户。','若品牌差异大、顾客转购很贵，价格压力可能较小。','23、31—32'],
    ['substitutes','替代品','另一种产品也能满足同一需要。','替代程度高、转换便宜且顾客愿意更换时，原产品的提价空间收窄。','工业客户若必须重新认证，即使技术上可替换，短期也可能维持原采购。','24—25'],
    ['entry','潜在进入者','一项基础专利即将到期。','更多企业可以使用该工艺，技术壁垒下降。可租赁设备又能降低初始资本要求。','进入还需要分销渠道和足够的规模，也取决于在位者如何回应。','26—28'],
    ['suppliers','供方','关键投入暂时只能从一家采购。','若中断会使生产停摆，或投入会左右成品质量，供方在价格和交付条件上更有谈判余地。','买方若能找到替代材料、改用另一家或自行生产，约束就会减弱。','29'],
    ['buyers','买方','许多客户合并为少数采购集团。','大客户转走一单会明显影响供方收入，可能争取到价格或售后让步。','关键部件的转换和认证成本高时，买方也难轻易转单。','30'],
  ];
  const methods = [
    ['information','信息','45','定期处理公开资料，并及时识别新变化。','跟踪滤芯报价、新品参数和用户故障反馈。','这些信息有多及时，足以改变采购或设计吗？'],
    ['innovation','技术与创新','46','开发新技术、新产品或更有效的生产和供给方法。','研发低噪电机，再测试能否量产。','新工艺能否稳定地带来有价值的改进？'],
    ['sourcing','筹供','47','在生产之前保障原料与零部件供应，改善采购条件。','和电机厂签长期保供协议。','更低的采购价是否伴随质量、交期或锁定供应商的代价？'],
    ['cost','成本','48—49','降低同类产品的单位成本，为应对五种压力留下空间。','减少滤纸损耗，维持零售价。','省下的投入能持续多久，规模或良率会改变结果吗？'],
    ['quality','质量','50','以可靠性、耐用性、性能、交付等满足买者偏好。','在潮湿环境测故障率，比较新旧控制板。','顾客最在意哪种性能，故障和维护成本如何变化？'],
    ['product','产品','51','开发新品、实质改进产品，或进入新的产品类别。','为净化器设计新风道，或延伸到净水器。','商业化投资需要多少销量才能收回？'],
    ['price','价格','52—53','通过较低的成交价争取销量，效果取决于市场结构与对手反应。','调低同款净化器的零售价。','多卖出的贡献，能否补回原有销量上的让利？'],
    ['promotion','促销与服务','54—55','用广告、销售组织、物流与售后服务争取顾客。','建换芯网点，提供上门服务，并介绍适用机型。','顾客愿意为便利买单吗，网点和推广要花多少？'],
  ];
  const markets = [
    {key:'server98', label:'1998 高端服务器', name:'世界高端服务器', year:1998, page:35,
      names:['IBM','富士通','日立','日本电气','太阳微系统','Amdahl','其他'],
      shares:[36.8,8.6,6.7,6.7,5.6,4.4,31.1],
      revenue:[6.0,1.4,1.1,1.1,0.9,0.7,16.3],
      note:'六家列名企业的收入合计 11.2 十亿美元。“其他”原印 16.3，与其 31.1% 份额不符。若 16.3 为总收入，才可推得其他约 5.1。'},
    {key:'pc98', label:'1998 美国个人电脑', name:'美国个人电脑', year:1998, page:37,
      names:['戴尔','康柏','Gateway','惠普','IBM','其他'], shares:[13.2,16.7,8.4,7.8,8.2,45.7],
      note:'具名企业按当年份额重排后，第四名为 IBM（8.2%）。原表的行序按 1999 年排列。'},
    {key:'pc99', label:'1999 美国个人电脑', name:'美国个人电脑', year:1999, page:37,
      names:['戴尔','康柏','Gateway','惠普','IBM','其他'], shares:[16.5,16.2,8.8,8.3,8.0,42.3],
      note:'列名第四家是惠普（8.3%）。“其他”合计 42.3%，其中各家的份额仍未知。'},
  ];
  const cases = [
    {key:'alcoa',label:'美洲铝业',page:'6—10',events:[
      ['1889—1906','Hall 工艺专利','课件称 Hall 方法专利转让给美洲铝业，1906 年 4 月 2 日保护期届满。'],
      ['1903—1909','Bradley 工艺独占许可','1903 年签约，1909 年 2 月 2 日保护期届满。使用旧法的进入者仍需承担工艺成本差距。'],
      ['第 8—9 页','水电与进口','至少三份水电合同限制对其他炼铝者供电。与外国生产者的协议另有限制进口或价格的条款。'],
      ['1912','协议受到审查','课件记载 5 月起诉，6 月数个协议被禁止履行，并涉及部分矿石交易限制条款。'],
      ['1934—1938','课件所列平均份额','课件称五年平均超过 90%。']],
      note:'第 10 页另印“1992 年约 72%”，与前后年代不协调，年份待核。上述协议和判决按课件历史叙述。'},
    {key:'steel',label:'美国钢铁',page:'11—17',events:[
      ['1872—1900','成本与生产组织','课件列卡内基钢厂每吨钢成本从 56 美元降至 11.5 美元，提到成本会计和一体化生产。'],
      ['1898—1901','订单与合并谈判','课件讲到摩根整合企业、取消订单，再与卡内基协商合并。'],
      ['1901','组建美国钢铁','第 17 页以产量占美国市场销售量的 95% 描述当年规模。']],
      note:'课件没有给出还原这一产销比的原始统计，不能据该数计算合并对价格或效率的影响。'},
    {key:'japan',label:'日本企业与钢铁',page:'58—59',events:[
      ['1950—1980','钢铁产量','从 500 万吨增至 15,000 万吨，末值是初值的 30 倍。'],
      ['1951—1983','技术引进','课件统计 41,972 项、171.81 亿美元，折合平均每项约 40.93 万美元。'],
      ['约 1980 年起','研发重心','课件把约 1980 年作为企业转向自主研发的新阶段，与引进统计的后几年重叠。']],
      note:'技术引进是跨行业统计。钢铁产量是另一个序列，六种降本途径各自的贡献需要分项成本数据。'},
    {key:'paper',label:'家庭用纸市场',page:'60',events:[
      ['1957','宝洁决定进入','通过广告、色彩和花样、折扣、赠券等行动争取家庭用纸顾客。'],
      ['1971 年分品类材料','品类内比较','单张卫生纸宝洁占 16.2%。擦手纸中，斯科特 27.7%、宝洁 13.6%，相差 14.1 个百分点。课件另记载斯科特退出尿布纸。'],
      ['统计年份未注明','家庭用纸总体','宝洁份额达到 25%，斯科特降至 40% 以下。']],
      note:'总体和细分份额的分母不同。“20 年前”的基准年和盈利所需的成本数据在该页均未给出。'},
  ];

  function element(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined) node.textContent = text;
    return node;
  }
  function paragraph(label, value) {
    const p = element('p');
    p.append(element('strong', '', label + '　'), value);
    return p;
  }
  function renderMarket(panel, market) {
    let list = panel.querySelector('.share-bars');
    if (panel.dataset.market !== market.name) {
      const scale = element('div', 'share-scale');
      const ticks = element('span', 'share-ticks');
      ticks.append(...['0%', '25%', '50%'].map(value => element('span', '', value)));
      scale.append(element('span', '', '市场份额'), ticks);
      list = element('ul', 'share-bars');
      list.setAttribute('role', 'list');
      for (const name of market.names) {
        const row = element('li', name === '其他' ? 'share-other' : '');
        const track = element('span', 'share-track');
        track.setAttribute('aria-hidden', 'true');
        track.append(element('span', 'share-fill'));
        row.append(element('span', 'share-name', name === '其他' ? '其他（合计）' : name), track, element('span', 'share-value'));
        list.append(row);
      }
      panel.replaceChildren(element('h4'), scale, list, element('p', 'share-total'), element('p', 'comp-note'));
      if (market.revenue) {
        const detail = element('details', 'fold share-revenue');
        const table = element('table', 'wage-table');
        table.append(element('caption', '', '1998 年收入（十亿美元）'));
        const tbody = table.createTBody();
        market.names.forEach((name, i) => {
          const row = tbody.insertRow();
          const heading = element('th', '', name);
          heading.scope = 'row';
          row.append(heading);
          row.insertCell().textContent = market.revenue[i].toFixed(1) + (i === market.revenue.length-1 ? '（原印）' : '');
        });
        detail.append(element('summary', '', '核对第 35 页收入原列'),table);
        panel.append(detail);
      }
      panel.dataset.market = market.name;
    }
    panel.querySelector('h4').textContent = market.year + ' 年' + market.name + ' · 第 ' + market.page + ' 页';
    market.shares.forEach((share, i) => {
      const row = list.children[i];
      row.querySelector('.share-fill').style.width = (share * 2) + '%';
      row.querySelector('.share-value').textContent = share.toFixed(1) + '%';
    });
    const named = market.shares.slice(0, -1).sort((a,b) => b-a);
    const sum = values => values.reduce((total, n) => total + n, 0).toFixed(1) + '%';
    panel.querySelector('.share-total').textContent = '列名企业前四合计 ' + sum(named.slice(0,4)) + '　全表合计 ' + sum(market.shares);
    panel.querySelector('.comp-note').textContent = market.note;
  }
  function renderCase(panel, item) {
    const list = element('ol', 'comp-timeline');
    for (const [when,title,body] of item.events) {
      const li = element('li');
      li.append(element('span','event-time',when), element('strong','',title), element('p','',body));
      list.append(li);
    }
    panel.replaceChildren(element('h4','',item.label + ' · 第 ' + item.page + ' 页'), list, paragraph('证据边界',item.note));
  }

  function register(id, title, pages, origin, conditions, items, draw) {
    const keys = items.map(item => item.key ?? item[0]);
    window.studyCharts.push({
      id, title, pages, origin, conditions, tabs: keys, source: '《第 4 章 企业竞争》授课课件，页码从封面起算。',
      mount(host, initial, changed) {
        const controls = element('div', 'comp-options');
        controls.setAttribute('role', 'group');
        controls.setAttribute('aria-label', title);
        const panel = element('div', 'comp-detail');
        panel.setAttribute('aria-live', 'polite');
        const buttons = items.map((item, i) => {
          const button = element('button', '', item.label ?? item[1]);
          button.type = 'button';
          button.dataset.tab = keys[i];
          button.addEventListener('click', () => {
            select(keys[i]);
            changed?.(keys[i]);
          });
          controls.append(button);
          return button;
        });
        function select(key) {
          const index = keys.indexOf(key);
          if (index < 0) return;
          buttons.forEach((button, i) => button.setAttribute('aria-pressed', String(i === index)));
          draw(panel, items[index]);
        }
        host.append(controls, panel);
        select(keys.includes(initial) ? initial : keys[0]);
        return select;
      },
    });
  }

  register('class-tabs','换一个角度看竞争','3—5、18','课件分类与咖啡店情境',
    ['四个按钮覆盖课件第 18 页五种分类角度，“竞争性质”包含效果与正当性两个角度。','咖啡店为原创情境，同一行动可以按多个角度分类。'],
    classifications, (panel,[,label,prompt,body]) => panel.replaceChildren(element('h4','',label),element('p','comp-prompt',prompt),element('p','',body)));
  register('force-tabs','五种力量怎样传导','22—32','课件框架与情境推演',
    ['每次选择一种变化，其他条件暂时固定。','企业和顾客的行动用于演示机制，课件没有给这些力量打分。'],
    forces, (panel,[,label,prompt,body,boundary,page]) => panel.replaceChildren(element('h4','',label + ' · 第 ' + page + ' 页'),element('p','comp-prompt',prompt),paragraph('压力怎样传导',body),paragraph('再查一个条件',boundary)));
  register('market-tabs','历史市场份额','35、37','课件原表与复算',
    ['条长使用共同的 0% 至 50% 刻度，数值为课件显示的份额。','服务器为全球口径，个人电脑为美国口径。“其他”汇总多家企业，不能直接当一家计算真实集中度。'],
    markets, renderMarket);
  register('method-tabs','粤风科技的八类竞争手段','44—55','课件框架与原创情境',
    ['固定为虚构的净化器厂，切换企业采取的行动。','同一行动可能属于多个类别。'],
    methods, (panel,[,label,page,definition,example,question]) => panel.replaceChildren(element('h4','',label + '竞争 · 第 ' + page + ' 页'),element('p','',definition),paragraph('粤风科技',example),paragraph('继续追问',question)));
  register('case-tabs','历史案例时间线','6—17、57—60','课件历史案例',
    ['美洲铝业与美国钢铁出自第一节，日本企业、钢铁与家庭用纸出自第四节。','年份、单位和市场范围依课件原页读取。'],
    cases, renderCase);
})();
