# 两种风险证券组合的风险证明、无风险组合构造与降风险相关系数条件

## 题目与条件

来源：龙永红《概率论与数理统计》（第四版）§3.4 练习 3.4 第 7 题（印刷页第 125 页，PDF 第 135 页；书末答案见印刷页第 281 页，PDF 第 291 页）。

设两种证券 $A, B$ 的收益率分别为 $r_A$ 和 $r_B$，方差分别是 $\sigma_A^2$ 和 $\sigma_B^2$。人们常用收益率的方差来衡量证券的风险，将收益率方差严格为正（$\sigma^2 > 0$）的证券称为**风险证券**。投资组合 $P$ 按比例 $x$ 与 $1 - x$ 分别投资于 $A$ 和 $B$（组合收益率为 $r_P = x r_A + (1 - x) r_B$；允许卖空时 $x$ 可取任意实数，不允许卖空时要求 $0 \le x \le 1$）。若 $A, B$ 均为风险证券（即 $\sigma_A > 0, \; \sigma_B > 0$），设相关系数为 $\rho_{A, B}$。依次回答下列三问：
1. 若 $|\rho_{A, B}| \neq 1$，证明 $A$ 与 $B$ 的任意投资组合 $P$（允许卖空）必然也是风险证券；
2. 若 $|\rho_{A, B}| = 1$，何时能够得到无风险组合（$D r_P = 0$）？并构造出相应的无风险组合；
3. 当 $\rho_{A, B}$ 满足什么条件时，能在**不允许卖空**的情况下，得到比 $A, B$ 各自风险都小的投资组合？

---

## 完整解答

记 $\rho = \rho_{A, B} \in [-1, 1]$，故 $\operatorname{cov}(r_A, r_B) = \rho \sigma_A \sigma_B$。由线性组合方差公式，对任意资金分配比例 $x \in \mathbb{R}$，投资组合 $P$ 的方差为：
$$
D r_P = f(x) = x^2 \sigma_A^2 + (1 - x)^2 \sigma_B^2 + 2 \rho \sigma_A \sigma_B \, x (1 - x).
$$

---

### (1) 证明：当 $|\rho_{A, B}| \neq 1$ 时，任意投资组合 $P$ 必为风险证券（即 $\forall x \in \mathbb{R}, \; D r_P > 0$）

因为 $|\rho| \le 1$ 且 $|\rho| \neq 1$，故 $|\rho| < 1$，即 $1 - \rho^2 > 0$。对 $D r_P$ 表达式按 $x\sigma_A$ 配方：
$$
\begin{aligned}
D r_P &= \big(x\sigma_A\big)^2 + 2\rho (x\sigma_A)\big((1 - x)\sigma_B\big) + \rho^2(1 - x)^2\sigma_B^2 + (1 - \rho^2)(1 - x)^2\sigma_B^2 \\
      &= \big[ x\sigma_A + \rho(1 - x)\sigma_B \big]^2 + (1 - \rho^2)(1 - x)^2 \sigma_B^2.
\end{aligned}
$$
这是两个非负实数之和。假设存在某个 $x \in \mathbb{R}$ 使 $D r_P = 0$，则必须两个平方项同时为零：
- 由 $(1 - \rho^2)(1 - x)^2\sigma_B^2 = 0$，且已知 $1 - \rho^2 > 0$ 与 $\sigma_B > 0$，只能有 $1 - x = 0 \implies x = 1$；
- 将 $x = 1$ 代入第一项，得 $\big[1\cdot \sigma_A + 0\big]^2 = \sigma_A^2 > 0 \neq 0$，矛盾！

因此对一切实数 $x \in \mathbb{R}$ 恒有 $D r_P > 0$，即允许卖空时任意投资组合 $P$ 必然也是风险证券。

（**等价二次型视角**：协方差阵 $\Sigma = \begin{pmatrix} \sigma_A^2 & \rho\sigma_A\sigma_B \\ \rho\sigma_A\sigma_B & \sigma_B^2 \end{pmatrix}$ 满足 $\sigma_A^2 > 0$ 且 $\det(\Sigma) = \sigma_A^2\sigma_B^2(1-\rho^2) > 0$，故严格正定；而组合权重向量 $\mathbf{w} = (x, 1-x)^{\mathrm{T}}$ 两分量之和为 $1$ 不可能是零向量，故 $D r_P = \mathbf{w}^{\mathrm{T}}\Sigma\mathbf{w} > 0$。）

---

### (2) 当 $|\rho_{A, B}| = 1$ 时：何时可构造无风险组合及其显式权重

当 $|\rho_{A, B}| = 1$ 时，$1 - \rho^2 = 0$，组合方差公式直接化简为一个完全平方式：
$$
D r_P = \big[ x \sigma_A + \rho (1 - x) \sigma_B \big]^2.
$$
要使组合无风险（$D r_P = 0$），当且仅当方括号内一次式为零：$x\sigma_A + \rho(1 - x)\sigma_B = 0$。分 $\rho = -1$ 与 $\rho = 1$ 两种情形讨论：

1. **情形一：$\rho_{A, B} = -1$（完全负相关）**：
   此时方程为 $x \sigma_A - (1 - x) \sigma_B = 0 \implies (\sigma_A + \sigma_B) x = \sigma_B$。
   因为 $\sigma_A, \sigma_B > 0$，分母 $\sigma_A + \sigma_B > 0$ 永不为零，**无论 $\sigma_A$ 与 $\sigma_B$ 是否相等，总能构造出无风险组合**，且最优比例天然落在 $(0, 1)$ 内（**无需卖空即可实现！**）：
   $$
   x = \frac{\sigma_B}{\sigma_A + \sigma_B}, \qquad 1 - x = \frac{\sigma_A}{\sigma_A + \sigma_B}.
   $$

