(() => {
  'use strict';
  // Keep the slide's printed precision alongside the number shown in the wage row.
  const wages = [
    ['中国', 30, '1'], ['印尼', 31.7, '1.07'], ['菲律宾', 47.7, '1.58'],
    ['马来西亚', 77.9, '2.6'], ['泰国', 58.3, '1.94'], ['韩国', 243, '8.12'],
    ['中国台湾', 328.9, '10.96'], ['中国香港', 436.6, '14.6'],
  ];
  const base = wages[0][1];
  function mount(host) {
    host.innerHTML = '<div class="wage-switch" role="group" aria-label="选择倍数口径">' +
      '<button type="button" data-wage-mode="original" aria-pressed="true">课件原列比值</button>' +
      '<button type="button" data-wage-mode="recomputed" aria-pressed="false">按工资金额复算</button></div>' +
      '<table class="wage-table"><caption>1998 年制造业周平均工资</caption><thead><tr><th scope="col">国家和地区</th>' +
      '<th scope="col">美元／周</th><th scope="col" data-wage-heading>原列比值</th></tr></thead><tbody></tbody></table>' +
      '<p class="result wage-note" aria-live="polite"></p><p class="mini-note">课件第 7 页。工资为历史截面，选址还要看所需技能、可获得人数与生产率。</p>';
    const tbody = host.querySelector('tbody');
    const cells = wages.map(([country, wage, ratio]) => {
      const tr = tbody.insertRow();
      const name = document.createElement('th');
      name.scope = 'row';
      name.textContent = country;
      tr.append(name);
      tr.insertCell().textContent = String(wage);
      const last = tr.insertCell();
      last.textContent = ratio;
      return last;
    });
    const buttons = [...host.querySelectorAll('[data-wage-mode]')];
    function change(mode) {
      const original = mode === 'original';
      buttons.forEach(button => button.setAttribute('aria-pressed', String(button.dataset.wageMode === mode)));
      host.querySelector('[data-wage-heading]').textContent = original ? '原列比值' : '复算倍数';
      wages.forEach((row, i) => { cells[i].textContent = original ? row[2] : (row[1] / base).toFixed(2); });
      host.querySelector('.wage-note').textContent = original
        ? '课件将中国一栏列为 1，印尼一栏列为 1.07。切换口径可用表中金额复算。'
        : '印尼一栏用 31.7 ÷ 30 得 1.0566…，保留两位小数为 1.06。菲律宾和韩国两栏复算得 1.59 和 8.10，原列 1.58 和 8.12。第 7 页未说明这三处差异的原因。';
    }
    buttons.forEach(button => button.addEventListener('click', () => change(button.dataset.wageMode)));
    change('original');
  }
  window.studyCharts.push({
    id: 'historical-wages', origin: '课件原表与复算', section: '2', title: '历史工资与比值核算',
    question: '同一张工资表，印尼一栏为什么能读到两个不同的倍数？',
    pages: '6—7',
    source: '《企业选址》第 7 页列出八个国家和地区的工资与比值。复算值只用表内显示的金额计算。',
    conditions: ['年份为 1998 年，行业为制造业，计量口径为平均周工资，单位为美元／周。',
      '按金额复算时固定以中国一栏 30 美元／周为分母，结果保留两位小数。原列比值保留课件精度。',
      '该表没有给出岗位技能、劳动生产率或总用工需求。'],
    mount,
  });
})();
