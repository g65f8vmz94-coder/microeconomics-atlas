# 含独立零均值误差项的线性回归模型条件期望 E[Y | X] = aX + b

## 题目与条件

来源：龙永红《概率论与数理统计》（第四版）§3.4 例 3.29（含式 (3.82)—(3.83) 及第 123 页旁注；印刷页第 123—124 页，PDF 第 133—134 页）。

设随机变量 $X, Y$ 满足下列关系（式 (3.82)）：
$$
Y = a X + b + \varepsilon,
$$
其中 $a, b$ 为常数，$\varepsilon$ 是一个**与 $X$ 独立**、且期望 $E\varepsilon = 0$ 的随机变量（并隐含假定 $E|X| < +\infty$ 以保证相关随机变量数学期望存在）。求条件数学期望 $E[Y \mid X]$。

---

## 完整解答

### 1. 逐步应用条件期望的四大核心性质

将 $Y = a X + b + \varepsilon$ 代入条件期望 $E[Y \mid X]$（在 $E|X| < +\infty, \; E|\varepsilon| < +\infty$ 从而 $E|Y| < +\infty$ 的前提下）：

1. **先用条件期望的线性性（式 (3.76)）拆分求和项**：
   $$
   \begin{aligned}
   E[Y \mid X] &= E[a X + b + \varepsilon \mid X] \\
               &= E[a X \mid X] + E[b \mid X] + E[\varepsilon \mid X].
   \end{aligned}
   $$
2. **逐项化简每一部分**：
   - 第一项由“给定条件变量自身函数可提（或记式 (3.78)：$E[g(X) \mid X] = g(X)$，对 $g(x) = ax$）”得：
     $$
     E[a X \mid X] = a X;
     $$
   - 第二项由常数条件期望性质（式 (3.75)：$E[C \mid X] = C$）得：
     $$
     E[b \mid X] = b;
     $$
   - 第三项由**$\varepsilon$ 与 $X$ 相互独立**的性质（式 (3.77)：若 $\varepsilon$ 与 $X$ 独立，则 $E[\varepsilon \mid X] = E\varepsilon$）及已知 $E\varepsilon = 0$ 得：
     $$
     E[\varepsilon \mid X] = E\varepsilon = 0.
     $$
3. **合并结果**（式 (3.83)）：
   $$
   E[Y \mid X] = a X + b + E\varepsilon = a X + b.
   $$

### 2. 深入解析教材第 123 页旁注的关键警告：为什么“仅不相关”不能导出 (3.83)？

教材在例 3.29 旁明确提醒：**“注意，这里 $\varepsilon$ 与 $X$ 是独立的，如果仅仅要求 $\varepsilon$ 与 $X$ 不相关，则不能导出 (3.83)。”** 这也是计量经济学与数理统计中最核心的理论边界之一：

- **如果仅仅假设 $E\varepsilon = 0$ 且 $\operatorname{cov}(X, \varepsilon) = 0$（$\varepsilon$ 与 $X$ 不相关）**：
  这只排除了 $\varepsilon$ 与 $X$ 之间的**线性关联**，但 $\varepsilon$ 仍可能以**非线性函数形式**（或条件异方差中的非对称方式）依赖 $X$，此时条件均值 $E[\varepsilon \mid X]$ 可以随 $X$ 显著弯曲变化而不恒等于 $0$！
- **具体反例检验**：
  取 $X \sim U[-1, 1]$，令 $\varepsilon = X^2 - \frac{1}{3}$。显然：
  1. $E\varepsilon = E(X^2) - \frac{1}{3} = \frac{1}{3} - \frac{1}{3} = 0$；
  2. $\operatorname{cov}(X, \varepsilon) = E(X\varepsilon) - E(X)E(\varepsilon) = E\!\left(X^3 - \frac{1}{3}X\right) - 0 = 0$（由奇函数对称性），故 $\varepsilon$ 与 $X$ 严格**不相关**；
  3. 但 $\varepsilon$ 完全由 $X$ 决定！在已知 $X$ 的条件下，条件期望变为
     $$
     E[\varepsilon \mid X] = X^2 - \frac{1}{3} \neq 0, \qquad E[Y \mid X] = a X + b + X^2 - \frac{1}{3} \neq a X + b!
     $$
  因此只有更强的条件（如 $\varepsilon$ 与 $X$ **独立**，或至少直接给定条件均值零假设 $E[\varepsilon \mid X] = 0$）时，线性回归关系 $E[Y \mid X] = a X + b$ 才必然成立。

### 结果汇总与检验

$$
E[Y \mid X] = a X + b.
$$

**全期望校验**：
两边取数学期望，由重期望公式 $E(E[Y \mid X]) = EY$ 与 $E(aX + b) = aEX + b$；而直接对原方程两边取期望得 $EY = aEX + b + E\varepsilon = aEX + b$，两者完全一致。可取条件期望函数 $m(x)=ax+b$，其取值由 $X$ 的分布几乎处处确定。
