# 均匀、指数与拉普拉斯三类连续分布的数学期望

## 题目与条件

来源：龙永红《概率论与数理统计》（第四版）§2.2 练习 2.2 第 2 题（印刷页第 61 页，PDF 第 71 页；书末答案见印刷页第 274 页，PDF 第 284 页）。

求服从下列各概率分布的连续型随机变量 $X$ 的数学期望：

1. $[a, b]$（$a < b$）上的均匀分布；
2. 密度函数 $f(x) = \begin{cases} \dfrac{1}{2} e^{-x/2}, & x > 0, \\ 0, & x \le 0; \end{cases}$
3. 密度函数 $f(x) = \dfrac{1}{4} e^{-|x|/2}$，$x \in (-\infty, +\infty)$。

---

## 完整解答

### 解题通法

由连续型随机变量数学期望的定义（定义 2.7）：先核实广义积分 $\int_{-\infty}^{+\infty} |x| f(x)\,\mathrm{d}x < +\infty$（绝对收敛，确保期望存在），再计算
$$
EX = \int_{-\infty}^{+\infty} x f(x)\,\mathrm{d}x.
$$

### (1) $[a, b]$ 上的均匀分布

$[a, b]$ 上均匀分布的密度函数为
$$
f(x) = \begin{cases}
\dfrac{1}{b - a}, & a \le x \le b, \\
0, & \text{其他}.
\end{cases}
$$
因密度仅在有限闭区间 $[a, b]$ 上非零且为常数，绝对可积性显然成立。计算期望：
$$
\begin{aligned}
EX &= \int_{-\infty}^{+\infty} x f(x)\,\mathrm{d}x \\
   &= \int_{a}^{b} x \cdot \frac{1}{b - a}\,\mathrm{d}x \\
   &= \frac{1}{b - a} \left[ \frac{x^2}{2} \right]_{a}^{b} \\
   &= \frac{b^2 - a^2}{2(b - a)} \\
   &= \frac{(b - a)(b + a)}{2(b - a)} \\
   &= \frac{a + b}{2}.
\end{aligned}
$$
几何直观上，矩形密度曲线关于区间中点 $\frac{a + b}{2}$ 对称，重心就在中点。

### (2) 参数为 $\frac{1}{2}$ 的指数分布

这里密度函数仅在 $(0, +\infty)$ 上非零，且 $x > 0$ 时 $|x| = x$，因此只需证明积分收敛并直接计算（利用分部积分法）：
$$
\begin{aligned}
EX &= \int_{-\infty}^{+\infty} x f(x)\,\mathrm{d}x \\
   &= \int_{0}^{+\infty} x \cdot \frac{1}{2} e^{-x/2}\,\mathrm{d}x.
\end{aligned}
$$
令 $u = x$，$\mathrm{d}v = \frac{1}{2} e^{-x/2}\,\mathrm{d}x = -\,\mathrm{d}\!\left(e^{-x/2}\right)$，使用分部积分公式（注意 $\lim_{x \to +\infty} x e^{-x/2} = 0$，由洛必达法则立得）：
$$
\begin{aligned}
EX &= \left[ -x e^{-x/2} \right]_{0}^{+\infty} + \int_{0}^{+\infty} e^{-x/2}\,\mathrm{d}x \\
   &= (0 - 0) + \left[ -2 e^{-x/2} \right]_{0}^{+\infty} \\
   &= 0 - (-2 \cdot 1) \\
   &= 2.
\end{aligned}
$$
由于所有被积项非负且积分值为有限数 $2$，绝对收敛性一并得到验证。

### (3) 对称双指数（拉普拉斯）分布

先必须验证绝对积分是否有限（千万不要未检验收敛性就直接套用奇函数结论！）：
注意到当 $x \in (-\infty, +\infty)$ 时，$|x| \cdot \frac{1}{4} e^{-|x|/2}$ 是偶函数，于是
$$
\begin{aligned}
\int_{-\infty}^{+\infty} |x| f(x)\,\mathrm{d}x
&= \int_{-\infty}^{+\infty} |x| \cdot \frac{1}{4} e^{-|x|/2}\,\mathrm{d}x \\
&= 2 \int_{0}^{+\infty} x \cdot \frac{1}{4} e^{-x/2}\,\mathrm{d}x \\
&= \int_{0}^{+\infty} x \cdot \frac{1}{2} e^{-x/2}\,\mathrm{d}x \\
&= 2 < +\infty \qquad (\text{恰为第 (2) 问积分值!}).
\end{aligned}
$$
因此随机变量 $X$ 的数学期望确定存在。现在计算期望：
$$
EX = \int_{-\infty}^{+\infty} x \cdot \frac{1}{4} e^{-|x|/2}\,\mathrm{d}x.
$$
由于广义积分绝对收敛（故 $\int_0^{+\infty}$ 与 $\int_{-\infty}^{0}$ 各自收敛，不存在 $\infty - \infty$ 未定型），而被积函数 $x \cdot \frac{1}{4} e^{-|x|/2}$ 为奇函数、积分域 $(-\infty, +\infty)$ 关于原点对称，故：
$$
EX = 0.
$$

### 结果汇总与检验

- (1) $EX = \dfrac{a + b}{2}$；
- (2) $EX = 2$；
- (3) $EX = 0$。

与教材印刷页第 274 页参考答案完全一致。

**规范性附加检验**：对第 (3) 问再顺便验算密度积分为 $1$：
$$
\int_{-\infty}^{+\infty} \frac{1}{4} e^{-|x|/2}\,\mathrm{d}x = 2 \int_{0}^{+\infty} \frac{1}{4} e^{-x/2}\,\mathrm{d}x = \int_{0}^{+\infty} \frac{1}{2} e^{-x/2}\,\mathrm{d}x = \left[-e^{-x/2}\right]_0^{+\infty} = 1,
$$
并可将其看成第 (2) 问单边指数分布按 $\frac{1}{2}$ 概率取 $+Y$、$\frac{1}{2}$ 概率取 $-Y$ 的对称混合，从而均值立刻等于 $\frac{1}{2}(2) + \frac{1}{2}(-2) = 0$。
