# 由和差正态联合密度反求原变量 X 和 Y 的密度函数

## 题目与条件

来源：龙永红《概率论与数理统计》（第四版）§3.3 练习 3.3 第 5 题（印刷页第 115 页，PDF 第 125 页；书末答案见印刷页第 280 页，PDF 第 290 页）。

已知 $(X, Y)$ 为二维随机向量，令 $X_1 = X + Y$，$X_2 = X - Y$，$(X_1, X_2)$ 的联合概率密度函数为
$$
\varphi(x_1, x_2) = \frac{1}{2\sqrt{3}\,\pi} \exp\!\left\{ -\frac{1}{2} \left[ \frac{(x_1 - 4)^2}{3} + (x_2 - 2)^2 \right] \right\}, \qquad (x_1, x_2) \in \mathbb{R}^2.
$$
分别求 $X$ 和 $Y$ 的概率密度函数。

---

## 完整解答

### 1. 分解 $(X_1, X_2)$ 的联合密度，识别独立正态分量

观察 $\varphi(x_1, x_2)$ 的结构，可将其因式分解为仅含 $x_1$ 与仅含 $x_2$ 的两项乘积：
$$
\varphi(x_1, x_2) = \left[ \frac{1}{\sqrt{2\pi}\cdot \sqrt{3}} \exp\!\left( -\frac{(x_1 - 4)^2}{2 \times 3} \right) \right] \cdot \left[ \frac{1}{\sqrt{2\pi}\cdot 1} \exp\!\left( -\frac{(x_2 - 2)^2}{2 \times 1} \right) \right] = \varphi_1(x_1) \varphi_2(x_2),
$$
其中：
- $2\sqrt{3}\,\pi = \sqrt{2\pi\cdot 3} \cdot \sqrt{2\pi\cdot 1}$ 恰好匹配两个一维正态密度的归一化常数乘积；
- 由此立即可见：**$X_1$ 与 $X_2$ 相互独立**，且
  $$
  X_1 \sim N(4, 3), \qquad X_2 \sim N(2, 1).
  $$

### 2. 用线性关系反解 $X$ 与 $Y$，利用独立正态变量线性组合求边缘密度

由 $X_1 = X + Y$ 与 $X_2 = X - Y$ 解线性方程组，将 $X, Y$ 表为 $X_1, X_2$ 的线性组合：
$$
X = \frac{X_1 + X_2}{2} = \frac{1}{2} X_1 + \frac{1}{2} X_2, \qquad Y = \frac{X_1 - X_2}{2} = \frac{1}{2} X_1 - \frac{1}{2} X_2.
$$

因为 $X_1 \sim N(4, 3)$ 与 $X_2 \sim N(2, 1)$ 相互独立，由 §3.3 公式 (3.44)（或定理 3.4：独立正态随机变量的非零线性组合仍服从正态分布），$X$ 与 $Y$ 均服从一维正态分布：

1. **求 $X$ 的分布与密度函数**：
   $$
   \begin{aligned}
   E(X) &= \frac{1}{2} E(X_1) + \frac{1}{2} E(X_2) = \frac{4 + 2}{2} = 3, \\
   D(X) &= \left(\frac{1}{2}\right)^2 D(X_1) + \left(\frac{1}{2}\right)^2 D(X_2) = \frac{3 + 1}{4} = 1.
   \end{aligned}
   $$
   所以 $X \sim N(3, 1)$，其密度函数为
   $$
   f_X(x) = \frac{1}{\sqrt{2\pi}} e^{-\frac{(x - 3)^2}{2}}, \qquad -\infty < x < +\infty.
   $$

2. **求 $Y$ 的分布与密度函数**：
   $$
   \begin{aligned}
   E(Y) &= \frac{1}{2} E(X_1) - \frac{1}{2} E(X_2) = \frac{4 - 2}{2} = 1, \\
   D(Y) &= \left(\frac{1}{2}\right)^2 D(X_1) + \left(-\frac{1}{2}\right)^2 D(X_2) = \frac{3 + 1}{4} = 1.
   \end{aligned}
   $$
   （注意方差系数平方后正负号一致：$D\!\left(\frac{X_1 - X_2}{2}\right) = \frac{1}{4}D(X_1) + \frac{1}{4}D(X_2) = 1$，切勿写成减法！）
   所以 $Y \sim N(1, 1)$，其密度函数为
   $$
   f_Y(y) = \frac{1}{\sqrt{2\pi}} e^{-\frac{(y - 1)^2}{2}}, \qquad -\infty < y < +\infty.
   $$

### 结果汇总与检验

$$
\begin{aligned}
f_X(x) &= \frac{1}{\sqrt{2\pi}} e^{-\frac{(x - 3)^2}{2}}, \qquad x \in \mathbb{R}, \\
f_Y(y) &= \frac{1}{\sqrt{2\pi}} e^{-\frac{(y - 1)^2}{2}}, \qquad y \in \mathbb{R}.
\end{aligned}
$$
与教材印刷页第 280 页参考答案完全一致。

**雅可比逆变换直算检验（不依赖公式 (3.44) 亦可验证）**：
变换 $x_1 = x + y, \; x_2 = x - y$ 的雅可比行列式为 $\frac{\partial(x_1, x_2)}{\partial(x, y)} = \det\begin{pmatrix} 1 & 1 \\ 1 & -1 \end{pmatrix} = -2$，故 $(X, Y)$ 的联合密度为 $f(x, y) = |-2| \varphi(x + y, x - y) = \frac{1}{\sqrt{3}\,\pi} \exp\!\left\{-\frac{2}{3}\big[(x-3)^2 - (x-3)(y-1) + (y-1)^2\big]\right\}$。对照二维正态标准型 $N(\mu_1, \mu_2, \sigma_1^2, \sigma_2^2, \rho)$（其中 $2\pi\sigma_1\sigma_2\sqrt{1-\rho^2} = 2\pi\cdot 1\cdot 1\cdot\frac{\sqrt{3}}{2} = \sqrt{3}\,\pi$，$\frac{1}{2(1-\rho^2)} = \frac{2}{3}$ 且 $2\rho = 1 \implies \rho = \frac{1}{2}$），直接读出 $(X, Y) \sim N(3, 1, 1, 1, \frac{1}{2})$，从而 $X \sim N(3, 1)$、$Y \sim N(1, 1)$，同时印证了 $X$ 与 $Y$ 虽同为 $N(\cdot, 1)$ 却**不独立**（$\rho = \frac{1}{2} \neq 0$）！
