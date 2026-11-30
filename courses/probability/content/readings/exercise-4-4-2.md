# 一个正态观测值减去全样本均值的分布

## 题目与条件

来源：龙永红《概率论与数理统计》（第四版）§4.4 练习 4.4 第 2 题（印刷页第 156 页，PDF 第 166 页；书后答案印刷页第 286 页，PDF 第 296 页）。

设 $(X_1, \dots, X_n, X_{n+1})$ 是取自正态总体 $N(\mu, \sigma^2)$ 的样本（共 $n+1$ 个观测，相互独立同分布）。求
$$
Y = X_{n+1} - \frac{1}{n+1}\sum_{i=1}^{n+1} X_i
$$
的分布。注意求和上限是 $n+1$，即减去的是**包含 $X_{n+1}$ 在内**的全部 $n+1$ 个观测的均值。


## 完整解答

### 1. 把 $Y$ 写成各独立观测的线性组合

把 $X_{n+1}$ 从求和中分离出来：
$$
\begin{aligned}
Y &= X_{n+1} - \frac{1}{n+1}X_{n+1} - \frac{1}{n+1}\sum_{i=1}^{n} X_i \\
  &= \frac{n}{n+1}X_{n+1} - \frac{1}{n+1}\sum_{i=1}^{n} X_i.
\end{aligned}
$$
系数：$X_{n+1}$ 的系数为 $\dfrac{n}{n+1}$，$X_1, \dots, X_n$ 的系数各为 $-\dfrac{1}{n+1}$，不全为零。

### 2. 判断分布类型并求期望、方差

各 $X_i$ 独立同分布于 $N(\mu, \sigma^2)$，由独立正态变量非零线性组合仍服从正态分布（§3.3 式 (3.44) 的推广），$Y$ 服从正态分布。

期望（系数之和为 $\dfrac{n}{n+1} - \dfrac{n}{n+1} = 0$）：
$$
EY = \frac{n}{n+1}\mu - \frac{1}{n+1}\cdot n\mu = 0.
$$

方差（独立，系数平方相加）：
$$
\begin{aligned}
DY &= \left(\frac{n}{n+1}\right)^2\sigma^2 + n\left(\frac{1}{n+1}\right)^2\sigma^2 \\
   &= \frac{n^2 + n}{(n+1)^2}\sigma^2 = \frac{n(n+1)}{(n+1)^2}\sigma^2 = \frac{n}{n+1}\sigma^2.
\end{aligned}
$$

### 结果与检验

$$
Y \sim N\!\left(0, \;\; \frac{n}{n+1}\sigma^2\right),
$$
与书后答案一致。

**换一种方法检验**：记 $\bar{X}_{n+1} = \frac{1}{n+1}\sum_{i=1}^{n+1}X_i$。则 $DY = DX_{n+1} + D\bar{X}_{n+1} - 2\operatorname{cov}(X_{n+1}, \bar{X}_{n+1})$，其中 $D\bar{X}_{n+1} = \dfrac{\sigma^2}{n+1}$，$\operatorname{cov}(X_{n+1}, \bar{X}_{n+1}) = \dfrac{\sigma^2}{n+1}$（只有 $X_{n+1}$ 与自己的协方差非零）。故 $DY = \sigma^2 + \dfrac{\sigma^2}{n+1} - \dfrac{2\sigma^2}{n+1} = \dfrac{n}{n+1}\sigma^2$，一致。

**对照**：若改为减去前 $n$ 个的均值 $\bar{X}_n = \frac{1}{n}\sum_{i=1}^n X_i$，因 $X_{n+1}$ 与 $\bar{X}_n$ 独立，方差变为 $\sigma^2 + \dfrac{\sigma^2}{n} = \dfrac{n+1}{n}\sigma^2$。两者差别在于均值是否包含 $X_{n+1}$ 本身。
