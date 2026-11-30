# 给定两个泊松变量的和后，单个计数的条件分布

## 题目与条件

来源：龙永红《概率论与数理统计》（第四版）第 3 章 习题三 第 8 题（印刷页第 134 页，PDF 第 144 页）。

原题表述：设 $X_1 \sim P(\lambda_1)$，$X_2 \sim P(\lambda_2)$，证明：在 $X_1 + X_2 = n$（$n = 1, 2, \dots$）的条件下，$X_i$（$i = 1, 2$）的条件分布为二项分布
$$
b\!\left(n, \;\; \frac{\lambda_i}{\lambda_1 + \lambda_2}\right).
$$

**解题所需条件。** 下列二项结论使用 $X_1$ 与 $X_2$ 相互独立、$\lambda_1,\lambda_2>0$。原题只列出边缘分布，完整解答先说明缺少独立性时会发生什么。

---

## 完整解答

### 1. 前提条件核查与反例警示：为什么必须补充“$X_1$ 与 $X_2$ 相互独立”？

仔细审视原题题面可见：**原题仅给出了两个边缘分布 $X_1 \sim P(\lambda_1)$ 和 $X_2 \sim P(\lambda_2)$，并未显式写出“$X_1$ 与 $X_2$ 相互独立”**。

如果只有边缘分布而不给定联合结构（即不假定独立），那么在 $X_1 + X_2 = n$ 条件下 $X_i$ 的条件分布**并不唯一确定，且一般不是二项分布**。可构造一个极简反例验证这一点：
- **反例（完全依赖的相同泊松变量）**：取 $\lambda_1 = \lambda_2 = \lambda > 0$，先抽取 $X_1 \sim P(\lambda)$，再直接令 $X_2 = X_1$。显然边缘分布仍严格满足 $X_1 \sim P(\lambda), \; X_2 \sim P(\lambda)$，但此时和 $X_1 + X_2 = 2X_1$ 只能取偶数！当 $n = 2k$ 为正偶数时，$P\{X_1 + X_2 = 2k\} = P\{X_1 = k\} > 0$，且条件分布退化为单点概率 $1$：
  $$
  P\{X_1 = k \mid X_1 + X_2 = 2k\} = 1 \neq \mathrm{C}_{2k}^k \left(\frac{1}{2}\right)^{2k},
  $$
  根本不是二项分布 $b(2k, \frac{1}{2})$！（类似地，若令 $X_1 = Z_1 + Z_0, \; X_2 = Z_2 + Z_0$ 共享一个泊松公共冲击 $Z_0$，边缘依然是泊松分布，条件分布也偏离二项分布。）

因此，在完成本题标准证明前，必须显式补全习题隐含的联合前提：
> **补充假设**：随机变量 $X_1$ 与 $X_2$ **相互独立**（且默认参数 $\lambda_1 > 0, \; \lambda_2 > 0$）。

---

### 2. 在 $X_1$ 与 $X_2$ 相互独立假设下的严格证明

因为 $X_1 \sim P(\lambda_1)$ 与 $X_2 \sim P(\lambda_2)$ 相互独立，由 §3.3 例 3.13（泊松分布的独立可加性），总和 $S = X_1 + X_2$ 仍服从泊松分布，参数为两者之和：
$$
X_1 + X_2 \sim P(\lambda_1 + \lambda_2),
$$
故对任意给定的正整数 $n \in \{1, 2, \dots\}$，分母事件的概率严格大于零：
$$
P\{X_1 + X_2 = n\} = \frac{(\lambda_1 + \lambda_2)^n}{n!} e^{-(\lambda_1 + \lambda_2)} > 0.
$$

