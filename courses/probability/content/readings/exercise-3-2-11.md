# 证明曲边梯形域上二维均匀分布的条件分布必为一维均匀分布

## 题目与条件

来源：龙永红《概率论与数理统计》（第四版）§3.2 练习 3.2 第 11 题（印刷页第 106 页，PDF 第 116 页；注：书末未附本题证明）。

设平面区域 $D = \{(x, y) \mid a \le x \le b, \; \varphi(x) < y < \psi(x)\}$（$a < b$），其中 $\varphi(x), \psi(x)$ 是两个可积实函数，且在闭区间 $[a, b]$ 上恒满足 $\varphi(x) < \psi(x)$。已知二维随机向量 $(X, Y)$ 服从区域 $D$ 上的二维均匀分布。证明：对任一给定的 $x \in [a, b]$，在 $X = x$ 的条件下 $Y$ 的条件分布为区间 $(\varphi(x), \; \psi(x))$ 上的一维均匀分布。

---

## 完整解答

### 思路分析

要证明这一一般性几何事实（它在前面的圆盘例 3.8 和多边形第 10 题中已经屡次出现！），只需走完连续型条件密度的标准三步：
1. 写出区域 $D$ 上均匀分布的联合密度 $f(x, y) = \dfrac{1}{S(D)}$（其中面积 $S(D) = \int_a^b [\psi(x) - \varphi(x)]\,\mathrm{d}x > 0$）；
2. 对给定 $x \in [a, b]$ 积分掉 $y$，求出 $X$ 的边缘密度 $f_X(x)$；
3. 计算条件密度 $f_{Y|X}(y \mid x) = \dfrac{f(x, y)}{f_X(x)}$，发现区域总面积 $S(D)$ 上下约去，正好只剩下区间 $(\varphi(x), \psi(x))$ 长度的倒数 $\dfrac{1}{\psi(x) - \varphi(x)}$！

### 严谨证明过程

#### 第 1 步：写出 $(X, Y)$ 的联合概率密度函数 $f(x, y)$
由于在 $[a, b]$ 上恒有 $\varphi(x) < \psi(x)$ 且可积，平面区域 $D$ 是介于曲线 $y = \varphi(x)$ 与 $y = \psi(x)$ 之间的曲边区域，其面积为正有限数：
$$
S(D) = \int_{a}^{b} \big[\psi(x) - \varphi(x)\big]\,\mathrm{d}x > 0.
$$
（假定 $D$ 有界，即 $\varphi, \psi$ 可积使 $0 < S(D) < +\infty$。）根据二维均匀分布密度公式（教材式 (3.16)），$(X, Y)$ 的联合概率密度为：
$$
f(x, y) = \begin{cases}
\dfrac{1}{S(D)}, & a \le x \le b \text{ 且 } \varphi(x) < y < \psi(x), \\
0, & \text{其他}.
\end{cases}
$$

#### 第 2 步：求 $X$ 的边缘概率密度函数 $f_X(x)$
根据边缘密度公式 $f_X(x) = \int_{-\infty}^{+\infty} f(x, y)\,\mathrm{d}y$：
- 当 $x < a$ 或 $x > b$ 时，对任意 $y$ 均有 $(x, y) \notin D$，故 $f_X(x) = 0$；
- 当 $a \le x \le b$ 时，保持 $x$ 固定，$y$ 落在区间 $(\varphi(x), \psi(x))$ 内时 $f(x, y) = \frac{1}{S(D)}$，区间外为 $0$，于是：
  $$
  f_X(x) = \int_{\varphi(x)}^{\psi(x)} \frac{1}{S(D)}\,\mathrm{d}y = \frac{\psi(x) - \varphi(x)}{S(D)}.
  $$
因为已知对一切 $x \in [a, b]$ 均有 $\varphi(x) < \psi(x)$，且 $S(D) > 0$，故对一切 $x \in [a, b]$ 严格满足 $f_X(x) > 0$！

#### 第 3 步：求条件概率密度 $f_{Y|X}(y \mid x)$ 并辨识分布类型
对任一给定的 $x \in [a, b]$（此时 $f_X(x) > 0$，条件密度定义合法），按教材式 (3.32) 计算：
- 当 $\varphi(x) < y < \psi(x)$ 时：
  $$
  f_{Y|X}(y \mid x) = \frac{f(x, y)}{f_X(x)} = \frac{\dfrac{1}{S(D)}}{\dfrac{\psi(x) - \varphi(x)}{S(D)}} = \frac{1}{\psi(x) - \varphi(x)};
  $$
- 当 $y \le \varphi(x)$ 或 $y \ge \psi(x)$ 时，$f(x, y) = 0$，故 $f_{Y|X}(y \mid x) = 0$。

即：
$$
f_{Y|X}(y \mid x) = \begin{cases}
\dfrac{1}{\psi(x) - \varphi(x)}, & \varphi(x) < y < \psi(x), \\
0, & \text{其他}.
\end{cases}
$$
对照一维均匀分布密度函数（教材式 (2.65)，端点补充定义不影响分布），可见在 $X = x$ 的条件下 $Y$ 的条件分布正是区间 $\big(\varphi(x), \; \psi(x)\big)$（或闭区间 $\big[\varphi(x), \; \psi(x)\big]$）上的一维均匀分布 $U[\varphi(x), \psi(x)]$。命题证毕。

### 特例验证与拓展说明

- **带入圆盘例 3.8 验证**：取 $[a, b] = (-1, 1)$，$\varphi(x) = -\sqrt{1 - x^2}$，$\psi(x) = \sqrt{1 - x^2}$，套用本题公式立即得条件密度 $\frac{1}{2\sqrt{1 - x^2}}$（$|y| < \sqrt{1 - x^2}$），一步秒出例 3.8 答案；
- **非对称警告**：虽然对任意二维均匀分布，“竖直截线条件分布 $Y \mid X = x$”是一维均匀分布（截成多段不连通区间时是在多段区间并集上等高平铺），但无条件边缘分布 $f_X(x) \propto \psi(x) - \varphi(x)$ 一般**不再是均匀分布**（除非区域是矩形或垂直宽度恰好处处相等的斜平行四边形）！
