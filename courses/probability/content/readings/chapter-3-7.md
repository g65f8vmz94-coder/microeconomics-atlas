# 等腰梯形区域均匀分布的边缘密度、协方差阵、条件密度与条件均值

## 题目与条件

来源：龙永红《概率论与数理统计》（第四版）第 3 章 习题三 第 7 题（印刷页第 134 页，PDF 第 144 页；书末答案见印刷页第 284 页，PDF 第 294 页）。

设二维随机向量 $(X, Y)$ 服从等腰梯形区域
$$
D = \{ (x, y) \mid 0 \le y \le 1, \; y \le x \le 3 - y \}
$$
上的均匀分布。依次求：
1. $X$ 与 $Y$ 的边缘概率密度函数 $f_X(x), \; f_Y(y)$，并判断 $X$ 与 $Y$ 是否独立；
2. $(X, Y)$ 的协方差矩阵，并判断 $X$ 与 $Y$ 是否相关；
3. 双向条件概率密度函数 $f_{Y \mid X}(y \mid x)$ 与 $f_{X \mid Y}(x \mid y)$；
4. 条件数学期望 $E[Y \mid X]$ 和 $E[X \mid Y]$。

---

## 完整解答

### 先求区域 $D$ 的面积及联合密度函数 $f(x, y)$

观察约束 $0 \le y \le 1$ 及 $y \le x \le 3 - y$：
区域 $D$ 是以 $y = 0$ 上下底边界 $x \in [0, 3]$（下底长 $3$）、顶边 $y = 1$ 上线段 $x \in [1, 2]$（上底长 $1$）、高为 $1$ 的**等腰梯形**（四个顶点为 $(0, 0), \; (3, 0), \; (2, 1), \; (1, 1)$，关于对称轴 $x = \frac{3}{2}$ 左右对称！）。

面积 $S_D = \frac{(1 + 3) \times 1}{2} = 2$（或积分 $\int_0^1 (3 - 2y)\,\mathrm{d}y = [3y - y^2]_0^1 = 2$）。
故 $(X, Y)$ 的联合密度函数为：
$$
f(x, y) = \begin{cases}
\dfrac{1}{2}, & 0 \le y \le 1, \; y \le x \le 3 - y, \\
0, & \text{其他}.
\end{cases}
$$

---

### (1) 求边缘密度 $f_X(x)$、$f_Y(y)$ 并判断独立性

1. **求 $X$ 的边缘密度 $f_X(x)$（垂直切片，按梯形斜边转折分三段）**：
   因为左腰为 $y = x$（$x \in [0, 1]$）、顶边为 $y = 1$（$x \in [1, 2]$）、右腰为 $y = 3 - x$（$x \in [2, 3]$）：
   - 当 $0 < x < 1$ 时，$y \in [0, x]$，$f_X(x) = \int_0^x \frac{1}{2}\,\mathrm{d}y = \frac{1}{2} x$；
   - 当 $1 \le x < 2$ 时，$y \in [0, 1]$，$f_X(x) = \int_0^1 \frac{1}{2}\,\mathrm{d}y = \frac{1}{2}$；
   - 当 $2 \le x \le 3$ 时，$y \in [0, 3 - x]$，$f_X(x) = \int_0^{3-x} \frac{1}{2}\,\mathrm{d}y = \frac{3 - x}{2}$；
   - 其余处 $f_X(x) = 0$。
   即：
   $$
   f_X(x) = \begin{cases}
   \dfrac{1}{2} x, & 0 < x < 1, \\
   \dfrac{1}{2}, & 1 \le x < 2, \\
   \dfrac{3 - x}{2}, & 2 \le x \le 3, \\
   0, & \text{其他}.
   \end{cases}
   $$
   （注意分界点 $x = 1, 2$ 处函数左右连续，故等号放在邻接段均可。）

2. **求 $Y$ 的边缘密度 $f_Y(y)$（水平切片，无需分段）**：
   - 当 $0 \le y \le 1$ 时，$x$ 从 $y$ 积到 $3 - y$，区间长度为 $3 - 2y$：
     $$
     f_Y(y) = \int_{y}^{3 - y} \frac{1}{2}\,\mathrm{d}x = \frac{3 - 2y}{2};
     $$
   - 其余处 $f_Y(y) = 0$。
   即：
   $$
   f_Y(y) = \begin{cases}
   \dfrac{3 - 2y}{2}, & 0 \le y \le 1, \\
   0, & \text{其他}.
   \end{cases}
   $$

3. **判断独立性**：
   **$X$ 与 $Y$ 不独立。** 例如 $2/5<x<1/2$ 且 $7/10<y<4/5$ 的小矩形中，始终有 $x<y$，所以联合密度全为零。这个矩形有正面积，且其中 $f_X(x)$、$f_Y(y)$ 均为正，联合密度无法几乎处处等于边缘密度的乘积。

---

### (2) 求协方差矩阵并判断相关性

