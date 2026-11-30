# 用方差非负证明期望平方不等式及其积分形式

## 题目与条件

来源：龙永红《概率论与数理统计》（第四版）第 2 章习题二第 14 题（印刷页第 84 页，PDF 第 94 页；注：书末未附本题证明）。

1. 设 $X$ 是一随机变量，$f$ 是一有界函数（即存在常数 $M > 0$，使对一切 $x \in \mathbb{R}$ 有 $|f(x)| \le M$，并假设 $f(X)$ 为合法随机变量），证明：
   $$
   \big[ E f(X) \big]^2 \le E\big[ f(X)^2 \big].
   $$
2. 设 $f$ 是闭区间 $[a, b]$（$a < b$）上的连续函数，利用第 (1) 问的结论证明定积分柯西—施瓦茨不等式（特例）：
   $$
   \left[ \int_{a}^{b} f(x)\,\mathrm{d}x \right]^2 \le (b - a) \int_{a}^{b} f^2(x)\,\mathrm{d}x.
   $$

---

## 完整解答

### 思路分析

- **第 (1) 问**：首先要注意为什么条件特意给了“$f$ 是有界函数”？由 $|f(X)|\le M$ 可直接保证 $Y=f(X)$ 的一阶矩和二阶矩有限，从而可以安全使用方差非负性公式 $DY = E(Y^2) - (EY)^2 \ge 0$！
- **第 (2) 问**：为了把确定的定积分改写成第 (1) 问中的“随机变量函数期望”，只需**人为构造一个在 $[a, b]$ 上服从均匀分布的连续型随机变量 $X \sim U[a, b]$**！均匀分布正好自带因子 $\frac{1}{b - a}$，把 $E[f(X)]$ 与 $E[f(X)^2]$ 代入第 (1) 问不等式再消去分母，定积分不等式立刻水到渠成。

### 严谨证明过程

#### (1) 证明 $\big[E f(X)\big]^2 \le E\big[f(X)^2\big]$
记随机变量 $Y = f(X)$。因为函数 $f$ 有界，即存在常数 $M > 0$ 使 $|f(x)| \le M$ 对一切 $x$ 成立，于是随机变量 $Y$ 与 $Y^2$ 均几乎必然有界：
$$
|Y| \le M \implies E(|Y|) \le M < +\infty, \qquad Y^2 \le M^2 \implies E(Y^2) \le M^2 < +\infty.
$$
因此，随机变量 $Y = f(X)$ 的数学期望 $E(Y)$ 和方差 $D(Y)$ 均存在有限。

根据方差的定义（平方离差是非负随机变量，其数学期望必非负）以及方差计算公式（教材式 (2.25)）：
$$
D(Y) = E\big[(Y - E(Y))^2\big] \ge 0, \qquad \text{且} \quad D(Y) = E(Y^2) - [E(Y)]^2.
$$
从而有 $E(Y^2) - [E(Y)]^2 \ge 0$，即：
$$
\big[ E f(X) \big]^2 \le E\big[ f(X)^2 \big].
$$
（第 (1) 问证毕。）

#### (2) 利用第 (1) 问证明 $\left[\int_{a}^{b} f(x)\,\mathrm{d}x\right]^2 \le (b - a)\int_{a}^{b} f^2(x)\,\mathrm{d}x$
因为 $f(x)$ 是有界闭区间 $[a, b]$（$a < b$）上的连续函数，由闭区间上连续函数的性质可知 $f(x)$ 在 $[a, b]$ 上必定有界。为了将函数定义域延拓到全实数轴使其满足第 (1) 问的全局有界要求，定义辅助函数：
$$
\tilde{f}(x) = \begin{cases}
f(x), & a \le x \le b, \\
0, & x < a \text{ 或 } x > b.
\end{cases}
$$
显然 $\tilde{f}(x)$ 在 $(-\infty, +\infty)$ 上一致有界。

现在构造一个在 $[a, b]$ 上服从均匀分布的连续型随机变量 $X \sim U[a, b]$，其密度函数为：
$$
p_X(x) = \begin{cases}
\dfrac{1}{b - a}, & a \le x \le b, \\
0, & \text{其他}.
\end{cases}
$$
分别计算随机变量函数 $\tilde{f}(X)$ 与 $\tilde{f}^2(X)$ 的数学期望：
$$
\begin{aligned}
E\big[\tilde{f}(X)\big] &= \int_{-\infty}^{+\infty} \tilde{f}(x) p_X(x)\,\mathrm{d}x = \frac{1}{b - a} \int_{a}^{b} f(x)\,\mathrm{d}x, \\
E\big[\tilde{f}(X)^2\big] &= \int_{-\infty}^{+\infty} \tilde{f}^2(x) p_X(x)\,\mathrm{d}x = \frac{1}{b - a} \int_{a}^{b} f^2(x)\,\mathrm{d}x.
\end{aligned}
$$
由于 $\tilde{f}$ 有界，直接对随机变量 $X$ 和有界函数 $\tilde{f}$ 应用第 (1) 问已证的不等式 $\big[E \tilde{f}(X)\big]^2 \le E\big[\tilde{f}(X)^2\big]$，得：
$$
\left( \frac{1}{b - a} \int_{a}^{b} f(x)\,\mathrm{d}x \right)^2 \le \frac{1}{b - a} \int_{a}^{b} f^2(x)\,\mathrm{d}x.
$$
因为 $a < b$，故 $(b - a)^2 > 0$。不等式两边同乘以正数 $(b - a)^2$，立即得到：
$$
\left[ \int_{a}^{b} f(x)\,\mathrm{d}x \right]^2 \le (b - a) \int_{a}^{b} f^2(x)\,\mathrm{d}x.
$$
（第 (2) 问证毕。）

### 检验与等号成立条件

- **等号何时成立**：在第 (1) 问中，等号成立当且仅当 $D[f(X)] = 0$，即 $f(X)$ 以概率 1 等于常数；反映到第 (2) 问（因为 $f$ 在 $[a, b]$ 上连续），等号成立**当且仅当 $f(x)$ 在 $[a, b]$ 上恒为常数函数**。
- **实例代入检验**：取 $[a, b] = [0, 1]$ 及 $f(x) = x$，左端 $\left[\int_0^1 x\,\mathrm{d}x\right]^2 = \left(\frac{1}{2}\right)^2 = \frac{1}{4}$，右端 $(1 - 0)\int_0^1 x^2\,\mathrm{d}x = \frac{1}{3}$，确实满足 $\frac{1}{4} < \frac{1}{3}$；取常函数 $f(x) \equiv c$ 时两端同为 $(b - a)^2 c^2$，精确取等。
