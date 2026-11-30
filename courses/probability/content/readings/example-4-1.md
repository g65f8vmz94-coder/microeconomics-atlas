# 正态总体简单随机样本的联合概率密度（式 (4.3)）

## 题目与条件

来源：龙永红《概率论与数理统计》（第四版）§4.1 例 4.1（印刷页第 139 页，PDF 第 149 页）。

已知某总体服从正态分布，即总体 $X \sim N(\mu, \sigma^2)$（其中参数 $\mu \in \mathbb{R}, \; \sigma > 0$；若均值、方差未知则视作总体中的未知参数），从该总体中抽取容量为 $n$ 的简单随机样本 $(X_1, X_2, \dots, X_n)$。写出该样本的联合概率密度函数 $f_n(x_1, x_2, \dots, x_n)$。

---

## 完整解答

### 1. 写出正态总体的密度函数并明确样本独立同分布前提

因为总体 $X \sim N(\mu, \sigma^2)$ 是连续型随机变量，其一维概率密度函数为
$$
f(x) = \frac{1}{\sigma\sqrt{2\pi}} \exp\!\left\{ -\frac{1}{2}\left(\frac{x - \mu}{\sigma}\right)^2 \right\}, \qquad -\infty < x < +\infty.
$$
根据简单随机样本的定义（定义 4.2）：分量 $X_1, X_2, \dots, X_n$ **相互独立**，且每个 $X_i$ 都**与总体 $X$ 同分布**（即 $X_i \stackrel{\text{i.i.d.}}{\sim} N(\mu, \sigma^2)$）。

### 2. 由公式 (4.2) 导出联合概率密度

依据独立同分布连续样本的联合密度公式（式 (4.2)）：
$$
f_n(x_1, x_2, \dots, x_n) = \prod_{i=1}^{n} f(x_i).
$$
代入一元正态密度函数并将指数幂乘积化为指数求和（对于全实空间 $(x_1, x_2, \dots, x_n) \in \mathbb{R}^n$）：
$$
\begin{aligned}
f_n(x_1, x_2, \dots, x_n)
&= \prod_{i=1}^{n} \frac{1}{\sigma\sqrt{2\pi}} \exp\!\left\{ -\frac{1}{2}\left(\frac{x_i - \mu}{\sigma}\right)^2 \right\} \\
&= \left(\frac{1}{\sigma\sqrt{2\pi}}\right)^n \exp\!\left\{ -\frac{1}{2\sigma^2} \sum_{i=1}^{n} (x_i - \mu)^2 \right\}, \qquad (x_1, \dots, x_n) \in \mathbb{R}^n.
\end{aligned}
$$

### 结果汇总与检验

正态总体 $N(\mu, \sigma^2)$ 容量为 $n$ 的样本联合概率密度函数（式 (4.3)）为：
$$
f_n(x_1, x_2, \dots, x_n) = \left(\frac{1}{\sigma\sqrt{2\pi}}\right)^n \exp\!\left\{ -\frac{1}{2\sigma^2} \sum_{i=1}^{n} (x_i - \mu)^2 \right\}, \qquad x_i \in \mathbb{R}\;\;(i=1,\dots,n).
$$

**定义域、规范性与统计应用检验**：
1. **规范性检验**：对 $\mathbb{R}^n$ 全空间重积分可完全拆成 $n$ 个一维正态积分的乘积 $\left(\int_{-\infty}^{+\infty} f(x)\,\mathrm{d}x\right)^n = 1^n = 1$；
2. **连接后续的参数估计**。恒等式 $\sum_{i=1}^n(x_i-\mu)^2=\sum_{i=1}^n(x_i-\bar x)^2+n(\bar x-\mu)^2$ 表明，给定样本量时，正态似然中关于 $(\mu,\sigma^2)$ 的信息可由样本均值与离差平方和表示。