2. **情形二：$\rho_{A, B} = +1$（完全正相关）**：
   此时方程为 $x \sigma_A + (1 - x) \sigma_B = 0 \implies (\sigma_A - \sigma_B) x = -\sigma_B$。
   - 若 $\sigma_A = \sigma_B$：左边变为 $0\cdot x = -\sigma_B < 0$ 无解（实际 $D r_P = [x\sigma_A + (1-x)\sigma_A]^2 = \sigma_A^2 > 0$ 恒定），**无法**通过权重和为 $1$ 的组合消除风险；
   - 若 $\sigma_A \neq \sigma_B$（**且允许卖空**）：唯一解为
     $$
     x = \frac{\sigma_B}{\sigma_B - \sigma_A}, \qquad 1 - x = \frac{-\sigma_A}{\sigma_B - \sigma_A}
     $$
     （必有一正一负：买入低风险资产，同时**卖空**高风险资产，从而对冲消除全部随机波动！在不允许卖空 $0 \le x \le 1$ 的约束下，因为 $x\sigma_A + (1-x)\sigma_B > 0$，则不能消除风险）。

（注：部分教材简化表述“当 $\rho = -1$ 时（不卖空也可）或当 $\rho = 1$ 且允许卖空、$\sigma_A \neq \sigma_B$ 时可得无风险组合”；这里把两个边界全部刻画清楚。）

---

### (3) 不允许卖空（$0 \le x \le 1$）时，得到“风险严格小于 $A$ 和 $B$”的组合的充要条件

“风险比 $A, B$ 都小”即存在 $x \in (0, 1)$ 使得
$$
D r_P = f(x) < \min\{\sigma_A^2, \; \sigma_B^2\}.
$$
注意端点值 $f(0) = \sigma_B^2$，$f(1) = \sigma_A^2$。求 $f(x)$ 的一阶、二阶导数：
$$
\begin{aligned}
f'(x)  &= 2x\sigma_A^2 - 2(1 - x)\sigma_B^2 + 2\rho\sigma_A\sigma_B(1 - 2x), \\
f''(x) &= 2\big(\sigma_A^2 + \sigma_B^2 - 2\rho\sigma_A\sigma_B\big) \ge 2(\sigma_A - \sigma_B)^2 \ge 0.
\end{aligned}
$$
可见 $f(x)$ 是 $[0, 1]$ 上的凸二次函数（除非 $\sigma_A = \sigma_B$ 且 $\rho = 1$ 时退化为常函数 $f(x) \equiv \sigma_A^2$）。

因此存在 $x \in (0, 1)$ 令 $f(x) < \min\{f(0), f(1)\}$ 的**充分必要条件**，就是函数曲线从风险较小（或相等）的那个端点往内部出发时**严格下降**：
- **若 $\sigma_B \le \sigma_A$**（最低单资产风险在 $x = 0$，为 $\sigma_B^2$）：要求 $f'(0) < 0$，即
  $$
  f'(0) = 2\sigma_B(\rho \sigma_A - \sigma_B) < 0 \iff \rho < \frac{\sigma_B}{\sigma_A};
  $$
- **若 $\sigma_A < \sigma_B$**（最低单资产风险在 $x = 1$，为 $\sigma_A^2$）：要求 $f'(1) > 0$（往左进入 $(0,1)$ 方向下降），即
  $$
  f'(1) = 2\sigma_A(\sigma_A - \rho \sigma_B) > 0 \iff \rho < \frac{\sigma_A}{\sigma_B}.
  $$

把两种情形用 $\min$ 和 $\max$ 合并为一条极其简洁的充要条件（结合天然界 $-1 \le \rho_{A, B}$）：
$$
-1 \le \rho_{A, B} < \frac{\min\{\sigma_A, \; \sigma_B\}}{\max\{\sigma_A, \; \sigma_B\}}.
$$
当两证券标准差相同且完全正相关时，所有组合的方差都等于单股方差，也无法严格降低风险。

此时唯一最优无卖空配比为 $x^* = \frac{\sigma_B^2 - \rho\sigma_A\sigma_B}{\sigma_A^2 + \sigma_B^2 - 2\rho\sigma_A\sigma_B} \in (0, 1)$。

### 结果汇总与检验

1. $|\rho_{A, B}| < 1$ 时，对所有 $x \in \mathbb{R}$ 恒有 $D r_P > 0$（必为风险证券）。
2. $|\rho_{A, B}| = 1$ 时：
   - 若 $\rho_{A, B} = -1$，总可不卖空取 $x = \frac{\sigma_B}{\sigma_A + \sigma_B}$ 得 $D r_P = 0$；
   - 若 $\rho_{A, B} = +1$，仅当 $\sigma_A \neq \sigma_B$ 且允许卖空时取 $x = \frac{\sigma_B}{\sigma_B - \sigma_A}$ 得 $D r_P = 0$（若 $\sigma_A = \sigma_B$ 或禁止卖空则不可）。
3. 不允许卖空下得到方差严格低于两单股组合的充要条件为：$\rho_{A, B} < \dfrac{\min\{\sigma_A, \; \sigma_B\}}{\max\{\sigma_A, \; \sigma_B\}}$（与教材印刷页第 281 页参考答案完全一致）。

**代回第 6 题检验**：在练习 3.4 第 6 题中，$\sigma_A = 4, \; \sigma_B = 3, \; \rho = 0.5$，阈值 $\frac{\min\{\sigma_A, \sigma_B\}}{\max\{\sigma_A, \sigma_B\}} = \frac{3}{4} = 0.75$，确有 $0.5 < 0.75$，因此第 6 题在 $x^* = \frac{3}{13} \in (0, 1)$ 处顺利找到了低于两单股的风险组合（$8.308 < 9$）！