1. **计算 $X$ 的期望和方差（巧妙利用对称轴 $x = \frac{3}{2}$ 简算！）**：
   - 因为 $f_X(x)$ 关于 $x = \frac{3}{2}$ 完全左右对称（$f_X(3 - x) = f_X(x)$），故数学期望直接就是对称中心：
     $$
     EX = \frac{3}{2}
     $$
     （直接积分验证：$\int_0^1 \frac{x^2}{2}\mathrm{d}x + \int_1^2 \frac{x}{2}\mathrm{d}x + \int_2^3 \frac{3x-x^2}{2}\mathrm{d}x = \frac{1}{6} + \frac{3}{4} + \frac{7}{12} = \frac{18}{12} = \frac{3}{2}$）。
   - 计算 $EX^2$（按三段积分或利用对 $y$ 先积简化）：
     $$
     \begin{aligned}
     EX^2 &= \frac{1}{2} \int_{0}^{1} \mathrm{d}y \int_{y}^{3 - y} x^2\,\mathrm{d}x \\
          &= \frac{1}{6} \int_{0}^{1} \big[(3 - y)^3 - y^3\big]\,\mathrm{d}y \\
          &= \frac{1}{6} \int_{0}^{1} (27 - 27y + 9y^2 - 2y^3)\,\mathrm{d}y \\
          &= \frac{1}{6} \left(27 - \frac{27}{2} + 3 - \frac{1}{2}\right) = \frac{16}{6} = \frac{8}{3}.
     \end{aligned}
     $$
     故方差为：
     $$
     DX = EX^2 - (EX)^2 = \frac{8}{3} - \left(\frac{3}{2}\right)^2 = \frac{32 - 27}{12} = \frac{5}{12}.
     $$

2. **计算 $Y$ 的期望和方差**：
   $$
   \begin{aligned}
   EY &= \int_{0}^{1} y \cdot \frac{3 - 2y}{2}\,\mathrm{d}y = \frac{1}{2}\left[\frac{3}{2}y^2 - \frac{2}{3}y^3\right]_{0}^{1} = \frac{1}{2}\left(\frac{3}{2} - \frac{2}{3}\right) = \frac{5}{12}, \\
   EY^2 &= \int_{0}^{1} y^2 \cdot \frac{3 - 2y}{2}\,\mathrm{d}y = \frac{1}{2}\left[y^3 - \frac{1}{2}y^4\right]_{0}^{1} = \frac{1}{2} \cdot \frac{1}{2} = \frac{1}{4}, \\
   DY &= EY^2 - (EY)^2 = \frac{1}{4} - \left(\frac{5}{12}\right)^2 = \frac{36 - 25}{144} = \frac{11}{144}.
   \end{aligned}
   $$

3. **计算协方差 $\operatorname{cov}(X, Y)$（作平移 $u = x - \frac{3}{2}$ 利用对称性一步清零！）**：
   由梯形左右对称性，对任意固定 $y \in [0, 1]$，$X \mid Y = y$ 均匀分布在 $[y, \; 3 - y]$ 上，其中点均值恰好恒等于 $\frac{y + (3 - y)}{2} = \frac{3}{2}$。因此：
   $$
   \begin{aligned}
   \operatorname{cov}(X, Y) &= E\big[(X - \tfrac{3}{2})(Y - EY)\big] \\
                            &= \frac{1}{2} \int_{0}^{1} (y - EY) \left( \int_{y}^{3 - y} \left(x - \frac{3}{2}\right)\mathrm{d}x \right)\mathrm{d}y = 0
   \end{aligned}
   $$
   （或直接算 $E(XY) = \frac{1}{2}\int_0^1 y \left[\frac{x^2}{2}\right]_y^{3-y}\mathrm{d}y = \frac{1}{4}\int_0^1 y(9 - 6y)\,\mathrm{d}y = \frac{1}{4}(\frac{9}{2} - 2) = \frac{5}{8}$，与 $EX\cdot EY = \frac{3}{2}\cdot\frac{5}{12} = \frac{5}{8}$ 恰好相等，故 $\operatorname{cov}(X, Y) = \frac{5}{8} - \frac{5}{8} = 0$！）。

4. **写出协方差矩阵并判断相关性**：
   $$
   \Sigma = \begin{pmatrix} DX & \operatorname{cov}(X, Y) \\ \operatorname{cov}(Y, X) & DY \end{pmatrix} = \begin{pmatrix} \dfrac{5}{12} & 0 \\ 0 & \dfrac{11}{144} \end{pmatrix}.
   $$
   因为 $\operatorname{cov}(X, Y) = 0$（且 $DX, DY > 0 \implies \rho_{X, Y} = 0$），故 **$X$ 与 $Y$ 不相关**。

---

### (3) 求条件密度函数 $f_{Y \mid X}(y \mid x)$ 与 $f_{X \mid Y}(x \mid y)$

由条件密度公式 $f_{Y \mid X}(y \mid x) = \frac{f(x, y)}{f_X(x)}$ 及 $f_{X \mid Y}(x \mid y) = \frac{f(x, y)}{f_Y(y)}$（均在对应边缘密度严格为正的区域上有定义）：

