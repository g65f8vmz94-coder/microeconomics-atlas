# 证明连续型分布函数的平移差积分恒等于平移步长 a

## 题目与条件

来源：龙永红《概率论与数理统计》（第四版）第 2 章习题二第 3 题（印刷页第 83 页，PDF 第 93 页；注：书末未附本题证明）。

设 $F(x)$ 是一个连续型随机变量 $X$ 的分布函数，$a > 0$ 为给定正实数。证明：
$$
\int_{-\infty}^{+\infty} \big[F(x + a) - F(x)\big]\,\mathrm{d}x = a.
$$

---

## 完整解答

### 思路分析与防错警示

这道证明题有一个**隐藏的严谨性陷阱**：很多解法习惯在有限区间 $[-M, M]$ 拆开后，试图对 $\int x f(x)\,\mathrm{d}x$ 分部积分，这无形中额外偷加了“$EX$ 存在”的假设——如果 $X$ 服从柯西分布（期望不存在！），该结论难道不成立了吗？**事实上结论对任何分布函数都成立，甚至不需要期望存在！**

只要把有界区间 $[-A, B]$ 上的积分按**变量替换消去中间重叠段**，左右端只剩下长度为 $a$ 的两段尾积分，再利用 $F(-\infty) = 0$、$F(+\infty) = 1$ 的基本性质直接夹逼取极限即可一步证毕（下文同时补充基于密度函数重积分交换次序的优雅替代证法，两者均无需假定 $EX$ 存在）。

### 证法一：区间移位抵消与两端独立极限法（无需期望存在，甚至无须可导）

因为对任意 $x \in \mathbb{R}$ 且 $a > 0$，分布函数单调不减，故被积函数处处非负：$F(x + a) - F(x) \ge 0$。

任取两个充分大的正实数 $A > 0$ 和 $B > 0$，考察有界闭区间 $[-A, B]$ 上的定积分：
$$
\begin{aligned}
I(A, B) &= \int_{-A}^{B} \big[F(x + a) - F(x)\big]\,\mathrm{d}x \\
        &= \int_{-A}^{B} F(x + a)\,\mathrm{d}x - \int_{-A}^{B} F(x)\,\mathrm{d}x.
\end{aligned}
$$
在第一个积分中作平移变量替换 $u = x + a$（$\mathrm{d}u = \mathrm{d}x$，区间变为 $[-A + a, B + a]$），第二个积分积分变量也记为 $u$：
$$
\begin{aligned}
I(A, B) &= \int_{-A + a}^{B + a} F(u)\,\mathrm{d}u - \int_{-A}^{B} F(u)\,\mathrm{d}u \\
        &= \left( \int_{-A + a}^{B} F(u)\,\mathrm{d}u + \int_{B}^{B + a} F(u)\,\mathrm{d}u \right) - \left( \int_{-A}^{-A + a} F(u)\,\mathrm{d}u + \int_{-A + a}^{B} F(u)\,\mathrm{d}u \right) \\
        &= \int_{B}^{B + a} F(u)\,\mathrm{d}u - \int_{-A}^{-A + a} F(u)\,\mathrm{d}u.
\end{aligned}
$$
（中间区间 $[-A + a, B]$ 上的积分正负完美抵消；对于充分大的 $A, B$ 使 $B > -A + a$ 始终成立。）

现在分别估计剩下的两个长度为 $a$ 的定积分。利用分布函数的单调不减性：
1. 在右端区间 $[B, B + a]$ 上，恒有 $F(B) \le F(u) \le F(B + a)$，积分得：
   $$
   a F(B) \le \int_{B}^{B + a} F(u)\,\mathrm{d}u \le a F(B + a).
   $$
   当 $B \to +\infty$ 时，由分布函数极限性质 $\lim_{x \to +\infty} F(x) = 1$，由夹逼准则立得：
   $$
   \lim_{B \to +\infty} \int_{B}^{B + a} F(u)\,\mathrm{d}u = a \cdot 1 = a.
   $$
2. 在左端区间 $[-A, -A + a]$ 上，恒有 $F(-A) \le F(u) \le F(-A + a)$，积分得：
   $$
   a F(-A) \le \int_{-A}^{-A + a} F(u)\,\mathrm{d}u \le a F(-A + a).
   $$
   当 $A \to +\infty$ 时，由分布函数极限性质 $\lim_{x \to -\infty} F(x) = 0$，由夹逼准则立得：
   $$
   \lim_{A \to +\infty} \int_{-A}^{-A + a} F(u)\,\mathrm{d}u = a \cdot 0 = 0.
   $$

因为 $A \to +\infty$ 与 $B \to +\infty$ 相互独立地各自趋于正无穷时极限存在，故广义反常积分 $\int_{-\infty}^{+\infty} [F(x + a) - F(x)]\,\mathrm{d}x$ 收敛，且：
$$
\int_{-\infty}^{+\infty} \big[F(x + a) - F(x)\big]\,\mathrm{d}x = \lim_{A, B \to +\infty} I(A, B) = a - 0 = a.
$$
命题证毕。

### 证法二：借助密度函数化为二重积分交换次序（直观面积法）

由于题设 $F(x)$ 是**连续型**随机变量的分布函数，设其概率密度函数为 $f(t)$（$f(t) \ge 0$ 且 $\int_{-\infty}^{+\infty} f(t)\,\mathrm{d}t = 1$），则由牛顿—莱布尼茨公式：
$$
F(x + a) - F(x) = \int_{x}^{x + a} f(t)\,\mathrm{d}t.
$$
代入原广义积分中。注意到积分区域 $D = \{(x, t) \mid -\infty < x < +\infty, \; x \le t \le x + a\}$ 在不等式反解后等价于 $\{ (x, t) \mid -\infty < t < +\infty, \; t - a \le x \le t \}$，又因被积函数 $f(t) \ge 0$ 非负，允许直接交换累次积分次序：
$$
\begin{aligned}
\int_{-\infty}^{+\infty} \big[F(x + a) - F(x)\big]\,\mathrm{d}x
&= \int_{-\infty}^{+\infty} \left( \int_{x}^{x + a} f(t)\,\mathrm{d}t \right) \mathrm{d}x \\
&= \int_{-\infty}^{+\infty} f(t) \left( \int_{t - a}^{t} \mathrm{d}x \right) \mathrm{d}t \\
&= \int_{-\infty}^{+\infty} f(t) \cdot a\,\mathrm{d}t \\
&= a \int_{-\infty}^{+\infty} f(t)\,\mathrm{d}t = a \cdot 1 = a.
\end{aligned}
$$

### 特例校验与几何意义

- **几何意义**：把分布函数图像 $y = F(x)$ 向左平移 $a$ 个单位得到 $y = F(x + a)$，两条渐近高度均为 $1$ 的阶梯/S形曲线之间夹出来的斜带面积，就等于把它按水平窄条切片重排成“高度从 $0$ 到 $1$、宽度固定为 $a$”的矩形面积 $1 \times a = a$！
- **特例检验（$[0, 1]$ 均匀分布，取 $a = 1$）**：当 $F(x) = x$（$0 \le x \le 1$）时，$F(x+1) - F(x)$ 在 $[-1, 0]$ 上为 $x + 1$、在 $[0, 1]$ 上为 $1 - x$、其余为 $0$，恰是一个底长 $2$、高 $1$ 的三角形，面积 $\frac{1}{2} \times 2 \times 1 = 1 = a$！
- **期望不存在分布校验**：即使对没有期望的柯西分布 $F(x) = \frac{1}{2} + \frac{1}{\pi}\arctan x$，两种证明依然毫无障碍地给出严格等于 $a$。
