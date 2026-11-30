# 二元正态分布的条件密度与条件正态分布参数推导

## 题目与条件

来源：龙永红《概率论与数理统计》（第四版）§3.2 例 3.9（含第 103 页“想一想”；印刷页第 102—103 页，PDF 第 112—113 页）。

设二维随机向量 $(X, Y)$ 服从参数为 $(\mu_1, \mu_2; \; \sigma_1^2, \sigma_2^2; \; \rho)$ 的二元正态分布（其中 $\sigma_1 > 0, \; \sigma_2 > 0, \; |\rho| < 1$）。
1. 求在 $Y = y$ 的条件下 $X$ 的条件密度函数 $f_{X|Y}(x \mid y)$，以及在 $X = x$ 的条件下 $Y$ 的条件密度函数 $f_{Y|X}(y \mid x)$；
2. **教材“想一想”拓展问**：将二元正态分布密度函数表示成两个一元正态分布密度函数的乘积，说明这一表示具有什么特点，并分析 $\rho = 0$ 时的特殊性。

---

## 完整解答

### 思路分析（配方消元法 + 识别一元正态分布参数）

由 §3.1 节已经严格推导了二元正态分布的两个一维边缘分布：
$$
X \sim N(\mu_1, \sigma_1^2), \qquad Y \sim N(\mu_2, \sigma_2^2),
$$
它们的边缘概率密度函数在全实数轴上**处处严格大于 $0$**（$f_X(x) > 0, \; f_Y(y) > 0$ 对一切 $x, y \in \mathbb{R}$ 成立）。因此对**任意**固定实数 $y$（或 $x$），条件密度均直接由联合密度除以边缘密度 $f_{X|Y}(x \mid y) = \frac{f(x,y)}{f_Y(y)}$（或 $\frac{f(x,y)}{f_X(x)}$）计算。代数化的核心技巧是把分子与分母中的指数项相减，直接配成关于条件变量的一元完全平方！

### 1. 严格推导 $f_{X|Y}(x \mid y)$ 与 $f_{Y|X}(y \mid x)$

#### (1) 推导 $f_{X|Y}(x \mid y)$
代入二元正态联合密度公式（教材式 (3.18)）和 $Y$ 的边缘正态密度 $f_Y(y) = \dfrac{1}{\sqrt{2\pi}\sigma_2} e^{-\frac{(y - \mu_2)^2}{2\sigma_2^2}}$：
$$
\begin{aligned}
f_{X|Y}(x \mid y)
&= \frac{f(x, y)}{f_Y(y)} \\
&= \frac{\dfrac{1}{2\pi \sigma_1 \sigma_2 \sqrt{1 - \rho^2}} \exp\!\left\{ -\dfrac{1}{2(1 - \rho^2)} \left[ \dfrac{(x - \mu_1)^2}{\sigma_1^2} - 2\rho \dfrac{(x - \mu_1)(y - \mu_2)}{\sigma_1 \sigma_2} + \dfrac{(y - \mu_2)^2}{\sigma_2^2} \right] \right\}}{\dfrac{1}{\sqrt{2\pi}\sigma_2} \exp\!\left\{ -\dfrac{(y - \mu_2)^2}{2\sigma_2^2} \right\}}.
\end{aligned}
$$
先约去系数 $\sqrt{2\pi} \sigma_2$，再将分母的指数移到分子（变成加号），通分合并两项含 $\frac{(y - \mu_2)^2}{\sigma_2^2}$ 的指数幂：
$$
\begin{aligned}
-\frac{1}{2(1 - \rho^2)}\left[ \frac{(x - \mu_1)^2}{\sigma_1^2} - 2\rho \frac{(x - \mu_1)(y - \mu_2)}{\sigma_1 \sigma_2} + \frac{(y - \mu_2)^2}{\sigma_2^2} \right] + \frac{(y - \mu_2)^2}{2\sigma_2^2}
&= -\frac{1}{2(1 - \rho^2)}\left[ \frac{(x - \mu_1)^2}{\sigma_1^2} - 2\rho \frac{(x - \mu_1)(y - \mu_2)}{\sigma_1 \sigma_2} + \frac{(y - \mu_2)^2}{\sigma_2^2} - (1 - \rho^2)\frac{(y - \mu_2)^2}{\sigma_2^2} \right] \\
&= -\frac{1}{2(1 - \rho^2)}\left[ \left(\frac{x - \mu_1}{\sigma_1}\right)^2 - 2\rho \left(\frac{x - \mu_1}{\sigma_1}\right)\left(\frac{y - \mu_2}{\sigma_2}\right) + \rho^2 \left(\frac{y - \mu_2}{\sigma_2}\right)^2 \right] \\
&= -\frac{1}{2(1 - \rho^2)} \left( \frac{x - \mu_1}{\sigma_1} - \rho \frac{y - \mu_2}{\sigma_2} \right)^2.
\end{aligned}
$$
从括号内部把 $\dfrac{1}{\sigma_1}$ 提出平方外（即分子分母调整成以 $x$ 为标准一次项的形式），得：
$$
-\frac{1}{2\sigma_1^2 (1 - \rho^2)} \left[ x - \left( \mu_1 + \rho \frac{\sigma_1}{\sigma_2}(y - \mu_2) \right) \right]^2.
$$
代回密度表达式：
$$
f_{X|Y}(x \mid y) = \frac{1}{\sqrt{2\pi}\,\big(\sigma_1\sqrt{1 - \rho^2}\big)} \exp\!\left\{ -\frac{\left[ x - \left(\mu_1 + \rho \dfrac{\sigma_1}{\sigma_2}(y - \mu_2)\right) \right]^2}{2 \sigma_1^2 (1 - \rho^2)} \right\}, \qquad -\infty < x < +\infty.
$$
对照一元正态分布密度函数立刻看出：**在给定 $Y = y$ 的条件下，$X$ 仍然服从一元正态分布**：
$$
(X \mid Y = y) \sim N\!\left( \mu_1 + \rho \frac{\sigma_1}{\sigma_2}(y - \mu_2), \;\; \sigma_1^2 (1 - \rho^2) \right).
$$

