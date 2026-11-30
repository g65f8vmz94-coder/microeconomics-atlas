# 移位指数分布双参数的矩估计

## 题目与条件

设总体 $X$ 的概率密度函数为
$$
f(x;\theta,\mu) = \begin{cases} \dfrac{1}{\theta}e^{-\frac{x-\mu}{\theta}}, & x \ge \mu, \\[6pt] 0, & x < \mu, \end{cases}
$$
其中参数 $\theta > 0$ 与 $\mu \in (-\infty, +\infty)$ 均未知。$(X_1, \dots, X_n)$ 为取自总体 $X$ 的简单随机样本。试求 $\theta$ 与 $\mu$ 的矩估计量。

教材依据：龙永红《概率论与数理统计》（第四版）。印刷页 168—169，PDF 第 178—179 页。

## 完整解答

1. **计算总体数学期望 $EX$ 与方差 $DX$**：
   作换元 $t = \frac{x-\mu}{\theta}$，则 $x = \theta t + \mu$，$\mathrm{d}x = \theta\,\mathrm{d}t$，积分区间 $x \in [\mu, +\infty)$ 变为 $t \in [0, +\infty)$。
   利用伽马函数 $\Gamma(k) = \int_0^{+\infty} t^{k-1}e^{-t}\,\mathrm{d}t = (k-1)!$（正整数 $k$），先求期望：
   $$
   \begin{aligned}
   EX &= \int_{-\infty}^{+\infty} x f(x;\theta,\mu)\,\mathrm{d}x = \int_\mu^{+\infty} \frac{x}{\theta}e^{-\frac{x-\mu}{\theta}}\,\mathrm{d}x \\
   &= \int_0^{+\infty} (\theta t + \mu)e^{-t}\,\mathrm{d}t = \theta\Gamma(2) + \mu\Gamma(1) = \theta + \mu.
   \end{aligned}
   $$
   再求方差：
   $$
   \begin{aligned}
   DX &= \int_{-\infty}^{+\infty} (x - EX)^2 f(x;\theta,\mu)\,\mathrm{d}x = \int_\mu^{+\infty} \frac{(x-\theta-\mu)^2}{\theta}e^{-\frac{x-\mu}{\theta}}\,\mathrm{d}x \\
   &= \int_0^{+\infty} (\theta t - \theta)^2 e^{-t}\,\mathrm{d}t = \theta^2 \int_0^{+\infty} (t^2 - 2t + 1)e^{-t}\,\mathrm{d}t \\
   &= \theta^2 [\Gamma(3) - 2\Gamma(2) + \Gamma(1)] = \theta^2 (2 - 2 + 1) = \theta^2.
   \end{aligned}
   $$

2. **联立矩方程并解出待估参数**：
   于是有方程组（注意 $\theta > 0$）：
   $$
   \begin{cases} EX = \theta + \mu, \\ DX = \theta^2 \end{cases} \implies \begin{cases} \theta = \sqrt{DX}, \\ \mu = EX - \sqrt{DX}. \end{cases}
   $$

3. **用样本矩替换总体矩**：
   以 $\widehat{EX} = \bar{X}$ 和 $\widehat{DX} = \frac{1}{n}\sum_{i=1}^n (X_i - \bar{X})^2$ 分别替换 $EX$ 与 $DX$，得到 $\theta$ 与 $\mu$ 的矩估计量分别为
   $$
   \hat{\theta} = \sqrt{\frac{1}{n}\sum_{i=1}^n (X_i - \bar{X})^2}, \qquad \hat{\mu} = \bar{X} - \sqrt{\frac{1}{n}\sum_{i=1}^n (X_i - \bar{X})^2}.
   $$

4. **检验**：
   $X$ 可看作 $\mu + Y$，其中 $Y \sim \mathrm{Exp}(1/\theta)$ 满足 $EY = \theta$、$DY = \theta^2$，故 $EX=\mu+\theta$，$DX=\theta^2$。只有当观测值不全相同时 $\hat\theta=\sqrt{B_2}>0$；全同样本的形式解为 $0$，在 $\theta>0$ 内没有满足这两个矩方程的解。若希望用拟合的分布解释本次各个观测，还需核对 $\hat\mu\le\min_i x_i$，矩方程本身没有施加这一支集约束。
