# 习题五第 1 题：对数正态分布双参数的矩估计与最大似然估计

## 题目与条件

设总体 $X$ 服从对数正态分布，其概率密度函数为
$$
f(x;\mu,\sigma^2) = \begin{cases} \dfrac{1}{\sqrt{2\pi}\sigma x}\exp\left\{-\dfrac{(\ln x - \mu)^2}{2\sigma^2}\right\}, & x > 0, \\[8pt] 0, & x \le 0, \end{cases}
$$
其中 $-\infty < \mu < +\infty$，$\sigma^2 > 0$ 为未知参数。$(X_1,\dots,X_n)$ 是取自总体 $X$ 的简单随机样本。试求 $\mu$ 与 $\sigma^2$ 的矩估计与最大似然估计。

## 完整解答

### 1. 求矩估计（ME）
因为 $\ln X \sim N(\mu, \sigma^2)$，利用正态分布矩母函数 $E(e^{tZ}) = e^{t\mu + \frac{1}{2}t^2\sigma^2}$（其中 $Z = \ln X$），分别取 $t=1$ 与 $t=2$ 得：
$$
EX = E(e^Z) = e^{\mu + \frac{1}{2}\sigma^2}, \qquad EX^2 = E(e^{2Z}) = e^{2\mu + 2\sigma^2},
$$
从而总体方差为
$$
DX = EX^2 - (EX)^2 = e^{2\mu + \sigma^2}(e^{\sigma^2} - 1) = (EX)^2(e^{\sigma^2} - 1).
$$
由此解出待估参数 $\sigma^2$ 与 $\mu$ 关于总体矩 $EX, DX$ 的表达式：
$$
e^{\sigma^2} = 1 + \frac{DX}{(EX)^2} \implies \sigma^2 = \ln\left(1 + \frac{DX}{(EX)^2}\right),
$$
$$
\mu = \ln(EX) - \frac{1}{2}\sigma^2 = \ln(EX) - \frac{1}{2}\ln\left(1 + \frac{DX}{(EX)^2}\right).
$$
用样本均值 $\bar{X}$ 替换 $EX$，用样本二阶中心矩 $S_0^2 = \frac{1}{n}\sum_{i=1}^n (X_i - \bar{X})^2$ 替换 $DX$，得到 $\mu$ 与 $\sigma^2$ 的矩估计量分别为：
$$
\hat{\mu}_{\mathrm{ME}} = \ln\bar{X} - \frac{1}{2}\ln\left(1 + \frac{S_0^2}{\bar{X}^2}\right), \qquad \hat{\sigma}^2_{\mathrm{ME}} = \ln\left(1 + \frac{S_0^2}{\bar{X}^2}\right).
$$

### 2. 求最大似然估计（MLE）
对样本观测值 $x_i > 0$（$i=1,\dots,n$），写出似然函数与对数似然函数：
$$
L(\mu, \sigma^2) = \prod_{i=1}^n \frac{1}{\sqrt{2\pi}\sigma x_i}\exp\left\{-\frac{(\ln x_i - \mu)^2}{2\sigma^2}\right\},
$$
$$
\ln L(\mu, \sigma^2) = -\frac{n}{2}\ln(2\pi) - \frac{n}{2}\ln\sigma^2 - \sum_{i=1}^n \ln x_i - \frac{1}{2\sigma^2}\sum_{i=1}^n (\ln x_i - \mu)^2.
$$
分别对 $\mu$ 与 $\sigma^2$ 求偏导数并令其为 $0$：
$$
\begin{cases}
\dfrac{\partial \ln L}{\partial \mu} = \dfrac{1}{\sigma^2}\sum_{i=1}^n (\ln x_i - \mu) = 0, \\[8pt]
\dfrac{\partial \ln L}{\partial (\sigma^2)} = -\dfrac{n}{2\sigma^2} + \dfrac{1}{2\sigma^4}\sum_{i=1}^n (\ln x_i - \mu)^2 = 0.
\end{cases}
$$
若对数观测不全相同，给定 $\sigma^2$ 时令 $\mu$ 取对数样本均值可使离差平方和最小。此时关于 $\sigma^2$ 的剖面对数似然先增后减，驻点是唯一最大值点，从而 $\mu$ 与 $\sigma^2$ 的最大似然估计量分别为：
$$
\hat{\mu}_{\mathrm{MLE}} = \frac{1}{n}\sum_{i=1}^n \ln X_i, \qquad \hat{\sigma}^2_{\mathrm{MLE}} = \frac{1}{n}\sum_{i=1}^n \left(\ln X_i - \frac{1}{n}\sum_{j=1}^n \ln X_j\right)^2.
$$

### 3. 检验
由 $Y_i = \ln X_i \sim N(\mu, \sigma^2)$，MLE 恰好等于对数变换后正态样本的均值和未修正方差。若所有观测相等（包括 $n=1$），两组方程均给出零方差，超出题设参数域。令均值取共同对数值并使方差趋于零，似然无界，正方差域内没有最大似然估计。

教材定位：印刷页 203 / PDF 第 213 页。书后简答在印刷页 288 / PDF 第 298 页。
