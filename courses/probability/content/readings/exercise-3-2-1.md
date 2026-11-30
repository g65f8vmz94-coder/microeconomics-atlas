# 由独立边缘分布函数求联合分布、平方变量联合分布与矩形概率

## 题目与条件

来源：龙永红《概率论与数理统计》（第四版）§3.2 练习 3.2 第 1 题（印刷页第 104—105 页，PDF 第 114—115 页；书末答案见印刷页第 278 页，PDF 第 288 页）。

已知随机变量 $X$ 和 $Y$ 的分布函数 $F_X(x)$，$F_Y(y)$ 分别为：
$$
F_X(x) = \begin{cases}
0, & x < 0, \\
\dfrac{x}{2}, & 0 \le x \le 2, \\
1, & x > 2;
\end{cases}
\qquad
F_Y(y) = \begin{cases}
0, & y < 1, \\
y - 1, & 1 \le y \le 2, \\
1, & y > 2,
\end{cases}
$$
且已知 $X$ 与 $Y$ 相互独立。求：
1. $(X, Y)$ 的联合分布函数 $F(x, y)$；
2. 令 $\xi = X^2$，$\eta = Y^2$，求 $(\xi, \eta)$ 的联合分布函数 $G(x, y)$；
3. 概率 $P\!\left\{ X < 1, \; Y > \dfrac{3}{2} \right\}$。

---

## 完整解答

### 1. 求 $(X, Y)$ 的联合分布函数 $F(x, y)$

因为 $X$ 与 $Y$ 相互独立，根据定义 3.6，对任意实数 $(x, y) \in \mathbb{R}^2$ 恒有：
$$
F(x, y) = F_X(x) F_Y(y).
$$
将 $F_X(x)$（有效区间 $[0, 2]$）与 $F_Y(y)$（有效区间 $[1, 2]$）的各分段组合起来讨论：
- **当 $x < 0$ 或 $y < 1$ 时**：$F_X(x) = 0$ 或 $F_Y(y) = 0$，故乘积 $F(x, y) = 0$；
- **当 $0 \le x \le 2$ 且 $1 \le y \le 2$ 时**：$F(x, y) = \dfrac{x}{2} \cdot (y - 1) = \dfrac{x(y - 1)}{2}$；
- **当 $0 \le x \le 2$ 且 $y > 2$ 时**：$F_Y(y) = 1$，故 $F(x, y) = \dfrac{x}{2} \cdot 1 = \dfrac{x}{2}$；
- **当 $x > 2$ 且 $1 \le y \le 2$ 时**：$F_X(x) = 1$，故 $F(x, y) = 1 \cdot (y - 1) = y - 1$；
- **当 $x > 2$ 且 $y > 2$ 时**：$F_X(x) = 1$ 且 $F_Y(y) = 1$，故 $F(x, y) = 1$。

综上：
$$
F(x, y) = \begin{cases}
0, & x < 0 \text{ 或 } y < 1, \\
\dfrac{x(y - 1)}{2}, & 0 \le x \le 2, \; 1 \le y \le 2, \\
\dfrac{x}{2}, & 0 \le x \le 2, \; y > 2, \\
y - 1, & x > 2, \; 1 \le y \le 2, \\
1, & x > 2, \; y > 2.
\end{cases}
$$

---

### 2. 求 $(\xi, \eta) = (X^2, Y^2)$ 的联合分布函数 $G(x, y)$

因为 $X$ 与 $Y$ 相互独立，由**定理 3.2**（独立变量的函数仍相互独立）知，$\xi = X^2$ 与 $\eta = Y^2$ 也相互独立！因此只需先分别求出 $\xi$ 和 $\eta$ 各自的边缘分布函数 $G_\xi(x)$ 与 $G_\eta(y)$，再相乘即得 $G(x, y) = G_\xi(x) G_\eta(y)$。

