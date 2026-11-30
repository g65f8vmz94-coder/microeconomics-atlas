# 证明连续型随机变量函数期望的线性组合性质

## 题目与条件

来源：龙永红《概率论与数理统计》（第四版）§2.2 练习 2.2 第 7 题（印刷页第 62 页，PDF 第 72 页；参考正文式 (2.23) 印刷页第 56 页，PDF 第 66 页）。

设 $X$ 为连续型随机变量，密度函数为 $f(x)$，$\alpha_1, \alpha_2$ 为任意实常数，$g_1(x), g_2(x)$ 为任意实函数。如果数学期望 $E[g_1(X)]$ 与 $E[g_2(X)]$ 均存在，证明教材式 (2.23) 在连续型情形下成立：
$$
E\big[\alpha_1 g_1(X) + \alpha_2 g_2(X)\big] = \alpha_1 E\big[g_1(X)\big] + \alpha_2 E\big[g_2(X)\big].
$$

---

## 完整解答

### 证明思路与卡点提醒

教材在印刷页第 56 页只给出了离散型情形的证明，要求读者类比写出连续型证明。这里容易漏掉一个关键步骤：**不能直接把积分拆开！** 根据定理 2.1(2)，要证明等式 $E[\alpha_1 g_1(X) + \alpha_2 g_2(X)] = \alpha_1 E[g_1(X)] + \alpha_2 E[g_2(X)]$，必须先完成以下两步：
1. **存在性（绝对收敛性）证明**：利用绝对值三角不等式证明组合函数 $g(x) = \alpha_1 g_1(x) + \alpha_2 g_2(x)$ 满足绝对积分有限 $\int_{-\infty}^{+\infty} |g(x)| f(x)\,\mathrm{d}x < +\infty$，从而确保等式左端的期望 $E[\alpha_1 g_1(X) + \alpha_2 g_2(X)]$ 确实存在；
2. **计算与拆项**：有了绝对收敛（各自广义积分都收敛，不存在 $\infty - \infty$ 未定型），再代入公式 (2.22) 并利用定积分/广义积分的线性性质拆开即得结论。

### 完整证明过程

设连续型随机变量 $X$ 的概率密度函数为 $f(x)$（满足 $f(x) \ge 0$）。因为 $E[g_1(X)]$ 与 $E[g_2(X)]$ 存在，由连续型随机变量函数数学期望的存在条件（定理 2.1(2)）可知两个广义积分绝对收敛：
$$
\int_{-\infty}^{+\infty} |g_1(x)| f(x)\,\mathrm{d}x < +\infty, \qquad \int_{-\infty}^{+\infty} |g_2(x)| f(x)\,\mathrm{d}x < +\infty.
$$

#### 第 1 步：证明组合函数的数学期望存在
令 $g(x) = \alpha_1 g_1(x) + \alpha_2 g_2(x)$。对任意实数 $x$，由绝对值三角不等式与 $f(x) \ge 0$，得：
$$
\big|\alpha_1 g_1(x) + \alpha_2 g_2(x)\big| f(x) \le |\alpha_1| |g_1(x)| f(x) + |\alpha_2| |g_2(x)| f(x).
$$
对上式在 $(-\infty, +\infty)$ 上积分（利用非负广义积分的比较判别法）：
$$
\begin{aligned}
\int_{-\infty}^{+\infty} \big|\alpha_1 g_1(x) + \alpha_2 g_2(x)\big| f(x)\,\mathrm{d}x
&\le |\alpha_1| \int_{-\infty}^{+\infty} |g_1(x)| f(x)\,\mathrm{d}x + |\alpha_2| \int_{-\infty}^{+\infty} |g_2(x)| f(x)\,\mathrm{d}x \\
&< +\infty.
\end{aligned}
$$
由此确定 $E[\alpha_1 g_1(X) + \alpha_2 g_2(X)]$ 存在。

#### 第 2 步：代入公式 (2.22) 并利用广义积分线性性质
因为上述两项各自绝对收敛，从而也普通收敛，根据广义积分的线性运算法则及式 (2.22)：
$$
\begin{aligned}
E\big[\alpha_1 g_1(X) + \alpha_2 g_2(X)\big]
&= \int_{-\infty}^{+\infty} \big[\alpha_1 g_1(x) + \alpha_2 g_2(x)\big] f(x)\,\mathrm{d}x \\
&= \alpha_1 \int_{-\infty}^{+\infty} g_1(x) f(x)\,\mathrm{d}x + \alpha_2 \int_{-\infty}^{+\infty} g_2(x) f(x)\,\mathrm{d}x \\
&= \alpha_1 E\big[g_1(X)\big] + \alpha_2 E\big[g_2(X)\big].
\end{aligned}
$$
命题证毕。

### 检验与注记

- **特例检验**：取 $\alpha_1 = 1, \alpha_2 = 1$ 与 $g_1(x) = x, g_2(x) = a$（常数），立得连续型下的 $E(X + a) = EX + a$（教材式 (2.24)）；
- **边界提醒**：若某个 $E[g_i(X)]$ 不存在（例如柯西分布的 $g_1(x)=x$ 积分不绝对收敛），则不能套用本线性性质去随意拆积分，例如 $E[X + (-X)] = 0$ 存在，但绝不能拆成 $EX + E(-X)$。
