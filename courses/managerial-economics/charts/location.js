(() => {
  'use strict';

  const routeLength = 100;
  const rawTonnes = 2;
  const rawRate = 1;
  const batches = [
    { label: '失重', productTonnes: 1 },
    { label: '等重', productTonnes: 2 },
    { label: '增重', productTonnes: 3 }
  ];

  function freightAt(position, productTonnes, productRate) {
    const rawCost = rawTonnes * rawRate * position;
    const productCost = productTonnes * productRate * (routeLength - position);
    return { rawCost, productCost, total: rawCost + productCost };
  }

  const freight = {
    id: 'freight-location', origin: '原创运费算例',
    section: '2',
    title: '两段运费与厂址',
    question: '沿同一条路移动工厂，哪一端能省下更多运费？',
    pages: '4、9',
    source: '课件第 4 页给出失重、增重的选址倾向，第 9 页比较原料集运和产品分配的总运费。图中重量、距离和费率均为原创算例设定。',
    conditions: [
      '一批货，一个外运原料来源，一个市场。两端相距 100 公里，工厂可选在连线上任一点。横向距离从原料地起算。',
      '每批从原料地发运 2 吨。失重、等重、增重时分别有 1、2、3 吨成品运往市场。增重例中的补充物料就在厂址取得，其费用在各候选地点相同。',
      '原料费率固定为每吨每公里 1 元。成品费率默认相同，可改为每吨每公里 3 元。两段运费均按重量 × 距离 × 本段费率计算。',
      '各地的需求、收入和其他成本按相同处理。这里比较每批运输开支，装卸等固定费用不随厂址改变。'
    ],
    mount(host) {
      host.innerHTML = `
        <div class="loc-freight">
          <fieldset class="loc-scenarios">
            <legend>本批加工后运出多少成品？</legend>
            <div class="loc-buttons" role="group" aria-label="选择成品重量">
              ${batches.map((batch, index) => `<button type="button" data-loc-batch="${index}" aria-pressed="${index === 0}"><span>${batch.label}</span> <span>${batch.productTonnes} 吨</span></button>`).join('')}
            </div>
          </fieldset>
          <div class="loc-route">
            <label class="loc-route-title">
              <span>厂址距原料地 <output data-loc="position">50 公里</output></span>
              <span class="loc-track" aria-hidden="true"><span class="loc-track-raw"></span><i>厂</i></span>
              <input type="range" min="0" max="100" step="1" value="50" aria-label="厂址距原料地的公里数">
            </label>
            <div class="loc-ends"><span>原料地 · 0 公里</span><span>市场 · 100 公里</span></div>
            <p class="loc-live-bill">此处每批运费 <strong data-loc="route-cost"></strong></p>
            <div class="loc-presets" role="group" aria-label="厂址快捷位置">
              <button type="button" data-loc-x="0">原料地</button>
              <button type="button" data-loc-x="50">中点</button>
              <button type="button" data-loc-x="100">市场</button>
            </div>
          </div>
          <label class="loc-rate"><span>成品运价</span>
            <select aria-label="成品运价"><option value="1">每吨每公里 1 元</option><option value="3">每吨每公里 3 元</option></select>
          </label>
          <p class="loc-fixed">原料每批 2 吨，运价为每吨每公里 1 元。</p>
          <dl class="loc-bill">
            <div><dt><i class="loc-swatch loc-raw" aria-hidden="true"></i>原料进厂</dt><dd><span data-loc="raw-equation"></span><strong data-loc="raw-cost"></strong></dd></div>
            <div><dt><i class="loc-swatch loc-product" aria-hidden="true"></i>成品到市场</dt><dd><span data-loc="product-equation"></span><strong data-loc="product-cost"></strong></dd></div>
          </dl>
          <div class="loc-summary" aria-live="polite" aria-atomic="true">
            <p>本批运费合计 <strong data-loc="total"></strong></p>
            <p data-loc="minimum"></p>
          </div>
          <details class="loc-check"><summary>查看两端与每移动一公里的计算</summary>
            <div><p data-loc="endpoints"></p><p data-loc="change"></p>
              <math display="block" aria-label="总运费等于原料重量乘原料费率乘原料路程，加成品重量乘成品费率乘成品路程">
                <mrow><mi>T</mi><mo>(</mo><mi>x</mi><mo>)</mo><mo>=</mo>
                <msub><mi>w</mi><mi>r</mi></msub><msub><mi>c</mi><mi>r</mi></msub><mi>x</mi>
                <mo>+</mo><msub><mi>w</mi><mi>p</mi></msub><msub><mi>c</mi><mi>p</mi></msub><mo>(</mo><mi>D</mi><mo>−</mo><mi>x</mi><mo>)</mo></mrow>
              </math>
              <p><var>x</var> 是原料地到工厂的公里数，<var>D</var> 是全程公里数。<var>w</var> 表示每批吨数，<var>c</var> 表示每吨每公里运价。下标 <var>r</var> 为原料，<var>p</var> 为成品。</p>
            </div>
          </details>
        </div>`;
      const root = host.querySelector('.loc-freight');
      const range = root.querySelector('input[type="range"]');
      const rate = root.querySelector('select');
      const route = root.querySelector('.loc-route');
      const outputs = Object.fromEntries(Array.from(root.querySelectorAll('[data-loc]'), item => [item.dataset.loc, item]));
      const batchButtons = Array.from(root.querySelectorAll('[data-loc-batch]'));
      const positionButtons = Array.from(root.querySelectorAll('[data-loc-x]'));
      let batchIndex = 0;

      function refresh() {
        const position = Number(range.value);
        const productTonnes = batches[batchIndex].productTonnes;
        const productRate = Number(rate.value);
        const rawBurden = rawTonnes * rawRate;
        const productBurden = productTonnes * productRate;
        const change = rawBurden - productBurden;
        const cost = freightAt(position, productTonnes, productRate);
        const fromOrigin = freightAt(0, productTonnes, productRate).total;
        const fromMarket = freightAt(routeLength, productTonnes, productRate).total;
        const productDistance = routeLength - position;

        range.setAttribute('aria-valuetext', `距原料地 ${position} 公里，距市场 ${productDistance} 公里`);
        route.style.setProperty('--loc-position', `${position / routeLength * 100}%`);
        outputs.position.textContent = `${position} 公里`;
        outputs['raw-equation'].textContent = `${rawTonnes} 吨 × ${position} 公里 × ${rawRate} 元/(吨·公里)`;
        outputs['product-equation'].textContent = `${productTonnes} 吨 × ${productDistance} 公里 × ${productRate} 元/(吨·公里)`;
        outputs['raw-cost'].textContent = `${cost.rawCost} 元`;
        outputs['product-cost'].textContent = `${cost.productCost} 元`;
        outputs.total.textContent = `${cost.total} 元`;
        outputs['route-cost'].textContent = outputs.total.textContent;
        if (change > 0) {
          outputs.minimum.textContent = `原料地运费最低，每批 ${fromOrigin} 元。`;
        } else if (change < 0) {
          outputs.minimum.textContent = `市场端运费最低，每批 ${fromMarket} 元。`;
        } else {
          outputs.minimum.textContent = `全线上每个位置的运费都为 ${fromOrigin} 元。`;
        }
        outputs.endpoints.textContent = `工厂在原料地时只付成品运费，共 ${fromOrigin} 元。在市场端时只付原料运费，共 ${fromMarket} 元。`;
        let net = '两项相抵，总运费不变';
        if (change > 0) net = `总运费净增 ${change} 元`;
        if (change < 0) net = `总运费净减 ${-change} 元`;
        outputs.change.textContent = `厂址每向市场移动 1 公里，原料进厂多花 ${rawBurden} 元，成品到市场少花 ${productBurden} 元，${net}。`;
        batchButtons.forEach((button, i) => button.setAttribute('aria-pressed', String(i === batchIndex)));
        positionButtons.forEach(button => button.setAttribute('aria-pressed', String(Number(button.dataset.locX) === position)));
      }

      batchButtons.forEach((button, i) => button.addEventListener('click', () => { batchIndex = i; refresh(); }));
      positionButtons.forEach(button => button.addEventListener('click', () => { range.value = button.dataset.locX; refresh(); }));
      range.addEventListener('input', refresh);
      rate.addEventListener('change', refresh);
      refresh();
    }
  };

  const readings = [
    {
      name: '写字楼选择',
      question: '同样在北京换办公室，各家先解决什么问题？',
      rows: [
        ['富士施乐', '12', '公司扩大后需要更多空间，原楼租期届满且不能续租。佳程广场可提供所需面积，客户来访也便利。', '旧址的时间与面积约束缩小了候选范围，再比较价格、物业和客户可达性。'],
        ['POSCO 驻京机构', '13', '原办公室空间有限，附近易堵车。课件记载新楼离机场较近，并处于公司优先考虑的商务区域。', '在已圈定的区域内，商务出行条件改变了楼宇之间的取舍。'],
        ['百度', '14', '课件列举四环交通、同行密集、学术资源与人才储备，并提到客户多经网络联系。', '研发所需的技术与人才影响选址，线下客户来访在这个案例中靠后。']
      ],
      boundary: '这些材料记录的是具体机构在当时的选择，各页所列因素没有共同的分值或权重。'
    },
    {
      name: '产业集群',
      question: '企业靠近同行，课件给了哪些可追溯的好处？',
      rows: [
        ['公共服务', '10—11', '第 10 页列举公共设施和专业服务。第 11 页用硅谷说明，设施与专业化服务共同支撑企业运行。', '同一区域的企业可以利用已有的配套，腾出精力用于开发与商品化。'],
        ['人才与技术', '14', '中关村聚集同行，附近有高校与人才，课件举百度与北大共建研究中心。', '相关企业和研究机构相邻，能接触到研发资源，构成技术型企业靠近的一个理由。']
      ],
      boundary: '第 15 页将“为什么会出现集群”列作思考题。要判断另外一个产业，还要找到该产业确实共享了哪些资源。'
    },
    {
      name: '总部迁移',
      question: '要解释总部迁移，现有材料能证明哪一步？',
      rows: [
        ['富士施乐', '12', '课件写到在北京设总部，后来更换北京写字楼。', '有办公空间调整的事实和选楼理由，跨城市转移总部职能仍需单独举证。'],
        ['POSCO', '13', '课件记载驻京办事处与其北京办公地点的变化。', '可以比较交通与扩张需求。总部职能是否迁入或迁出，还要核对机构身份。'],
        ['思考题', '15', '课件提出“跨国公司在华总部迁移现象”这一问题。', '调查具体企业的迁出地、迁入地、时间、原有与新设职能，再比较候选地的成本和服务条件。']
      ],
      boundary: '现有这几页没有给出跨城迁移的完整样本、候选地点或前后成本。'
    }
  ];

  const evidence = {
    id: 'location-evidence', origin: '课件历史案例',
    section: '2',
    title: '选址案例的证据对照',
    question: '同一条选楼材料，能支持办公选址、集群还是总部迁移的判断？',
    pages: '10—15',
    source: '第 10—11 页讲配套与硅谷，第 12—14 页是三份写字楼材料，第 15 页是两道思考题。表内将课件事实与据此可作的判断分列。',
    conditions: [
      '案例以课件记录的时期为准，比较的是各企业在当时面对的约束。',
      '比较办公地点时须认清决策主体、备选地点和经营职能。讨论跨城总部迁移时还需要迁出地、迁入地与总部职能变化的证据。'
    ],
    mount(host) {
      host.innerHTML = `<div class="loc-evidence">
        <label class="loc-rate"><span>对读问题</span><select aria-label="选择案例对读问题">
          ${readings.map((reading, i) => `<option value="${i}">${reading.name}</option>`).join('')}
        </select></label>
        <div class="loc-evidence-reading" aria-live="polite"></div>
      </div>`;
      const select = host.querySelector('select');
      const readingPanel = host.querySelector('.loc-evidence-reading');
      function displayReading() {
        const selected = readings[Number(select.value)];
        readingPanel.innerHTML = `<h3>${selected.question}</h3>
          <div class="loc-evidence-list">
            ${selected.rows.map(([object, page, basis, scope]) => `
              <article class="loc-evidence-card">
                <h4>${object} <small>课件第 ${page} 页</small></h4>
                <dl><div><dt>课件线索</dt><dd>${basis}</dd></div>
                    <div><dt>可作判断</dt><dd>${scope}</dd></div></dl>
              </article>`).join('')}
          </div><p class="loc-boundary">${selected.boundary}</p>`;
      }
      select.addEventListener('change', displayReading);
      displayReading();
    }
  };

  window.studyCharts.push(freight, evidence);
})();
