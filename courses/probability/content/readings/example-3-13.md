# 两个相互独立泊松随机变量之和仍服从泊松分布（例 3.13）

## 题目与条件

来源：龙永红《概率论与数理统计》（第四版）§3.3 例 3.13（含第 108 页旁注“泊松分布的再生性”；印刷页第 108 页，PDF 第 118 页）。

设 $X$ 和 $Y$ 是两个相互独立的随机变量，且分别服从参数为 $\lambda_1$（$\lambda_1 > 0$）和 $\lambda_2$（$\lambda_2 > 0$）的泊松分布，即 $X \sim P(\lambda_1)$，$Y \sim P(\lambda_2)$。求随机变量之和 $\xi = X + Y$ 的概率分布。

---

## 完整解答

### 思路分析（互斥事件划分 + 独立乘积 + 二项式定理逆用）

首先确定和变量 $\xi = X + Y$ 的取值范围：因为 $X$ 和 $Y$ 各自只能取非负整数 $\{0, 1, 2, \dots\}$，所以 $\xi = X + Y$ 的全部可能取值也是非负整数 $k = 0, 1, 2, \dots$。

对于任意固定的非负整数 $k$，事件 $\{\xi = k\} = \{X + Y = k\}$ 可以按第一个变量 $X$ 取什么值（从 $0$ 取到 $k$，因为 $X > k$ 时 $Y = k - X < 0$ 不可能发生）拆成 $k + 1$ 个两两互不相容的事件之并：
$$
\{X + Y = k\} = \bigcup_{i=0}^{k} \{X = i, \; Y = k - i\}.
$$
接下来借助 $X$ 与 $Y$ 相互独立拆成概率乘积，再通过阶乘分母凑成组合数 $\mathrm{C}_k^i$，用一次**牛顿二项式定理**把有限和精确收拢成 $(\lambda_1 + \lambda_2)^k$！

### 详细推导过程

对任意固定的非负整数 $k \in \{0, 1, 2, \dots\}$，利用互斥加法公式与独立随机变量乘法公式（定理 3.3 / 定理 3.1）：
$$
\begin{aligned}
P\{\xi = k\}
&= P\{X + Y = k\} \\
&= \sum_{i=0}^{k} P\{X = i, \; Y = k - i\} \\
&= \sum_{i=0}^{k} P\{X = i\} \, P\{Y = k - i\}.
\end{aligned}
$$
代入泊松分布的概率分布律公式 $P\{X = i\} = \dfrac{\lambda_1^i}{i!} e^{-\lambda_1}$ 与 $P\{Y = k - i\} = \dfrac{\lambda_2^{k - i}}{(k - i)!} e^{-\lambda_2}$：
$$
\begin{aligned}
P\{\xi = k\}
&= \sum_{i=0}^{k} \left( \frac{\lambda_1^i}{i!} e^{-\lambda_1} \right) \left( \frac{\lambda_2^{k - i}}{(k - i)!} e^{-\lambda_2} \right) \\
&= e^{-(\lambda_1 + \lambda_2)} \sum_{i=0}^{k} \frac{\lambda_1^i \lambda_2^{k - i}}{i! \, (k - i)!}.
\end{aligned}
$$
**关键技巧**：在分子分母同时乘以 $k!$，凑出二项式展开系数 $\mathrm{C}_k^i = \dfrac{k!}{i!(k - i)!}$：
$$
\begin{aligned}
P\{\xi = k\}
&= \frac{e^{-(\lambda_1 + \lambda_2)}}{k!} \sum_{i=0}^{k} \frac{k!}{i! \, (k - i)!} \lambda_1^i \lambda_2^{k - i} \\
&= \frac{e^{-(\lambda_1 + \lambda_2)}}{k!} \sum_{i=0}^{k} \mathrm{C}_k^i \lambda_1^i \lambda_2^{k - i}.
\end{aligned}
$$
逆用二项式定理 $\sum_{i=0}^{k} \mathrm{C}_k^i \lambda_1^i \lambda_2^{k - i} = (\lambda_1 + \lambda_2)^k$，立即得到：
$$
P\{\xi = k\} = \frac{(\lambda_1 + \lambda_2)^k}{k!} e^{-(\lambda_1 + \lambda_2)}, \qquad k = 0, 1, 2, \dots
$$
对照泊松分布定义式 (2.60)，可见 $\xi = X + Y$ 依然严格服从参数为 $\lambda_1 + \lambda_2$ 的泊松分布，即
$$
\xi = X + Y \sim P(\lambda_1 + \lambda_2).
$$

### 结果汇总与统计特性检验

- $\xi = X + Y$ 的概率分布为 $P\{\xi = k\} = \dfrac{(\lambda_1 + \lambda_2)^k}{k!} e^{-(\lambda_1 + \lambda_2)}$（$k = 0, 1, 2, \dots$），即 **$\xi \sim P(\lambda_1 + \lambda_2)$**。

**特性与前提边界检验**：
1. **泊松分布的可加性（再生性）**：如教材第 108 页旁注指出，两个独立泊松随机变量之和仍然服从泊松分布，参数直接相加（该结论可由数学归纳法自然推广至任意 $n$ 个相互独立的泊松变量之和，即练习 3.3 第 3 题）；
2. **期望与方差验算**：因 $X, Y$ 独立，$E(\xi) = EX + EY = \lambda_1 + \lambda_2$，$D(\xi) = DX + DY = \lambda_1 + \lambda_2$，与 $P(\lambda_1 + \lambda_2)$ 吻合；
3. **独立性前提不可缺少反例**：若不独立（如取 $Y = X \sim P(\lambda)$），则 $\xi = 2X$ 只取偶数，绝非 $P(2\lambda)$（且方差 $D(2X) = 4\lambda \neq E(2X) = 2\lambda$！）。
