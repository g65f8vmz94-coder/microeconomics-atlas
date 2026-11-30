(() => {
  'use strict';
  const models = [
    ['标准模型', '45', '只能观察结果，努力隐藏，外部变化也会影响结果。', '把报酬与可观察的结果联系起来。', '同样的业绩可能来自不同努力与环境。'],
    ['重复博弈', '45', '同一对当事人希望维持长期合同。', '后续合作的价值会影响本期行为。', '双方须在意将来的合作机会。'],
    ['市场声誉', '45', '市场借过去业绩判断经理的能力。', '未来的市场评价和收入给今天的努力提供激励。', '过去业绩要能传递有关能力的信息。'],
    ['棘轮效应', '45', '委托人知道本期业绩，并据此修改下期考核标准。', '好业绩可能抬高未来门槛，改变今天展现能力的意愿。', '过去的表现须能影响下一期的要求。'],
    ['强制退休模型', '46', '课件以工龄工资举例，工资和产出的相对大小会随职业阶段改变。', '早期工资低于边际产出，递延报酬给持续尽职提供激励。', '要把职业历程中的工资安排放在一起考察。'],
    ['多任务模型', '46', '代理人要把精力分给多项任务，各项任务的可观察程度不同。', '提高一项任务的奖励会影响其他任务得到的努力。', '单项指标无法同时反映所有任务完成得怎样。'],
    ['打破预算平衡', '46', '多人协作时，团队产出与个体努力之间隔着其他成员的行动。', '课件模型引入剩余索取者，安排团队奖惩。', '激励的效果取决于奖惩规则以及执行条件。'],
    ['相对业绩评估', '46', '多个代理人从事相关且可比的工作。', '把他人表现也用来评价个人业绩。', '工作要足够可比，才有助于辨认共同环境的影响。'],
  ];
  const fields = ['观察条件', '激励怎样改变', '适用时要查'];
  function comparison(host) {
    const wrap = document.createElement('div');
    wrap.className = 'model-pair';
    [2, 3].forEach((initial, index) => {
      const side = document.createElement('section');
      const label = document.createElement('label');
      label.textContent = index === 0 ? '比较模型一' : '比较模型二';
      const select = document.createElement('select');
      models.forEach(([name], i) => select.add(new Option(name, String(i))));
      select.value = String(initial);
      label.append(select);
      side.append(label);
      const details = document.createElement('dl');
      const cells = fields.map(field => {
        const row = document.createElement('div');
        const dt = document.createElement('dt');
        dt.textContent = field;
        const dd = document.createElement('dd');
        row.append(dt, dd);
        details.append(row);
        return dd;
      });
      const reference = document.createElement('p');
      reference.className = 'mini-note';
      reference.setAttribute('aria-live', 'polite');
      function render() {
        const model = models[Number(select.value)];
        cells.forEach((cell, i) => { cell.textContent = model[i + 2]; });
        reference.textContent = model[0] + ' · 课件第 ' + model[1] + ' 页';
      }
      select.addEventListener('change', render);
      render();
      side.append(details, reference);
      wrap.append(side);
    });
    host.append(wrap);
  }
  window.studyCharts.push({
    id: 'agency-models', origin: '课件模型对照', section: '1.3', title: '八种代理模型对读',
    question: '同一份业绩，在两种契约安排下会产生什么激励？',
    pages: '43—46',
    source: '模型名称与机制按第 45—46 页原列顺序整理。每列用相同的问题检查模型假设。',
    conditions: ['默认比较市场声誉与棘轮效应。左右两列可各自选取第 45—46 页中的八种模型。',
      '选定模型后，依次核对可观察的信息、报酬或其他激励如何形成，以及结论成立依赖的条件。'],
    mount: comparison,
  });
})();
