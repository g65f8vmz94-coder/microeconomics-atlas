# 正态总体均值与方差的最大似然估计

## 题目与条件

设总体 $X \sim N(\mu, \sigma^2)$，其中均值 $\mu \in (-\infty, +\infty)$ 与方差 $\sigma^2 > 0$ 均未知。设 $(X_1, \dots, X_n)$ 为来自总体 $X$ 的简单随机样本，$(x_1, \dots, x_n)$ 为样本观测值。试求未知参数 $\mu$ 与 $\sigma^2$ 的最大似然估计。

教材依据：龙永红《概率论与数理统计》（第四版）。印刷页 165—166，PDF 第 175—176 页。

## 完整解答

1. **写出似然函数与对数似然函数**：
   正态总体 $X$ 的概率密度函数为 $f(x;\mu,\sigma^2) = \frac{1}{\sqrt{2\pi}\sigma}\exp\left\{-\frac{(x-\mu)^2}{2\sigma^2}\right\}$。
   由样本独立同分布，似然函数为
   $$
   \begin{aligned}
   L(\mu, \sigma^2) &= \prod_{i=1}^n f(x_i;\mu,\sigma^2) \\
   &= (2\pi\sigma^2)^{-\frac{n}{2}} \exp\left\{-\frac{1}{2\sigma^2}\sum_{i=1}^n (x_i-\mu)^2\right\}.
   \end{aligned}
   $$
   两边取自然对数（注意将 $\sigma^2$ 整体视作一个未知参数），得对数似然函数：
   $$
   \ln L(\mu, \sigma^2) = -\frac{n}{2}\ln(2\pi\sigma^2) - \frac{1}{2\sigma^2}\sum_{i=1}^n (x_i-\mu)^2.
   $$

2. **列写并求解对数似然方程组**：
   分别对 $\mu$ 与 $\sigma^2$ 求偏导数并令其等于 $0$：
   $$
   \begin{cases}
   \dfrac{\partial \ln L}{\partial \mu} = \dfrac{1}{\sigma^2}\sum_{i=1}^n (x_i - \mu) = 0, \\[8pt]
   \dfrac{\partial \ln L}{\partial (\sigma^2)} = -\dfrac{n}{2\sigma^2} + \dfrac{1}{2\sigma^4}\sum_{i=1}^n (x_i - \mu)^2 = 0.
   \end{cases}
   $$
   由第一个方程得 $\mu_0 = \frac{1}{n}\sum_{i=1}^n x_i = \bar{x}$；将其代入第二个方程，两端同乘 $2\sigma^4$ 并整理得
   $$
   \sigma_0^2 = \frac{1}{n}\sum_{i=1}^n (x_i - \bar{x})^2.
   $$

3. **验证全局最大，并检查样本是否全同**。记 $v=\sigma^2>0$，$Q=\sum_i(x_i-\bar x)^2$。因为
   $$
   \sum_i(x_i-\mu)^2=Q+n(\bar x-\mu)^2,
   $$
   固定 $v$ 时取 $\mu=\bar x$ 使似然最大。此时对数似然关于 $v$ 的导数为 $(Q-nv)/(2v^2)$。若 $Q>0$，导数在 $Q/n$ 左侧为正、右侧为负，所以 $(\bar x,Q/n)$ 是唯一的全局最大值点。若所有观测都相同（包括 $n=1$），则 $Q=0$；固定 $\mu=\bar x$ 时 $L=(2\pi v)^{-n/2}$ 随 $v\downarrow0$ 无限增大，没有联合最大似然估计。

4. **非恒定样本的结论**。在正态模型下，若 $n\ge2$，样本以概率 1 满足 $Q>0$。
   - $\mu$ 的最大似然估计量为 $\hat{\mu} = \bar{X}$，估计值为 $\hat{\mu} = \bar{x}$；
   - $\sigma^2$ 的最大似然估计量为 $\hat{\sigma}^2 = \frac{1}{n}\sum_{i=1}^n (X_i - \bar{X})^2$，估计值为 $\hat{\sigma}^2 = \frac{1}{n}\sum_{i=1}^n (x_i - \bar{x})^2$。
   - **检验**：注意到正态方差的 MLE 除以 $n$（是样本二阶中心矩 $B_2$），属于有偏但渐近无偏、相合的估计量；而样本均值 $\bar{X}$ 既是 MLE 也是无偏且相合的估计量。
