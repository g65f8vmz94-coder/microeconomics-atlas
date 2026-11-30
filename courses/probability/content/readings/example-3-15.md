# 证明相互独立正态随机变量之和及非零线性组合的正态再生性

## 题目与条件

来源：龙永红《概率论与数理统计》（第四版）§3.3 例 3.15（含式 (3.43)—(3.44)；印刷页第 109—110 页，PDF 第 119—120 页）。

1. **例 3.15 原题**：设随机变量 $X \sim N(\mu_1, \sigma_1^2)$，$Y \sim N(\mu_2, \sigma_2^2)$（$\sigma_1 > 0, \; \sigma_2 > 0$），且 $X$ 与 $Y$ 相互独立。证明：
   $$
   X + Y \sim N\left(\mu_1 + \mu_2, \;\; \sigma_1^2 + \sigma_2^2\right).
   $$
2. **教材延伸式 (3.44)（正态分布再生性）**：进一步给出当 $a, b$ 不全为零时，非零线性组合 $aX + bY$ 的分布推导。

---

## 完整解答

### 思路分析（独立卷积公式 + 二次指数完全平方配方）

因为 $X$ 与 $Y$ 是两个相互独立的连续型随机变量，直接套用刚刚建立的**卷积公式**（教材式 (3.41)）求出 $Z = X + Y$ 的概率密度函数 $f_{X+Y}(z)$，再把被积函数指数上关于积分变量 $x$ 的二次三项式**严格配成完全平方**：
- 含 $x$ 的高斯部分自动凑成一个标准积分为 $1$ 的一元正态密度积分，直接消去！
- 剩下的不含 $x$ 只含 $z$ 的指数项，恰好拼出均值为 $\mu_1 + \mu_2$、方差为 $\sigma_1^2 + \sigma_2^2$ 的正态分布密度公式！

### 1. 严格证明 $X + Y \sim N(\mu_1 + \mu_2, \; \sigma_1^2 + \sigma_2^2)$（式 (3.43)）

已知 $X$ 与 $Y$ 的概率密度函数分别为：
$$
f_X(x) = \frac{1}{\sqrt{2\pi}\sigma_1} e^{-\frac{(x - \mu_1)^2}{2\sigma_1^2}}, \qquad f_Y(y) = \frac{1}{\sqrt{2\pi}\sigma_2} e^{-\frac{(y - \mu_2)^2}{2\sigma_2^2}}.
$$
由独立随机变量和的卷积公式（教材式 (3.41)），对任意 $z \in (-\infty, +\infty)$：
$$
\begin{aligned}
f_{X+Y}(z)
&= \int_{-\infty}^{+\infty} f_X(x) f_Y(z - x)\,\mathrm{d}x \\
&= \int_{-\infty}^{+\infty} \frac{1}{\sqrt{2\pi}\sigma_1} e^{-\frac{(x - \mu_1)^2}{2\sigma_1^2}} \cdot \frac{1}{\sqrt{2\pi}\sigma_2} e^{-\frac{(z - x - \mu_2)^2}{2\sigma_2^2}}\,\mathrm{d}x \\
&= \int_{-\infty}^{+\infty} \frac{1}{2\pi \sigma_1 \sigma_2} \exp\!\left\{ -\frac{1}{2} \left[ \frac{(x - \mu_1)^2}{\sigma_1^2} + \frac{(z - \mu_2 - x)^2}{\sigma_2^2} \right] \right\}\,\mathrm{d}x.
\end{aligned}
$$

**核心配方步骤**：为简化书写，先记中心化代换 $t = x - \mu_1$ 与 $\tilde{z} = z - \mu_1 - \mu_2$（这样 $z - \mu_2 - x = \tilde{z} - t$，$\mathrm{d}x = \mathrm{d}t$），化简中括号内的平方和：
$$
\begin{aligned}
\frac{t^2}{\sigma_1^2} + \frac{(\tilde{z} - t)^2}{\sigma_2^2}
&= \frac{\sigma_2^2 t^2 + \sigma_1^2 (\tilde{z}^2 - 2 \tilde{z} t + t^2)}{\sigma_1^2 \sigma_2^2} \\
&= \frac{(\sigma_1^2 + \sigma_2^2) t^2 - 2 \sigma_1^2 \tilde{z} t + \sigma_1^2 \tilde{z}^2}{\sigma_1^2 \sigma_2^2} \\
&= \frac{\sigma_1^2 + \sigma_2^2}{\sigma_1^2 \sigma_2^2} \left[ t^2 - 2 \frac{\sigma_1^2 \tilde{z}}{\sigma_1^2 + \sigma_2^2} t + \left(\frac{\sigma_1^2 \tilde{z}}{\sigma_1^2 + \sigma_2^2}\right)^2 \right] + \frac{\sigma_1^2 \tilde{z}^2}{\sigma_1^2 \sigma_2^2} - \frac{\sigma_1^4 \tilde{z}^2}{\sigma_1^2 \sigma_2^2 (\sigma_1^2 + \sigma_2^2)} \\
&= \frac{\sigma_1^2 + \sigma_2^2}{\sigma_1^2 \sigma_2^2} \left( t - \frac{\sigma_1^2 \tilde{z}}{\sigma_1^2 + \sigma_2^2} \right)^2 + \frac{\tilde{z}^2}{\sigma_1^2 + \sigma_2^2}.
\end{aligned}
$$
代回原来的字母 $t = x - \mu_1$ 和 $\tilde{z} = z - \mu_1 - \mu_2$，中括号内的配方恒等式即为教材第 109 页形式：
$$
\frac{(x - \mu_1)^2}{\sigma_1^2} + \frac{(z - x - \mu_2)^2}{\sigma_2^2}
= \frac{\sigma_1^2 + \sigma_2^2}{\sigma_1^2 \sigma_2^2}\left( x - \mu_1 - \frac{\sigma_1^2 (z - \mu_1 - \mu_2)}{\sigma_1^2 + \sigma_2^2} \right)^2 + \frac{(z - \mu_1 - \mu_2)^2}{\sigma_1^2 + \sigma_2^2}.
$$

