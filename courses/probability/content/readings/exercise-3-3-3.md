# 证明 n 个相互独立泊松随机变量之和的再生性

## 题目与条件

来源：龙永红《概率论与数理统计》（第四版）§3.3 练习 3.3 第 3 题（印刷页第 114 页，PDF 第 124 页）。

证明：如果随机变量 $X_1, X_2, \dots, X_n$ 相互独立，且 $X_i \sim P(\lambda_i)$（即服从参数为 $\lambda_i > 0$ 的泊松分布，$i = 1, 2, \dots, n$），则它们的和仍服从泊松分布，且参数为各参数之和：
$$
\sum_{i=1}^{n} X_i \sim P\!\left(\sum_{i=1}^{n} \lambda_i\right).
$$

---

## 完整解答

### 1. 思路与归纳架构

采用数学归纳法，依托 §3.3 中**两个独立离散型随机变量之和的卷积公式**与**独立随机变量分组仍独立**的性质：
1. 先证明 $n = 2$ 时 $X_1 + X_2 \sim P(\lambda_1 + \lambda_2)$（完整写出二项式展开卷积步）；
2. 在归纳假设 $S_{n-1} = \sum_{i=1}^{n-1} X_i \sim P\!\left(\sum_{i=1}^{n-1} \lambda_i\right)$ 成立后，指出 $S_{n-1}$ 与 $X_n$ 相互独立，再次调用 $n = 2$ 的结论即完成 $n$ 的证明。

### 2. 数学归纳法证明

- **（1）当 $n = 1$ 时**：结论为 $X_1 \sim P(\lambda_1)$，由已知条件显然成立。

- **（2）当 $n = 2$ 时**：设 $X_1 \sim P(\lambda_1)$，$X_2 \sim P(\lambda_2)$ 且相互独立，即对任意整数 $j, m \ge 0$ 有
  $$
  P\{X_1 = j\} = \frac{\lambda_1^j}{j!} e^{-\lambda_1}, \qquad P\{X_2 = m\} = \frac{\lambda_2^m}{m!} e^{-\lambda_2}.
  $$
  和 $X_1 + X_2$ 的可能取值为所有非负整数 $k = 0, 1, 2, \dots$。由离散卷积公式及独立性，对任意固定整数 $k \ge 0$：
  $$
  \begin{aligned}
  P\{X_1 + X_2 = k\} &= \sum_{j=0}^{k} P\{X_1 = j, \; X_2 = k - j\} \\
                     &= \sum_{j=0}^{k} P\{X_1 = j\} P\{X_2 = k - j\} \\
                     &= \sum_{j=0}^{k} \frac{\lambda_1^j}{j!} e^{-\lambda_1} \cdot \frac{\lambda_2^{k - j}}{(k - j)!} e^{-\lambda_2} \\
                     &= \frac{e^{-(\lambda_1 + \lambda_2)}}{k!} \sum_{j=0}^{k} \frac{k!}{j!(k - j)!} \lambda_1^j \lambda_2^{k - j} \\
                     &= \frac{e^{-(\lambda_1 + \lambda_2)}}{k!} \sum_{j=0}^{k} \mathrm{C}_k^j \lambda_1^j \lambda_2^{k - j}.
  \end{aligned}
  $$
  由牛顿二项式定理 $\sum_{j=0}^k \mathrm{C}_k^j \lambda_1^j \lambda_2^{k-j} = (\lambda_1 + \lambda_2)^k$，立即得
  $$
  P\{X_1 + X_2 = k\} = \frac{(\lambda_1 + \lambda_2)^k}{k!} e^{-(\lambda_1 + \lambda_2)}, \qquad k = 0, 1, 2, \dots,
  $$
  即 $X_1 + X_2 \sim P(\lambda_1 + \lambda_2)$，定理对 $n = 2$ 成立。

- **（3）归纳步骤（由 $n - 1$ 推至 $n$）**：
  假设对 $n - 1$（$n \ge 3$）时结论成立，记 $S_{n-1} = \sum_{i=1}^{n-1} X_i$，$\Lambda_{n-1} = \sum_{i=1}^{n-1} \lambda_i$，则归纳假设给出
  $$
  S_{n-1} \sim P(\Lambda_{n-1}).
  $$
  由于 $X_1, X_2, \dots, X_{n-1}, X_n$ 相互独立，$S_{n-1} = X_1 + \dots + X_{n-1}$ 仅仅是前 $n - 1$ 个相互独立随机变量的函数，因而 $S_{n-1}$ 与第 $n$ 个变量 $X_n$ **相互独立**。
  于是令 $S_n = \sum_{i=1}^{n} X_i = S_{n-1} + X_n$，直接应用 $n = 2$ 已证结论于独立泊松变量 $S_{n-1} \sim P(\Lambda_{n-1})$ 与 $X_n \sim P(\lambda_n)$，便得
  $$
  S_n = S_{n-1} + X_n \sim P(\Lambda_{n-1} + \lambda_n) = P\!\left(\sum_{i=1}^{n} \lambda_i\right).
  $$

由数学归纳法原理，结论对任意正整数 $n \ge 1$ 均成立。

### 结果汇总与检验

$$
\sum_{i=1}^{n} X_i \sim P\!\left(\sum_{i=1}^{n} \lambda_i\right).
$$

**交叉检验**：
1. **数字特征自洽性检验**：若和服从 $P\!\left(\sum \lambda_i\right)$，则其期望与方差都应等于 $\sum_{i=1}^n \lambda_i$；另一方面，直接利用期望可加性与独立随机变量之和的方差可加性，也有 $E(\sum X_i) = \sum E(X_i) = \sum \lambda_i$ 与 $D(\sum X_i) = \sum D(X_i) = \sum \lambda_i$，参数完全吻合。
2. **重要前提提醒**：泊松分布的“可加性（再生性）”可由各分量**相互独立**保证；若 $X_1, X_2$ 不独立（例如取极限情况 $X_1 = X_2 \sim P(\lambda)$），则 $X_1 + X_2 = 2X_1$ 只取偶数，方差 $D(2X_1) = 4\lambda \neq E(2X_1) = 2\lambda$，绝不可能是泊松分布。
