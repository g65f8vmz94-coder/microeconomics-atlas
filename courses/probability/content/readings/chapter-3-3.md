# 机场大巴各站下车人数、停车指示变量协方差及总停车次数的方差

## 题目与条件

来源：龙永红《概率论与数理统计》（第四版）第 3 章 习题三 第 3 题（印刷页第 133 页，PDF 第 143 页；书末答案见印刷页第 282—283 页，PDF 第 292—293 页）。

一辆机场交通车载有 $25$ 名乘客，途经 $9$ 个站，每位乘客都等可能地在这 $9$ 个站中任意一站下车（且不受其他乘客下车与否的影响），交通车只在有乘客下车时才停车。对 $i = 1, 2, \dots, 9$（原题简写 $i = 1, 2, \dots$，此处依共有 $9$ 个站明确为 $1 \le i \le 9$），令随机变量 $Y_i$ 表示在第 $i$ 站下车的乘客数；令指示变量 $X_i$ 在第 $i$ 站有乘客下车（即 $Y_i \ge 1$）时取值为 $1$，否则（$Y_i = 0$）取值为 $0$。求解以下四问：
1. 求 $(Y_i, Y_j)$（$i \neq j$）的联合分布及边缘分布，并判断 $Y_i$ 与 $Y_j$ 是否独立；
2. 求 $(X_i, X_j)$（$i \neq j$）的联合分布及边缘分布，并判断 $X_i$ 与 $X_j$ 是否独立；
3. 求协方差 $\operatorname{cov}(X_i, X_j)$（$i \neq j$）及相关系数 $\rho_{X_i, X_j}$；
4. 求交通车总停车次数 $X = \sum_{i=1}^9 X_i$ 的方差 $D(X)$。

---

## 完整解答

### (1) 求 $(Y_i, Y_j)$（$i \neq j$）的联合分布、边缘分布及独立性判断

考察固定两站 $i \neq j$：每位乘客相互独立地下车，且有 $3$ 个互斥去向——第 $i$ 站（概率 $\frac{1}{9}$）、第 $j$ 站（概率 $\frac{1}{9}$）、其余 $7$ 站之一（概率 $\frac{7}{9}$）。

1. **联合概率分布（多项分布）**：
   $25$ 名乘客中恰有 $k$ 人在第 $i$ 站下、$s$ 人在第 $j$ 站下、其余 $25 - k - s$ 人在其他 $7$ 站下的组合方式有 $\frac{25!}{k!\, s!\, (25 - k - s)!} = \mathrm{C}_{25}^k \mathrm{C}_{25-k}^s$ 种，故对所有非负整数 $k, s \ge 0$ 且满足 $k + s \le 25$，有：
   $$
   P\{Y_i = k, \; Y_j = s\} = \frac{\mathrm{C}_{25}^k \mathrm{C}_{25 - k}^s 7^{25 - k - s}}{9^{25}}
   $$
   （而若 $k + s > 25$，则 $P\{Y_i = k, \; Y_j = s\} = 0$）。

2. **边缘分布**：
   只盯着第 $i$ 站看，每位乘客是否在该站下车构成 $25$ 重伯努利试验，成功概率为 $\frac{1}{9}$，故 $Y_i \sim b\!\left(25, \frac{1}{9}\right)$（同理 $Y_j \sim b\!\left(25, \frac{1}{9}\right)$）：
   $$
   P\{Y_i = k\} = \frac{\mathrm{C}_{25}^k \, 8^{25 - k}}{9^{25}}, \qquad k = 0, 1, 2, \dots, 25.
   $$

3. **独立性判断**：
   取 $k = 25, \; s = 1$：因 $25 + 1 = 26 > 25$，必有 $P\{Y_i = 25, \; Y_j = 1\} = 0$，但各自边缘概率 $P\{Y_i = 25\} = \left(\frac{1}{9}\right)^{25} > 0$ 且 $P\{Y_j = 1\} = \frac{25 \cdot 8^{24}}{9^{25}} > 0$，乘积严格大于零，故
   $$
   P\{Y_i = 25, \; Y_j = 1\} \neq P\{Y_i = 25\} P\{Y_j = 1\}.
   $$
   所以 **$Y_i$ 与 $Y_j$ 不独立**。

---