将与积分变量 $x$ 无关的常数因子与只含 $z$ 的指数项提取到积分号外面（并在系数上凑成 $\sqrt{\sigma_1^2 + \sigma_2^2}$ 与分母匹配）：
$$
\begin{aligned}
f_{X+Y}(z)
&= \frac{1}{\sqrt{2\pi}\sqrt{\sigma_1^2 + \sigma_2^2}} \exp\!\left\{ -\frac{(z - (\mu_1 + \mu_2))^2}{2(\sigma_1^2 + \sigma_2^2)} \right\} \\
&\quad \times \int_{-\infty}^{+\infty} \frac{\sqrt{\sigma_1^2 + \sigma_2^2}}{\sqrt{2\pi}\sigma_1 \sigma_2} \exp\!\left\{ -\frac{\sigma_1^2 + \sigma_2^2}{2\sigma_1^2 \sigma_2^2} \left( x - \mu_1 - \frac{\sigma_1^2 (z - \mu_1 - \mu_2)}{\sigma_1^2 + \sigma_2^2} \right)^2 \right\} \mathrm{d}x.
\end{aligned}
$$
观察后面的积分：它恰好是期望为 $\mu_1 + \frac{\sigma_1^2 (z - \mu_1 - \mu_2)}{\sigma_1^2 + \sigma_2^2}$、标准差为 $s = \dfrac{\sigma_1 \sigma_2}{\sqrt{\sigma_1^2 + \sigma_2^2}}$ 的一元正态分布密度在 $(-\infty, +\infty)$ 上的全积分，因此该积分恒等于 $1$！

于是立即得出：
$$
f_{X+Y}(z) = \frac{1}{\sqrt{2\pi}\sqrt{\sigma_1^2 + \sigma_2^2}} \exp\!\left\{ -\frac{\big[z - (\mu_1 + \mu_2)\big]^2}{2(\sigma_1^2 + \sigma_2^2)} \right\}, \qquad -\infty < z < +\infty.
$$
这就证明了 $X + Y \sim N\left(\mu_1 + \mu_2, \; \sigma_1^2 + \sigma_2^2\right)$。

### 2. 推广至一般非零线性组合 $aX + bY$（式 (3.44)）

设 $a, b$ 为不全为零的实常数，且 $X \sim N(\mu_1, \sigma_1^2)$ 与 $Y \sim N(\mu_2, \sigma_2^2)$ 相互独立：
- 若 $a \neq 0$ 且 $b \neq 0$：由第 2 章定理 2.6，仿射变换分别有 $aX \sim N(a\mu_1, \; a^2 \sigma_1^2)$ 与 $bY \sim N(b\mu_2, \; b^2 \sigma_2^2)$；再由 §3.2 定理 3.2，独立变量各自的函数 $aX$ 与 $bY$ 依然相互独立！直接套用第 1 步刚证的结论，立得：
  $$
  aX + bY \sim N\!\left( a\mu_1 + b\mu_2, \;\; a^2 \sigma_1^2 + b^2 \sigma_2^2 \right);
  $$
- 若其中一个为零（例如 $a \neq 0, b = 0$）：直接退化为 $aX \sim N(a\mu_1, a^2\sigma_1^2)$，与上述公式代入 $b = 0$ 后仍完全一致！

### 结果与易错提醒

- $X + Y \sim N(\mu_1 + \mu_2, \; \sigma_1^2 + \sigma_2^2)$，$aX + bY \sim N(a\mu_1 + b\mu_2, \; a^2\sigma_1^2 + b^2\sigma_2^2)$（$a, b$ 不全为 $0$）。

**正负号防错检验**：
特别注意独立正态变量**之差** $X - Y$（取 $a = 1, \; b = -1$）：均值为 $\mu_1 - \mu_2$，但方差是 **$1^2 \sigma_1^2 + (-1)^2 \sigma_2^2 = \sigma_1^2 + \sigma_2^2$（仍是加号不是减号！）**，因为两个独立误差相减不会抵消随机波动，波动的方差反而照样累加！