1. **条件密度 $f_{Y \mid X}(y \mid x)$**（对 $0 < x < 3$ 分三段写出）：
   - 当 $0 < x < 1$ 时（$f_X(x) = \frac{x}{2}$）：
     $$
     f_{Y \mid X}(y \mid x) = \begin{cases} \dfrac{1/2}{x/2} = \dfrac{1}{x}, & 0 \le y \le x, \\ 0, & \text{其他}; \end{cases}
     $$
   - 当 $1 \le x < 2$ 时（$f_X(x) = \frac{1}{2}$）：
     $$
     f_{Y \mid X}(y \mid x) = \begin{cases} \dfrac{1/2}{1/2} = 1, & 0 \le y \le 1, \\ 0, & \text{其他}; \end{cases}
     $$
   - 当 $2 \le x < 3$ 时（$f_X(x) = \frac{3 - x}{2}$；注 $x=3$ 时分母为 $0$）：
     $$
     f_{Y \mid X}(y \mid x) = \begin{cases} \dfrac{1/2}{(3-x)/2} = \dfrac{1}{3 - x}, & 0 \le y \le 3 - x, \\ 0, & \text{其他}. \end{cases}
     $$
   （可见给定 $0<x<3$ 内的 $X=x$ 后，$Y$ 都在垂直截线上服从均匀分布！）

2. **条件密度 $f_{X \mid Y}(x \mid y)$**（对 $0 \le y \le 1$，此时 $f_Y(y) = \frac{3 - 2y}{2} > 0$）：
   $$
   f_{X \mid Y}(x \mid y) = \begin{cases}
   \dfrac{1/2}{(3 - 2y)/2} = \dfrac{1}{3 - 2y}, & y \le x \le 3 - y, \\
   0, & \text{其他}.
   \end{cases}
   $$
   （即给定 $Y = y$ 时，$X$ 在水平截线 $[y, \; 3 - y]$ 上服从均匀分布！）

---

### (4) 求条件数学期望 $E[Y \mid X]$ 和 $E[X \mid Y]$

因各截面上的条件分布均为均匀分布，由区间 $[a, b]$ 上均匀分布均值为中点 $\frac{a + b}{2}$（并用定积分直观验证 $\int_0^L \frac{y}{L}\mathrm{d}y = \frac{L}{2}$）：

1. **对 $0 < x < 3$ 计算 $E[Y \mid X = x]$**：
   - 当 $0 < x < 1$ 时，$E[Y \mid X = x] = \int_0^x \frac{y}{x}\,\mathrm{d}y = \dfrac{x}{2}$；
   - 当 $1 \le x < 2$ 时，$E[Y \mid X = x] = \int_0^1 y \cdot 1\,\mathrm{d}y = \dfrac{1}{2}$；
   - 当 $2 \le x < 3$ 时（含到 $x \le 3$ 连续延拓极限），$E[Y \mid X = x] = \int_0^{3-x} \frac{y}{3-x}\,\mathrm{d}y = \dfrac{3 - x}{2}$。
   从而随机变量 $E[Y \mid X]$（几乎处处成立）为：
   $$
   E[Y \mid X] = \begin{cases}
   \dfrac{X}{2}, & 0 < X < 1, \\
   \dfrac{1}{2}, & 1 \le X < 2, \\
   \dfrac{3 - X}{2}, & 2 \le X < 3.
   \end{cases}
   $$
2. **对 $0 \le y \le 1$ 计算 $E[X \mid Y = y]$**：
   $$
   E[X \mid Y = y] = \int_{y}^{3 - y} \frac{x}{3 - 2y}\,\mathrm{d}x = \frac{(3 - y)^2 - y^2}{2(3 - 2y)} = \frac{3(3 - 2y)}{2(3 - 2y)} = \frac{3}{2}.
   $$
   从而几乎处处有：
   $$
   E[X \mid Y] = \frac{3}{2} \qquad (0 \le Y \le 1 \text{ 几乎处处}).
   $$

### 结果汇总与检验

1. $f_X(x), f_Y(y)$ 如上；$X$ 与 $Y$ **不独立**；
2. 协方差阵 $\Sigma = \begin{pmatrix} 5/12 & 0 \\ 0 & 11/144 \end{pmatrix}$，$X$ 与 $Y$ **不相关**；
3. 双向条件密度均为截面区间上的均匀密度；
4. $E[Y \mid X]$ 呈分段梯形高度一半，$\;E[X \mid Y] = \dfrac{3}{2}$。

与教材印刷页第 284 页参考答案完全一致。

**全期望校验**：
$$
E(E[Y \mid X]) = \int_0^1 \frac{x}{2}\cdot\frac{x}{2}\,\mathrm{d}x + \int_1^2 \frac{1}{2}\cdot\frac{1}{2}\,\mathrm{d}x + \int_2^3 \frac{3-x}{2}\cdot\frac{3-x}{2}\,\mathrm{d}x = \frac{1}{12} + \frac{1}{4} + \frac{1}{12} = \frac{5}{12} = EY,
$$
$E(E[X \mid Y]) = \frac{3}{2} = EX$，所有结果精确自洽！
