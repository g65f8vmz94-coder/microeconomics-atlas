# 卡方总体的样本均值密度

## 题目与条件

来源：龙永红《概率论与数理统计》（第四版）§4.3 练习 4.3 第 4 题（印刷页第 151 页，PDF 第 161 页；书末答案见印刷页第 286 页，PDF 第 296 页）。

设总体 $X$ 服从自由度为 $m$（正整数 $m \ge 1$）的 $\chi^2$ 分布，$(X_1, X_2, \dots, X_n)$ 为来自该总体的简单随机样本。求该样本的样本均值
$$
\bar{X} = \frac{1}{n}\sum_{i=1}^{n} X_i
$$
的概率密度函数 $f(x)$。

## 完整解答

### 1. 利用 $\chi^2$ 分布的独立可加性确定样本总和 $Y = \sum_{i=1}^n X_i$ 的分布

由简单随机样本定义，$X_1, X_2, \dots, X_n$ 相互独立，且均服从 $\chi^2(m)$ 分布。

根据教材命题 4.2(1)（$\chi^2$ 分布关于独立和的可加性：若 $U \sim \chi^2(m_1), \; V \sim \chi^2(m_2)$ 且独立，则 $U + V \sim \chi^2(m_1 + m_2)$）并用数学归纳法推广到 $n$ 项，可知样本总和
$$
Y = \sum_{i=1}^{n} X_i \sim \chi^2(m n).
$$
依据 $\chi^2$ 分布密度公式（式 (4.18)），自由度为 $m n$ 的随机变量 $Y$ 的概率密度函数为：
$$
\chi^2(y; \; m n) = \begin{cases}
\dfrac{1}{2^{\frac{m n}{2}} \Gamma\!\left(\frac{m n}{2}\right)} \, y^{\frac{m n}{2} - 1} e^{-\frac{y}{2}}, & y > 0, \\
0, & y \le 0.
\end{cases}
$$

### 2. 通过线性尺度变换 $\bar{X} = \frac{1}{n} Y$ 导出 $\bar{X}$ 的概率密度函数

因为 $\bar{X} = \dfrac{Y}{n}$，对任意实数 $x \in \mathbb{R}$，先写出 $\bar{X}$ 的分布函数：
$$
F_{\bar{X}}(x) = P\{\bar{X} \le x\} = P\left\{\frac{Y}{n} \le x\right\} = P\{Y \le n x\} = F_Y(n x).
$$
- 当 $x<0$ 时，密度为零。单点 $x=0$ 处的密度取值不影响分布，这里也取零；
- 当 $x > 0$ 时，$n x > 0$，对 $x$ 求导（链式法则乘以因子 $\frac{\mathrm{d}(nx)}{\mathrm{d}x} = n$）：
  $$
  \begin{aligned}
  f(x) = F_{\bar{X}}'(x)
  &= n \cdot \chi^2(n x; \; m n) \\
  &= n \cdot \frac{1}{2^{\frac{m n}{2}} \Gamma\!\left(\frac{m n}{2}\right)} \, (n x)^{\frac{m n}{2} - 1} e^{-\frac{n x}{2}} \\
  &= \frac{n^{\frac{m n}{2}}}{2^{\frac{m n}{2}} \Gamma\!\left(\frac{m n}{2}\right)} \, x^{\frac{m n}{2} - 1} e^{-\frac{n x}{2}} \\
  &= \frac{\left(\frac{n}{2}\right)^{\frac{m n}{2}}}{\Gamma\!\left(\frac{m n}{2}\right)} \, x^{\frac{m n}{2} - 1} e^{-\frac{n}{2} x}.
  \end{aligned}
  $$
（注意系数整理过程中指数精确对消：$n \cdot n^{\frac{mn}{2} - 1} = n^{\frac{mn}{2}}$。）

### 结果汇总与检验

样本均值 $\bar{X}$ 的概率密度函数为：
$$
f(x) = \begin{cases}
\dfrac{n^{\frac{m n}{2}}}{2^{\frac{m n}{2}} \Gamma\!\left(\frac{m n}{2}\right)} \, x^{\frac{m n}{2} - 1} e^{-\frac{n x}{2}}, & x > 0, \\
0, & x \le 0.
\end{cases}
$$

**伽马分布与矩特征检验**：
1. **分布族识别**：对照第 2 章伽马分布 $\Gamma(\alpha, \beta)$ 密度 $\frac{\beta^\alpha}{\Gamma(\alpha)} x^{\alpha-1} e^{-\beta x}$，$x > 0$，立即可看出 $\bar{X} \sim \Gamma\!\left(\frac{m n}{2}, \; \frac{n}{2}\right)$（规范性自然为 $1$）；
2. **一、二阶矩核对**：直接按伽马分布公式 $\frac{\alpha}{\beta}$ 与 $\frac{\alpha}{\beta^2}$ 计算得 $E(\bar{X}) = \frac{mn/2}{n/2} = m = EX$，$D(\bar{X}) = \frac{mn/2}{(n/2)^2} = \frac{2m}{n} = \frac{DX}{n}$。同时取 $n = 1$ 时分毫不差退化回原密度 $\chi^2(x; m)$。
