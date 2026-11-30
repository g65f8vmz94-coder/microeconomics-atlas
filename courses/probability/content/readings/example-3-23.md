# 连续型联合密度下协方差 cov(X, Y) 与和方差 D(X+Y) 的计算

## 题目与条件

来源：龙永红《概率论与数理统计》（第四版）§3.4 例 3.23（印刷页第 117—118 页，PDF 第 127—128 页）。

设二维连续型随机向量 $(X, Y)$ 的联合概率密度函数由例 3.4 中的 $g(x, y)$ 给出，即
$$
g(x, y) = \begin{cases}
8xy, & 0 \le x \le y \le 1, \\
0, & \text{其他}.
\end{cases}
$$
求协方差 $\operatorname{cov}(X, Y)$ 及和的方差 $D(X + Y)$。

---

## 完整解答

### 1. 求出（或引用并验证）边缘密度函数 $g_X(x)$ 与 $g_Y(y)$

在三角形支撑区域 $0 \le x \le y \le 1$ 上对另一变量积分求边缘密度：
- 对 $X$：当 $0 \le x \le 1$ 时，$y$ 从 $x$ 积到 $1$：
  $$
  g_X(x) = \int_{x}^{1} 8 x y \,\mathrm{d}y = 8x \left[\frac{y^2}{2}\right]_{x}^{1} = 4x(1 - x^2),
  $$
  其余处 $g_X(x) = 0$。
- 对 $Y$：当 $0 \le y \le 1$ 时，$x$ 从 $0$ 积到 $y$：
  $$
  g_Y(y) = \int_{0}^{y} 8 x y \,\mathrm{d}x = 8y \left[\frac{x^2}{2}\right]_{0}^{y} = 4y^3,
  $$
  其余处 $g_Y(y) = 0$。

即
$$
g_X(x) = \begin{cases} 4x(1 - x^2), & 0 \le x \le 1, \\ 0, & \text{其他}; \end{cases}
\qquad
g_Y(y) = \begin{cases} 4y^3, & 0 \le y \le 1, \\ 0, & \text{其他}. \end{cases}
$$

### 2. 计算一阶矩 $EX, \; EY$ 与混合矩 $E(XY)$，求出 $\operatorname{cov}(X, Y)$

1. **计算各自数学期望**：
   $$
   \begin{aligned}
   EX &= \int_{-\infty}^{+\infty} x g_X(x)\,\mathrm{d}x = \int_{0}^{1} 4x^2(1 - x^2)\,\mathrm{d}x = 4\left[\frac{x^3}{3} - \frac{x^5}{5}\right]_{0}^{1} = 4 \cdot \frac{2}{15} = \frac{8}{15}, \\
   EY &= \int_{-\infty}^{+\infty} y g_Y(y)\,\mathrm{d}y = \int_{0}^{1} 4y^4\,\mathrm{d}y = 4\left[\frac{y^5}{5}\right]_{0}^{1} = \frac{4}{5}.
   \end{aligned}
   $$
2. **计算混合矩 $E(X Y)$**（同例 3.19）：
   $$
   E(X Y) = \int_{0}^{1} \mathrm{d}x \int_{x}^{1} x y \cdot 8 x y \,\mathrm{d}y = \frac{8}{3}\int_{0}^{1} (x^2 - x^5)\,\mathrm{d}x = \frac{8}{3}\left(\frac{1}{3} - \frac{1}{6}\right) = \frac{4}{9}.
   $$
3. **计算协方差 $\operatorname{cov}(X, Y)$**：
   $$
   \operatorname{cov}(X, Y) = E(X Y) - EX \cdot EY = \frac{4}{9} - \frac{4}{5} \times \frac{8}{15} = \frac{4}{9} - \frac{32}{75} = \frac{100 - 96}{225} = \frac{4}{225}.
   $$

### 3. 计算二阶矩、各自方差 $DX, \; DY$，再求出 $D(X + Y)$

1. **计算二阶原点矩**：
   $$
   \begin{aligned}
   EX^2 &= \int_{-\infty}^{+\infty} x^2 g_X(x)\,\mathrm{d}x = \int_{0}^{1} 4x^3(1 - x^2)\,\mathrm{d}x = 4\left[\frac{x^4}{4} - \frac{x^6}{6}\right]_{0}^{1} = 1 - \frac{2}{3} = \frac{1}{3}, \\
   EY^2 &= \int_{-\infty}^{+\infty} y^2 g_Y(y)\,\mathrm{d}y = \int_{0}^{1} 4y^5\,\mathrm{d}y = \frac{4}{6} = \frac{2}{3}.
   \end{aligned}
   $$
2. **计算方差 $DX$ 与 $DY$**：
   $$
   \begin{aligned}
   DX &= EX^2 - (EX)^2 = \frac{1}{3} - \left(\frac{8}{15}\right)^2 = \frac{75}{225} - \frac{64}{225} = \frac{11}{225}, \\
   DY &= EY^2 - (EY)^2 = \frac{2}{3} - \left(\frac{4}{5}\right)^2 = \frac{2}{3} - \frac{16}{25} = \frac{50 - 48}{75} = \frac{2}{75}.
   \end{aligned}
   $$
3. **代入方差展开公式 (3.61) 求 $D(X + Y)$**：
   $$
   \begin{aligned}
   D(X + Y) &= DX + DY + 2\operatorname{cov}(X, Y) \\
            &= \frac{11}{225} + \frac{2}{75} + 2 \times \frac{4}{225} \\
            &= \frac{11}{225} + \frac{6}{225} + \frac{8}{225} = \frac{25}{225} = \frac{1}{9}.
   \end{aligned}
   $$

### 结果汇总与检验

$$
\operatorname{cov}(X, Y) = \frac{4}{225}, \qquad D(X + Y) = \frac{1}{9}.
$$

**用直接二维积分算 $E[(X + Y)^2]$ 交叉检验 $D(X + Y)$**：
- 直接求 $E[(X + Y)^2] = \int_0^1 \mathrm{d}y \int_0^y (x + y)^2 \cdot 8 x y\,\mathrm{d}x$：
  内层积分 $\int_0^y (x^3 + 2x^2 y + x y^2)\,\mathrm{d}x = y^4\left(\frac{1}{4} + \frac{2}{3} + \frac{1}{2}\right) = \frac{17}{12} y^4$；
  再对外层积分 $\int_0^1 8y \cdot \frac{17}{12} y^4\,\mathrm{d}y = \frac{34}{3}\cdot \frac{1}{6} = \frac{17}{9}$。
- 又 $E(X + Y) = \frac{8}{15} + \frac{4}{5} = \frac{20}{15} = \frac{4}{3}$。
- 于是 $D(X + Y) = E[(X + Y)^2] - [E(X + Y)]^2 = \frac{17}{9} - \left(\frac{4}{3}\right)^2 = \frac{17 - 16}{9} = \frac{1}{9}$，精确无误！
- 若错漏掉协方差交叉项 $2\operatorname{cov}(X, Y) = \frac{8}{225}$，则会误算出 $DX + DY = \frac{17}{225} \neq \frac{1}{9}$。
