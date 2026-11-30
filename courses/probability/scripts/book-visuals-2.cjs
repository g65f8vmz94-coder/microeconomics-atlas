'use strict';

const tex = String.raw;
const ink = '#174e4c';
const accent = '#ad5729';
const grid = '#a6b4ae';
const paper = '#fffdf7';
const chartGrid = 'display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,16rem),1fr));gap:1rem';
const chartStyle = 'display:block;width:100%;max-width:28rem;height:auto;margin:.4rem auto';
const dot = (x, y, filled, color = ink) => `<circle cx="${x}" cy="${y}" r="4" fill="${filled ? color : paper}" stroke="${color}" stroke-width="2"/>`;
const line = (x1, y1, x2, y2, color = grid, width = 1) => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${width}"/>`;
const label = (x, y, value, anchor = 'middle') => `<text x="${x}" y="${y}" text-anchor="${anchor}" font-size="12" fill="${ink}">${value}</text>`;
const svg = (esc, name, viewHeight, body) => `<svg viewBox="0 0 308 ${viewHeight}" role="img" aria-label="${esc(name)}" style="${chartStyle}">${body}</svg>`;
const panel = (label, content) => `<figure style="margin:0;min-width:0"><figcaption><strong>${label}</strong></figcaption>${content}</figure>`;
const source = text => `<p class="figure-caption">${text}</p>`;

function table(caption, headings, rows) {
  const header = headings.map(h => `<th scope="col">${h}</th>`).join('');
  const body = rows.map(([rowHeading, ...cells]) =>
    `<tr><th scope="row">${rowHeading}</th>${cells.map(value => `<td>${value}</td>`).join('')}</tr>`
  ).join('');
  return `<div class="responsive-table"><table class="teaching-table"><caption>${caption}</caption><thead><tr>${header}</tr></thead><tbody>${body}</tbody></table></div>`;
}

function capitalCdf(esc, name, first, second) {
  const axisX = amount => 44 + 4.65 * amount;
  const x1 = axisX(first);
  const x2 = axisX(second);
  const chart = [
    label(9, 16, '累计概率', 'start'),
    line(34, 28, 34, 102), line(29, 101, 288, 101),
    ...[[31, '1'], [66, '½'], [101, '0']].map(([y, s]) => label(24, y + 4, s, 'end')),
    line(34, 101, x1, 101, ink, 2.5), line(x1, 66, x2, 66, ink, 2.5), line(x2, 31, 288, 31, ink, 2.5),
    dot(x1, 101, false), dot(x1, 66, true), dot(x2, 66, false), dot(x2, 31, true),
    label(x1, 122, first), label(x2, 122, second), label(291, 141, '金额（元）', 'end')
  ].join('');
  return panel(name, svg(esc, `${name}，金额低于${first}元时累计概率为零，达到${first}元时变为二分之一，达到${second}元时变为一。`, 147, chart));
}

function supportChart(esc, title, data) {
  const x = value => 60 + 52 * (value + 1);
  const y = value => 102 - value * 100;
  const marks = data.map(([value, mass, text]) =>
    line(x(value), 102, x(value), y(mass), ink, 2.5) +
    dot(x(value), y(mass), true) + label(x(value), y(mass) - 10, text)
  ).join('');
  const chart = [
    label(8, 14, '点概率', 'start'), line(36, 18, 36, 103), line(35, 102, 288, 102),
    ...[-1, 0, 3].map(v => line(x(v), 102, x(v), 107) + label(x(v), 123, v)),
    label(291, 140, '取值 x', 'end'), marks
  ].join('');
  return panel(title, svg(esc, title + '。' + data.map(([value, , probability]) => `取值${value}的概率为${probability}`).join('，'), 145, chart));
}

