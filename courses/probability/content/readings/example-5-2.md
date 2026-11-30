# 样本均值与样本方差的无偏性证明

## 题目与条件

设 $(X_1,\dots,X_n)$（$n\ge 2$）为取自总体 $X$ 的简单随机样本，已知总体 $X$ 的均值为 $\mu$，方差为 $\sigma^2$（均有限）。试证明：
1. 样本均值 $\bar{X}$ 是 $\mu$ 的无偏估计量；
2. 修正样本方差 $S^2 = \frac{1}{n-1}\sum_{i=1}^n (X_i - \bar{X})^2$ 是 $\sigma^2$ 的无偏估计量；
3. 未修正的样本方差（即样本二阶中心矩）$\frac{1}{n}\sum_{i=1}^n (X_i - \bar{X})^2$ 在 $\sigma^2>0$ 时是 $\sigma^2$ 的有偏估计量，但它是 $\sigma^2$ 的渐近无偏估计量。

## 完整解答

1. **证明（1）$\bar{X}$ 的无偏性**：
   因为 $X_1,\dots,X_n$ 与总体 $X$ 同分布，故 $EX_i = EX = \mu$（$i=1,\dots,n$）。由期望的线性性质得
   $$
   E\bar{X} = E\left(\frac{1}{n}\sum_{i=1}^n X_i\right) = \frac{1}{n}\sum_{i=1}^n EX_i = \frac{1}{n}\cdot n\mu = \mu.
   $$
   故 $\hat{\mu} = \bar{X}$ 是 $\mu$ 的无偏估计量。

2. **证明（2）$S^2$ 的无偏性**：
   由样本独立同分布，有 $DX_i = \sigma^2$ 且
   $$
   D\bar{X} = \frac{1}{n^2}\sum_{i=1}^n DX_i = \frac{\sigma^2}{n}.
   $$
   利用离差平方和恒等式 $\sum_{i=1}^n (X_i - \bar{X})^2 = \sum_{i=1}^n X_i^2 - n(\bar{X})^2$，对 $S^2$ 取期望：
   $$
   \begin{aligned}
   ES^2 &= E\left[\frac{1}{n-1}\sum_{i=1}^n (X_i - \bar{X})^2\right] \\
   &= \frac{1}{n-1}\left[\sum_{i=1}^n EX_i^2 - nE\!\left[\bar{X}^{\,2}\right]\right] \\
   &= \frac{1}{n-1}\left\{\sum_{i=1}^n (\mu^2 + \sigma^2) - n\left[D\bar{X} + (E\bar{X})^2\right]\right\} \\
   &= \frac{1}{n-1}\left[n(\mu^2+\sigma^2) - n\left(\frac{\sigma^2}{n} + \mu^2\right)\right] \\
   &= \frac{1}{n-1}(n\sigma^2 - \sigma^2) = \sigma^2.
   \end{aligned}
   $$
   故 $\hat{\sigma}^2 = S^2$ 是 $\sigma^2$ 的无偏估计量。

3. **证明（3）未修正样本方差的有偏性与渐近无偏性**：
   记样本二阶中心矩为 $B_2 = \frac{1}{n}\sum_{i=1}^n (X_i-\bar{X})^2 = \frac{n-1}{n}S^2$。由第（2）问结果立得
   $$
   E(B_2) = E\left(\frac{n-1}{n}S^2\right) = \frac{n-1}{n}ES^2 = \frac{n-1}{n}\sigma^2.
   $$
   由于当 $\sigma^2 > 0$ 时 $\frac{n-1}{n}\sigma^2 \ne \sigma^2$，故未修正的样本方差是 $\sigma^2$ 的**有偏估计量**（系统性低估了 $\sigma^2$）。但当样本容量 $n \to \infty$ 时，
   $$
   \lim_{n\to\infty} E(B_2) = \lim_{n\to\infty}\frac{n-1}{n}\sigma^2 = \sigma^2,
   $$
   因此它是 $\sigma^2$ 的**渐近无偏估计量**。

4. **检验**：
   本例并未假定总体为正态分布，仅需总体方差有限即可成立；当 $n=2$ 时，$E(B_2) = \frac{1}{2}\sigma^2$，只有除以 $n-1=1$ 才能得到无偏的 $S^2$，结果自洽。

**来源与页码**　龙永红《概率论与数理统计》第四版，例 5.2，印刷 159—160 页 / PDF 169—170 页。
