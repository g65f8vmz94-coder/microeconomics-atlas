# 证明指数分布经正比例尺度缩放后仍服从新参数的指数分布

## 题目与条件

来源：龙永红《概率论与数理统计》（第四版）§2.5 练习 2.5 第 6 题（印刷页第 83 页，PDF 第 93 页）。

设随机变量 $X$ 服从参数为 $\dfrac{1}{\theta}$（其中 $\theta > 0$）的指数分布，证明随机变量 $Y = \dfrac{2}{\theta} X$ 服从参数为 $\dfrac{1}{2}$ 的指数分布。

---

## 完整解答

### 思路与背景意义

参数为 $\lambda = \frac{1}{\theta} > 0$ 的指数分布的数学期望恰好为 $EX = \frac{1}{\lambda} = \theta$（所以参数 $\theta$ 往往就是平均寿命或尺度参数）。要证明 $Y = \frac{2}{\theta} X$ 服从参数为 $\frac{1}{2}$ 的指数分布，只需要运用**分布函数法**求出 $F_Y(y) = P\{Y \le y\}$（并可进一步求导验证密度函数 $f_Y(y)$），看它是否与 $e\left(\frac{1}{2}\right)$ 的标准公式完全一致。

（这一变换在数理统计中极具实用价值：不论未知均值 $\theta > 0$ 取多少，经过标准化乘以 $\frac{2}{\theta}$ 后，分布彻底脱离未知参数 $\theta$，化为固定的自由度为 $2$ 的卡方分布 $\chi^2(2) = e\left(\frac{1}{2}\right)$，从而能用来构造枢轴量！）

### 严格证明过程

已知 $X \sim e\!\left(\dfrac{1}{\theta}\right)$（$\theta > 0$），其分布函数为（教材式 (2.70) 取 $\lambda = \frac{1}{\theta}$）：
$$
F_X(x) = \begin{cases}
1 - e^{-x/\theta}, & x \ge 0, \\
0, & x < 0.
\end{cases}
$$

记 $Y = \dfrac{2}{\theta} X$ 的分布函数为 $F_Y(y) = P\{Y \le y\}$。由于 $\theta > 0$，系数 $\dfrac{2}{\theta} > 0$，不等式移项除正数时不改变不等号方向：
$$
F_Y(y) = P\!\left\{ \frac{2}{\theta} X \le y \right\} = P\!\left\{ X \le \frac{\theta}{2} y \right\} = F_X\!\left(\frac{\theta}{2} y\right).
$$
分两段代入 $F_X$ 的表达式（注意 $\frac{\theta}{2} > 0$，故 $\frac{\theta}{2} y < 0 \iff y < 0$，$\frac{\theta}{2} y \ge 0 \iff y \ge 0$）：
1. **当 $y < 0$ 时**：因为 $\frac{\theta}{2} y < 0$，故
   $$
   F_Y(y) = F_X\!\left(\frac{\theta}{2} y\right) = 0.
   $$
2. **当 $y \ge 0$ 时**：因为 $\frac{\theta}{2} y \ge 0$，代入指数分布函数表达式得：
   $$
   F_Y(y) = 1 - \exp\!\left( -\frac{1}{\theta} \cdot \frac{\theta}{2} y \right) = 1 - e^{-\frac{1}{2} y}.
   $$

综上，$Y$ 的分布函数为：
$$
F_Y(y) = \begin{cases}
1 - e^{-\frac{1}{2} y}, & y \ge 0, \\
0, & y < 0.
\end{cases}
$$
对 $F_Y(y)$ 分段求导（在原点 $y = 0$ 处补齐右极限值 $\frac{1}{2}$），得密度函数：
$$
f_Y(y) = \begin{cases}
\dfrac{1}{2} e^{-\frac{1}{2} y}, & y \ge 0, \\
0, & y < 0.
\end{cases}
$$
对照指数分布定义式 (2.69) 与 (2.70)，即可确认随机变量 $Y = \dfrac{2}{\theta} X$ 服从参数为 $\dfrac{1}{2}$ 的指数分布，命题证毕。

### 结论检验

- **尺度规律验证**：一般地，若 $X \sim e(\lambda)$ 且常数 $c > 0$，则 $c X \sim e(\lambda / c)$（期望变成 $c EX = \frac{c}{\lambda}$，新速率是原速率的 $1/c$）；在本题中取 $\lambda = \frac{1}{\theta}$、$c = \frac{2}{\theta}$，新参数即为 $\frac{1/\theta}{2/\theta} = \frac{1}{2}$，期望 $EY = \frac{2}{\theta} EX = \frac{2}{\theta} \cdot \theta = 2 = \frac{1}{1/2}$，完全吻合。
- **使用第 10 题公式校验**：若直接代入练习 2.5 第 10 题的仿射密度公式 $f_Y(y) = \frac{1}{|a|} f_X\left(\frac{y}{a}\right)$（取 $a = \frac{2}{\theta} > 0$），在 $y > 0$ 处有 $\frac{\theta}{2} \cdot \frac{1}{\theta} e^{-\frac{1}{\theta}(\frac{\theta y}{2})} = \frac{1}{2} e^{-y/2}$，结果完全一致。
