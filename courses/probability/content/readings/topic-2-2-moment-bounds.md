# 矩不等式、马尔可夫不等式与切比雪夫不等式的统一推导与界限

## 问题与条件

来源：龙永红《概率论与数理统计》（第四版）§2.2 第六部分——定理 2.3、推论 1（马尔可夫不等式）、推论 2（切比雪夫不等式）（印刷页第 60 页，PDF 第 70 页；并结合练习 2.2 第 9 题证明要求，印刷页第 62 页，PDF 第 72 页）。

核心命题体系如下：
1. **一般非负函数矩不等式（定理 2.3）**：设 $h(x)$ 是 $x$ 的一个非负实函数（即对一切 $x$ 有 $h(x) \ge 0$），$X$ 是一个随机变量，且 $E[h(X)]$ 存在，则对任意 $\varepsilon > 0$，有
   $$
   P\{h(X) \ge \varepsilon\} \le \frac{E[h(X)]}{\varepsilon}.
   $$
2. **马尔可夫不等式（推论 1）**：设 $X$ 的 $k$ 阶绝对矩存在（$k$ 为正整数），即 $E(|X|^k) < +\infty$，则对任意 $\varepsilon > 0$，有
   $$
   P\{|X| \ge \varepsilon\} \le \frac{E(|X|^k)}{\varepsilon^k}.
   $$
3. **切比雪夫不等式（推论 2）**：设 $X$ 的方差 $DX$ 存在（有限），则对任意 $\varepsilon > 0$，有
   $$
   P\{|X - EX| \ge \varepsilon\} \le \frac{DX}{\varepsilon^2}, \qquad \text{等价地} \quad P\{|X - EX| < \varepsilon\} \ge 1 - \frac{DX}{\varepsilon^2}.
   $$

---

## 完整讲解

### 1. 为什么在不知道完整分布时也能估算尾部概率？

通常我们只有先知道随机变量 $X$ 的完整概率分布列或密度函数 $f(x)$，才能精确算出事件 $\{|X - EX| \ge \varepsilon\}$ 的概率。但在很多理论证明（如大数定律）和实际问题中，**分布的具体形式完全未知**，手里只有一两个数字特征（如均值和方差）。

这一族不等式的思想如同一个“杠杆定理”：如果一个**非负量** $h(X)$ 的平均重量（期望 $E[h(X)]$）很小，那么它“把很大一块概率质量放得特别远（达到或超过 $\varepsilon$）”的能力就必然受限——就像跷跷板上一群总平均体重很轻的人里，体重超过 $200$ 斤的人数占比一定有上限。

### 2. 核心母定理（定理 2.3）的两种推导证明

#### 证明思路（两步放大截断法）
证明的关键只有两步，核心依赖条件**“$h(x) \ge 0$”**：
1. 先把全部取值域拆成“达到阈值”的尾部 $\{h(x) \ge \varepsilon\}$ 和“未达阈值”的主体 $\{h(x) < \varepsilon\}$，**舍去非负的主体部分**（不等式只会变小或不变）；
2. 在剩下的尾部区域上，因为处处满足 $h(x) \ge \varepsilon$，**把变化的 $h(x)$ 统一替换成常数下界 $\varepsilon$**。

#### (1) 连续型情形（教材印刷页 60）
设 $X$ 具有密度函数 $f(x)$：
$$
\begin{aligned}
E[h(X)] &= \int_{-\infty}^{+\infty} h(x) f(x)\,\mathrm{d}x \\
          &= \int_{h(x) \ge \varepsilon} h(x) f(x)\,\mathrm{d}x + \int_{h(x) < \varepsilon} h(x) f(x)\,\mathrm{d}x \\
          &\ge \int_{h(x) \ge \varepsilon} h(x) f(x)\,\mathrm{d}x \qquad (\text{利用 } h(x) \ge 0,\; f(x) \ge 0) \\
          &\ge \varepsilon \int_{h(x) \ge \varepsilon} f(x)\,\mathrm{d}x \qquad (\text{利用区域内 } h(x) \ge \varepsilon) \\
          &= \varepsilon \, P\{h(X) \ge \varepsilon\}.
\end{aligned}
$$
因为 $\varepsilon > 0$，两边同除以 $\varepsilon$ 即得：
$$
P\{h(X) \ge \varepsilon\} \le \frac{E[h(X)]}{\varepsilon}.
$$

#### (2) 离散型情形
设 $X$ 的分布为 $P\{X = x_i\} = p_i$：
$$
\begin{aligned}
E[h(X)] &= \sum_{i} h(x_i) p_i \\
          &= \sum_{h(x_i) \ge \varepsilon} h(x_i) p_i + \sum_{h(x_i) < \varepsilon} h(x_i) p_i \\
          &\ge \sum_{h(x_i) \ge \varepsilon} h(x_i) p_i \\
          &\ge \varepsilon \sum_{h(x_i) \ge \varepsilon} p_i \\
          &= \varepsilon \, P\{h(X) \ge \varepsilon\}.
