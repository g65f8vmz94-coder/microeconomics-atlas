(() => {
  'use strict';

  function number(value) {
    return String(Math.round(value * 100) / 100).replace('-', '−');
  }

  function buttons(root, attribute, value) {
    root.querySelectorAll('[' + attribute + ']').forEach(button => {
      button.setAttribute('aria-pressed', String(button.getAttribute(attribute) === value));
    });
  }

  const people = [
    { name: 'A', value: [20, 4] },
    { name: 'B', value: [12, 12] }
  ];

  function channelMenu(strategy, singlePrice) {
    const outside = { key: 'outside', name: '不订阅', channels: [], price: 0 };
    const first = { key: 'first', name: '频道 1', channels: [0], price: singlePrice };
    const second = { key: 'second', name: '频道 2', channels: [1], price: 12 };
    const bundle = { key: 'bundle', name: '双频道套餐', channels: [0, 1], price: 24 };
    if (strategy === 'pure') return [outside, bundle];
    if (strategy === 'mixed') return [outside, { ...first, price: 20 }, bundle];
    return [outside, first, second, { key: 'both', name: '分买两个频道', channels: [0, 1], price: singlePrice + second.price }];
  }

  function chooseChannel(person, menu, strategy, tie) {
    const alternatives = menu.map(offer => {
      const value = offer.channels.reduce((sum, channel) => sum + person.value[channel], 0);
      return { ...offer, utility: value - offer.price };
    });
    const best = Math.max(...alternatives.map(offer => offer.utility));
    if (best === 0 && tie === 'abstain') return alternatives[0];
    const purchases = alternatives.filter(offer => offer.key !== 'outside' && offer.utility === best);
    if (!purchases.length) return alternatives[0];
    if (strategy === 'mixed' && tie === 'single') return purchases[0];
    return purchases.reduce((chosen, offer) => offer.channels.length > chosen.channels.length ? offer : chosen);
  }

  const menuNames = { separate: '分开订购', pure: '纯捆绑', mixed: '混合捆绑' };

  function channelTotals(strategy, price, tie) {
    const menu = channelMenu(strategy, price);
    const choices = people.map(person => chooseChannel(person, menu, strategy, tie));
    const revenue = choices.reduce((sum, offer) => sum + offer.price, 0);
    const cost = choices.reduce((sum, offer) => sum + 5 * offer.channels.length, 0);
    return { menu, choices, revenue, cost, margin: revenue - cost };
  }

  const channelChart = {
    id: 'channel-bundles', section: '3.2', title: '频道菜单与购买选择',
    question: '同样是 24 元的双频道套餐，A 的一次选择为什么会改变企业所得？',
    pages: '27—31', origin: '课件估值与明示平局假设',
    source: '第 27 页给出估值，第 28—31 页给出频道 1 的候选价、套餐价和供给成本。频道 2 分售价 12 元依据第 27 页估值比较而取。课件第 29 页按定义属于纯捆绑，第 30 页一处写“24 美元”，图中金额按该页收入式统一用元。',
    conditions: [
      '计算一个月，各有一户 A 与 B，每户对每个频道最多订一次。A 对频道 1、2 的月估值分别为 20、4 元，B 为 12、12 元。订两个频道时估值相加，均为 24 元，不订的效用为零。',
      '每个实际供给的频道每户每月成本 5 元，未供给的频道成本为零。两户净贡献为收入减本例频道成本。按第 30—31 页的简化成本口径比较利润。',
      '分售时频道 1 标价 12 或 20 元，频道 2 标价 12 元，也可两个频道都订。纯捆绑只售 24 元的双频道套餐。混合菜单按第 30 页列出频道 1 单订 20 元及套餐 24 元，该页没有给频道 2 单订报价。',
      '购方从可选项中挑最大净效用。默认净效用为零也购买，分售时零剩余的单个频道也订。混合菜单里 A 在单订与套餐相同效用时选单订。另可测试偏好套餐，或净效用等于零就不买。'
    ],
    mount(host) {
      host.innerHTML = `<div class="ps-products ps-channels">
        <fieldset class="ps-group"><legend>选择销售菜单</legend><div class="ps-buttons">
          ${Object.entries(menuNames).map(([id, name]) => `<button type="button" data-menu="${id}" aria-pressed="${id === 'mixed'}">${name}</button>`).join('')}
        </div></fieldset>
        <div class="ps-tools">
          <label><span>同效用时</span><select data-tie>
            <option value="single">零效用也买，A 优先单订</option>
            <option value="bundle">零效用也买，A 优先套餐</option>
            <option value="abstain">最大净效用为零就不买</option>
          </select></label>
          <label data-single-control hidden><span>分售时频道 1 月价</span>
            <select data-single-price><option value="12">每户 12 元</option><option value="20">每户 20 元</option></select>
          </label>
        </div>
        <p class="ps-caption" data-menu-prices></p>
        <div class="ps-buyers" data-buyers></div>
        <output class="ps-result" data-channel-total aria-live="polite"></output>
        <details class="ps-details"><summary>查两户的全部选项与净效用</summary><div data-options></div></details>
        <details class="ps-details"><summary>对照三种菜单的月收入、成本和贡献</summary><div data-menu-table></div></details>
      </div>`;
      const root = host.querySelector('.ps-channels');
      const tie = root.querySelector('[data-tie]');
      const single = root.querySelector('[data-single-price]');
      let strategy = 'mixed';
      function render() {
        const singlePrice = Number(single.value);
        const totals = channelTotals(strategy, singlePrice, tie.value);
        buttons(root, 'data-menu', strategy);
        root.querySelector('[data-single-control]').hidden = strategy !== 'separate';
        root.querySelector('[data-menu-prices]').textContent = '每户月价　' + totals.menu.filter(offer => offer.key !== 'outside')
          .map(offer => offer.name + ' ' + offer.price + ' 元').join(' · ');
        root.querySelector('[data-buyers]').innerHTML = people.map((person, index) => {
          const chosen = totals.choices[index];
          return `<section><h3>${person.name} 类顾客</h3><p>频道估值 ${person.value.join('、')} 元</p>
            <strong>${chosen.name}</strong><p>支付 ${chosen.price} 元 · 净效用 ${number(chosen.utility)} 元</p></section>`;
        }).join('');
        root.querySelector('[data-channel-total]').innerHTML = `月收入 ${totals.revenue} 元，频道成本 ${totals.cost} 元。<br><strong>两户本月净贡献 ${totals.margin} 元</strong>`;
        root.querySelector('[data-options]').innerHTML = `<table class="ps-table"><caption>每户每月的估值减报价，单位为元</caption>
          <thead><tr><th scope="col">选项</th><th scope="col">报价</th><th scope="col">A 净效用</th><th scope="col">B 净效用</th></tr></thead><tbody>
          ${totals.menu.map(offer => {
            const utilities = people.map(person => offer.channels.reduce((sum, ch) => sum + person.value[ch], 0) - offer.price);
            return `<tr><th scope="row">${offer.name}</th><td>${offer.price}</td>${utilities.map(value => `<td>${number(value)}</td>`).join('')}</tr>`;
          }).join('')}</tbody></table>`;
        root.querySelector('[data-menu-table]').innerHTML = `<table class="ps-table"><caption>采用当前平局规则，单位为元/月</caption>
          <thead><tr><th scope="col">菜单</th><th scope="col">收入</th><th scope="col">成本</th><th scope="col">净贡献</th></tr></thead><tbody>
          ${Object.entries(menuNames).map(([id, name]) => {
            const row = channelTotals(id, singlePrice, tie.value);
            const caption = id === 'separate' ? name + '（' + singlePrice + '、12）' : name;
            return `<tr><th scope="row">${caption}</th><td>${row.revenue}</td><td>${row.cost}</td><td>${row.margin}</td></tr>`;
          }).join('')}</tbody></table>`;
      }
      root.querySelectorAll('[data-menu]').forEach(button => button.addEventListener('click', () => { strategy = button.dataset.menu; render(); }));
      tie.addEventListener('change', render);
      single.addEventListener('change', render);
      render();
    }
  };

  const largePrices = [6, 5, 4.5];

  const packChart = {
    id: 'pack-sizes', section: '3.2', title: '相同容量的两只购物篮',
    question: '家里正好需要 1000 毫升，两个小瓶会抢走哪一笔大瓶生意？',
    pages: '34—37', origin: '课件包装例与原创替代报价',
    source: '第 34—35 页讨论产品间的销量影响，立白两种包装为课件假设。第 36 页要求调整规格设计和定价。5 元是由两瓶小装算出的临界价，4.5 元是用于检验的新报价。',
    conditions: [
      '小包装每瓶 500 毫升，标价 2.5 元。大包装每瓶 1000 毫升，课件标价 6 元。两种规格的成本均是每毫升 0.001 元，本案例没有其他费用。',
      '图中固定一户、一次恰需 1000 毫升，品质相同且可连续购买两瓶小装。为比较同量，假设两篮在分装、携带与使用上没有额外差别，顾客选择总支付较低的购物篮。',
      '达到临界价时两篮同价，顾客任选，企业这单的净贡献也相同。真实客群需求量、到店人数及改价后的销量未给出。'
    ],
    mount(host) {
      host.innerHTML = `<div class="ps-products ps-pack">
        <label class="ps-standalone"><span>1000 毫升大瓶报价</span><select data-pack-price>
          <option value="0">6 元 · 课件原价</option><option value="1">5 元 · 两小临界价</option><option value="2">4.5 元 · 原创调价</option>
        </select></label>
        <div class="ps-capacities" aria-label="每个购物篮都是1000毫升">
          <div><strong>两小瓶</strong><div class="ps-cap-line"><span>500 毫升</span><span>500 毫升</span></div></div>
          <div><strong>一大瓶</strong><div class="ps-cap-line ps-cap-single"><span>1000 毫升</span></div></div>
        </div>
        <table class="ps-table ps-pack-table"><caption>一户一次购买 1000 毫升，金额单位为元</caption>
          <thead><tr><th scope="col">比较项</th><th scope="col">两瓶小装</th><th scope="col">一瓶大装</th></tr></thead><tbody data-pack-rows></tbody></table>
        <output class="ps-result" data-pack-result aria-live="polite"></output>
        <details class="ps-details"><summary>查成本与比较边界</summary><p>每个小瓶成本为 500 × 0.001 = 0.50 元，每个大瓶为 1000 × 0.001 = 1 元。两瓶小装的总价为 2 × 2.5 = 5 元，因此 5 元恰是这户顾客的临界大瓶报价。</p>
        <p>这单拿到的收入减按量成本就是本单贡献。企业总利润还取决于家庭户、单身户的数量和实际购买量，以及改价带来的销量变化。</p></details>
      </div>`;
      const root = host.querySelector('.ps-pack');
      const select = root.querySelector('[data-pack-price]');
      function render() {
        const big = largePrices[Number(select.value)];
        const smallBasket = 2 * 2.5, cost = 1000 * .001;
        const rows = [
          ['支付 / 企业收入', smallBasket, big],
          ['供给成本', cost, cost],
          ['本单净贡献', smallBasket-cost, big-cost],
          ['每 100 毫升售价', smallBasket/10, big/10]
        ];
        root.querySelector('[data-pack-rows]').innerHTML = rows.map(([label, small, large]) =>
          `<tr><th scope="row">${label}</th><td>${small.toFixed(2)}</td><td>${large.toFixed(2)}</td></tr>`).join('');
        const choice = big === smallBasket ? '两篮同价，任选一篮' : big < smallBasket ? '一瓶大装更便宜' : '两瓶小装更便宜';
        root.querySelector('[data-pack-result]').innerHTML = `${choice}。<br><strong>这户实际购买给企业贡献 ${number(Math.min(smallBasket,big)-cost)} 元。</strong>`;
      }
      select.addEventListener('change', render);
      render();
    }
  };

  function jointBatch(x, unitsA, disposal) {
    const producedA = unitsA * x, producedB = x;
    const soldA = disposal ? Math.min(producedA, 9) : producedA;
    const soldB = producedB;
    const priceA = 9 - soldA / 2, priceB = 16 - soldB;
    const marginalA = 9 - soldA, marginalB = 16 - 2 * soldB;
    const effectiveA = disposal && producedA >= 9 ? 0 : marginalA;
    const batchMR = unitsA * effectiveA + marginalB;
    const revenueA = soldA * priceA, revenueB = soldB * priceB;
    const cost = 4 * x;
    return { x, producedA, producedB, soldA, soldB, priceA, priceB, marginalA, marginalB, effectiveA, batchMR, revenueA, revenueB, cost, profit: revenueA + revenueB - cost };
  }

  function profitPlot(unitsA, disposal, current, best) {
    const xs = x => 38 + 272 * x / 8;
    const ys = y => 116 - y * 94 / 80;
    const points = Array.from({ length: 129 }, (_,i) => {
      const x = i / 16;
      return number(xs(x)) + ',' + number(ys(jointBatch(x, unitsA, disposal).profit));
    }).join(' ');
    return `<svg class="ps-plot" viewBox="0 0 324 158" role="img" aria-label="横轴标准批量从0到8，纵轴利润元从0到80。当前${current.x}批利润${number(current.profit)}元，最高点${best.x}批、${number(best.profit)}元。">
      <text x="6" y="14">利润（元）</text>
      ${[0,40,80].map(y => `<path class="ps-gridline" d="M38 ${ys(y)}H310"/><text x="30" y="${ys(y)+4}" text-anchor="end">${y}</text>`).join('')}
      <path class="ps-axisline" d="M38 22V116H310"/>
      ${[0,4,8].map(x => `<text x="${xs(x)}" y="135" text-anchor="middle">${x}</text>`).join('')}
      <text x="172" y="154" text-anchor="middle">标准批量</text>
      <polyline class="ps-profit-line" points="${points}"/>
      <circle class="ps-max" cx="${xs(best.x)}" cy="${ys(best.profit)}" r="5.5"/>
      <line class="ps-guide" x1="${xs(current.x)}" x2="${xs(current.x)}" y1="116" y2="${ys(current.profit)}"/>
      <circle class="ps-now" cx="${xs(current.x)}" cy="${ys(current.profit)}" r="3.2"/>
    </svg>`;
  }

  const jointChart = {
    id: 'joint-output', section: '3.2', title: '每批联产的边际收益',
    question: '按固定比例扩大联产规模，两种产品的边际收益怎样合计？',
    pages: '38', origin: '课件定性原理与原创数量模型',
    source: '第 38 页要求按固定产出比例分析联合生产。两份复习笔记补充了边际收益加总的思路。这里的产出比例、需求、成本、处置规则及所有数值均为原创教学设定。',
    conditions: [
      '标准批量 x 可连续调整，范围为 0 至 8。图中按整批刻度选取观察点。每批固定得到 a 件 A 与 1 件 B，a 可取 2 或 1，分别表示两种假设的生产技术。',
      '两个独立产品市场分别定价。A、B 的实际销量为 sA、sB 件，价格为 PA = 9 − sA/2、PB = 16 − sB，单位为元/件。联合生产成本为 4x 元，每多一个标准批量的边际成本为 4 元。',
      '全部售出时，每件产出都进入本期市场。可自由处置时，可按零成本放弃销售，无库存价值，销售数量限于本批产出。A 的收入在销量 9 件时最高，B 在 8 件时最高。',
      '先把各产品每件的边际收益乘上每批产出件数，再相加对比每批边际成本。可自由处置且供给超过收入最高对应销量时，多出的该产品给联合生产带来的有效边际收益为零。'
    ],
    mount(host) {
      host.innerHTML = `<div class="ps-products ps-joint">
        <div class="ps-tools">
          <label><span>每标准批的固定产出</span><select data-ratio><option value="2">2 件 A ＋ 1 件 B</option><option value="1">1 件 A ＋ 1 件 B</option></select></label>
          <label><span>产出与销售</span><select data-disposal><option value="all">本期必须全部售出</option><option value="free">可无成本处置多余产出</option></select></label>
        </div>
        <label class="ps-range"><span>考察的标准批量 <output data-output-value>5</output></span><input aria-label="考察的标准批量" data-batches type="range" min="0" max="8" step="1" value="5"></label>
        <div class="ps-joint-plot" data-plot></div>
        <p class="ps-caption">实心点为当前批量，空心圈为该条件下的最高利润点。</p>
        <output class="ps-result" data-joint-result aria-live="polite"></output>
        <table class="ps-table"><caption>当前批量的产品账</caption><thead><tr><th scope="col">项目</th><th scope="col">A</th><th scope="col">B</th></tr></thead><tbody data-joint-rows></tbody></table>
        <details class="ps-details"><summary>查公式与全部整批观察点</summary><div class="ps-equations">
          <math display="block" aria-label="A的需求价格等于9减去实际销量的一半，B的需求价格等于16减去实际销量"><mrow><msub><mi>P</mi><mi>A</mi></msub><mo>=</mo><mn>9</mn><mo>−</mo><mfrac><msub><mi>s</mi><mi>A</mi></msub><mn>2</mn></mfrac><mo>,</mo><mspace width="0.5em"/><msub><mi>P</mi><mi>B</mi></msub><mo>=</mo><mn>16</mn><mo>−</mo><msub><mi>s</mi><mi>B</mi></msub></mrow></math>
          <p>当销售数量随产量增加时，每多卖一件的边际收益为 MR<sub>A</sub> = 9 − s<sub>A</sub>、MR<sub>B</sub> = 16 − 2s<sub>B</sub>。每标准批的联合边际收益为 a × 有效 MR<sub>A</sub> + 1 × 有效 MR<sub>B</sub>。当两种销量都受产出约束且 a = 1，才可直接把两项每件边际收益相加。</p>
          <p>本例利润等于各产品的销售收入之和减去联合成本。连续模型在各段求边际收益等于 4 的候选点，并检查两端和处置规则改变的拐点。下表按整数批量验算。</p>
        </div><table class="ps-table"><caption>每列金额为元</caption><thead><tr><th scope="col">批量</th><th scope="col">A 收入</th><th scope="col">B 收入</th><th scope="col">总成本</th><th scope="col">利润</th></tr></thead><tbody data-checks></tbody></table></details>
      </div>`;
      const root = host.querySelector('.ps-joint');
      const ratio = root.querySelector('[data-ratio]');
      const disposal = root.querySelector('[data-disposal]');
      const batches = root.querySelector('[data-batches]');
      function render() {
        const a = Number(ratio.value), free = disposal.value === 'free';
        const values = jointBatch(Number(batches.value), a, free);
        const fullOptimum = (a*9 + 16 - 4)/(a*a + 2);
        const optimum = free && a*fullOptimum > 9 ? (16-4)/2 : fullOptimum;
        const best = jointBatch(optimum, a, free);
        root.querySelector('[data-output-value]').textContent = number(values.x) + ' 批';
        root.querySelector('[data-plot]').innerHTML = profitPlot(a, free, values, best);
        root.querySelector('[data-joint-result]').innerHTML = `当前每标准批边际收益 ${a} × (${number(values.effectiveA)}) + 1 × (${number(values.marginalB)}) = <strong>${number(values.batchMR)} 元</strong>，边际成本 4 元。<br>当前利润 ${number(values.profit)} 元。<strong>最高利润 ${number(best.profit)} 元，对应 ${number(best.x)} 批。</strong>`;
        const rows = [
          ['生产数量（件）', values.producedA, values.producedB], ['实际销售（件）', values.soldA, values.soldB],
          ['处置数量（件）', values.producedA-values.soldA, values.producedB-values.soldB], ['需求价格（元/件）', values.priceA, values.priceB],
          ['销售收入（元）', values.revenueA, values.revenueB], ['每件有效边际收益（元）', values.effectiveA, values.marginalB]
        ];
        root.querySelector('[data-joint-rows]').innerHTML = rows.map(([label,left,right]) => `<tr><th scope="row">${label}</th><td>${number(left)}</td><td>${number(right)}</td></tr>`).join('');
        root.querySelector('[data-checks]').innerHTML = Array.from({length:9}, (_,x) => {
          const v = jointBatch(x,a,free);
          return `<tr${x === values.x ? ' class="ps-selected-row"' : ''}><th scope="row">${x}</th><td>${number(v.revenueA)}</td><td>${number(v.revenueB)}</td><td>${number(v.cost)}</td><td>${number(v.profit)}</td></tr>`;
        }).join('');
      }
      ratio.addEventListener('change', render);
      disposal.addEventListener('change', render);
      batches.addEventListener('input', render);
      render();
    }
  };

  window.studyCharts.push(channelChart, packChart, jointChart);
})();
