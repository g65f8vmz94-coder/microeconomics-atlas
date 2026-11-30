# 矩形域上二维均匀分布的联合、边缘分布函数及抛物线区域概率

## 题目与条件

来源：龙永红《概率论与数理统计》（第四版）§3.1 练习 3.1 第 6 题（印刷页第 94 页，PDF 第 104 页；书末答案见印刷页第 277 页，PDF 第 287 页）。

设二维连续型随机向量 $(X, Y)$ 服从矩形区域 $G = \{(x, y) \mid 0 \le x \le 2, \; 0 \le y \le 1\}$ 上的均匀分布。求：
1. $(X, Y)$ 的联合密度函数 $f(x, y)$ 及联合分布函数 $F(x, y)$；
2. $X$ 和 $Y$ 各自的边缘密度函数 $f_X(x), f_Y(y)$ 和边缘分布函数 $F_X(x), F_Y(y)$；
3. 概率 $P\{Y < X^2\}$。

---

## 完整解答

### (1) 求 $(X, Y)$ 的联合密度函数 $f(x, y)$ 与联合分布函数 $F(x, y)$

#### 1. 联合密度函数 $f(x, y)$
区域 $G = [0, 2] \times [0, 1]$ 是宽为 $2$、高为 $1$ 的矩形，其面积为：
$$
S(G) = 2 \times 1 = 2.
$$
根据例 3.3 平面均匀分布密度公式（教材式 (3.16)），得联合密度函数：
$$
f(x, y) = \begin{cases}
\dfrac{1}{2}, & 0 \le x \le 2, \; 0 \le y \le 1, \\
0, & \text{其他}.
\end{cases}
$$

#### 2. 联合分布函数 $F(x, y) = P\{X \le x, \; Y \le y\}$
因为非零概率仅落在矩形 $[0, 2] \times [0, 1]$ 上，根据几何概型，$F(x, y) = \dfrac{S\big(([-\infty, x] \times (-\infty, y]) \cap G\big)}{2}$ 就是交集矩形的面积除以 $2$。按左下角点 $(x, y)$ 在整个平面上的位置分成 $5$ 个区域讨论：

1. **当 $x < 0$ 或 $y < 0$ 时**：
   角域 $(-\infty, x] \times (-\infty, y]$ 与矩形 $G$ 交集为空（至多边界线面积为 $0$），故
   $$
   F(x, y) = 0.
   $$
2. **当 $0 \le x \le 2, \; 0 \le y \le 1$ 时**：
   交集是矩形 $[0, x] \times [0, y]$，面积为 $x y$：
   $$
   F(x, y) = \int_{0}^{x} \int_{0}^{y} \frac{1}{2}\,\mathrm{d}u\,\mathrm{d}v = \frac{xy}{2}.
   $$
3. **当 $0 \le x \le 2, \; y > 1$ 时**：
   纵向上超出矩形顶边 $y=1$，交集变成矩形 $[0, x] \times [0, 1]$，面积为 $x \cdot 1 = x$：
   $$
   F(x, y) = \int_{0}^{x} \int_{0}^{1} \frac{1}{2}\,\mathrm{d}u\,\mathrm{d}v = \frac{x}{2}.
   $$
4. **当 $x > 2, \; 0 \le y \le 1$ 时**：
   横向上超出矩形右边 $x=2$，交集变成矩形 $[0, 2] \times [0, y]$，面积为 $2 \cdot y = 2y$：
   $$
   F(x, y) = \int_{0}^{2} \int_{0}^{y} \frac{1}{2}\,\mathrm{d}u\,\mathrm{d}v = \frac{2y}{2} = y.
   $$
5. **当 $x > 2, \; y > 1$ 时**：
   整个矩形 $G$ 完全落入角域内，交集面积为 $2$：
   $$
   F(x, y) = 1.
   $$

合并写出 $F(x, y)$ 的完整分段公式：
$$
F(x, y) = \begin{cases}
0, & x < 0 \text{ 或 } y < 0, \\
\dfrac{xy}{2}, & 0 \le x \le 2, \; 0 \le y \le 1, \\
\dfrac{x}{2}, & 0 \le x \le 2, \; y > 1, \\
y, & x > 2, \; 0 \le y \le 1, \\
1, & x > 2, \; y > 1.
\end{cases}
$$

---

### (2) 求边缘密度函数与边缘分布函数

