# 密度函数关于 $x=\mu$ 对称时分布函数的互补恒等式证明

## 题目与条件

来源：龙永红《概率论与数理统计》（第四版）§2.1 练习 2.1 第 13 题（印刷页第 50 页，PDF 第 60 页；注：书末未附本题证明过程）。

设连续型随机变量 $X$ 的密度函数 $f(x)$ 关于 $x = \mu$ 对称，即对任意实数 $t$ 均有 $f(\mu + t) = f(\mu - t)$（或等价写作 $f(2\mu - u) = f(u)$）。证明其分布函数 $F(x)$ 满足以下性质：
$$
F(\mu + x) + F(\mu - x) = 1, \qquad -\infty < x < +\infty.
$$

---

## 完整解答

### 几何直观与分析思路

密度曲线 $y = f(u)$ 关于直线 $u = \mu$ 左右对称，而积分下的总面积为 $1$。从几何面积看：
- $F(\mu - x) = P\{X \le \mu - x\}$ 表示曲线下方在 $\mu - x$ **左侧**部分的面积；
- 由关于 $u = \mu$ 的镜像对称性，点 $\mu - x$ 的对称点恰好是 $\mu + x$，因此 $\mu - x$ 左侧的面积必然精确等于 $\mu + x$ **右侧**部分的面积 $P\{X \ge \mu + x\}$；
- 而 $F(\mu + x) = P\{X \le \mu + x\}$ 则是 $\mu + x$ **左侧**的面积。两者相加恰好拼满整个实数轴 $(-\infty, +\infty)$ 下方的总面积 $1$。

下面用定积分的变量替换把这一几何直观写成严密的代数证明。

### 严谨证明过程

先写出“密度函数关于 $x = \mu$ 对称”的等价解析表达：令任意 $u \in \mathbb{R}$，取 $t = \mu - u$，代入对称性条件 $f(\mu + t) = f(\mu - t)$ 得
$$
f(2\mu - u) = f(u), \qquad \forall u \in (-\infty, +\infty).
$$

对任意给定的 $x \in (-\infty, +\infty)$，由分布函数的积分定义：
$$
F(\mu - x) = \int_{-\infty}^{\mu - x} f(t)\,\mathrm{d}t.
$$
对该广义积分作变量替换，令
$$
u = 2\mu - t, \qquad \text{即} \quad t = 2\mu - u, \quad \mathrm{d}t = -\,\mathrm{d}u.
$$
同时更换积分上下限：
- 当 $t \to -\infty$ 时，$u = 2\mu - t \to +\infty$；
- 当 $t = \mu - x$ 时，$u = 2\mu - (\mu - x) = \mu + x$。

代入积分并利用对称性 $f(2\mu - u) = f(u)$：
$$
\begin{aligned}
F(\mu - x) &= \int_{-\infty}^{\mu - x} f(t)\,\mathrm{d}t \\
           &= \int_{+\infty}^{\mu + x} f(2\mu - u) \, (-\,\mathrm{d}u) \\
           &= \int_{\mu + x}^{+\infty} f(2\mu - u)\,\mathrm{d}u \\
           &= \int_{\mu + x}^{+\infty} f(u)\,\mathrm{d}u.
\end{aligned}
$$

将其与 $F(\mu + x) = \int_{-\infty}^{\mu + x} f(u)\,\mathrm{d}u$ 相加，并利用密度函数的规范性 $\int_{-\infty}^{+\infty} f(u)\,\mathrm{d}u = 1$，得：
$$
\begin{aligned}
F(\mu + x) + F(\mu - x)
&= \int_{-\infty}^{\mu + x} f(u)\,\mathrm{d}u + \int_{\mu + x}^{+\infty} f(u)\,\mathrm{d}u \\
&= \int_{-\infty}^{+\infty} f(u)\,\mathrm{d}u \\
&= 1.
\end{aligned}
$$
由于上述推导对任意 $x \in (-\infty, +\infty)$ 均成立，命题得证。

### 关键推论与特例检验

1. **特例 $\mu = 0$（偶密度函数）**：若 $f(-t) = f(t)$（例如标准正态分布 $N(0, 1)$ 或双指数分布 $\frac{1}{2}e^{-|t|}$），取 $\mu = 0$ 即得最常用的对称分布性质：
   $$
   F(-x) = 1 - F(x) \qquad \text{或} \qquad \Phi(-x) = 1 - \Phi(x).
   $$
2. **中位数检验**：令 $x = 0$ 代入结论得 $2F(\mu) = 1$，从而
   $$
   F(\mu) = \frac{1}{2},
   $$
   这说明任何对称分布的对称中心 $\mu$ 必然把总概率面积对半分（左半与右半各为 $\frac{1}{2}$），恰好验证了对称性与总积分之和为 $1$ 的相容性。
