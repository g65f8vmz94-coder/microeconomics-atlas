# 证明二维离散型随机向量独立性充要判据（定理 3.3）

## 题目与条件

来源：龙永红《概率论与数理统计》（第四版）§3.3 练习 3.3 第 13 题（印刷页第 115 页，PDF 第 125 页；定理 3.3 原文见 §3.2 印刷页第 99—100 页，PDF 第 109—110 页）。

**证明定理 3.3**（离散型随机向量分量独立性的充要条件）：
设 $(X, Y)$ 为二维离散型随机向量，可能取值为 $(x_i, y_j)$（$i, j = 1, 2, \dots$），联合概率分布及边缘概率分布分别记为
$$
p_{ij} = P\{X = x_i, \; Y = y_j\}, \qquad p_i^X = P\{X = x_i\}, \qquad p_j^Y = P\{Y = y_j\}.
$$
证明：$X$ 与 $Y$ 相互独立的**充分必要条件**是，对所有 $(i, j)$ 都有
$$
p_{ij} = p_i^X \cdot p_j^Y \qquad (\text{即教材式 (3.27)}).
$$

（说明：从分布函数独立性定义（定义 3.6：$X$ 与 $Y$ 独立 $\iff \forall x, y \in \mathbb{R}, \; F(x, y) = F_X(x) F_Y(y)$）出发给出完整双向证明；并补充两点：一是如何不依赖定理 3.1 直接由定义 3.6 推得必要性，二是它与 §3.3 乘积期望分解的关系。）

---

## 完整解答

### 1. 必要性证明（若 $X$ 与 $Y$ 相互独立，则 $\forall i, j, \; p_{ij} = p_i^X p_j^Y$）

#### 证法一（借助已证定理 3.1，教材第 99 页路线）
若 $X$ 与 $Y$ 相互独立，由教材定理 3.1（独立性等价于对任意一维波莱尔集/基本区间集 $A, B \subset \mathbb{R}$，事件 $\{X \in A\}$ 与 $\{Y \in B\}$ 相互独立），特别地对单点集 $A = \{x_i\}$、$B = \{y_j\}$ 也有 $\{X = x_i\}$ 与 $\{Y = y_j\}$ 相互独立，于是立得
$$
p_{ij} = P\{X = x_i, \; Y = y_j\} = P\{X = x_i\} P\{Y = y_j\} = p_i^X p_j^Y.
$$

#### 证法二（不依赖定理 3.1，直接从分布函数定义 3.6 推导，补足底层逻辑）
按定义 3.6，已知对任意 $x, y \in \mathbb{R}$ 均有 $F(x, y) = F_X(x) F_Y(y)$。对任意固定点 $(x_i, y_j)$，选取严格递减趋于 $0$ 的正数序列 $\varepsilon_n = \frac{1}{n} \to 0^+$，考察开闭矩形 $R_n = (x_i - \varepsilon_n, \; x_i] \times (y_j - \varepsilon_n, \; y_j]$。
由二维矩形概率与分布函数的关系（§3.1 矩形概率公式），有：
$$
\begin{aligned}
P\{(X, Y) \in R_n\}
&= F(x_i, y_j) - F(x_i - \varepsilon_n, y_j) - F(x_i, y_j - \varepsilon_n) + F(x_i - \varepsilon_n, y_j - \varepsilon_n) \\
&= F_X(x_i)F_Y(y_j) - F_X(x_i - \varepsilon_n)F_Y(y_j) - F_X(x_i)F_Y(y_j - \varepsilon_n) + F_X(x_i - \varepsilon_n)F_Y(y_j - \varepsilon_n) \\
&= \big[F_X(x_i) - F_X(x_i - \varepsilon_n)\big] \cdot \big[F_Y(y_j) - F_Y(y_j - \varepsilon_n)\big] \\
&= P\{x_i - \varepsilon_n < X \le x_i\} \cdot P\{y_j - \varepsilon_n < Y \le y_j\}.
\end{aligned}
$$
注意到当 $n \to \infty$ 时，事件序列单调收缩至单点事件：
$$
\{x_i - \varepsilon_n < X \le x_i, \; y_j - \varepsilon_n < Y \le y_j\} \downarrow \{X = x_i, \; Y = y_j\},
$$
且各自 $\{x_i - \varepsilon_n < X \le x_i\} \downarrow \{X = x_i\}$、$\{y_j - \varepsilon_n < Y \le y_j\} \downarrow \{Y = y_j\}$。由概率测度的下连续性（上连续极限），令 $n \to \infty$ 取极限即得
$$
p_{ij} = P\{X = x_i, \; Y = y_j\} = P\{X = x_i\} P\{Y = y_j\} = p_i^X p_j^Y.
$$

