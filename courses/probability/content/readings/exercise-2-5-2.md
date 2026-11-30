# 证明均匀分布经正斜率仿射变换后仍服从新区间上的均匀分布

## 题目与条件

来源：龙永红《概率论与数理统计》（第四版）§2.5 练习 2.5 第 2 题（印刷页第 83 页，PDF 第 93 页）。

设随机变量 $X$ 服从 $[a, b]$（$a < b$）上的均匀分布，证明对于常数 $\alpha > 0$ 和任意实常数 $\beta$，随机变量 $Y = \alpha X + \beta$ 服从 $[a\alpha + \beta, \; b\alpha + \beta]$ 上的均匀分布。

---

## 完整解答

### 思路分析

要证明 $Y = \alpha X + \beta$ 服从 $[a\alpha + \beta, \; b\alpha + \beta]$ 上的均匀分布，只需借助**分布函数法**求出 $Y$ 的分布函数 $F_Y(y) = P\{Y \le y\}$，或者由此再求导算出其密度函数 $f_Y(y)$，验证它正好匹配均匀分布的定义（教材式 (2.66) 或 (2.65)）。

关键要注意 $\alpha > 0$ 这一条件的作用：因为 $\alpha > 0$，把不等式 $\alpha X + \beta \le y$ 两边除以 $\alpha$ 时**不等号方向保持不变**，且区间端点顺序保持 $a\alpha + \beta < b\alpha + \beta$。

### 严格证明过程

已知 $X \sim U[a, b]$（$a < b$），其分布函数为（教材式 (2.66)）：
$$
F_X(x) = \begin{cases}
0, & x < a, \\
\dfrac{x - a}{b - a}, & a \le x \le b, \\
1, & x > b.
\end{cases}
$$

设 $Y = \alpha X + \beta$ 的分布函数为 $F_Y(y)$。对任意 $y \in (-\infty, +\infty)$，由 $\alpha > 0$ 进行等价变形：
$$
\begin{aligned}
F_Y(y) &= P\{Y \le y\} \\
       &= P\{\alpha X + \beta \le y\} \\
       &= P\!\left\{ X \le \frac{y - \beta}{\alpha} \right\} \\
       &= F_X\!\left(\frac{y - \beta}{\alpha}\right).
\end{aligned}
$$
下面检验自变量 $\dfrac{y - \beta}{\alpha}$ 分别落入 $(-\infty, a)$、$[a, b]$、$(b, +\infty)$ 三段时对应的 $y$ 范围（再次用到 $\alpha > 0$ 不变号）：
- $\dfrac{y - \beta}{\alpha} < a \iff y < a\alpha + \beta$，此时 $F_Y(y) = 0$；
- $a \le \dfrac{y - \beta}{\alpha} \le b \iff a\alpha + \beta \le y \le b\alpha + \beta$，此时代入中间段公式并分子分母同乘以 $\alpha$：
  $$
  F_Y(y) = \frac{\dfrac{y - \beta}{\alpha} - a}{b - a} = \frac{y - (a\alpha + \beta)}{b\alpha - a\alpha} = \frac{y - (a\alpha + \beta)}{(b\alpha + \beta) - (a\alpha + \beta)};
  $$
- $\dfrac{y - \beta}{\alpha} > b \iff y > b\alpha + \beta$，此时 $F_Y(y) = 1$。

合并三段结果，得 $Y$ 的分布函数为：
$$
F_Y(y) = \begin{cases}
0, & y < a\alpha + \beta, \\
\dfrac{y - (a\alpha + \beta)}{(b\alpha + \beta) - (a\alpha + \beta)}, & a\alpha + \beta \le y \le b\alpha + \beta, \\
1, & y > b\alpha + \beta.
\end{cases}
$$
对 $F_Y(y)$ 在各段内部求导（在端点 $y = a\alpha + \beta, b\alpha + \beta$ 处可补充保持常数值），即得密度函数：
$$
f_Y(y) = \begin{cases}
\dfrac{1}{(b\alpha + \beta) - (a\alpha + \beta)}, & a\alpha + \beta \le y \le b\alpha + \beta, \\
0, & \text{其他}.
\end{cases}
$$
这正是在区间 $[a\alpha + \beta, \; b\alpha + \beta]$ 上的均匀分布 $U[a\alpha + \beta, \; b\alpha + \beta]$。命题证毕。

### 拓展检验（若 $\alpha < 0$ 时区间端点如何变化？）

1. **数字特征核对**：由期望与方差性质得 $EY = \alpha\frac{a+b}{2} + \beta = \frac{(a\alpha+\beta) + (b\alpha+\beta)}{2}$，$DY = \alpha^2 \frac{(b-a)^2}{12} = \frac{[(b\alpha+\beta) - (a\alpha+\beta)]^2}{12}$，与新均匀分布完全吻合。
2. **特例规范化检验**：对任意 $X \sim U[a, b]$，取 $\alpha = \frac{1}{b-a} > 0, \; \beta = -\frac{a}{b-a}$，按本题结论立刻得出标准化变量 $\dfrac{X - a}{b - a} \sim U[0, 1]$！
3. **补充提醒（当 $\alpha < 0$ 时）**：若 $\alpha < 0$，区间的左右端点大小会反转，此时 $Y = \alpha X + \beta$ 仍然服从均匀分布，但区间变为 $[b\alpha + \beta, \; a\alpha + \beta]$。
