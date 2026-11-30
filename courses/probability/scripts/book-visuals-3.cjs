'use strict';

// The renderer supplies KaTeX and HTML escaping. Figures work without client-side code.
const tex = String.raw;

function table(caption, headings, rows) {
  const cellStyle = 'padding:.45em .5em;text-align:left;vertical-align:middle;border-bottom:1px solid #c7d0c6';
  return `<div class="responsive-table" role="region" tabindex="0" aria-label="${caption}" style="max-width:100%;overflow-x:auto;margin:.8em 0">
    <table style="width:100%;border-collapse:collapse;line-height:1.5;font-variant-numeric:tabular-nums">
    <caption style="text-align:left;color:#435a4f;font-size:.88em;padding:0 0 .4em">${caption}</caption>
    <thead style="background:#e5ebdf"><tr>${headings.map(cell => `<th scope="col" style="${cellStyle}">${cell}</th>`).join('')}</tr></thead>
    <tbody>${rows.map(([head, ...cells]) => `<tr><th scope="row" style="${cellStyle}">${head}</th>${cells.map(cell => `<td style="${cellStyle}">${cell}</td>`).join('')}</tr>`).join('')}</tbody>
    </table></div>`;
}

function normalContours({ math }) {
  const panels = [-0.7, 0, 0.7].map(rho => {
    // Principal axes of the standardized covariance matrix point along (1,1) and (1,-1).
    const contours = [2, 1].map(radius => {
      const rx = (22 * radius * Math.sqrt(1 + rho)).toFixed(3);
      const ry = (22 * radius * Math.sqrt(1 - rho)).toFixed(3);
      return `<ellipse cx="0" cy="0" rx="${rx}" ry="${ry}" fill="#d4e6dc" fill-opacity=".53" stroke="#256657" stroke-width="1.6"/>`;
    }).join('');
    const label = rho < 0 ? '向右下倾斜' : rho > 0 ? '向右上倾斜' : '两个同心圆';
    return `<div style="text-align:center;min-width:0"><svg viewBox="0 0 144 124" width="144" height="124" style="display:block;max-width:100%;height:auto;margin:auto" role="img" aria-label="相关系数${rho}，联合正态的等密度线${label}">
      <g transform="translate(72 60) rotate(-45)">${contours}</g>
      <g fill="none" stroke="#526963" stroke-width=".9"><path d="M12 60H134 M72 115V7 M28 57V63 M116 57V63 M69 16H75 M69 104H75"/></g>
      <g fill="#29483e" font-size="12" font-family="system-ui,sans-serif"><text x="26" y="75" text-anchor="middle">−2</text><text x="116" y="75" text-anchor="middle">2</text><text x="130" y="55">x</text><text x="77" y="12">y</text></g>
      </svg><strong>${math(tex`\rho=${rho}`)}</strong></div>`;
  }).join('');
  return `<figure style="margin:1em 0">
    <figcaption><strong>固定二元正态模型的两条边缘，改变相关系数</strong></figcaption>
    <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,8.5rem),1fr));gap:.6rem;margin:1em 0">${panels}</div>
    <p>三幅图均为二元正态联合分布。每个变量的边缘都是 ${math(tex`N(0,1)`)}，坐标刻度相同。内、外两圈分别标记联合密度降到中心值的 ${math(tex`e^{-1/2}`)} 和 ${math(tex`e^{-2}`)} 处。</p>
    <details><summary>查看五个参数怎样确定联合密度</summary>
      <p>${math(tex`\mu_1,\mu_2\in\mathbb R`)}，${math(tex`\sigma_1,\sigma_2>0`)}，${math(tex`|\rho|<1`)}。令 ${math(tex`u=(x-\mu_1)/\sigma_1`)}，${math(tex`v=(y-\mu_2)/\sigma_2`)}。</p>
      ${math(tex`Q=\frac{u^2-2\rho uv+v^2}{1-\rho^2}`, true)}
      ${math(tex`f_{X,Y}(x,y)=\frac{\exp(-Q/2)}{2\pi\sigma_1\sigma_2\sqrt{1-\rho^2}}`, true)}
    </details>
    <p><small>模型取自教材印刷第92—94页式（3.18）。三组相关系数和等高线层级为本图选取。</small></p>
  </figure>`;
}