#### (2) 对称写出 $f_{Y|X}(y \mid x)$
把指标 $1 \leftrightarrow 2$、$x \leftrightarrow y$ 互换，同理立刻得到：
$$
f_{Y|X}(y \mid x) = \frac{1}{\sqrt{2\pi}\,\big(\sigma_2\sqrt{1 - \rho^2}\big)} \exp\!\left\{ -\frac{\left[ y - \left(\mu_2 + \rho \dfrac{\sigma_2}{\sigma_1}(x - \mu_1)\right) \right]^2}{2 \sigma_2^2 (1 - \rho^2)} \right\}, \qquad -\infty < y < +\infty.
$$
即：**在给定 $X = x$ 的条件下，$Y$ 服从一元正态分布**：
$$
(Y \mid X = x) \sim N\!\left( \mu_2 + \rho \frac{\sigma_2}{\sigma_1}(x - \mu_1), \;\; \sigma_2^2 (1 - \rho^2) \right).
$$

### 2. 解答“想一想”：乘法分解的特点及 $\rho = 0$ 的特殊性

根据密度乘法公式 $f(x, y) = f_Y(y) f_{X|Y}(x \mid y)$（或 $f_X(x) f_{Y|X}(y \mid x)$），二元正态分布密度可以分解为两个一元正态分布密度的乘积：
$$
f(x, y) = \underbrace{\frac{1}{\sqrt{2\pi}\sigma_2} e^{-\frac{(y - \mu_2)^2}{2\sigma_2^2}}}_{N(\mu_2, \sigma_2^2)} \cdot \underbrace{\frac{1}{\sqrt{2\pi}\sigma_1\sqrt{1 - \rho^2}} e^{-\frac{\left[x - \left(\mu_1 + \rho \frac{\sigma_1}{\sigma_2}(y - \mu_2)\right)\right]^2}{2\sigma_1^2(1 - \rho^2)}}}_{N\big(\mu_1 + \rho \frac{\sigma_1}{\sigma_2}(y - \mu_2), \; \sigma_1^2(1 - \rho^2)\big)}.
$$
这一分解展现出三大鲜明特征：
1. **条件均值是条件变量的线性函数**：$E(X \mid Y = y) = \mu_1 + \rho\frac{\sigma_1}{\sigma_2}(y - \mu_2)$ 随观测值 $y$ 呈直线变化（这就是回归直线）；
2. **条件方差与观测值 $y$ 无关（同方差性）**：条件方差 $D(X \mid Y = y) = \sigma_1^2(1 - \rho^2)$ 是不含 $y$ 的常数！而且只要 $\rho \neq 0$，就有 $\sigma_1^2(1 - \rho^2) < \sigma_1^2$，说明知道 $Y = y$ 的信息可以**严格压缩预测 $X$ 的不确定性（方差按比例 $(1 - \rho^2)$ 缩减）**；
3. **$\rho = 0$ 时的退化特殊性**：当 $\rho = 0$ 时，条件分布中的两处依赖瞬间全部消失——条件均值退化为无条件均值 $\mu_1$，条件方差还原为无条件方差 $\sigma_1^2$，即条件密度 $f_{X|Y}(x \mid y) \equiv f_X(x)$ 完全不随 $y$ 变化！此时乘法分解变成 $f(x, y) = f_X(x) f_Y(y)$，标志着 $X$ 与 $Y$ 彻底相互独立。

### 结果汇总与极值检验

- $X \mid Y = y \sim N\!\left(\mu_1 + \rho\dfrac{\sigma_1}{\sigma_2}(y - \mu_2), \; \sigma_1^2(1 - \rho^2)\right)$；
- $Y \mid X = x \sim N\!\left(\mu_2 + \rho\dfrac{\sigma_2}{\sigma_1}(x - \mu_1), \; \sigma_2^2(1 - \rho^2)\right)$。

**边缘整合检验**：
令 $\rho \to \pm 1$（高度相关极限）：条件方差 $\sigma_1^2(1 - \rho^2) \to 0$，即给定 $Y = y$ 后 $X$ 几乎退化为确定直线 $x = \mu_1 \pm \frac{\sigma_1}{\sigma_2}(y - \mu_2)$ 上的点！完全吻合几何退化直觉。
