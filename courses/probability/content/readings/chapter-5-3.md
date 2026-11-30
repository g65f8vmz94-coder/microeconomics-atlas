# 习题五第 3 题：加权线性统计量的无偏性与相合性证明

## 题目与条件

设 $(X_1,\dots,X_n)$ 是取自总体 $X$ 的简单随机样本，已知 $EX = \mu \ne 0$，$DX = \sigma^2 > 0$。试证明：
$$
\hat{\mu} = \frac{2}{n(n+1)}\sum_{k=1}^n kX_k
$$
是 $\mu$ 的无偏估计量与相合估计量。

## 完整解答

1. **证明无偏性**：
   因为 $EX_k = \mu$（$k=1,\dots,n$），利用等差数列求和公式 $\sum_{k=1}^n k = \frac{n(n+1)}{2}$，对 $\hat{\mu}$ 取数学期望：
   $$
   E\hat{\mu} = \frac{2}{n(n+1)}\sum_{k=1}^n k\,EX_k = \frac{2}{n(n+1)}\cdot \mu \sum_{k=1}^n k = \frac{2}{n(n+1)}\cdot \frac{n(n+1)}{2}\mu = \mu.
   $$
   因此，$\hat{\mu}$ 是 $\mu$ 的无偏估计量。

2. **计算 $\hat{\mu}$ 的方差并证明相合性**：
   由样本相互独立且 $DX_k = \sigma^2$，利用平方和公式 $\sum_{k=1}^n k^2 = \frac{n(n+1)(2n+1)}{6}$，计算 $\hat{\mu}$ 的方差：
   $$
   \begin{aligned}
   D\hat{\mu} &= \left[\frac{2}{n(n+1)}\right]^2 \sum_{k=1}^n k^2 DX_k \\
   &= \frac{4\sigma^2}{n^2(n+1)^2} \cdot \frac{n(n+1)(2n+1)}{6} \\
   &= \frac{2(2n+1)\sigma^2}{3n(n+1)}.
   \end{aligned}
   $$
   当 $n \to \infty$ 时，显然有 $\lim_{n\to\infty} D\hat{\mu} = 0$。
   对任意给定的 $\varepsilon > 0$，由切比雪夫不等式：
   $$
   0 \le P\{|\hat{\mu} - \mu| \ge \varepsilon\} = P\{|\hat{\mu} - E\hat{\mu}| \ge \varepsilon\} \le \frac{D\hat{\mu}}{\varepsilon^2} = \frac{2(2n+1)\sigma^2}{3n(n+1)\varepsilon^2} \xrightarrow{n\to\infty} 0.
   $$
   故 $\lim_{n\to\infty} P\{|\hat{\mu} - \mu| < \varepsilon\} = 1$，从而 $\hat{\mu}$ 是 $\mu$ 的（弱）相合估计量。

3. **检验**：
   当 $n=1$ 时，$\hat{\mu} = X_1$，$D\hat{\mu} = \frac{2\times 3}{3\times 1\times 2}\sigma^2 = \sigma^2$。对 $n>1$，两种估计量的方差差恰为 $\dfrac{(n-1)\sigma^2}{3n(n+1)}>0$。权重在增大，估计仍然无偏且相合，有限样本方差较大。

教材定位：印刷页 203 / PDF 第 213 页。