function discreteImage({ math }) {
  // Entries are hundredths from Example 3.12, represented exactly for grouping.
  const xs = [0, 1, 2];
  const ys = [-1, 0, 2];
  const weights = [[10, 20, 0], [30, 5, 10], [15, 0, 10]];
  const sumMass = new Map();
  const productMass = new Map();
  for (const [i, x] of xs.entries()) {
    for (const [j, y] of ys.entries()) {
      const weight = weights[i][j];
      sumMass.set(x + y, (sumMass.get(x + y) || 0) + weight);
      productMass.set(x * y, (productMass.get(x * y) || 0) + weight);
    }
  }
  const fraction = amount => (amount / 100).toFixed(2);
  const inputRows = weights.map((row, i) => [math(tex`X=${xs[i]}`), ...row.map(fraction)]);
  const values = [...new Set([...sumMass.keys(), ...productMass.keys()])].sort((a, b) => a - b);
  const outputRows = values.map(w => [math(String(w)), fraction(sumMass.get(w) || 0), fraction(productMass.get(w) || 0)]);
  return `<figure style="margin:1em 0">
    <figcaption><strong>同一张联合分布表，按和或积重新归组</strong></figcaption>
    ${table('输入表 · 每一对取值的联合概率', ['行与列', ...ys.map(y => math(tex`Y=${y}`))], inputRows)}
    <p>固定输出值 ${math(tex`w=0`)}。和为零时要取表中的两格 ${math(tex`(0,0),(1,-1)`)}；积为零时要取 ${math(tex`X=0`)} 的整行与 ${math(tex`Y=0`)} 的整列，交叉格只取一次。</p>
    ${table('输出表 · 同值各格的概率之和', [math('w'), math(tex`P(X+Y=w)`), math(tex`P(XY=w)`)], outputRows)}
    <details><summary>核对输出值为零的两笔合计</summary>
      ${math(tex`P(X+Y=0)=0.20+0.30=0.50`, true)}
      <p>${math(tex`X=0`)} 这一行合计 0.30，${math(tex`Y=0`)} 这一列合计 0.25，交叉格概率 0.20。</p>
      ${math(tex`P(XY=0)=0.30+0.25-0.20=0.35`, true)}
    </details><p><small>数据取自教材例3.2，例3.12在印刷第106—108页沿用该表。两列输出由九格联合概率分别归组计算。</small></p>
  </figure>`;
}

function ratioRegions({ math }) {
  return `<figure style="margin:1em 0">
    <figcaption><strong>商的分布区域随分母的正负改变方向</strong></figcaption>
    <svg viewBox="0 0 288 190" width="288" height="190" style="display:block;width:100%;max-width:26rem;height:auto;margin:1em auto" role="img" aria-label="取z等于1：上半平面的阴影在线x等于y的左侧，下半平面的阴影在其右侧。横轴y等于0不在定义域。">
      <path d="M72 93H144L216 21H72Z" fill="#c7e0d1"/>
      <path d="M144 93H216V165H72Z" fill="#eddbc2"/>
      <g fill="none" stroke-linecap="round">
        <path d="M72 165L216 21" stroke="#6c6a5e" stroke-width="1.5" stroke-dasharray="4 4"/>
        <path d="M72 57H180" stroke="#286552" stroke-width="3.4"/>
        <path d="M108 129H216" stroke="#855630" stroke-width="3.4"/>
        <path d="M54 93H233M144 176V10" stroke="#344e44" stroke-width="1.3"/>
      </g>
      <g fill="#33443d" font-size="12" font-family="system-ui,sans-serif">
        <text x="238" y="97">x</text><text x="151" y="14">y</text><text x="220" y="26">x = y</text>
        <text x="65" y="61" text-anchor="end">y = 1</text><text x="225" y="133">y = −1</text>
        <text x="133" y="107">0</text>
      </g>
    </svg>
    <p>图取 ${math(tex`z=1`)}。两条加粗线段给出绘图窗口内的水平切片；积分区域沿各自半平面延伸，并与联合密度的支撑集相交。</p>
    ${table('对固定分母 y 选积分区间', ['分母', math(tex`x/y\le z`), '对 x 积分'], [
      [math(tex`y>0`), math(tex`x\le zy`), math(tex`\displaystyle\int_{-\infty}^{zy}f_{X,Y}(x,y)\,dx`)],
      [math(tex`y<0`), math(tex`x\ge zy`), math(tex`\displaystyle\int_{zy}^{\infty}f_{X,Y}(x,y)\,dx`)]
    ])}
    <p>设 ${math(tex`(X,Y)`)} 有联合密度，因而 ${math(tex`P(Y=0)=0`)}。在变换 ${math(tex`x=ty`)} 中，固定 ${math(tex`y`)} 后区间长度的放大倍数为 ${math(tex`|y|`)}。在几乎处处的 ${math(tex`z`)} 上，商的密度为</p>
    ${math(tex`f_{X/Y}(z)=\int_{-\infty}^{\infty}|y|f_{X,Y}(zy,y)\,dy`, true)}
    <p><small>分区与公式取自教材例3.16、式（3.45），印刷第110页。图中的阈值与两条切片为演示选值。</small></p>
  </figure>`;
}