---

### 2. 充分性证明（若 $\forall i, j, \; p_{ij} = p_i^X p_j^Y$，则 $X$ 与 $Y$ 相互独立）

设对一切正整数 $i, j$ 均有 $p_{ij} = p_i^X p_j^Y$。依定义 3.6，只需验证对**任意**一对实数 $(x, y) \in \mathbb{R}^2$，联合分布函数都能分解为边缘分布函数之积 $F(x, y) = F_X(x) F_Y(y)$。

根据离散型分布函数的求和表达及已知分解条件（注意所有概率非负且全表和为 $1$，重级数绝对收敛，允许按指标任意重排拆乘）：
$$
\begin{aligned}
F(x, y) &= P\{X \le x, \; Y \le y\} \\
        &= \sum_{x_i \le x, \; y_j \le y} P\{X = x_i, \; Y = y_j\} \\
        &= \sum_{x_i \le x} \sum_{y_j \le y} p_{ij} \\
        &= \sum_{x_i \le x} \sum_{y_j \le y} p_i^X p_j^Y \\
        &= \left(\sum_{x_i \le x} p_i^X\right) \left(\sum_{y_j \le y} p_j^Y\right) \\
        &= P\{X \le x\} \cdot P\{Y \le y\} = F_X(x) F_Y(y).
\end{aligned}
$$
（若某个区域 $\{x_i \le x\}$ 或 $\{y_j \le y\}$ 内没有任何可能取值点，则对应和式为空求和 $0$，左右两边同时等于 $0$，等式仍天然成立。）

由于上述等式对任意 $(x, y) \in \mathbb{R}^2$ 均成立，依据定义 3.6 即可断定随机变量 $X$ 与 $Y$ 相互独立。

---

### 3. 联系 §3.3 期望性质的拓展说明

在 §3.3 刚刚证明了离散情形公式 (3.54)“若 $X, Y$ 独立，则 $E(X Y) = E(X)E(Y)$”（推广即对任意有界/可积函数 $g, h$ 有 $E[g(X)h(Y)] = E[g(X)]E[h(Y)]$）。
顺着这个方向也可以看到离散独立判据的一个重要等价视角：若对任意点 $(x_i, y_j)$ 取示性函数 $g(X) = \mathbf{1}_{\{X = x_i\}}$ 与 $h(Y) = \mathbf{1}_{\{Y = y_j\}}$，则 $E[g(X)h(Y)] = p_{ij}$ 而 $E[g(X)]E[h(Y)] = p_i^X p_j^Y$，因而“所有有界函数乘积期望可分解”恰好等价于离散联合表中的 $p_{ij} = p_i^X p_j^Y$（相比之下，仅有 $E(X Y) = E(X)E(Y)$ 只检验了单一的线性乘积，远不足以推出独立）。

### 结果汇总与检验

定理 3.3 双向得证：对于二维离散型随机向量 $(X, Y)$，
$$
X \text{ 与 } Y \text{ 相互独立} \iff \forall i, j, \;\; p_{ij} = p_i^X p_j^Y.
$$
**检查要点**：
1. 检验条件“对**所有** $(i, j)$”不可或缺：联合分布表中哪怕只有**某一个**格子不满足 $p_{i_0 j_0} = p_{i_0}^X p_{j_0}^Y$（例如行和列和均正但交点处为 $0$），$X$ 与 $Y$ 就不独立。
2. 反之，只要每个格子的联合概率都恰好等于所在行边缘与所在列边缘的乘积，即可直接判定两者独立。