1. **求 $\xi = X^2$ 的边缘分布函数 $G_\xi(x)$**：
   由 $F_X(x)$ 知 $X \sim U[0, 2]$（几乎必然非负，取值落入 $[0, 2]$，从而 $\xi = X^2$ 取值落入 $[0, 4]$）：
   - 当 $x < 0$ 时，$G_\xi(x) = P\{X^2 \le x\} = 0$；
   - 当 $x \ge 0$ 时，因 $X \ge 0$ 几乎必然（事实上 $\{X < 0\}$ 概率为 $0$，或写 $\{-\sqrt{x} \le X \le \sqrt{x}\}$ 并注意 $F_X(-\sqrt{x}) = 0$），有 $G_\xi(x) = F_X(\sqrt{x}) - F_X(-\sqrt{x}) = F_X(\sqrt{x})$：
     - 当 $0 \le x \le 4$（即 $0 \le \sqrt{x} \le 2$）时，$G_\xi(x) = \dfrac{\sqrt{x}}{2}$；
     - 当 $x > 4$（即 $\sqrt{x} > 2$）时，$G_\xi(x) = 1$。
   即：
   $$
   G_\xi(x) = \begin{cases}
   0, & x < 0, \\
   \dfrac{\sqrt{x}}{2}, & 0 \le x \le 4, \\
   1, & x > 4.
   \end{cases}
   $$

2. **求 $\eta = Y^2$ 的边缘分布函数 $G_\eta(y)$**：
   由 $F_Y(y)$ 知 $Y \sim U[1, 2]$（几乎必然落入 $[1, 2]$，从而 $\eta = Y^2$ 取值落入 $[1, 4]$）：
   - 当 $y < 1$ 时（无论 $y < 0$ 还是 $0 \le y < 1$，均因 $F_Y(\sqrt{y}) = 0$），$G_\eta(y) = 0$；
   - 当 $1 \le y \le 4$（即 $1 \le \sqrt{y} \le 2$）时，$G_\eta(y) = P\{Y \le \sqrt{y}\} = F_Y(\sqrt{y}) = \sqrt{y} - 1$；
   - 当 $y > 4$（即 $\sqrt{y} > 2$）时，$G_\eta(y) = 1$。
   即：
   $$
   G_\eta(y) = \begin{cases}
   0, & y < 1, \\
   \sqrt{y} - 1, & 1 \le y \le 4, \\
   1, & y > 4.
   \end{cases}
   $$

3. **相乘得联合分布函数 $G(x, y) = G_\xi(x) G_\eta(y)$**：
   $$
   G(x, y) = \begin{cases}
   0, & x < 0 \text{ 或 } y < 1, \\
   \dfrac{\sqrt{x}(\sqrt{y} - 1)}{2}, & 0 \le x \le 4, \; 1 \le y \le 4, \\
   \dfrac{\sqrt{x}}{2}, & 0 \le x \le 4, \; y > 4, \\
   \sqrt{y} - 1, & x > 4, \; 1 \le y \le 4, \\
   1, & x > 4, \; y > 4.
   \end{cases}
   $$

---

### 3. 求概率 $P\!\left\{ X < 1, \; Y > \dfrac{3}{2} \right\}$

由定理 3.1，$X$ 与 $Y$ 相互独立推出事件 $\{X < 1\}$ 与 $\{Y > \frac{3}{2}\}$ 相互独立，再注意到 $F_X(x), F_Y(y)$ 均为连续分布函数（单点概率为 $0$）：
$$
\begin{aligned}
P\!\left\{ X < 1, \; Y > \frac{3}{2} \right\}
&= P\{X < 1\} \cdot P\!\left\{ Y > \frac{3}{2} \right\} \\
&= F_X(1) \cdot \left[ 1 - F_Y\!\left(\frac{3}{2}\right) \right] \\
&= \frac{1}{2} \times \left[ 1 - \left(\frac{3}{2} - 1\right) \right] \\
&= \frac{1}{2} \times \frac{1}{2} = \frac{1}{4}.
\end{aligned}
$$

### 结果汇总与检验

- (1) $F(x, y)$ 与 (2) $G(x, y)$ 如上五段式分布函数（与教材印刷页第 278 页参考答案完全一致）；
- (3) $P\!\left\{ X < 1, \; Y > \dfrac{3}{2} \right\} = \dfrac{1}{4}$。

**直接验证第 (3) 问（由矩形积分核对）**：
因为 $X \sim U[0, 2]$ 与 $Y \sim U[1, 2]$ 独立，$(X, Y)$ 相当于在面积为 $2 \times 1 = 2$ 的矩形 $[0, 2] \times [1, 2]$ 上均匀分布；事件 $\{X < 1, Y > 1.5\}$ 对应子矩形 $[0, 1) \times (1.5, 2]$，其面积为 $1 \times 0.5 = 0.5$，面积比 $\frac{0.5}{2} = \frac{1}{4}$，完全吻合！