function normalTail(esc, left) {
  const px = z => 155 + 40 * z;
  const py = z => 101 - 64 * Math.exp(-0.5 * z * z);
  function curve(lo, hi, segments) {
    return Array.from({length: segments + 1}, (_, i) => {
      const z = lo + (hi - lo) * i / segments;
      return `${px(z).toFixed(2)} ${py(z).toFixed(2)}`;
    });
  }
  const bound = left ? -1 : 1;
  const from = left ? -3.25 : bound;
  const to = left ? bound : 3.25;
  const shape = `M ${px(from)} 101 L ${curve(from, to, 34).join(' L ')} L ${px(to)} 101 Z`;
  const chart = [
    label(9, 15, '概率密度', 'start'),
    `<path d="${shape}" fill="#a5cdc1"/><path d="M ${curve(-3.25, 3.25, 92).join(' L ')}" fill="none" stroke="${ink}" stroke-width="2.6"/>`,
    line(20, 101, 292, 101), line(px(bound), py(bound), px(bound), 101, accent, 2),
    ...[[-1, '0'], [0, '2'], [1, '4']].map(([z, value]) => line(px(z), 101, px(z), 106) + label(px(z), 121, value)),
    label(291, 138, '原变量 X', 'end')
  ].join('');
  const name = left ? '上界 0 左边的面积' : '下界 4 右边的面积';
  return svg(esc, `正态分布 X 的密度，着色为${name}，面积约0.1587。`, 144, chart);
}

function cappedCdf(esc) {
  const px = x => 48 + 75 * x;
  const py = p => 116 - 84 * p;
  const points = Array.from({length: 65}, (_, k) => {
    const v = 2 * k / 64;
    return `${px(v).toFixed(2)} ${py(1 - 2 ** (-v)).toFixed(2)}`;
  });
  const chart = [
    label(6, 15, '累计概率', 'start'),
    line(41, 24, 41, 116), line(24, 116, 283, 116),
    label(31, py(1) + 4, '1', 'end'), label(31, py(0.75) + 4, '¾', 'end'), label(31, py(0) + 4, '0', 'end'),
    line(24, 116, px(0), 116, ink, 2.6),
    `<path d="M ${points.join(' L ')}" fill="none" stroke="${ink}" stroke-width="2.6"/>`,
    line(px(2), py(1), 285, py(1), ink, 2.6),
    dot(px(2), py(0.75), false), dot(px(2), py(1), true),
    ...[0, 1, 2, 3].map(v => line(px(v), 116, px(v), 121) + label(px(v), 139, v)),
    label(288, 152, 'y', 'end')
  ].join('');
  return svg(esc, '截顶变量的分布函数，在2左侧累积至四分之三，在2处跳到一，之后保持为一。', 157, chart);
}