### (2) 求 $(X_i, X_j)$（$i \neq j$）的联合分布、边缘分布及独立性判断

注意 $\{X_i = 0\} = \{Y_i = 0\}$，而 $\{X_i = 1\} = \{Y_i \ge 1\}$：
- **边缘分布**：$X_i$（与 $X_j$）取值 $0, 1$：
  $$
  P\{X_i = 0\} = P\{Y_i = 0\} = \left(\frac{8}{9}\right)^{25}, \qquad P\{X_i = 1\} = 1 - \left(\frac{8}{9}\right)^{25}.
  $$
- **四个联合格子概率**：
  - $P\{X_i = 0, \; X_j = 0\} = P\{\text{25人均不在 } i, j \text{ 站下车}\} = \left(\dfrac{7}{9}\right)^{25}$；
  - $P\{X_i = 0, \; X_j = 1\} = P\{X_i = 0\} - P\{X_i = 0, \; X_j = 0\} = \left(\dfrac{8}{9}\right)^{25} - \left(\dfrac{7}{9}\right)^{25}$；
  - 由对称性，$P\{X_i = 1, \; X_j = 0\} = \left(\dfrac{8}{9}\right)^{25} - \left(\dfrac{7}{9}\right)^{25}$；
  - 全部概率减前三格（或用容斥原理）：
    $$
    P\{X_i = 1, \; X_j = 1\} = 1 - 2\left(\frac{8}{9}\right)^{25} + \left(\frac{7}{9}\right)^{25}.
    $$

汇总成 $(X_i, X_j)$ 联合分布表：

| $X_i \setminus X_j$ | $0$ | $1$ | $P\{X_i = k\}$ |
| :--- | :--- | :--- | :--- |
| $0$ | $\left(\frac{7}{9}\right)^{25}$ | $\left(\frac{8}{9}\right)^{25} - \left(\frac{7}{9}\right)^{25}$ | $\left(\frac{8}{9}\right)^{25}$ |
| $1$ | $\left(\frac{8}{9}\right)^{25} - \left(\frac{7}{9}\right)^{25}$ | $1 - 2\left(\frac{8}{9}\right)^{25} + \left(\frac{7}{9}\right)^{25}$ | $1 - \left(\frac{8}{9}\right)^{25}$ |
| $P\{X_j = s\}$ | $\left(\frac{8}{9}\right)^{25}$ | $1 - \left(\frac{8}{9}\right)^{25}$ | $1$ |

- **独立性判断**：
  检验 $(0, 0)$ 格：$P\{X_i = 0\} P\{X_j = 0\} = \left(\frac{64}{81}\right)^{25}$，而联合概率 $P\{X_i = 0, \; X_j = 0\} = \left(\frac{7}{9}\right)^{25} = \left(\frac{63}{81}\right)^{25} < \left(\frac{64}{81}\right)^{25}$。两者不相等，故 **$X_i$ 与 $X_j$ 不独立**。

---

### (3) 求 $\operatorname{cov}(X_i, X_j)$（$i \neq j$）与 $\rho_{X_i, X_j}$

1. **计算 $\operatorname{cov}(X_i, X_j)$**：
   因 $X_i, X_j \in \{0, 1\}$，可利用线性关系 $X_i = 1 - (1 - X_i)$ 的对称简算法（或直接展开 $E(X_i X_j) - EX_i EX_j$）：
   $$
   \begin{aligned}
   \operatorname{cov}(X_i, X_j) &= E(X_i X_j) - E(X_i)E(X_j) \\
                                &= P\{X_i = 1, \; X_j = 1\} - P\{X_i = 1\}P\{X_j = 1\} \\
                                &= \left[1 - 2\left(\frac{8}{9}\right)^{25} + \left(\frac{7}{9}\right)^{25}\right] - \left[1 - \left(\frac{8}{9}\right)^{25}\right]^2 \\
                                &= \left(\frac{7}{9}\right)^{25} - \left(\frac{8}{9}\right)^{50} < 0.
   \end{aligned}
   $$
