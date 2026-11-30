# 直接证明离散型与连续型情形的切比雪夫不等式

## 题目与条件

来源：龙永红《概率论与数理统计》（第四版）§2.2 练习 2.2 第 9 题（印刷页第 62 页，PDF 第 72 页；切比雪夫不等式为式 (2.35)，定理 2.3 证明见印刷页第 60 页，PDF 第 70 页）。

利用定理 2.3 的证明方法（积分/求和区域分割与非负放缩法），分别就**离散型**和**连续型**两种情形直接证明“切比雪夫不等式”（教材式 (2.35)）：
设随机变量 $X$ 的方差 $DX$ 存在（有限），则对任意 $\varepsilon > 0$，有
$$
P\big\{ |X - EX| \ge \varepsilon \big\} \le \frac{DX}{\varepsilon^2}.
$$

---

## 完整解答

### 证明核心思想

定理 2.3 的证明秘诀是把期望展开成“超过门槛区域”与“未超过门槛区域”两部分之和，先丢掉“未超过门槛”那部分非负项，再在“超过门槛”区域上把变化的被积（或被加）函数用它的下界常数代替。这里不需要绕道定理 2.3 的抽象结论，而是直接从方差 $DX = E[(X - EX)^2]$ 的定义出发，把整个样本取值的实数轴按事件 $\{|x - EX| \ge \varepsilon\}$ 和 $\{|x - EX| < \varepsilon\}$ 切开，直接按同样的放缩步骤一气呵成证明切比雪夫不等式。

### (1) 连续型随机变量情形的直接证明

设 $X$ 为连续型随机变量，密度函数为 $f(x)$（满足 $f(x) \ge 0$），且方差 $DX$ 存在。由方差的连续型积分计算式（教材式 (2.27)）：
$$
DX = \int_{-\infty}^{+\infty} (x - EX)^2 f(x)\,\mathrm{d}x.
$$
根据条件 $|x - EX| \ge \varepsilon$ 与 $|x - EX| < \varepsilon$，把积分域 $(-\infty, +\infty)$ 分成互不相交的两部分：
$$
\begin{aligned}
DX &= \int_{|x - EX| \ge \varepsilon} (x - EX)^2 f(x)\,\mathrm{d}x + \int_{|x - EX| < \varepsilon} (x - EX)^2 f(x)\,\mathrm{d}x \\
   &\ge \int_{|x - EX| \ge \varepsilon} (x - EX)^2 f(x)\,\mathrm{d}x \qquad \big(\text{因被积函数 } (x - EX)^2 f(x) \ge 0\big).
\end{aligned}
$$
在剩下的积分区域 $\{x : |x - EX| \ge \varepsilon\}$ 上，每一点都满足 $(x - EX)^2 \ge \varepsilon^2$，且密度函数 $f(x) \ge 0$，因此将 $(x - EX)^2$ 替换成更小的常数 $\varepsilon^2$ 可得：
$$
\begin{aligned}
DX &\ge \int_{|x - EX| \ge \varepsilon} \varepsilon^2 f(x)\,\mathrm{d}x \\
   &= \varepsilon^2 \int_{|x - EX| \ge \varepsilon} f(x)\,\mathrm{d}x \\
   &= \varepsilon^2 P\big\{ |X - EX| \ge \varepsilon \big\}.
\end{aligned}
$$
由于 $\varepsilon > 0$，不等式两边同除以 $\varepsilon^2$ 即得：
$$
P\big\{ |X - EX| \ge \varepsilon \big\} \le \frac{DX}{\varepsilon^2}.
$$

### (2) 离散型随机变量情形的直接证明

设 $X$ 为离散型随机变量，其概率分布为 $P\{X = x_i\} = p_i$（$i = 1, 2, \dots$，满足 $p_i \ge 0$），且方差 $DX$ 存在。由方差的离散型求和公式（教材式 (2.26)）：
$$
DX = \sum_{i} (x_i - EX)^2 p_i.
$$
按每个取值点 $x_i$ 满足 $|x_i - EX| \ge \varepsilon$ 或 $|x_i - EX| < \varepsilon$，把全体下标 $i$ 划分成两部分求和（因全是非负项，级数可任意拆组）：
$$
\begin{aligned}
DX &= \sum_{|x_i - EX| \ge \varepsilon} (x_i - EX)^2 p_i + \sum_{|x_i - EX| < \varepsilon} (x_i - EX)^2 p_i \\
   &\ge \sum_{|x_i - EX| \ge \varepsilon} (x_i - EX)^2 p_i \qquad \big(\text{因 } (x_i - EX)^2 p_i \ge 0\big).
\end{aligned}
$$
在第一部分求和下标集合中，每一项均有 $(x_i - EX)^2 \ge \varepsilon^2$ 且 $p_i \ge 0$，进一步向下放缩：
$$
\begin{aligned}
DX &\ge \sum_{|x_i - EX| \ge \varepsilon} \varepsilon^2 p_i \\
   &= \varepsilon^2 \sum_{|x_i - EX| \ge \varepsilon} p_i \\
   &= \varepsilon^2 P\big\{ |X - EX| \ge \varepsilon \big\}.
\end{aligned}
$$
两边同除以 $\varepsilon^2 > 0$，即得：
$$
P\big\{ |X - EX| \ge \varepsilon \big\} \le \frac{DX}{\varepsilon^2}.
$$

### 检验与注记

- **关键条件不可少**：若题中缺少 $\varepsilon > 0$（例如 $\varepsilon = 0$），最后一步除以 $\varepsilon^2$ 将失效；若 $DX$ 不存在（发散为 $+\infty$），不等式虽形式上成为 $\le +\infty$ 但失去意义。
- **取等号极限状态检验**：观察连续型或离散型证明中的两处“$\ge$”号——要使整体等号成立，必须同时满足：① $|x - EX| < \varepsilon$ 内除 $x = EX$ 外没有任何概率质量（否则第一处放缩严格）；② 在 $|x - EX| \ge \varepsilon$ 上所有带概率质量的点必须恰好满足 $|x - EX| = \varepsilon$（否则第二处放缩严格）。因此唯一能让切比雪夫不等式取等号的分布，只能是质量仅分布在 $\{EX - \varepsilon, EX, EX + \varepsilon\}$ 三个点上的离散分布，连续型分布则必然严格小于（$<$）上界 $\frac{DX}{\varepsilon^2}$！