module.exports = {
  'capital-cdf-pair'({esc}) {
    return `<div style="${chartGrid}">${capitalCdf(esc, '甲的最终金额', 20, 40)}${capitalCdf(esc, '乙的最终金额', 10, 30)}</div>` +
      source('教材练习2.1第4题，印刷第49页。甲有30元，乙有20元，每次转移10元，公平硬币的两个结果各占½。实心点给出该金额处的函数值。');
  },

  'moment-orders'({math}) {
    const m = math;
    return table('同一个分布的四种矩', ['矩', '一阶', '二阶'], [
      [m(tex`E(X^k)`) + ' 原点矩', m('1'), m('5')],
      [m(tex`E|X|^k`) + ' 绝对矩', m('2'), m('5')],
      [m(tex`E[(X-\mu)^k]`) + ' 中心矩', m('0'), m('4')],
      [m(tex`E|X-\mu|^k`) + ' 绝对中心矩', m('2'), m('4')]
    ]) + m(tex`|x|^s\le 1+|x|^r,\qquad 1\le s<r`, true) +
      source('教材定义2.9、2.10及定理2.2，印刷第59–60页。表中自设 X 以相同概率取 −1 和 3，故均值为1。比较式中的 s、r 为正整数，取期望即可检查低阶绝对矩是否有限。');
  },

  'moment-bounds'({math}) {
    const m = math;
    return m(tex`P\{h(X)\ge a\}\le\frac{E[h(X)]}{a}`, true) +
      table('同一分布，三组非负函数与阈值', ['函数与阈值', '所估事件', '上界'], [
        [m(tex`h(x)=|x|,\ a=4`), m(tex`|X|\ge4`), m(tex`\frac{5}{16}`)],
        [m(tex`h(x)=x^2,\ a=16`), m(tex`|X|\ge4`), m(tex`\frac{17}{64}`)],
        [m(tex`h(x)=(x-\mu)^2`) + '<br>' + m(tex`a=(11/4)^2`), m(tex`|X-\mu|\ge\tfrac{11}{4}`), m(tex`\frac{43}{121}`)]
      ]) +
      source('教材定理2.3及两个推论，印刷第60页。要求 h 非负、期望有限、a>0。自设 X 取 0、1、4，概率依次为 ½、¼、¼，故均值为5/4，方差为43/16。三行事件在这个模型中都只包含取值4，实际概率均为¼。');
  },

  'finite-support-models'({math, esc}) {
    const m = math;
    return `<div style="${chartGrid}">${supportChart(esc, '两个取值，概率可不等', [[-1, 0.25, '¼'], [3, 0.75, '¾']])}${supportChart(esc, '三个取值，各占三分之一', [[-1, 1/3, '⅓'], [0, 1/3, '⅓'], [3, 1/3, '⅓']])}</div>` +
      table('均值和方差使用图中的点与概率', ['支持点', '均值', '方差'], [
        [m(tex`\{-1,3\}`), m('2'), m('3')],
        [m(tex`\{-1,0,3\}`), m(tex`\tfrac23`), m(tex`\tfrac{26}{9}`)]
      ]) + source('教材式（2.36）–（2.44），印刷第63–64页。图中支持点和权重为演示自设。横轴按数值等距刻度绘制，两图共用纵轴比例。');
  },

  'binomial-modes'({math}) {
    const m = math;
    const four = [1, 4, 6, 4, 1, 0];
    const five = [1, 5, 10, 10, 5, 1];
    function mass(value, total, maximal) {
      const number = value === 0 ? '0' : m(tex`\tfrac{${value}}{${total}}`);
      return maximal ? `<strong>${number} 最大</strong>` : number;
    }
    return table('公平抛币，正面恰好出现 k 次的概率', ['成功次数', '4次试验', '5次试验'],
      four.map((value, k) => [m('k=' + k), mass(value, 16, k === 2), mass(five[k], 32, k === 2 || k === 3)])) +
      source('郭昕 chap2-2-Guo 课件 PDF 第4页讨论二项众数，教材印刷第64–65页给出二项分布。本表选取 p=½ 和 n=4、5，各次抛币独立。分子由二项系数给出，分母分别为16和32。');
  },

  'normal-affine'({math, esc}) {
    const m = math;
    const positive = panel(m(tex`Y_+=(X-2)/2`), normalTail(esc, true) + m(tex`Y_+\le-1\iff X\le0`, true));
    const negative = panel(m(tex`Y_-=(2-X)/2`), normalTail(esc, false) + m(tex`Y_-\le-1\iff X\ge4`, true));
    return `<div style="${chartGrid}">${positive}${negative}</div>` +
      m(tex`aX+b\sim N(a\mu+b,\,a^2\sigma^2)`, true) +
      source('教材定理2.6，印刷第74–76页，要求 a≠0、σ>0。X 的均值2、方差4取自郭昕 chap2-3-Guo 课件 PDF 第50页。图中选定阈值−1，两块着色区域各向相应方向延伸到无穷，面积均为 Φ(−1)≈0.1587。');
  },

  'cdf-uniform-inverse'({math}) {
    const m = math;
    return m(tex`F(x)=\frac{e^x}{1+e^x},\qquad Q(u)=\log\frac{u}{1-u}`, true) +
      table('向右读累计概率，再从概率返回分位点', ['原值 ' + m('x'), '累计概率 ' + m('u=F(x)'), '分位点 ' + m('Q(u)')], [
        [m(tex`-\log3`), m(tex`\tfrac14`), m(tex`-\log3`)],
        [m('0'), m(tex`\tfrac12`), m('0')],
        [m(tex`\log3`), m(tex`\tfrac34`), m(tex`\log3`)]
      ]) + m(tex`P\{F(X)\le u\}=u,\quad 0<u<1`, true) +
      m(tex`P\{Q(U)\le x\}=F(x),\quad U\sim U(0,1)`, true) +
      source('教材例2.28及边栏，印刷第80页。此处为便于正反查表，自设 X 的连续严格递增分布函数如上，Q 为它的反函数。表中每个数由代入或取反函数得到。');
  },

  'continuous-transform-atom'({math, esc}) {
    const m = math;
    return panel(m(tex`Y=\min(X,2)`) + ' 的分布函数', cappedCdf(esc)) +
      table('截点两侧的累计概率', ['位置', '读数'], [
        [m(tex`F_Y(2^-)`), m(tex`1-e^{-2\lambda}=\tfrac34`)],
        [m(tex`F_Y(2)`), m('1')],
        [m('P(Y=2)'), m(tex`e^{-2\lambda}=\tfrac14`)]
      ]) + source('教材印刷第79页说明连续输入的函数可能产生点概率。截点2来自习题二第9题（第84页）。图中取指数分布速率 λ=ln 2 以便读数，两个端点标记之间的高度差给出跳跃大小。');
  }
};

