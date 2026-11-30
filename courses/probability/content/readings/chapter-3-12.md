# 条件方差的计算与全方差公式

## 题目与条件

来源：龙永红《概率论与数理统计》（第四版）第 3 章 习题三 第 12 题（印刷页第 134 页，PDF 第 144 页）。

定义在给定随机变量 $X$ 的条件下随机变量 $Y$ 的**条件方差**为：
$$
D[Y \mid X] \stackrel{\text{def}}{=} E\Big[\big(Y - E[Y \mid X]\big)^2 \,\Big|\, X\Big]
$$
（隐含要求二阶矩有限，即 $E(Y^2) < +\infty$，以保证下方所有方差、条件方差及平方条件期望几乎处处有限）。证明以下两条核心公式：
1. **条件方差计算式**：
   $$
   D[Y \mid X] = E\big[Y^2 \mid X\big] - \big(E[Y \mid X]\big)^2;
   $$
2. **全方差公式（方差分解定理）**：
   $$
   DY = D\big[E[Y \mid X]\big] + E\big[D[Y \mid X]\big].
   $$

---

## 完整解答

### 先确认可积性与合法使用条件（二阶矩前提说明）

因为 $E(Y^2) < +\infty$，所以 $E|Y| \le \sqrt{E(Y^2)} < +\infty$，$E[Y \mid X]$ 与 $E[Y^2 \mid X]$ 均几乎处处有限。此外，对几乎所有条件取值，由条件分布下的方差非负性（或条件柯西-施瓦茨不等式）恒有 $(E[Y \mid X])^2 \le E[Y^2 \mid X]$，从而两边取期望得
$$
E\Big[\big(E[Y \mid X]\big)^2\Big] \le E\Big[E\big[Y^2 \mid X\big]\Big] = E(Y^2) < +\infty,
$$
这保证了随机变量 $E[Y \mid X]$ 自身也具有有限方差（$D[E[Y \mid X]] < +\infty$），下列展开、提因子与重期望拆项每一步均严格合法。

---

### (1) 证明 $D[Y \mid X] = E\big[Y^2 \mid X\big] - \big(E[Y \mid X]\big)^2$

为书写清晰，记随机变量 $M = E[Y \mid X]$（它是 $X$ 的函数！）。在关于 $X$ 取条件期望的运算下，$M$ 作为条件变量 $X$ 的函数可以直接视为“已知常数因子”提到条件期望算子外面（利用式 (3.76) 线性性与式 (3.78) 已知因子提取性质）：

$$
\begin{aligned}
D[Y \mid X] &= E\big[(Y - M)^2 \mid X\big] \\
            &= E\big[ Y^2 - 2 M Y + M^2 \;\big|\; X \big] \\
            &= E\big[Y^2 \mid X\big] - E\big[2 M Y \mid X\big] + E\big[M^2 \mid X\big] \\
            &= E\big[Y^2 \mid X\big] - 2 M \cdot E[Y \mid X] + M^2 \\
            &= E\big[Y^2 \mid X\big] - 2 M \cdot M + M^2 \\
            &= E\big[Y^2 \mid X\big] - M^2 \\
            &= E\big[Y^2 \mid X\big] - \big(E[Y \mid X]\big)^2.
\end{aligned}
$$
第 (1) 问得证。

---

### (2) 证明全方差公式 $D Y = D\big[E[Y \mid X]\big] + E\big[D[Y \mid X]\big]$

#### 证法一：直接利用第 (1) 问结论与重期望公式展开消元（最简捷）
分别展开等式右边的两项：
1. 第一项是随机变量 $M = E[Y \mid X]$ 的无条件方差。利用方差公式 $DZ = EZ^2 - (EZ)^2$ 及重期望公式 $E(M) = E(E[Y \mid X]) = EY$：
   $$
   D\big[E[Y \mid X]\big] = E\Big[\big(E[Y \mid X]\big)^2\Big] - \Big(E\big(E[Y \mid X]\big)\Big)^2 = E\Big[\big(E[Y \mid X]\big)^2\Big] - (EY)^2;
   $$
2. 第二项是对第 (1) 问得到的条件方差 $D[Y \mid X]$ 再求无条件数学期望。利用期望线性性与重期望公式 $E(E[Y^2 \mid X]) = E(Y^2)$：
   $$
   E\big[D[Y \mid X]\big] = E\Big[ E\big[Y^2 \mid X\big] - \big(E[Y \mid X]\big)^2 \Big] = E(Y^2) - E\Big[\big(E[Y \mid X]\big)^2\Big].
   $$

将上述两式左右相加，交叉项 $E\big[(E[Y \mid X])^2\big]$ 一正一负恰好精确抵消！立即得：
$$
\begin{aligned}
D\big[E[Y \mid X]\big] + E\big[D[Y \mid X]\big]
&= \Big( E\big[(E[Y \mid X])^2\big] - (EY)^2 \Big) + \Big( E(Y^2) - E\big[(E[Y \mid X])^2\big] \Big) \\
&= E(Y^2) - (EY)^2 \\
&= D Y.
\end{aligned}
$$

#### 证法二：恒等插项正交分解法（联系 §3.4 最优预测极小误差！）
把总偏离插项拆为 $(Y - EY) = (Y - E[Y \mid X]) + (E[Y \mid X] - EY)$ 并平方取期望：
$$
DY = E\big[(Y - E[Y \mid X])^2\big] + E\big[(E[Y \mid X] - EY)^2\big] + 2 E\big[(Y - E[Y \mid X])(E[Y \mid X] - EY)\big].
$$
对第三项（交叉项）先按 $X$ 取条件期望，把只依赖 $X$ 的 $(E[Y\mid X] - EY)$ 提到外面，剩下 $E[Y - E[Y\mid X] \mid X] = 0$，故交叉项恒为零！再由重期望公式 $E[(Y - E[Y\mid X])^2] = E[D[Y \mid X]]$，以及后一项正是 $D[E[Y \mid X]]$，立刻得出 $DY = E[D[Y \mid X]] + D[E[Y \mid X]]$。

证毕。

### 结果汇总与检验

1. $D[Y \mid X] = E[Y^2 \mid X] - (E[Y \mid X])^2$；
2. $DY = D[E[Y \mid X]] + E[D[Y \mid X]]$。

**几何预测与统计学双检验**：
- **最小预测误差的精确表达**：在 §3.4 五中已证条件期望 $E[Y \mid X]$ 是用 $X$ 预测 $Y$ 时均方误差最小的最优预测，现在由全方差公式立即可见：该最小均方误差恰好就是条件方差的均值 $E[D[Y \mid X]] = DY - D[E[Y \mid X]]$！（例如二元正态情形中 $D[Y \mid X] \equiv \sigma_Y^2(1 - \rho^2)$ 为常数，而 $D[E[Y \mid X]] = \rho^2 \sigma_Y^2$，相加刚好等于 $\sigma_Y^2 = DY$！）
- **特例代换检验**：
  1. 若 $X$ 与 $Y$ **相互独立**，则 $E[Y \mid X] \equiv EY$（常数，方差为 $0$）且 $D[Y \mid X] \equiv DY$，全方差公式化为 $DY = 0 + DY$；
  2. 若 $Y = g(X)$ 完全由 $X$ **确定**，则条件方差 $D[Y \mid X] \equiv 0$，公式化为 $DY = D[g(X)] + 0$，与方差分析中的“总平方和 = 组间平方和 + 组内平方和”高度同构。