首先对 $i = 1$ 的情况进行证明。由于 $X_1, X_2$ 均为非负整数且 $X_1 + X_2 = n$，在条件下 $X_1$ 的全部可能取值仅为整数 $k = 0, 1, 2, \dots, n$（其他取值条件下概率恒为 $0$）。对任意 $k \in \{0, 1, \dots, n\}$，联合事件 $\{X_1 = k, \; X_1 + X_2 = n\}$ 等价于 $\{X_1 = k, \; X_2 = n - k\}$。利用 $X_1$ 与 $X_2$ 的独立性展开条件概率：
$$
\begin{aligned}
P\{X_1 = k \mid X_1 + X_2 = n\}
&= \frac{P\{X_1 = k, \; X_1 + X_2 = n\}}{P\{X_1 + X_2 = n\}} \\
&= \frac{P\{X_1 = k, \; X_2 = n - k\}}{P\{X_1 + X_2 = n\}} \\
&= \frac{P\{X_1 = k\} \cdot P\{X_2 = n - k\}}{P\{X_1 + X_2 = n\}} \\
&= \frac{\dfrac{\lambda_1^k}{k!} e^{-\lambda_1} \cdot \dfrac{\lambda_2^{n - k}}{(n - k)!} e^{-\lambda_2}}{\dfrac{(\lambda_1 + \lambda_2)^n}{n!} e^{-(\lambda_1 + \lambda_2)}}.
\end{aligned}
$$
消去分子分母中共同的指数因子 $e^{-\lambda_1} e^{-\lambda_2} = e^{-(\lambda_1 + \lambda_2)}$，并把阶乘整理成组合数 $\mathrm{C}_n^k = \dfrac{n!}{k!(n - k)!}$：
$$
\begin{aligned}
P\{X_1 = k \mid X_1 + X_2 = n\}
&= \frac{n!}{k!\, (n - k)!} \cdot \frac{\lambda_1^k \, \lambda_2^{n - k}}{(\lambda_1 + \lambda_2)^n} \\
&= \mathrm{C}_n^k \left(\frac{\lambda_1}{\lambda_1 + \lambda_2}\right)^k \left(\frac{\lambda_2}{\lambda_1 + \lambda_2}\right)^{n - k} \\
&= \mathrm{C}_n^k \left(\frac{\lambda_1}{\lambda_1 + \lambda_2}\right)^k \left(1 - \frac{\lambda_1}{\lambda_1 + \lambda_2}\right)^{n - k}, \qquad k = 0, 1, \dots, n.
\end{aligned}
$$
由此即证得：
$$
X_1 \mid (X_1 + X_2 = n) \sim b\!\left(n, \;\; \frac{\lambda_1}{\lambda_1 + \lambda_2}\right).
$$

对 $i = 2$ 的情形，完全基于 $X_1$ 与 $X_2$ 地位的对称性（互换下标 $1 \leftrightarrow 2$），或直接令 $X_2 = n - X_1$（成功次数互换为失败次数），立即同理可得：
$$
P\{X_2 = k \mid X_1 + X_2 = n\} = \mathrm{C}_n^k \left(\frac{\lambda_2}{\lambda_1 + \lambda_2}\right)^k \left(1 - \frac{\lambda_2}{\lambda_1 + \lambda_2}\right)^{n - k}, \qquad k = 0, 1, \dots, n,
$$
即 $X_2 \mid (X_1 + X_2 = n) \sim b\!\left(n, \;\; \dfrac{\lambda_2}{\lambda_1 + \lambda_2}\right)$。证毕。

### 结果汇总与检验

- **条件补充结论**：在原题仅给出边缘泊松分布的条件下结论不唯一；在补充 **$X_1$ 与 $X_2$ 相互独立** 的假设后，对 $i = 1, 2$ 均有 $X_i \mid (X_1 + X_2 = n) \sim b\!\left(n, \; \dfrac{\lambda_i}{\lambda_1 + \lambda_2}\right)$。
- **泊松过程物理直观检验**：把 $X_1, X_2$ 分别视作同一时间段内独立到来的“甲、乙两类顾客人数”（到达率分别为 $\lambda_1, \lambda_2$）。当已知这段时间内总共迎来了 $n$ 名顾客时，这 $n$ 次独立到来的顾客中每一次属于甲类的比例概率恰好是 $\frac{\lambda_1}{\lambda_1 + \lambda_2}$，故甲类顾客总数必定服从二项分布 $b\!\left(n, \; \frac{\lambda_1}{\lambda_1 + \lambda_2}\right)$！
