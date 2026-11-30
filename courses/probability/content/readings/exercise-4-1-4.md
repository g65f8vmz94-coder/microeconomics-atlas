# 参数为 α > 0 的指数总体简单随机样本的联合密度函数

## 题目与条件

来源：龙永红《概率论与数理统计》（第四版）§4.1 练习 4.1 第 4 题（印刷页第 140 页，PDF 第 150 页；书末答案见印刷页第 285 页，PDF 第 295 页）。

设总体 $X$ 服从以 $\alpha$（$\alpha > 0$）为参数的指数分布，$(X_1, X_2, \dots, X_n)$ 为来自该总体的容量为 $n$ 的简单随机样本。求该样本的联合概率密度函数（简称样本密度）$f(x_1, x_2, \dots, x_n)$。

---

## 完整解答

### 1. 明确教材对指数分布的参数定义及单个密度函数

在本教材中，参数为 $\alpha > 0$ 的指数分布（$e(\alpha)$，其中 $\alpha$ 为速率参数，即 $EX = \frac{1}{\alpha}$）的概率密度函数为：
$$
f_X(x) = \begin{cases}
\alpha e^{-\alpha x}, & x \ge 0, \\
0, & x < 0.
\end{cases}
$$
（注意：不同教材有时用尺度参数 $\theta = 1/\alpha$ 写作 $\frac{1}{\theta}e^{-x/\theta}$，本题与教材印刷页第 285 页答案一致采用速率参数写法 $f_X(x) = \alpha e^{-\alpha x}$，$x \ge 0$。）

### 2. 由样本独立同分布性质（式 (4.2)）写出样本联合密度

因为 $(X_1, X_2, \dots, X_n)$ 是简单随机样本，故 $X_1, \dots, X_n$ 相互独立且同分布于 $f_X(x)$。根据式 (4.2)：
$$
f(x_1, x_2, \dots, x_n) = \prod_{i=1}^{n} f_X(x_i).
$$
- 若**所有**分量都满足 $x_i \ge 0$（$i = 1, 2, \dots, n$），则每一项因子皆非零，乘积为：
  $$
  f(x_1, x_2, \dots, x_n) = \prod_{i=1}^{n} \alpha e^{-\alpha x_i} = \alpha^n e^{-\alpha(x_1 + x_2 + \dots + x_n)};
  $$
- 若至少有一个分量满足 $x_{i_0} < 0$，则该项因子 $f_X(x_{i_0}) = 0$，导致整个连乘积恒等于 $0$。

因此分段完整写为：
$$
f(x_1, x_2, \dots, x_n) = \begin{cases}
\alpha^n e^{-\alpha(x_1 + x_2 + \dots + x_n)}, & x_i \ge 0 \;\;(i = 1, 2, \dots, n), \\
0, & \text{其他}.
\end{cases}
$$

### 结果汇总与检验

$$
f(x_1, x_2, \dots, x_n) = \begin{cases}
\alpha^n e^{-\alpha(x_1 + x_2 + \dots + x_n)}, & x_i \ge 0 \;\;(i = 1, 2, \dots, n), \\
0, & \text{其他}.
\end{cases}
$$
书后简答给出的非零分支适用于全部 $x_i\ge0$。如果有一个观测分量为负，联合密度为零。

**规范性检验**：在非负象限 $[0, +\infty)^n$ 上作重积分 $\int_0^{+\infty}\dots\int_0^{+\infty} \alpha^n e^{-\alpha\sum x_i}\,\mathrm{d}x_1\cdots\mathrm{d}x_n = \left(\int_0^{+\infty} \alpha e^{-\alpha x}\,\mathrm{d}x\right)^n = 1^n = 1$。
