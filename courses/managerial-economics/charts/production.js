(() => {
  'use strict';

  const chartList = window.studyCharts;
  const format = number => String(Number(number.toFixed(2)));
  const formula = (label, inside) =>
    '<math xmlns="http://www.w3.org/1998/Math/MathML" aria-label="' + label + '">' + inside + '</math>';
  const squared = '<msup><mi>X</mi><mn>2</mn></msup>';
  const wheatFormula = formula('Q 等于十二 X 减 X 平方',
    '<mi>Q</mi><mo>=</mo><mn>12</mn><mi>X</mi><mo>−</mo>' + squared);
  const mpFormula = formula('边际产量等于十二减二 X',
    '<mfrac><mrow><mi>d</mi><mi>Q</mi></mrow><mrow><mi>d</mi><mi>X</mi></mrow></mfrac><mo>=</mo><mn>12</mn><mo>−</mo><mn>2</mn><mi>X</mi>');
  const wheat = x => 12 * x - x * x;
  const marginal = x => 12 - 2 * x;
  const steps = (from, to, n, fn) => Array.from({ length: n + 1 }, (_, index) => {
    const x = from + (to - from) * index / n;
    return [x, fn(x)];
  });

  function choice(label, name, entries) {
    const options = entries.map(([value, text]) => '<option value="' + value + '">' + text + '</option>').join('');
    return '<label class="pr-choice"><span>' + label + '</span><select name="' + name + '">' + options + '</select></label>';
  }

  function table(caption, columns, rows) {
    const heads = columns.map(name => '<th scope="col">' + name + '</th>').join('');
    const content = rows.map(row => '<tr><th scope="row">' + row[0] + '</th>' +
      row.slice(1).map(value => '<td>' + value + '</td>').join('') + '</tr>').join('');
    return '<table class="pr-table"><caption>' + caption + '</caption><thead><tr>' + heads +
      '</tr></thead><tbody>' + content + '</tbody></table>';
  }

  function chart({ xMax, yMax, xTicks, yTicks, xLabel, yLabel, lines, points, title }) {
    const left = 34, right = 298, top = 25, bottom = 154;
    const xPos = x => (left + x * (right - left) / xMax).toFixed(2);
    const yPos = y => (bottom - y * (bottom - top) / yMax).toFixed(2);
    const grid = yTicks.map(y => '<line class="pr-grid" x1="' + left + '" x2="' + right + '" y1="' + yPos(y) +
      '" y2="' + yPos(y) + '"/><text x="' + (left - 6) + '" y="' + (+yPos(y) + 4) + '" text-anchor="end">' +
      format(y) + '</text>').join('');
    const ticks = xTicks.map(x => '<line class="pr-axis" x1="' + xPos(x) + '" x2="' + xPos(x) + '" y1="' + bottom +
      '" y2="' + (bottom + 4) + '"/><text x="' + xPos(x) + '" y="' + (bottom + 18) + '" text-anchor="middle">' +
      format(x) + '</text>').join('');
    const series = lines.map(line => '<polyline class="pr-line pr-' + line.style + '" points="' +
      line.coords.map(([x, y]) => xPos(x) + ',' + yPos(y)).join(' ') + '"/>').join('');
    const marks = points.map(point => {
      const cx = Number(xPos(point.x)), cy = Number(yPos(point.y));
      if (point.limit) {
        return '<circle class="pr-limit" cx="' + cx + '" cy="' + cy + '" r="6.2"/>';
      }
      const alignEnd = point.x > xMax * .9;
      const label = point.label ? '<text class="pr-point-label" text-anchor="' + (alignEnd ? 'end' : 'start') +
        '" x="' + (cx + (alignEnd ? -7 : 7)) + '" y="' + (cy - 6) + '">' + point.label + '</text>' : '';
      return '<circle class="pr-mark' + (point.active ? ' pr-mark-active' : '') + '" cx="' + cx +
        '" cy="' + cy + '" r="' + (point.active ? 4.8 : 3) + '"/>' + label;
    }).join('');
    return '<svg class="pr-chart" role="img" aria-label="' + title + '" viewBox="0 0 320 196">' +
      '<text class="pr-axis-label" x="4" y="15">' + yLabel + '</text>' + grid +
      '<path class="pr-axis" d="M' + left + ' ' + top + 'V' + bottom + 'H' + right + '"/>' + ticks +
      '<text class="pr-axis-label" x="' + right + '" y="191" text-anchor="end">' + xLabel +
      '</text>' + series + marks + '</svg>';
  }

  function key(items) {
    return '<ul class="pr-key">' + items.map(([style, text]) =>
      '<li><i class="pr-key-' + style + '" aria-hidden="true"></i>' + text + '</li>').join('') + '</ul>';
  }

  function wheatOutput(host) {
    host.innerHTML = '<div class="pr-block"><p class="pr-equation">' + wheatFormula + '</p>' +
      '<div class="controls pr-control"><label for="wheat-labor">劳动投入 X · <output data-labor for="wheat-labor"></output></label>' +
      '<div class="pr-range"><button type="button" aria-label="减少一工时" data-shift="-1">−</button>' +
      '<input id="wheat-labor" type="range" min="0" max="5" step="1" value="2">' +
      '<button type="button" aria-label="增加一工时" data-shift="1">＋</button></div></div>' +
      '<div data-plot></div>' + key([['main', '总产量曲线'], ['ray', '从原点到当前点的连线'], ['tangent', '当前点的切线']]) +
      '<div class="result pr-readout" data-result aria-live="polite"></div>' +
      '<details class="pr-slopes"><summary>对读平均产量和边际产量两条曲线</summary><div data-slopes></div>' +
      key([['main','平均产量 AP'],['tangent','边际产量 MP']]) +
      '<p>横轴仍是工时，纵轴改为每工时的产量。零工时处的空心圈表示 AP 的右极限为 12，该点的 AP 未定义。MP 可读右导数。</p></details>' +
      '<details><summary>核对全部取点与导数</summary><div data-table></div><p>' + mpFormula + '。产量按单位计，平均与边际产量按单位／工时计。</p></details></div>';
    const slider = host.querySelector('input');
    const buttons = [...host.querySelectorAll('[data-shift]')];
    host.querySelector('[data-table]').innerHTML = table('原创函数算出的整数工时取点', ['工时 X', '总产量 TP', '平均 AP', '边际 MP'],
      [0,1,2,3,4,5].map(x => [x, wheat(x), x === 0 ? '未定义' : wheat(x) / x, marginal(x)]));
    function update() {
      const x = Number(slider.value), q = wheat(x), mp = marginal(x);
      slider.setAttribute('aria-valuetext', x + ' 工时');
      host.querySelector('[data-labor]').textContent = x + ' 工时';
      buttons[0].disabled = x === 0;
      buttons[1].disabled = x === 5;
      const lines = [{ style: 'main', coords: steps(0, 5, 60, wheat) }];
      if (x > 0) lines.push({ style: 'ray', coords: [[0,0], [x,q]] });
      const tangent = u => q + mp * (u - x);
      lines.push({ style: 'tangent', coords: steps(Math.max(0,x-1.35),Math.min(5,x+1.35),1,tangent) });
      host.querySelector('[data-plot]').innerHTML = chart({ xMax: 5, yMax: 40, xTicks: [0,1,2,3,4,5], yTicks: [0,10,20,30,40],
        xLabel: '劳动投入 X（工时）', yLabel: '总产量 Q（单位）', lines, points: [{x,y:q,active:true,label:'C'}],
        title: x + ' 工时下的总产量为 ' + q + '，绿色曲线与当前点切线、原点连线共用坐标。' });
      const slopePoints = [{x: 0, y: marginal(0), limit: true}, {x, y: mp, active: true}];
      if (x > 0) slopePoints.push({x, y: q / x, active: false});
      host.querySelector('[data-slopes]').innerHTML = chart({
        xMax: 5, yMax: 14, xTicks: [0,1,2,3,4,5], yTicks: [0,4,8,12],
        xLabel: '劳动投入 X（工时）', yLabel: '产量单位／工时',
        lines: [
          {style: 'main', coords: [[0, marginal(0)], [5, wheat(5) / 5]]},
          {style: 'tangent', coords: [[0, marginal(0)], [5, marginal(5)]]}
        ],
        points: slopePoints, title: x === 0 ? '零工时的平均产量未定义，边际产量的右导数为 12。' :
          '同一工时下，平均产量为 ' + (q/x) + '，边际产量为 ' + mp + '。'
      });
      const average = x === 0 ? '未定义（分母为零，右极限为 12）' : q + ' ÷ ' + x + ' = ' + format(q / x);
      const previous = x === 0 ? '起点没有前一工时可供比较。' :
        '由 ' + (x-1) + ' 到 ' + x + ' 工时，总产量实际增加 ' + q + ' − ' + wheat(x-1) + ' = ' + (q-wheat(x-1)) + ' 单位。';
      host.querySelector('[data-result]').innerHTML = '<strong>' + x + ' 工时 · 总产量 ' + q + ' 单位</strong><p>平均产量 AP 为 ' + average +
        '。当前点' + (x === 0 ? '的右侧' : x === 5 ? '的左侧' : '的') + '边际产量 MP 为 ' + mp + ' 单位／工时。</p><p>' + previous + '</p>';
    }
    slider.addEventListener('input', update);
    buttons.forEach(button => button.addEventListener('click', () => {
      slider.value = String(Number(slider.value) + Number(button.dataset.shift));
      update();
    }));
    update();
  }

  const technologies = {
    linear: {
      name: '完全替代', math: formula('Q 等于 X 与 Y 之和除以二','<mi>Q</mi><mo>=</mo><mfrac><mrow><mi>X</mi><mo>+</mo><mi>Y</mi></mrow><mn>2</mn></mfrac>'),
      curve: [[0,8],[8,0]], a: [2,6], b: [6,2], q: (x,y) => (x+y)/2,
      notes: ['每增加一单位 X，可以少用一单位 Y。','中点仍在等产量线上，线段上的每一种组合产量都为 4。','直线斜率不变，替代比例始终为一比一。'],
    },
    fixed: {
      name: '固定比例', math: formula('Q 等于 X 和 Y 的较小值','<mi>Q</mi><mo>=</mo><mi mathvariant="normal">min</mi><mo>(</mo><mi>X</mi><mo>,</mo><mi>Y</mi><mo>)</mo>'),
      curve: [[4,9],[4,4],[9,4]], a: [4,8], b: [8,4], q: Math.min,
      notes: ['X 只有 4，增加已有余量的 Y 无法多产出。','两种投入各有 6，能配成 6 对。同产量线的拐点 (4, 4) 只需要各 4 单位。','Y 只有 4，增加已有余量的 X 无法多产出。'],
    },
    cobb: {
      name: '柯布—道格拉斯', math: formula('Q 等于 XY 的平方根','<mi>Q</mi><mo>=</mo><msqrt><mi>X</mi><mi>Y</mi></msqrt>'),
      curve: steps(16/9,9,100,x=>16/x), a: [2,8], b: [8,2], q: (x,y) => Math.sqrt(x*y),
      notes: ['保持 Q = 4，此处每增加微量 X 可减少的 Y 与该微量的比值为 Y/X = 4。','A、B 各取一半得到 (5, 5)，产出 5。中点在 Q = 4 的曲线上方。','保持 Q = 4，此处的替代率绝对值降到 Y/X = 0.25。'],
    },
  };

  function isoquant(host) {
    host.innerHTML = '<div class="pr-block"><div class="controls pr-selects">' + choice('选择技术','technology',Object.entries(technologies).map(([id,t])=>[id,t.name])) +
      choice('查看投入组合','position', [['0','端点 A'],['1','A、B 的中点 C'],['2','端点 B']]) + '</div><div data-equation class="pr-equation"></div>' +
      '<div data-plot></div>' + key([['main','产量为 4 的组合'],['ray','连接 A 与 B 的线段']]) +
      '<div class="result pr-readout" data-result aria-live="polite"></div>' +
      '<details><summary>查看 A、中点、B 的数值</summary><div data-table></div></details></div>';
    const tech = host.querySelector('[name="technology"]'), position = host.querySelector('[name="position"]');
    function update() {
      const model = technologies[tech.value];
      const mid = model.a.map((v,i)=>(v+model.b[i])/2);
      const points = [model.a,mid,model.b];
      const names = ['端点 A','中点 C','端点 B'];
      const selected = Number(position.value);
      const [x,y] = points[selected];
      host.querySelector('[data-equation]').innerHTML = model.math;
      host.querySelector('[data-plot]').innerHTML = chart({ xMax:9, yMax:9, xTicks:[0,2,4,6,8], yTicks:[0,2,4,6,8], xLabel:'投入 X（单位）', yLabel:'投入 Y（单位）',
        lines:[{style:'main',coords:model.curve},{style:'ray',coords:[model.a,model.b]}],
        points:points.map(([px,py],i)=>({x:px,y:py,active:i===selected,label:['A','C','B'][i]})), title:model.name+'技术的等产量线。当前选中'+names[selected]+'，X 为 '+x+'、Y 为 '+y });
      host.querySelector('[data-result]').innerHTML = '<strong>' + names[selected] + '（' + x + '，' + y + '）· 产量 ' + format(model.q(x,y)) + '</strong><p>' + model.notes[selected] + '</p>';
      host.querySelector('[data-table]').innerHTML = table('同一技术下比较三个组合', ['组合','投入 X','投入 Y','产量 Q'],
        points.map(([xVal,yVal],i)=>[names[i],xVal,yVal,format(model.q(xVal,yVal))]));
    }
    tech.value = 'cobb';
    tech.addEventListener('change',update);
    position.addEventListener('change',update);
    update();
  }

  function profitInput(host) {
    host.innerHTML = '<div class="pr-block"><p class="pr-equation">' +
      formula('利润等于二乘以产量，减去工资乘以劳动投入，再减固定成本十元','<mi>π</mi><mo>=</mo><mn>2</mn><mi>Q</mi><mo>−</mo><msub><mi>W</mi><mi>X</mi></msub><mi>X</mi><mo>−</mo><mn>10</mn>') +
      '</p><div class="controls">' + choice('每工时工资（元）','wage',[['2','2 元'],['12','12 元'],['26','26 元']]) +
      '</div><div data-plot></div>' + key([['main','边际产值 P × MP'],['tangent','工资']]) +
      '<div class="result pr-readout" data-result aria-live="polite"></div>' +
      '<details><summary>对比候选投入量及两端利润</summary><div data-table></div></details></div>';
    const select = host.querySelector('select');
    select.value = '12';
    function update() {
      const wage = Number(select.value);
      const x = Math.max(0,Math.min(5,(24-wage)/4));
      const revenue = u => 2*wheat(u);
      const profit = u => revenue(u)-wage*u-10;
      const gross = u => 2*marginal(u);
      const explanation = x === 0 ? '第一工时起的边际产值已低于工资。选择零工时，仍有 10 元不可避免的固定成本。' :
        x === 5 ? '到 5 工时，边际产值仍高于工资。产能上限使投入停在右端。' :
        '两线相交。再往右，额外一工时的边际产值低于工资，利润开始下降。';
      host.querySelector('[data-plot]').innerHTML = chart({xMax:5,yMax:28,xTicks:[0,1,2,3,4,5],yTicks:[0,8,16,24,28],xLabel:'劳动投入 X（工时）',yLabel:'元／工时',
        lines:[{style:'main',coords:[[0,gross(0)],[5,gross(5)]]},{style:'tangent',coords:[[0,wage],[5,wage]]}],
        points:[{x,y:gross(x),active:true}],title:'工资为 '+wage+' 元时，最优劳动投入为 '+x+' 工时。'});
      host.querySelector('[data-result]').innerHTML = '<strong>最优投入 ' + x + ' 工时 · 利润 ' + format(profit(x)) +
        ' 元</strong><p>' + explanation + '</p><p>销售收入 ' + format(revenue(x)) + ' − 工资支出 ' + format(wage*x) + ' − 固定成本 10 = ' + format(profit(x)) + ' 元。</p>';
      host.querySelector('[data-table]').innerHTML=table('可行区间端点与内部候选', ['X（工时）','收入（元）','总成本（元）','利润（元）'],
        [...new Set([0,x,5])].map(u=>[u,format(revenue(u)),format(wage*u+10),format(profit(u))]));
    }
    select.addEventListener('change',update);
    update();
  }

  function businessGoals(host) {
    host.innerHTML = '<div class="pr-block"><div class="controls pr-selects">' + choice('比较口径','lens', [
      ['time','取得时间'],['collection','收现情况'],['capital','投入资本'],['present','另设现金流折现']
    ]) + '<div data-discount hidden>' + choice('年贴现率','discount',[['0','0%'],['0.05','5%'],['0.1','10%']]) +
      '</div></div><div data-snapshot></div><div class="result pr-readout" data-result aria-live="polite"></div></div>';
    const lens=host.querySelector('[name="lens"]'), discount=host.querySelector('[name="discount"]');
    discount.value = '0.1';
    function update() {
      const useDiscount=lens.value==='present';
      host.querySelector('[data-discount]').hidden=!useDiscount;
      let rows, headers, note;
      if (lens.value === 'time') {
        headers=['企业','利润（万元）','取得时间']; rows=[['A',100,'今年'],['B',100,'去年']];
        note='第 34 页只给出取得利润的年份。若要折算为同一时点的金额，还需知道实际现金流日期、金额和贴现率。';
      } else if (lens.value === 'collection') {
        headers=['企业','利润（万元）','课件给的条件']; rows=[['A',100,'已全部收现'],['B',100,'全部为应收账款']];
        note='A 已经回款。比较 B 的现金价值，还需确认回款概率与时间。应收账款仍可能收回。';
      } else if (lens.value === 'capital') {
        headers=['企业','投入资本（万元）','利润 ÷ 投入资本']; rows=[['A',100,'100 ÷ 100 = 100%'],['B',500,'100 ÷ 500 = 20%']];
        note='按相同金额的利润比较投入效率。这个比率单独不能给出两家企业的总价值。';
      } else {
        const rate=Number(discount.value);
        headers=['假设收款','年末净现金流（万元）','今天等值（万元）']; rows=[['一年后',100,format(100/(1+rate))],['两年后',100,format(100/(1+rate)**2)]];
        note='原创对照把估值日设为今天，两种情形均只收一次 100 万元，风险相同。现值等于该笔净现金流除以 (1 + i) 的 t 次方，其中 t 是距今的年数。';
      }
      host.querySelector('[data-snapshot]').innerHTML=table(useDiscount?'原创设定 · 同一估值日':'课件第 34 页 · 例 1.1',headers,rows);
      host.querySelector('[data-result]').innerHTML='<p>'+note+'</p>'+(useDiscount?formula('一笔未来现金流的现值等于现金流除以一加贴现率的期数次方','<mi>PV</mi><mo>=</mo><mfrac><msub><mi>CF</mi><mi>t</mi></msub><msup><mrow><mo>(</mo><mn>1</mn><mo>+</mo><mi>i</mi><mo>)</mo></mrow><mi>t</mi></msup></mfrac>'):'');
    }
    lens.addEventListener('change',update);
    discount.addEventListener('change',update);
    update();
  }

  chartList.push(
    {id:'wheat-output', origin: '原创小麦数例',section:'1.2',title:'小麦的总产量、平均产量与边际产量',question:'增加劳动时，原点连线和当前点切线各读出什么？',pages:'23—26',
      source:'第 25—26 页提供未标数值的农场曲线。函数、工时范围和产量单位为原创演示，表中数值由该函数计算。',
      conditions:['技术、土地、种子和化肥数量固定，只有劳动投入 X 改变。','原创连续函数 Q = 12X − X²，只取 0 至 5 工时。按钮以一工时移动，图中 MP 用连续导数计算。'],mount:wheatOutput},
    {id:'isoquant', origin: '原创生产函数',section:'1.2',title:'同一产量的三种投入组合图',question:'A、B 都能生产四单位，把两组投入各取一半会怎样？',pages:'27—30',
      source:'第 27—30 页给出等产量线及 A、B、中点示意。各函数、坐标、目标产量 4 和单位均为原创数例。',
      conditions:['X 和 Y 都是非负投入，横、纵轴在三种技术间保持一致。每次固定一种技术比较。','实线始终表示 Q = 4。A 与 B 各取一半即逐坐标平均。切换技术时重选该技术下 Q = 4 的 A、B。'],mount:isoquant},
    {id:'profit-input', origin: '原创价格与成本',section:'1.2',title:'工资变动下的短期最优投入',question:'边际产值和工资相等的点落在可行范围外时，企业应选多少工时？',pages:'31',
      source:'第 31 页给出完全竞争下的短期利润条件。生产函数、价格、工资、容量及固定成本为原创设定，利润按元计算。',
      conditions:['沿用 Q = 12X − X²，X 可连续取 0 至 5 工时。企业接受产品与投入的市场价格。','一单位产品卖 2 元，本期固定投入的成本为 10 元，零工时也发生。只改变工资，观察可行范围内的最大利润。'],mount:profitInput},
    {id:'business-goals', origin: '课件例 1.1 和原创折现算例',section:'1.2',title:'同是百万元利润，比较条件怎样变',question:'两家都报告百万元利润，还要从哪几个角度比较？',pages:'32—39',
      source:'今年／去年、现金／应收、两家各获利 100 万元、分别投入 100 或 500 万元来自第 34 页例 1.1。另设的单笔现金流时间线和利率仅用于演算第 37 页现值关系。',
      conditions:['课件例 1.1 为三个比较角度；资本效率按所给利润除以投入资本单独核算。','另设折现时，从同一估值日起计年，按年复利。两种假设各只收到一笔现金，不把会计利润直接当现金流。'],mount:businessGoals}
  );
})();