1. **边缘密度函数**：
   - 对 $X$：当 $x < 0$ 或 $x > 2$ 时 $f_X(x) = 0$；当 $0 \le x \le 2$ 时，
     $$
     f_X(x) = \int_{-\infty}^{+\infty} f(x, y)\,\mathrm{d}y = \int_{0}^{1} \frac{1}{2}\,\mathrm{d}y = \frac{1}{2}.
     $$
   - 对 $Y$：当 $y < 0$ 或 $y > 1$ 时 $f_Y(y) = 0$；当 $0 \le y \le 1$ 时，
     $$
     f_Y(y) = \int_{-\infty}^{+\infty} f(x, y)\,\mathrm{d}x = \int_{0}^{2} \frac{1}{2}\,\mathrm{d}x = 1.
     $$
   因此 $X \sim U[0, 2]$，$Y \sim U[0, 1]$，各自密度函数为：
   $$
   f_X(x) = \begin{cases} \dfrac{1}{2}, & 0 \le x \le 2, \\ 0, & \text{其他}; \end{cases}
   \qquad
   f_Y(y) = \begin{cases} 1, & 0 \le y \le 1, \\ 0, & \text{其他}. \end{cases}
   $$
2. **边缘分布函数**（可由 $f_X, f_Y$ 积分或直接令联合分布函数 $F(x, +\infty), F(+\infty, y)$ 得出）：
   - 令 $y \to +\infty$（利用 $F(x, y)$ 中 $y > 1$ 的分支）得 $F_X(x) = F(x, +\infty)$：
     $$
     F_X(x) = \begin{cases}
     0, & x < 0, \\
     \dfrac{x}{2}, & 0 \le x \le 2, \\
     1, & x > 2;
     \end{cases}
     $$
   - 令 $x \to +\infty$（利用 $F(x, y)$ 中 $x > 2$ 的分支）得 $F_Y(y) = F(+\infty, y)$：
     $$
     F_Y(y) = \begin{cases}
     0, & y < 0, \\
     y, & 0 \le y \le 1, \\
     1, & y > 1.
     \end{cases}
     $$

---

### (3) 求概率 $P\{Y < X^2\}$

在矩形区域 $G = [0, 2] \times [0, 1]$ 中画出抛物线 $y = x^2$：它从 $(0, 0)$ 上升，在 $x = 1$ 处穿出矩形顶边 $y = 1$！因此在 $G$ 内部，$D \cap G = \{(x, y) \in G \mid y < x^2\}$ 被竖直线 $x = 1$ 分成前后两段：
- 当 $0 \le x \le 1$ 时，$0 \le y < x^2$（曲线下方）；
- 当 $1 < x \le 2$ 时，抛物线已高于顶边 $y = 1$，故整个矩形高度 $0 \le y \le 1$ 全在曲线下方。

直接按矩形均匀分布的几何面积比 $\frac{S(D \cap G)}{S(G)}$（或密度二重积分）分段积分计算：
$$
\begin{aligned}
P\{Y < X^2\} &= \iint_{\{y < x^2\} \cap G} \frac{1}{2}\,\mathrm{d}x\,\mathrm{d}y \\
             &= \frac{1}{2} \left( \int_{0}^{1} \int_{0}^{x^2} 1\,\mathrm{d}y\,\mathrm{d}x + \int_{1}^{2} \int_{0}^{1} 1\,\mathrm{d}y\,\mathrm{d}x \right) \\
             &= \frac{1}{2} \left( \int_{0}^{1} x^2\,\mathrm{d}x + \int_{1}^{2} 1\,\mathrm{d}x \right) \\
             &= \frac{1}{2} \left( \left[ \frac{x^3}{3} \right]_{0}^{1} + (2 - 1) \right) \\
             &= \frac{1}{2} \left( \frac{1}{3} + 1 \right) \\
             &= \frac{1}{2} \times \frac{4}{3} = \frac{2}{3}.
\end{aligned}
$$

### 结果汇总与检验

- (1) $f(x, y) = \frac{1}{2}$（$0 \le x \le 2, 0 \le y \le 1$），$F(x, y)$ 为上述 $5$ 段分段函数；
- (2) $X \sim U[0, 2]$，$Y \sim U[0, 1]$；
- (3) $P\{Y < X^2\} = \dfrac{2}{3}$。

与教材印刷页第 277 页参考答案完全一致！

**先对 $x$ 积分法交叉验算第 (3) 问**：若改为先对 $x$ 积分（对于每个 $y \in [0, 1]$，满足 $y < x^2 \le 4$ 即 $\sqrt{y} < x \le 2$）：
$$
P\{Y < X^2\} = \frac{1}{2} \int_{0}^{1} (2 - \sqrt{y})\,\mathrm{d}y = \frac{1}{2} \left[ 2y - \frac{2}{3} y^{3/2} \right]_{0}^{1} = \frac{1}{2}\left(2 - \frac{2}{3}\right) = \frac{2}{3},
$$
只用一步单积分即得完全相同的结果，验证无误！且注意 $F(x, y) \equiv F_X(x) F_Y(y)$ 处处成立，表明两坐标分量相互独立。