\end{aligned}
$$
同样除以 $\varepsilon > 0$ 即证。

### 3. 从定理 2.3 一键特化出马尔可夫不等式与切比雪夫不等式

一旦掌握母定理 $P\{h(X) \ge \varepsilon_0\} \le \frac{E[h(X)]}{\varepsilon_0}$，两个经典推论只需要恰当选取非负函数 $h(x)$ 和新阈值 $\varepsilon_0$：

1. **推出推论 1（马尔可夫不等式）**：
   取 $h(x) = |x|^k$（$k$ 为正整数，显然非负）。对任意 $\varepsilon > 0$，事件 $\{|X| \ge \varepsilon\}$ 与 $\{|X|^k \ge \varepsilon^k\}$ 完全等价（因幂函数 $u \mapsto u^k$ 在 $[0, +\infty)$ 上严格递增）。代入定理 2.3 并将 $\varepsilon$ 换为 $\varepsilon^k$：
   $$
   P\{|X| \ge \varepsilon\} = P\{|X|^k \ge \varepsilon^k\} \le \frac{E(|X|^k)}{\varepsilon^k}.
   $$
   （通常文献中 $k = 1$ 且 $X \ge 0$ 时的 $P\{X \ge \varepsilon\} \le \frac{EX}{\varepsilon}$ 最常被称为狭义马尔可夫不等式，本书将其推广至任意正整数阶 $k$。）

2. **推出推论 2（切比雪夫不等式）**：
   取 $h(x) = (x - EX)^2$（平方函数天然非负），此时 $E[h(X)] = E[(X - EX)^2] = DX$（要求方差存在）。对任意 $\varepsilon > 0$，事件 $\{|X - EX| \ge \varepsilon\}$ 等价于 $\{(X - EX)^2 \ge \varepsilon^2\}$。代入定理 2.3 并令阈值为 $\varepsilon^2$：
   $$
   P\{|X - EX| \ge \varepsilon\} = P\left\{(X - EX)^2 \ge \varepsilon^2\right\} \le \frac{E[(X - EX)^2]}{\varepsilon^2} = \frac{DX}{\varepsilon^2}.
   $$
   再由对立事件概率公式 $P\{|X - EX| < \varepsilon\} = 1 - P\{|X - EX| \ge \varepsilon\}$，立即得到等价下界：
   $$
   P\{|X - EX| < \varepsilon\} \ge 1 - \frac{DX}{\varepsilon^2}.
   $$

### 4. 适用边界与“紧度 / 保守性”辨析

1. **必须检查的非负性前提**：如果 $h(x)$ 允许取负值（例如把定理 2.3 误用到可能正负兼有的 $X$ 本身上去写 $P\{X \ge \varepsilon\} \le \frac{EX}{\varepsilon}$），第二步丢掉 $\{h(x) < \varepsilon\}$ 时就可能丢掉负项，导致不等式彻底失效。
2. **何时取等号（极值分布验证紧性）**：
   切比雪夫不等式的上界 $1/k^2$（取 $\varepsilon = k\sigma$，其中 $\sigma = \sqrt{DX}>0$）在每个固定的 $k\ge1$ 都有某个分布能达到。构造以下对称分布：
   $$
   P\{X = \mu - k\sigma\} = \frac{1}{2k^2}, \qquad P\{X = \mu\} = 1 - \frac{1}{k^2}, \qquad P\{X = \mu + k\sigma\} = \frac{1}{2k^2} \quad (k \ge 1).
   $$
   验证可知：$EX = \mu$，$DX = (k\sigma)^2 \cdot \frac{1}{k^2} = \sigma^2$，而 $P\{|X - \mu| \ge k\sigma\} = \frac{1}{2k^2} + \frac{1}{2k^2} = \frac{1}{k^2}$，恰好与上界完全相等！这说明切比雪夫不等式在一般意义下已经是最锐利、无法再改进的界。
3. **无信息退化界（$\varepsilon \le \sigma$）**：当 $\varepsilon \le \sigma$（例如取 $\varepsilon = \sigma$）时，$\frac{DX}{\varepsilon^2} \ge 1$，此时“概率 $\le 1$”和“概率 $\ge 0$”虽然永远正确，但没有提供任何超出概率公理的有用信息；只有在 $\varepsilon > \sigma$（尤其是偏离多倍标准差 $k > 1$）时才给出有价值的浓度估计。
4. **切比雪夫界与正态分布的比较**：因为切比雪夫不等式必须兼容极端的“三点分布”，它对正态分布往往显得偏保守。例如取 $\varepsilon = 3\sigma$：切比雪夫仅保证 $P\{|X - \mu| < 3\sigma\} \ge 1 - \frac{1}{9} \approx 88.89\%$，而实际正态分布高达 $99.73\%$。然而正态分布的 $99.73\%$ **只对正态分布有效**，而切比雪夫不等式对一切有方差的分布无条件成立。
