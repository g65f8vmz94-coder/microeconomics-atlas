# 正态总体已知均值时方差估计的有效性比较

## 题目与条件

设总体 $X \sim N(1, \sigma^2)$，其中均值 $\mu=1$ 已知，方差 $\sigma^2 > 0$ 未知。设 $(X_1,\dots,X_n)$（$n > 1$）为来自总体 $X$ 的简单随机样本。考虑 $\sigma^2$ 的两个估计量：
1. $\hat{\sigma}_1^2 = S^2 = \frac{1}{n-1}\sum_{i=1}^n (X_i - \bar{X})^2$；
2. $\hat{\sigma}_2^2 = \frac{1}{n}\sum_{i=1}^n (X_i - 1)^2$。

试检验它们是否为 $\sigma^2$ 的无偏估计量，并比较两者的有效性。

## 完整解答

1. **检验无偏性**：
   - 对 $\hat{\sigma}_1^2 = S^2$，由样本方差的无偏性（例 5.2）知 $E\hat{\sigma}_1^2 = ES^2 = \sigma^2$。
   - 对 $\hat{\sigma}_2^2$，注意到已知 $EX_i = 1$，因此 $E[(X_i-1)^2]=E[(X_i-EX_i)^2]=DX_i=\sigma^2$，从而
     $$
     E\hat{\sigma}_2^2 = \frac{1}{n}\sum_{i=1}^n E[(X_i-1)^2] = \frac{1}{n}\cdot n\sigma^2 = \sigma^2.
     $$
   故 $\hat{\sigma}_1^2$ 与 $\hat{\sigma}_2^2$ 都是 $\sigma^2$ 的无偏估计量。

2. **借助 $\chi^2$ 分布计算两者方差**：
   由正态总体抽样分布定理及 $\chi^2$ 分布定义：
   - $\frac{(n-1)S^2}{\sigma^2} \sim \chi^2(n-1)$，因为 $\chi^2(k)$ 分布的方差为 $2k$，所以
     $$
     D\left[\frac{(n-1)S^2}{\sigma^2}\right] = 2(n-1) \implies D\hat{\sigma}_1^2 = DS^2 = \left(\frac{\sigma^2}{n-1}\right)^2 \cdot 2(n-1) = \frac{2\sigma^4}{n-1}.
     $$
   - $\frac{X_i - 1}{\sigma} \sim N(0,1)$ 且相互独立，故 $\frac{1}{\sigma^2}\sum_{i=1}^n (X_i - 1)^2 \sim \chi^2(n)$，其方差为 $2n$，于是
     $$
     D\hat{\sigma}_2^2 = D\left[\frac{1}{n}\sum_{i=1}^n (X_i - 1)^2\right] = \left(\frac{\sigma^2}{n}\right)^2 \cdot 2n = \frac{2\sigma^4}{n}.
     $$

3. **比较有效性并得出结论**：
   因为 $n > 1$ 且 $\sigma^2 > 0$，恒有
   $$
   D\hat{\sigma}_2^2 = \frac{2\sigma^4}{n} < \frac{2\sigma^4}{n-1} = D\hat{\sigma}_1^2,
   $$
   所以 $\hat{\sigma}_2^2$ 比 $\hat{\sigma}_1^2$ 更有效。

4. **检验**：
   当总体均值 $\mu=1$ 已知时，$\hat{\sigma}_2^2$ 利用了真实均值的信息，保留了全部 $n$ 个自由度，因此比用样本均值 $\bar{X}$ 替代而损失 $1$ 个自由度的 $S^2$ 方差更小、更有效。

**来源与页码**　龙永红《概率论与数理统计》第四版，例 5.4，印刷 161—162 页 / PDF 171—172 页。
