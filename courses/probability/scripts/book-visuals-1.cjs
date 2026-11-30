'use strict';

function table(caption, headings, rows) {
  const head = headings.map(heading => `<th scope="col">${heading}</th>`).join('');
  const body = rows.map(([label, ...values]) => {
    const cells = values.map(value => `<td>${value}</td>`).join('');
    return `<tr><th scope="row">${label}</th>${cells}</tr>`;
  }).join('');
  return `<div class="responsive-table"><table class="teaching-table"><caption>${caption}</caption><thead><tr>${head}</tr></thead><tbody>${body}</tbody></table></div>`;
}

function coinFrequencyRecords({ math, esc }) {
  const observations = [
    ['德摩根', 2048, 1061],
    ['薄丰', 4040, 2048],
    ['K. 皮尔逊', 12000, 6019],
    ['K. 皮尔逊', 24000, 12012],
  ];
  const rows = observations.map(([name, tosses, heads]) => [
    esc(name),
    String(tosses),
    String(heads),
    (heads / tosses).toFixed(4),
  ]);
  const data = table('四组投币记录', ['试验者', '投掷次数', '正面次数', '正面频率'], rows);
  return `<figure class="book-visual">${data}<figcaption>次数取自教材印刷第 2 页表 1.1。每行的频率等于该行正面次数除以投掷次数，保留四位小数。均匀硬币模型的正面概率为 ${math(String.raw`\tfrac{1}{2}`)}。</figcaption></figure>`;
}

function sampleSpaceTypes({ math }) {
  const rows = [
    ['一枚硬币朝上的面', '正面、反面', '有限'],
    ['一枚骰子朝上的点数', math(String.raw`\{1,2,3,4,5,6\}`), '有限'],
    ['一天内收到的呼叫次数', math(String.raw`\{0,1,2,\ldots\}`), '可数无限'],
    ['一个新灯泡的寿命', math(String.raw`[0,+\infty)`), '不可数'],
  ];
  return `<figure class="book-visual">${table('观察量与样本空间', ['观察量', '样本点的可能取值', '类型'], rows)}<figcaption>观察量与取值来自教材印刷第 3 页例 1.1—1.4。寿命按非负实数量度。</figcaption></figure>`;
}

function fourBallOrders({ math }) {
  const rows = [
    ['1234 或 4321', '2', math(String.raw`\frac{1}{12}`)],
    ['1 号在最左或最右', math(String.raw`2\times 3!=12`), math(String.raw`\frac12`)],
    ['1 号和 2 号相邻', math(String.raw`3\times 2\times 2!=12`), math(String.raw`\frac12`)],
    ['1 号在 2 号右边', math(String.raw`24\div 2=12`), math(String.raw`\frac12`)],
  ];
  const positions = [1, 2, 3, 4];
  const cells = positions.map(first => [
    String(first),
    ...positions.map(second => {
      if (first === second) return '不可能';
      return Math.abs(first - second) === 1 ? '相邻' : '隔开';
    }),
  ]);
  const positionTable = table('行表示 1 号球的位置，列表示 2 号球的位置', ['行／列', ...positions.map(String)], cells);
  return `<figure class="book-visual">${table('四个编号球排成一行', ['位置条件', '符合的排法数', '概率'], rows)}<figcaption>教材印刷第 17—18 页例 1.14。四个球各出现一次，${math(String.raw`4!=24`)} 种排列等可能。各行概率均用符合的排法数除以 24。</figcaption><details><summary>查看相邻位置的计数</summary>${positionTable}<p>标为“相邻”的六格各有 ${math(String.raw`2!`)} 种排法，来自剩余两个球的次序。</p></details></figure>`;
}

function passengerAndStopEvents({ math }) {
  const rows = [
    ['给定出行规则', '9 站', math(String.raw`\frac{1}{9}`), math(String.raw`1-\left(\frac{8}{9}\right)^{25}`)],
    ['已知第 ' + math('i') + ' 站无人下车', '8 站', math(String.raw`\frac{1}{8}`), math(String.raw`1-\left(\frac{7}{8}\right)^{25}`)],
  ];
  const data = table('同一站点在两种信息下的停车概率', ['条件', '每人可选', '单个旅客选 ' + math('j') + ' 站', math('j') + ' 站有人下车'], rows);
  return `<figure class="book-visual">${data}<figcaption>教材印刷第 37—38 页例 1.30。25 位旅客各自独立、等可能地在 9 站中选一站。表中 ${math(String.raw`i\ne j`)}，停车对应至少一人在该站下车。两行的停车概率不同，得知一站无人下车会改变另一站的停车概率，因此两站的停车事件相关。</figcaption></figure>`;
}

module.exports = {
  'coin-frequency-records': coinFrequencyRecords,
  'sample-space-types': sampleSpaceTypes,
  'four-ball-orders': fourBallOrders,
  'passenger-and-stop-events': passengerAndStopEvents,
};