2. **计算单个方差 $DX_i$ 与相关系数 $\rho_{X_i, X_j}$**：
   由于 $X_i$ 是 $0\text{—}1$ 变量，令 $q_0 = P\{X_i = 0\} = \left(\frac{8}{9}\right)^{25}$，则
   $$
   D X_i = q_0 (1 - q_0) = \left(\frac{8}{9}\right)^{25}\left[1 - \left(\frac{8}{9}\right)^{25}\right] = \left(\frac{8}{9}\right)^{25} - \left(\frac{8}{9}\right)^{50}.
   $$
   因为 $DX_i = DX_j > 0$，分母 $\sqrt{DX_i}\sqrt{DX_j} = DX_i$，故相关系数为：
   $$
   \rho_{X_i, X_j} = \frac{\operatorname{cov}(X_i, X_j)}{DX_i} = \frac{\left(\dfrac{7}{9}\right)^{25} - \left(\dfrac{8}{9}\right)^{50}}{\left(\dfrac{8}{9}\right)^{25} - \left(\dfrac{8}{9}\right)^{50}}.
   $$
   （数值核对：$(8/9)^{25}\approx0.05262437$，$(8/9)^{50}\approx0.00276932$，$(7/9)^{25}\approx0.00186805$。因此 $\operatorname{cov}(X_i,X_j)\approx-0.00090128$，$DX_i\approx0.04985505$，$\rho\approx-0.018078$。）

---

### (4) 求交通车总停车次数 $X = \sum_{i=1}^9 X_i$ 的方差 $D(X)$

对和变量 $X = \sum_{i=1}^9 X_i$ 应用 $n$ 维方差公式（定理 3.6 式 (3.64)）：
- 共有 $9$ 个平方对角项（方差相等）；
- 共有 $2 \times \mathrm{C}_9^2 = 2 \times \frac{9 \times 8}{2} = 72$ 个交叉协方差项（且任意 $i \neq j$ 协方差均相同！）。

代入第 (3) 问结果：
$$
\begin{aligned}
D(X) &= \sum_{i=1}^{9} D X_i + 2 \sum_{1 \le i < j \le 9} \operatorname{cov}(X_i, X_j) \\
     &= 9 D X_1 + 72 \operatorname{cov}(X_1, X_2) \\
     &= 9\left[\left(\frac{8}{9}\right)^{25} - \left(\frac{8}{9}\right)^{50}\right] + 72\left[\left(\frac{7}{9}\right)^{25} - \left(\frac{8}{9}\right)^{50}\right].
\end{aligned}
$$
代入未取整的幂值，得到 $D(X)\approx9(0.04985505)+72(-0.00090128)\approx0.383804$。

### 结果汇总与检验

1. $P\{Y_i=k, Y_j=s\} = \frac{\mathrm{C}_{25}^k \mathrm{C}_{25-k}^s 7^{25-k-s}}{9^{25}}$（$k+s \le 25$），$P\{Y_i=k\} = \frac{\mathrm{C}_{25}^k 8^{25-k}}{9^{25}}$，不独立；
2. $(X_i, X_j)$ 联合表与边缘分布如上，不独立；
3. $\operatorname{cov}(X_i, X_j) = (\frac{7}{9})^{25} - (\frac{8}{9})^{50}$，$\rho_{X_i, X_j} = \frac{(7/9)^{25} - (8/9)^{50}}{(8/9)^{25} - (8/9)^{50}}$；
4. $D(X) = 9\big[(\frac{8}{9})^{25} - (\frac{8}{9})^{50}\big] + 72\big[(\frac{7}{9})^{25} - (\frac{8}{9})^{50}\big]$。

与教材印刷页第 282—283 页参考答案完全一致。

**极简模型退化检验（设 $25 \to 1$ 名乘客、仍 $9$ 个站）**：
只有 $1$ 名乘客时，必停 $1$ 次，总停车次数恒为常数 $X \equiv 1$，方差必须精确等于 **$0$**！代公式把指数 $25$ 换为 $1$：
$$
9\left(\frac{8}{9} - \frac{64}{81}\right) + 72\left(\frac{7}{9} - \frac{64}{81}\right) = 9\cdot\frac{8}{81} + 72\cdot\left(-\frac{1}{81}\right) = \frac{72 - 72}{81} = 0,
$$
精确归零！同时因总人数只有 $25$ 固定，若某一站没停，人数就得挤去其他站导致其他站更易停（负相关 $\operatorname{cov} < 0$），这解释了为什么 $D(X) \approx 0.384$ 小于假设独立时的方差之和 $9 DX_1 \approx 0.449$。
