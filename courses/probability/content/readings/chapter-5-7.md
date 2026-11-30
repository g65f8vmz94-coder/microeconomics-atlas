# 习题五第 7 题：单侧 U 检验的显著性水平与控制第二类错误的样本量

## 题目与条件

设总体 $X \sim N(\mu, 2.5^2)$，其中 $\mu$ 为未知参数，$(X_1,\dots,X_n)$ 是取自 $X$ 的简单随机样本。对假设检验问题
$$
H_0: \mu = 15,\qquad H_1: \mu < 15,
$$
取拒绝域为 $C = \left\{(x_1,\dots,x_n) : \bar{x} \le 15 - \dfrac{4.1}{\sqrt{n}}\right\}$。
1. 试求此检验法的显著性水平 $\alpha$；
2. 若要求当 $\mu \le 13$ 时犯第二类错误的概率不超过 $\beta = 0.01$，求所需的最小样本容量 $n$。

## 完整解答

### （1）求显著性水平 $\alpha$
当 $H_0: \mu = 15$ 成立时，$\bar{X} \sim N\left(15, \frac{2.5^2}{n}\right)$，因此标准化统计量 $U_0 = \frac{\bar{X} - 15}{2.5/\sqrt{n}} \sim N(0, 1)$。
显著性水平等于在 $H_0$ 下样本落入拒绝域 $C$ 的概率：
$$
\begin{aligned}
\alpha &= P\left\{\bar{X} \le 15 - \frac{4.1}{\sqrt{n}} \;\middle|\; \mu = 15\right\} \\
&= P\left\{\frac{\bar{X} - 15}{2.5/\sqrt{n}} \le -\frac{4.1}{2.5}\right\} \\
&= P\{U_0 \le -1.64\} = 1 - \Phi_0(1.64).
\end{aligned}
$$
查标准正态分布表得 $\Phi_0(1.64)\approx0.9494974$，故
$$
\alpha=\Phi_0(-1.64)\approx0.0505026.
$$

### （2）求控制第二类错误概率 $\beta \le 0.01$ 的样本容量 $n$
当真实均值 $\mu \le 13$ 时，犯第二类错误的概率为样本未落入拒绝域 $C$ 的概率：
$$
\begin{aligned}
P\left\{\bar{X} > 15 - \frac{4.1}{\sqrt{n}} \;\middle|\; \mu\right\} &= P\left\{\frac{\bar{X} - \mu}{2.5/\sqrt{n}} > \frac{15 - \mu - 4.1/\sqrt{n}}{2.5/\sqrt{n}}\right\} \\
&= 1 - \Phi_0\left(\frac{(15 - \mu)\sqrt{n} - 4.1}{2.5}\right).
\end{aligned}
$$
因为 $\Phi_0(\cdot)$ 单调递增，上式在 $\mu \le 13$ 范围内当 $\mu = 13$ 时取得最大值。为使对所有 $\mu \le 13$ 均有第二类错误概率不超过 $0.01$，只需在 $\mu = 13$ 时满足：
$$
1 - \Phi_0\left(\frac{2\sqrt{n} - 4.1}{2.5}\right) \le 0.01 \iff \Phi_0\left(\frac{2\sqrt{n} - 4.1}{2.5}\right) \ge 0.99.
$$
标准正态上侧 $1\%$ 分位数为 $u_{0.01}\approx2.32635$，因此
$$
n\geq\left(\frac{4.1+2.5u_{0.01}}{2}\right)^2\approx24.5811.
$$
向上取整，最少需要 **25 个观测值**。

### 检验
代回最不利的 $\mu=13$。$n=24$ 时第二类错误概率约为 $0.01133$，$n=25$ 时约为 $0.00914$。教材书后将第（1）问的显著性水平写成 $0.05$，这是四舍五入值；按题给拒绝界限计算，实际约为 $5.05\%$。
