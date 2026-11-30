# 证明二元正态分布下相互独立与零相关（ρ = 0）等价

## 题目与条件

来源：龙永红《概率论与数理统计》（第四版）§3.2 例 3.11（印刷页第 104 页，PDF 第 114 页）。

设二维随机向量 $(X, Y)$ 服从参数为 $(\mu_1, \mu_2; \; \sigma_1^2, \sigma_2^2; \; \rho)$ 的二元正态分布（其中 $\sigma_1 > 0, \; \sigma_2 > 0, \; |\rho| < 1$）。证明：$X$ 与 $Y$ 相互独立的**充要条件**是 $\rho = 0$。

---

## 完整解答

### 思路提示（“充要条件”需把正反两个方向同时证足）

由 §3.1 节已经求得二元正态分布 $(X, Y)$ 的两个边缘分布分别为 $X \sim N(\mu_1, \sigma_1^2)$ 与 $Y \sim N(\mu_2, \sigma_2^2)$，它们的密度函数在全平面上处处严格为正。根据连续型随机变量独立性判定定理（定理 3.4）：
$$
X \text{ 与 } Y \text{ 相互独立} \iff \text{对全平面几乎处处 } \varphi(x, y) = \varphi_X(x) \varphi_Y(y)
$$
（又因为正态联合密度与边缘密度乘积都是全平面上的**连续函数**，所以“几乎处处相等”直接等价于“对**一切** $(x, y) \in \mathbb{R}^2$ 恒相等”！）。

下面严格证明“$\rho = 0$”与“恒等式 $\varphi(x, y) \equiv \varphi_X(x) \varphi_Y(y)$”互为充要条件。

### 双向严格证明过程

先写出联合密度与两边缘密度的精确表达式：
$$
\begin{aligned}
\varphi(x, y) &= \frac{1}{2\pi \sigma_1 \sigma_2 \sqrt{1 - \rho^2}} \exp\!\left\{ -\frac{1}{2(1 - \rho^2)} \left[ \frac{(x - \mu_1)^2}{\sigma_1^2} - 2\rho \frac{(x - \mu_1)(y - \mu_2)}{\sigma_1 \sigma_2} + \frac{(y - \mu_2)^2}{\sigma_2^2} \right] \right\}, \\
\varphi_X(x) \varphi_Y(y) &= \frac{1}{2\pi \sigma_1 \sigma_2} \exp\!\left\{ -\frac{1}{2} \left[ \frac{(x - \mu_1)^2}{\sigma_1^2} + \frac{(y - \mu_2)^2}{\sigma_2^2} \right] \right\}.
\end{aligned}
$$

#### 1. 充分性证明（由 $\rho = 0$ 推出 $X$ 与 $Y$ 相互独立）
当 $\rho = 0$ 时，将其代入 $\varphi(x, y)$ 的表达式中，分母 $\sqrt{1 - 0^2} = 1$，指数中交叉项 $-2\rho \frac{(x-\mu_1)(y-\mu_2)}{\sigma_1\sigma_2}$ 彻底归零，于是对任意 $(x, y) \in \mathbb{R}^2$：
$$
\begin{aligned}
\varphi(x, y) &= \frac{1}{2\pi \sigma_1 \sigma_2} \exp\!\left\{ -\frac{1}{2} \left[ \frac{(x - \mu_1)^2}{\sigma_1^2} + \frac{(y - \mu_2)^2}{\sigma_2^2} \right] \right\} \\
              &= \left( \frac{1}{\sqrt{2\pi}\sigma_1} e^{-\frac{(x - \mu_1)^2}{2\sigma_1^2}} \right) \left( \frac{1}{\sqrt{2\pi}\sigma_2} e^{-\frac{(y - \mu_2)^2}{2\sigma_2^2}} \right) \\
              &= \varphi_X(x) \varphi_Y(y).
\end{aligned}
$$
由定理 3.4 立知 $X$ 与 $Y$ 相互独立。

#### 2. 必要性证明（由 $X$ 与 $Y$ 相互独立推出 $\rho = 0$）
假设 $X$ 与 $Y$ 相互独立。由定理 3.4 及三个密度函数的连续性，恒等式
$$
\varphi(x, y) = \varphi_X(x) \varphi_Y(y)
$$
必须在全平面任意点 $(x, y) \in \mathbb{R}^2$ 上成立。特别地，取二元正态峰顶中心点 $(x, y) = (\mu_1, \mu_2)$ 代入该恒等式（此时指数括号内所有项均为 $0$，从而 $e^0 = 1$）：
$$
\varphi(\mu_1, \mu_2) = \frac{1}{2\pi \sigma_1 \sigma_2 \sqrt{1 - \rho^2}}, \qquad \varphi_X(\mu_1)\varphi_Y(\mu_2) = \frac{1}{2\pi \sigma_1 \sigma_2}.
$$
由两边相等得到方程：
$$
\frac{1}{2\pi \sigma_1 \sigma_2 \sqrt{1 - \rho^2}} = \frac{1}{2\pi \sigma_1 \sigma_2}.
$$
因为 $\sigma_1 > 0, \; \sigma_2 > 0$，两边消去正系数并取倒数后平方，得：
$$
\sqrt{1 - \rho^2} = 1 \implies 1 - \rho^2 = 1 \implies \rho^2 = 0 \implies \rho = 0.
$$

综合充分性与必要性，证得：对服从二元正态分布的随机向量 $(X, Y)$，$X$ 与 $Y$ 相互独立的充要条件是 $\rho = 0$。

### 重要理论注记与边界警示

- **为什么不能把结论过度推广到非二元正态分布？**
  §3.4 将说明 $\rho$ 是相关系数。对于方差有限且均为正的随机变量，独立可推出相关系数为零；反过来需要额外条件。本题的额外条件是联合分布为二元正态。仅有两个正态边缘不足以推出该逆命题。
