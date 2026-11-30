# 习题五第 4 题：样本均值在凸线性无偏估计中的最有效性证明

## 题目与条件

设 $(X_1,\dots,X_n)$ 是取自总体 $X$ 的简单随机样本，记 $\mu = EX$，$\sigma^2 = DX < \infty$。试证明：对于任意正数 $a_1,\dots,a_n > 0$ 且满足 $\sum_{i=1}^n a_i = 1$，线性统计量 $\hat{\mu} = \sum_{i=1}^n a_i X_i$ 都是 $\mu$ 的无偏估计，且其中样本均值 $\bar{X} = \frac{1}{n}\sum_{i=1}^n X_i$ 最为有效。

## 完整解答

1. **证明无偏性**：
   因为 $EX_i = \mu$（$i=1,\dots,n$）且 $\sum_{i=1}^n a_i = 1$，所以
   $$
   E\hat{\mu} = E\left(\sum_{i=1}^n a_i X_i\right) = \sum_{i=1}^n a_i EX_i = \mu \sum_{i=1}^n a_i = \mu.
   $$
   故所有满足条件的 $\hat{\mu} = \sum_{i=1}^n a_i X_i$ 均是 $\mu$ 的无偏估计量。

2. **计算方差并利用 Cauchy-Schwarz 不等式比较有效性**：
   由样本独立同分布且 $DX_i = \sigma^2$，得
   $$
   D\hat{\mu} = D\left(\sum_{i=1}^n a_i X_i\right) = \sum_{i=1}^n a_i^2 DX_i = \sigma^2 \sum_{i=1}^n a_i^2.
   $$
   在 Cauchy-Schwarz 不等式 $\left(\sum_{i=1}^n x_i y_i\right)^2 \le \left(\sum_{i=1}^n x_i^2\right)\left(\sum_{i=1}^n y_i^2\right)$ 中，取 $x_i = a_i$、$y_i = 1$（$i=1,\dots,n$），得
   $$
   1 = \left(\sum_{i=1}^n a_i\right)^2 \le \left(\sum_{i=1}^n a_i^2\right)\left(\sum_{i=1}^n 1^2\right) = n\sum_{i=1}^n a_i^2 \implies \sum_{i=1}^n a_i^2 \ge \frac{1}{n}.
   $$
   等号成立当且仅当 $a_1 = a_2 = \dots = a_n$，结合 $\sum_{i=1}^n a_i = 1$，即当且仅当 $a_i = \frac{1}{n}$（$i=1,\dots,n$），此时 $\hat{\mu} = \bar{X}$。
   因此，对于任意上述无偏估计 $\hat{\mu}$，恒有
   $$
   D\hat{\mu} = \sigma^2 \sum_{i=1}^n a_i^2 \ge \frac{\sigma^2}{n} = D\bar{X}.
   $$
   所以，样本均值 $\bar{X}$ 在该类无偏估计中最为有效。

3. **方差为零时**，每个 $X_i$ 都几乎必然等于 $\mu$，所有权重给出相同的估计。上面的等权配置在 $\sigma^2>0$ 时唯一地达到最小方差。

教材定位：印刷页 204 / PDF 第 214 页。
