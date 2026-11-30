# 泊松样本和的确切分布与正态近似

## 题目与条件

来源：龙永红《概率论与数理统计》（第四版）§4.3 练习 4.3 第 6 题（印刷页第 151 页，PDF 第 161 页；书末答案见印刷页第 286 页，PDF 第 296 页）。

设总体 $X$ 服从以 $\lambda$（$\lambda > 0$）为参数的泊松分布 $P(\lambda)$，$(X_1, X_2, \dots, X_n)$ 为来自该总体的容量为 $n$ 的简单随机样本。试求样本和
$$
S_n = X_1 + X_2 + \dots + X_n
$$
的**确切分布**（精确概率分布）与当样本容量 $n$ 充分大时的**渐近分布**。

## 完整解答

### 1. 求 $S_n$ 的确切分布（精确分布）

由于 $(X_1, X_2, \dots, X_n)$ 是来自泊松总体 $P(\lambda)$ 的简单随机样本，所以 $X_1, X_2, \dots, X_n$ **相互独立**且**均服从参数为 $\lambda$ 的泊松分布** $P(\lambda)$。

根据 §3.3 泊松分布关于独立和的再生性（练习 3.3 第 3 题：独立泊松变量之和仍服从泊松分布，参数为各参数之和），立即得出 $S_n$ 的精确分布为参数等于 $\sum_{i=1}^n \lambda = n\lambda$ 的泊松分布：
$$
S_n \sim P(n\lambda),
$$
其概率分布律为：
$$
P\{S_n = k\} = \frac{(n\lambda)^k}{k!} e^{-n\lambda}, \qquad k = 0, 1, 2, \dots.
$$

---

### 2. 求 $S_n$ 的渐近分布（中心极限定理）

由于 $X_1, X_2, \dots, X_n$ 相互独立同分布于 $P(\lambda)$，且单次期望与方差均为有限正数：
$$
E(X_i) = \lambda, \qquad D(X_i) = \lambda > 0 \qquad (i = 1, 2, \dots, n),
$$
因此和变量 $S_n$ 的数学期望与方差分别为 $E(S_n) = n\lambda$、$D(S_n) = n\lambda$（标准差 $\sqrt{n\lambda}$）。

依据**林德伯格-列维中心极限定理**（定理 3.11），当样本容量 $n$ 充分大（$n \to \infty$）时，标准化随机变量依分布收敛于标准正态分布 $N(0, 1)$：
$$
\lim_{n \to \infty} P\left\{ \frac{S_n - n\lambda}{\sqrt{n\lambda}} \le z \right\} = \Phi_0(z), \qquad \forall z \in \mathbb{R}.
$$
换言之，对任意实数 $x \in \mathbb{R}$，当 $n$ 充分大时，$S_n$ **渐近地服从正态分布 $N(n\lambda, \; n\lambda)$**（记作 $S_n \stackrel{a}{\sim} N(n\lambda, \; n\lambda)$），其概率近似计算公式为：
$$
P\{S_n \le x\} = P\left\{ \frac{S_n - n\lambda}{\sqrt{n\lambda}} \le \frac{x - n\lambda}{\sqrt{n\lambda}} \right\} \approx \Phi_0\!\left(\frac{x - n\lambda}{\sqrt{n\lambda}}\right).
$$

### 结果汇总与检验

1. **确切分布**：$S_n \sim P(n\lambda)$，即 $P\{S_n = k\} = \dfrac{(n\lambda)^k}{k!} e^{-n\lambda}$，$k = 0, 1, 2, \dots$；
2. **渐近分布**：当 $n$ 充分大时，$S_n \stackrel{a}{\sim} N(n\lambda, \; n\lambda)$，即 $P\{S_n \le x\} \approx \Phi_0\!\left(\dfrac{x - n\lambda}{\sqrt{n\lambda}}\right)$。

**数值与离散化细节校验**：
1. 检验样本均值：由 $S_n = n\bar{X}$ 立得 $P\{\bar{X} \le y\} = P\{S_n \le n y\} \approx \Phi_0\!\left(\frac{\sqrt{n}(y - \lambda)}{\sqrt{\lambda}}\right)$，即大样本下 $\bar{X} \stackrel{a}{\sim} N(\lambda, \frac{\lambda}{n})$；
2. 实用近似精度提醒：在具体计算整数概率如 $P\{S_n \le k\}$ 且 $n\lambda$ 居中（如 $n\lambda \approx 20$）时，加入半整数连续性修正 $\Phi_0\!\left(\frac{k + 0.5 - n\lambda}{\sqrt{n\lambda}}\right)$ 是一种考虑整数边界的近似方法。
