# 习题五第 2 题：均匀分布双端点的矩估计与最大似然估计

## 题目与条件

设总体 $X \sim U[a, b]$，其中 $b > a$ 为未知参数，$(X_1,\dots,X_n)$ 是取自总体 $X$ 的简单随机样本。试求 $a$ 与 $b$ 的矩估计与最大似然估计。

## 完整解答

### 1. 求矩估计（ME）
对于均匀分布 $U[a, b]$，总体数学期望与方差分别为
$$
EX = \frac{a + b}{2}, \qquad DX = \frac{(b - a)^2}{12}.
$$
解出参数 $a, b$ 关于 $EX, DX$ 的表达式（注意 $b - a > 0$）：
$$
b - a = \sqrt{12\,DX} = 2\sqrt{3\,DX}, \qquad a + b = 2EX \implies \begin{cases} a = EX - \sqrt{3\,DX}, \\ b = EX + \sqrt{3\,DX}. \end{cases}
$$
用样本均值 $\bar{X}$ 替换 $EX$，用样本二阶中心矩 $\frac{1}{n}\sum_{i=1}^n (X_i - \bar{X})^2$ 替换 $DX$，即得 $a$ 和 $b$ 的矩估计量为：
$$
\hat{a}_{\mathrm{ME}} = \bar{X} - \sqrt{\frac{3}{n}\sum_{i=1}^n (X_i - \bar{X})^2}, \qquad \hat{b}_{\mathrm{ME}} = \bar{X} + \sqrt{\frac{3}{n}\sum_{i=1}^n (X_i - \bar{X})^2}.
$$

### 2. 求最大似然估计（MLE）
总体密度函数为 $f(x;a,b) = \frac{1}{b-a}$（$a \le x \le b$），否则为 $0$。
对于样本观测值 $(x_1,\dots,x_n)$，只有当所有 $x_i$ 都满足 $a \le x_i \le b$（即 $a \le \min_{1\le i\le n} x_i$ 且 $b \ge \max_{1\le i\le n} x_i$）时，似然函数才非零：
$$
L(a, b) = \begin{cases} \dfrac{1}{(b - a)^n}, & a \le x_{(1)} \text{ 且 } b \ge x_{(n)}, \\[8pt] 0, & \text{其他}, \end{cases}
$$
其中 $x_{(1)} = \min_{1\le i\le n} x_i$，$x_{(n)} = \max_{1\le i\le n} x_i$。
要使 $L(a,b) = (b-a)^{-n}$ 达到最大值，必须使区间长度 $b - a$ 尽量小。当 $x_{(1)}<x_{(n)}$ 时，在约束 $a \le x_{(1)}$ 与 $b \ge x_{(n)}$ 下，显然当 $a$ 取到最大允许值 $x_{(1)}$、$b$ 取到最小允许值 $x_{(n)}$ 时，$b - a$ 最小、$L(a,b)$ 最大。
因此，$a$ 与 $b$ 的最大似然估计量为：
$$
\hat{a}_{\mathrm{MLE}} = \min_{1\le i\le n} X_i, \qquad \hat{b}_{\mathrm{MLE}} = \max_{1\le i\le n} X_i.
$$

### 3. 检验
与矩估计不同，MLE 保证了所有观测样本必定落入估计区间 $[\hat{a}_{\mathrm{MLE}}, \hat{b}_{\mathrm{MLE}}]$ 内。若所有观测相同，任何正区间长度都可以继续缩小，似然无界，最大值取不到。此时矩方程给出相等的两端，也不满足 $b>a$。

教材定位：印刷页 203 / PDF 第 213 页。书后简答在印刷页 288 / PDF 第 298 页。