function covariancePairs({ math }) {
  const indices = [1, 2, 3];
  const symbol = (i, j) => math(tex`\sigma_{${i}${j}}`);
  const rows = indices.map(i => [
    math(tex`X_${i}`),
    ...indices.map(j => {
      const entry = symbol(i, j);
      return (i === 1 && j === 3) || (i === 3 && j === 1)
        ? `<strong style="color:#235e50;border-bottom:2px solid currentColor">${entry}</strong>` : entry;
    })
  ]);
  return `<figure style="margin:1em 0">
    <figcaption><strong>协方差矩阵的两个对称位置怎样汇入方差</strong></figcaption>
    <p>令各分量具有有限方差，记 ${math(tex`\sigma_{ij}=\operatorname{Cov}(X_i,X_j)`)}。每个对角项是相应分量的方差，两处下划线标了一对相同的协方差。</p>
    ${table('三维协方差矩阵', ['分量', ...indices.map(i => math(tex`X_${i}`))], rows)}
    <p>把线性组合的方差展开，格 ${math(tex`(1,3)`)} 和格 ${math(tex`(3,1)`)} 的权重分别为 ${math(tex`a_1a_3`)} 与 ${math(tex`a_3a_1`)}，两项合计 ${math(tex`2a_1a_3\sigma_{13}`)}。</p>
    <details><summary>查看任意维数的方差公式</summary>
      ${math(tex`\operatorname{Var}(a^{\mathsf T}X)=a^{\mathsf T}\Sigma a`, true)}
      ${math(tex`a^{\mathsf T}\Sigma a=\sum_i a_i^2\sigma_{ii}+2\sum_{i<j}a_i a_j\sigma_{ij}`, true)}
      <p>对每个实系数向量 ${math(tex`a`)}，左边都是方差，因而 ${math(tex`a^{\mathsf T}\Sigma a\ge 0`)}。这给出了协方差矩阵的半正定性。</p>
    </details><p><small>教材依据为印刷第118—119页定理3.6、定义3.9和式（3.66）。矩阵维数选为3以展示成对位置。</small></p>
  </figure>`;
}

function llnConditions({ math }) {
  const rows = [
    ['伯努利<br>定理3.8', `独立重复的伯努利试验，每次成功概率同为 ${math(tex`0<p<1`)}。`, math(tex`A_n/n\xrightarrow{\mathrm P}p`)],
    ['切比雪夫<br>定理3.9', `两两不相关，各方差存在且有同一个上界 ${math(tex`C<\infty`)}。`, math(tex`\bar X_n-\bar\mu_n\xrightarrow{\mathrm P}0`)],
    ['辛钦<br>定理3.10', `独立同分布，${math(tex`E|X_1|<\infty`)}。允许方差不存在。`, math(tex`\bar X_n\xrightarrow{\mathrm P}\mu`)]
  ];
  return `<figure style="margin:1em 0"><figcaption><strong>三种大数定律要检查哪些条件</strong></figcaption>
    <p>${math(tex`A_n`)} 是前 ${math(tex`n`)} 次试验成功的次数；${math(tex`\bar X_n=\tfrac1n\sum_{i=1}^n X_i`)}，${math(tex`\bar\mu_n=\tfrac1n\sum_{i=1}^n E X_i`)}。辛钦定理中 ${math(tex`\mu=E X_1`)}。</p>
    ${table('大数定律的假设与所控制的量', ['定理与条件', '依概率收敛'], rows.map(([name, condition, convergence]) =>
      [`${name.replace('<br>', ' · ')}<br><span style="font-weight:400">${condition}</span>`, `<span style="display:inline-block;white-space:nowrap">${convergence}</span>`]))}
    <details><summary>读出切比雪夫定理的概率界</summary>
      <p>其中 ${math(tex`C`)} 对所有 ${math(tex`i`)} 同时有效。任取 ${math(tex`\varepsilon>0`)}，有</p>
      ${math(tex`P(|\bar X_n-\bar\mu_n|\ge\varepsilon)\le\frac{C}{n\varepsilon^2}`, true)}
    </details><p><small>条件和结论据教材印刷第127—128页定理3.8、3.9、3.10整理。</small></p>
  </figure>`;
}

module.exports = {
  'normal-contours': normalContours,
  'discrete-image': discreteImage,
  'ratio-regions': ratioRegions,
  'covariance-pairs': covariancePairs,
  'lln-conditions': llnConditions
};
