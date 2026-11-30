# 将单位时间区间 $n$ 等分进行独立试验的计数分布与泊松极限

## 题目与条件

来源：龙永红《概率论与数理统计》（第四版）§2.3 练习 2.3 第 9 题（印刷页第 70 页，PDF 第 80 页；书末答案见印刷页第 274 页，PDF 第 284 页）。

将时间区间 $[0, 1]$ 分成 $n$ 等份，在每一等份时间内做一次试验，每次试验中事件 $A$ 发生的概率为 $\dfrac{\lambda}{n}$（其中 $\lambda > 0$ 为常数，且设 $n \ge \lambda$ 以保证概率合法），各次试验之间相互独立。设 $X_n$ 为这 $n$ 次试验中事件 $A$ 发生的次数，求 $X_n$ 的概率分布；进一步，当 $n$ 足够大时，求其近似分布。

---

## 完整解答

### 试验结构与模型识别

把单位时间区间 $[0, 1]$ 均匀分割为 $n$ 个长度均为 $\frac{1}{n}$ 的小时间段，在每个小时间段内各做 $1$ 次试验：
1. 一共进行 $n$ 次试验；
2. 每次试验只考察事件 $A$ 发生还是不发生（两种对立结果）；
3. 各次试验相互独立，且事件 $A$ 在每一等份时间内发生的概率都恒为 $p_n = \frac{\lambda}{n}$（需要说明：题中 $\lambda > 0$ 为固定常数，在有限 $n$ 下讨论合法的概率分布时要求 $n \ge \lambda$，使得 $0 < \frac{\lambda}{n} \le 1$；当 $n$ 充分大时这一条件自然满足）。

这就构成了 **$n$ 重伯努利试验**。

### 1. 求有限 $n$ 时 $X_n$ 的精确概率分布

事件 $A$ 发生的次数 $X_n$ 服从试验次数为 $n$、单次成功概率为 $p_n = \dfrac{\lambda}{n}$ 的**二项分布**，即
$$
X_n \sim b\left(n, \; \frac{\lambda}{n}\right).
$$
其概率分布律为：
$$
P\{X_n = k\} = \mathrm{C}_n^k \left(\frac{\lambda}{n}\right)^k \left(1 - \frac{\lambda}{n}\right)^{n - k}, \qquad k = 0, 1, 2, \dots, n.
$$
（其数学期望与方差分别为 $E(X_n) = n \cdot \frac{\lambda}{n} = \lambda$，$D(X_n) = n \cdot \frac{\lambda}{n}\left(1 - \frac{\lambda}{n}\right) = \lambda\left(1 - \frac{\lambda}{n}\right)$。）

### 2. 当 $n$ 足够大时求 $X_n$ 的近似分布（泊松极限推导）

随着细分份数 $n \to \infty$，每次小时间段内试验概率 $p_n = \frac{\lambda}{n} \to 0$，并且乘积恒等于常数 $n p_n = \lambda$。根据**泊松定理（定理 2.4，教材式 (2.63)）**，下面直接写出对任意固定非负整数 $k \in \{0, 1, 2, \dots\}$ 的极限推导（要求 $n \ge k$ 且 $n > \lambda$）：
$$
\begin{aligned}
P\{X_n = k\}
&= \frac{n(n - 1)\cdots(n - k + 1)}{k!} \left(\frac{\lambda}{n}\right)^k \left(1 - \frac{\lambda}{n}\right)^{n - k} \\
&= \frac{\lambda^k}{k!} \cdot \underbrace{\left[ 1 \cdot \left(1 - \frac{1}{n}\right)\cdots\left(1 - \frac{k - 1}{n}\right) \right]}_{\text{共 } k \text{ 个因子}} \cdot \frac{\left(1 - \dfrac{\lambda}{n}\right)^n}{\left(1 - \dfrac{\lambda}{n}\right)^k}.
\end{aligned}
$$
令 $n \to \infty$，分别考察后三部分的极限（$k$ 和 $\lambda$ 固定）：
- 中括号内只有有限个（$k$ 个）因子，每个因子均趋于 $1$，故乘积极限为 $1$；
- 由第二重要极限 $\lim_{n \to \infty} \left(1 + \frac{x}{n}\right)^n = e^x$，分子 $\left(1 - \frac{\lambda}{n}\right)^n \to e^{-\lambda}$；
- 分母 $\left(1 - \frac{\lambda}{n}\right)^k \to (1 - 0)^k = 1$。

三部分相乘取极限，得：
$$
\lim_{n \to \infty} P\{X_n = k\} = \frac{\lambda^k}{k!} e^{-\lambda}, \qquad k = 0, 1, 2, \dots
$$
因此，当 $n$ 足够大时，$X_n$ 近似服从参数为 $\lambda$ 的**泊松分布 $P(\lambda)$**。

### 结果汇总与思想升华检验

- 精确分布：$X_n \sim b\!\left(n, \dfrac{\lambda}{n}\right)$；
- 当 $n$ 足够大时，近似分布为**泊松分布 $P(\lambda)$**。

与教材印刷页第 274 页参考答案 `9. b(n, \lambda/n), P(\lambda).` 完全一致。

**本题目揭示的物理直观（联系 §2.3 旁注）**：
这道题正好解释了教材第 68 页旁注所说的“泊松分布是二项分布的连续时间版本”：在连续时间 $[0, 1]$ 内平均发生 $\lambda$ 次稀疏随机事件（如呼叫次数、顾客到达次数），就是把连续时间无限切细成 $n$ 个无穷小微元后各以概率 $\frac{\lambda}{n}$ 独立发生一次事件的极限！此时方差也恰好从 $\lambda(1 - \frac{\lambda}{n})$ 收敛为 $\lambda$。
