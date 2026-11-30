# 已知方差时正态总体均值的置信区间推导

## 题目与条件

设总体 $X \sim N(\mu, \sigma^2)$，其中方差 $\sigma^2 > 0$ 已知，均值 $\mu \in (-\infty, +\infty)$ 未知。设 $(X_1, \dots, X_n)$ 为来自总体 $X$ 的简单随机样本。试求 $\mu$ 的置信水平为 $1-\alpha$（$0 < \alpha < 1$）的置信区间。

## 完整解答

1. **选取点估计并构造枢轴量**：
   样本均值 $\bar{X}$ 是 $\mu$ 的最大似然估计和无偏估计。因为 $X_i \stackrel{\text{i.i.d.}}{\sim} N(\mu,\sigma^2)$，所以 $\bar{X} \sim N\left(\mu, \frac{\sigma^2}{n}\right)$。将其标准化，得到统计量与未知参数 $\mu$ 的函数：
   $$
   U = \frac{\bar{X} - \mu}{\sigma / \sqrt{n}} \sim N(0, 1).
   $$
   $U$ 不包含其他未知参数且分布完全已知，因此是一个**枢轴量**。

2. **确定置信区间边界（双侧对称分位数）**：
   对给定的置信水平 $1-\alpha$，需要确定常数 $\lambda_1 < \lambda_2$ 使得
   $$
   P\left\{\lambda_1 < \frac{\bar{X} - \mu}{\sigma / \sqrt{n}} < \lambda_2\right\} = 1 - \alpha.
   $$
   由于 $N(0,1)$ 密度函数关于 $0$ 对称且单峰，取对称的上侧 $\frac{\alpha}{2}$ 分位数 $\lambda_1 = -u_{\alpha/2}$、$\lambda_2 = u_{\alpha/2}$（即 $P\{U > u_{\alpha/2}\} = \frac{\alpha}{2}$），在给定双侧总尾概率的正态均值区间中，长度最短，此时
   $$
   P\left\{-u_{\alpha/2} < \frac{\bar{X} - \mu}{\sigma / \sqrt{n}} < u_{\alpha/2}\right\} = 1 - \alpha.
   $$

3. **不等式变形导出置信区间**：
   将括号内的不等式对 $\mu$ 求解：
   $$
   -u_{\alpha/2}\frac{\sigma}{\sqrt{n}} < \bar{X} - \mu < u_{\alpha/2}\frac{\sigma}{\sqrt{n}} \iff \bar{X} - u_{\alpha/2}\frac{\sigma}{\sqrt{n}} < \mu < \bar{X} + u_{\alpha/2}\frac{\sigma}{\sqrt{n}}.
   $$
   于是
   $$
   P\left\{\bar{X} - u_{\alpha/2}\frac{\sigma}{\sqrt{n}} < \mu < \bar{X} + u_{\alpha/2}\frac{\sigma}{\sqrt{n}}\right\} = 1 - \alpha.
   $$
   因此，$\mu$ 的 $1-\alpha$ 置信区间为
   $$
   \left(\bar{X} - u_{\alpha/2}\frac{\sigma}{\sqrt{n}},\;\; \bar{X} + u_{\alpha/2}\frac{\sigma}{\sqrt{n}}\right).
   $$

4. **特例与检验**：
   若取置信水平 $1-\alpha = 95\%$（$\alpha = 0.05$），查标准正态分布表得 $u_{0.025} \approx 1.96$，则 $\mu$ 的 $95\%$ 置信区间为 $\left(\bar{X} - 1.96\frac{\sigma}{\sqrt{n}},\, \bar{X} + 1.96\frac{\sigma}{\sqrt{n}}\right)$；按此方法重复抽样，以 $\bar{X}$ 估计 $\mu$ 的绝对误差小于 $1.96\frac{\sigma}{\sqrt{n}}$ 的把握为 $95\%$。

题目见龙永红《概率论与数理统计》第四版，印刷 171 页 / PDF 181 页。
