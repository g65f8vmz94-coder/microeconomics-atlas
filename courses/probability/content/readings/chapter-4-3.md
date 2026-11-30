# 证明两个中心化样本分量的相关系数为 −1/(n−1)

## 题目与条件

来源：龙永红《概率论与数理统计》（第四版）第 4 章 习题四 第 3 题（印刷页第 157 页，PDF 第 167 页）。书后无答案。

设总体 $X$ 的二阶原点矩存在，$(X_1, X_2, \dots, X_n)$ 为其样本，$\bar{X}$ 为样本均值。试证 $X_i - \bar{X}$ 与 $X_j - \bar{X}$（$i \ne j$）的相关系数为
$$
\rho = -\frac{1}{n-1}.
$$
**隐含条件**：相关系数要求分母方差为正，需 $DX = \sigma^2 > 0$ 且 $n \ge 2$（$n = 1$ 时不存在 $i \ne j$）。


## 完整解答

记 $EX = \mu$，$DX = \sigma^2 > 0$（二阶矩存在保证有限）。$X_1, \dots, X_n$ 独立同分布，故 $\operatorname{cov}(X_k, X_l) = \sigma^2$（$k = l$）或 $0$（$k \ne l$）。

### 1. 需要的三个协方差

- $D\bar{X} = \dfrac{\sigma^2}{n}$；
- $\operatorname{cov}(X_i, \bar{X}) = \dfrac{1}{n}\sum_{k=1}^n \operatorname{cov}(X_i, X_k) = \dfrac{\sigma^2}{n}$（只有 $k = i$ 一项非零），同理 $\operatorname{cov}(X_j, \bar{X}) = \dfrac{\sigma^2}{n}$；
- $\operatorname{cov}(X_i, X_j) = 0$（$i \ne j$，独立）。

### 2. 分子：协方差

由协方差双线性：
$$
\begin{aligned}
\operatorname{cov}(X_i - \bar{X}, X_j - \bar{X}) &= \operatorname{cov}(X_i, X_j) - \operatorname{cov}(X_i, \bar{X}) - \operatorname{cov}(\bar{X}, X_j) + D\bar{X} \\
&= 0 - \frac{\sigma^2}{n} - \frac{\sigma^2}{n} + \frac{\sigma^2}{n} = -\frac{\sigma^2}{n}.
\end{aligned}
$$

### 3. 分母：两个方差

$$
D(X_i - \bar{X}) = DX_i - 2\operatorname{cov}(X_i, \bar{X}) + D\bar{X} = \sigma^2 - \frac{2\sigma^2}{n} + \frac{\sigma^2}{n} = \frac{n-1}{n}\sigma^2,
$$
同理 $D(X_j - \bar{X}) = \dfrac{n-1}{n}\sigma^2$，在 $n \ge 2$、$\sigma^2 > 0$ 时为正。

### 4. 相关系数

$$
\rho = \frac{-\sigma^2/n}{\sqrt{\frac{n-1}{n}\sigma^2}\sqrt{\frac{n-1}{n}\sigma^2}} = \frac{-\sigma^2/n}{\frac{n-1}{n}\sigma^2} = -\frac{1}{n-1}.
$$
证毕。

### 检验

- **$n = 2$**：$X_1 - \bar{X} = \dfrac{X_1 - X_2}{2}$，$X_2 - \bar{X} = -\dfrac{X_1 - X_2}{2}$，两者互为相反数，相关系数应为 $-1$，公式给出 $-\dfrac{1}{2-1} = -1$，吻合。
- **约束解释**：$\sum_{k=1}^n (X_k - \bar{X}) = 0$，一个离差偏大，其余离差平均要偏小，因此两两负相关；$n$ 越大，这一约束分摊到更多离差上，相关性趋于 $0$。
- **方差加总检验**：$0 = D\left(\sum_k (X_k - \bar{X})\right) = n\cdot\frac{n-1}{n}\sigma^2 + n(n-1)\cdot\left(-\frac{\sigma^2}{n}\right) = 0$，自洽。
- 本结论不要求总体正态，只要求二阶矩存在且方差为正。
