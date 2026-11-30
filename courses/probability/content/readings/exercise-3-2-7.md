# 证明二维离散联合概率矩阵的秩为 1 充要于分量相互独立

## 题目与条件

来源：龙永红《概率论与数理统计》（第四版）§3.2 练习 3.2 第 7 题（印刷页第 105 页，PDF 第 115 页；注：书末未附本题证明）。

设 $(X, Y)$ 是二维离散型随机向量，其有限联合概率分布为 $P\{X = x_i, \; Y = y_j\} = p_{ij}$（$i = 1, 2, \dots, m$，$j = 1, 2, \dots, n$），称 $m \times n$ 矩阵 $\mathbf{P} = (p_{ij})_{m \times n}$ 为 $(X, Y)$ 的**联合概率矩阵**（满足 $p_{ij} \ge 0$ 且 $\sum_{i=1}^{m}\sum_{j=1}^{n} p_{ij} = 1$）。
证明：$X$ 与 $Y$ 相互独立的**充要条件**是矩阵 $\mathbf{P} = (p_{ij})_{m \times n}$ 的秩为 $1$（即 $\operatorname{rank}(\mathbf{P}) = 1$）。

---

## 完整解答

### 思路分析（结合定理 3.3 与线性代数秩 $1$ 矩阵外积分解定理）

记边缘概率分布分别为：
$$
p_i^X = \sum_{j=1}^{n} p_{ij} \quad (i = 1, \dots, m), \qquad p_j^Y = \sum_{i=1}^{m} p_{ij} \quad (j = 1, \dots, n).
$$
将它们写成列向量 $\mathbf{u} = (p_1^X, p_2^X, \dots, p_m^X)^{\mathsf{T}} \in \mathbb{R}^m$ 和行向量 $\mathbf{v}^{\mathsf{T}} = (p_1^Y, p_2^Y, \dots, p_n^Y) \in \mathbb{R}^n$（注意到因 $\sum_{i=1}^{m} p_i^X = 1$ 且 $\sum_{j=1}^{n} p_j^Y = 1$，故 $\mathbf{u} \neq \mathbf{0}$ 且 $\mathbf{v} \neq \mathbf{0}$ 必然都是非零向量！同时整个矩阵总和为 $1$ 也排除了 $\mathbf{P}$ 为零矩阵、即 $\operatorname{rank}(\mathbf{P}) = 0$ 的可能）。

由定理 3.3，$X$ 与 $Y$ 相互独立 $\iff$ 对所有 $i, j$ 有 $p_{ij} = p_i^X p_j^Y$，写成矩阵语言恰就是 $\mathbf{P} = \mathbf{u}\mathbf{v}^{\mathsf{T}}$！下面利用线性代数“矩阵秩为 $1$ 当且仅当可写成非零列向量与非零行向量的乘积”，并把其中可能出现的任意常数尺度因子通过概率总和为 $1$ 严格归一为边缘概率向量，完成双向证明。

### 严谨双向证明

#### 1. 必要性证明（$X$ 与 $Y$ 相互独立 $\implies \operatorname{rank}(\mathbf{P}) = 1$）
若 $X$ 与 $Y$ 相互独立，由定理 3.3（教材式 (3.27)），对一切 $i = 1, \dots, m$ 与 $j = 1, \dots, n$ 均有 $p_{ij} = p_i^X p_j^Y$。用矩阵乘积表示为：
$$
\mathbf{P} = \begin{pmatrix}
p_1^X p_1^Y & p_1^X p_2^Y & \cdots & p_1^X p_n^Y \\
p_2^X p_1^Y & p_2^X p_2^Y & \cdots & p_2^X p_n^Y \\
\vdots & \vdots & \ddots & \vdots \\
p_m^X p_1^Y & p_m^X p_2^Y & \cdots & p_m^X p_n^Y
\end{pmatrix}
= \begin{pmatrix} p_1^X \\ p_2^X \\ \vdots \\ p_m^X \end{pmatrix}
\begin{pmatrix} p_1^Y & p_2^Y & \cdots & p_n^Y \end{pmatrix}
= \mathbf{u} \mathbf{v}^{\mathsf{T}}.
$$
一方面，因为 $\sum_{i=1}^{m}\sum_{j=1}^{n} p_{ij} = 1$，所以 $\mathbf{P}$ 不是零矩阵，从而 $\operatorname{rank}(\mathbf{P}) \ge 1$；另一方面，由矩阵乘积的秩不等式，
$$
\operatorname{rank}(\mathbf{P}) = \operatorname{rank}(\mathbf{u} \mathbf{v}^{\mathsf{T}}) \le \min\big\{ \operatorname{rank}(\mathbf{u}), \; \operatorname{rank}(\mathbf{v}^{\mathsf{T}}) \big\} = \min\{1, 1\} = 1.
$$
（或者更初等地说：$\mathbf{P}$ 的每一行 $p_i^X (p_1^Y, \dots, p_n^Y)$ 都是非零行向量 $\mathbf{v}^{\mathsf{T}}$ 的常数倍，所有行向量构成的极大线性无关组只含 $1$ 个向量，故行秩为 $1$。）
因此 $\operatorname{rank}(\mathbf{P}) = 1$，必要性证毕。

#### 2. 充分性证明（$\operatorname{rank}(\mathbf{P}) = 1 \implies X$ 与 $Y$ 相互独立）
假设联合概率矩阵满足 $\operatorname{rank}(\mathbf{P}) = 1$。根据线性代数基本定理，任何秩为 $1$ 的 $m \times n$ 矩阵都只有 $1$ 个线性无关的行向量（从而某一行非零，其余每一行都是该行的标量倍数），即存在非零列向量 $\mathbf{a} = (a_1, a_2, \dots, a_m)^{\mathsf{T}}$ 与非零行向量 $\mathbf{b}^{\mathsf{T}} = (b_1, b_2, \dots, b_n)$，使得对一切 $1 \le i \le m, \; 1 \le j \le n$ 均有：
$$
p_{ij} = a_i b_j.
$$
下面验证由 $a_i b_j$ 与归一化条件必然推出 $p_{ij} = p_i^X p_j^Y$：
记 $A = \sum_{i=1}^{m} a_i$，$B = \sum_{j=1}^{n} b_j$。首先利用全表概率总和为 $1$：
$$
1 = \sum_{i=1}^{m} \sum_{j=1}^{n} p_{ij} = \sum_{i=1}^{m} \sum_{j=1}^{n} a_i b_j = \left(\sum_{i=1}^{m} a_i\right)\left(\sum_{j=1}^{n} b_j\right) = A B.
$$
乘积 $AB = 1$ 立刻保证了 $A \neq 0$ 且 $B \neq 0$。接着分别计算 $X$ 与 $Y$ 的边缘概率分布：
$$
\begin{aligned}
p_i^X &= \sum_{j=1}^{n} p_{ij} = \sum_{j=1}^{n} a_i b_j = a_i B, \\
p_j^Y &= \sum_{i=1}^{m} p_{ij} = \sum_{i=1}^{m} a_i b_j = A b_j.
\end{aligned}
$$
把两个边缘概率乘在一起，并代入 $AB = 1$：
$$
p_i^X \, p_j^Y = (a_i B)(A b_j) = (AB) \, a_i b_j = 1 \cdot a_i b_j = p_{ij}, \qquad \forall i = 1, \dots, m, \; j = 1, \dots, n.
$$
根据定理 3.3（教材式 (3.27)），即证得 $X$ 与 $Y$ 相互独立，充分性证毕。

### 直观与计算应用检验

- **行列式秒判法（当 $m,n\ge 2$ 时）**：只要一个 $2 \times 2$ 子矩阵的行列式 $p_{i_1 j_1} p_{i_2 j_2} - p_{i_1 j_2} p_{i_2 j_1} \neq 0$，秩就至少为 $2$，立刻否定独立性！
- **交叉检验第 5、6 题**：
  - 在第 5 题联合矩阵 $\begin{pmatrix} 1/4 & 0 & 1/4 \\ 0 & 1/2 & 0 \end{pmatrix}$ 中，前两列子式 $\det \begin{pmatrix} 1/4 & 0 \\ 0 & 1/2 \end{pmatrix} = \frac{1}{8} \neq 0$，故秩为 $2 \neq 1$，立即判定不独立；
  - 在第 6 题独立矩阵 $\begin{pmatrix} 1/24 & 1/8 & 1/12 \\ 1/8 & 3/8 & 1/4 \end{pmatrix}$ 中，第 $2$ 行恰为第 $1$ 行的 $3$ 倍，秩严格等于 $1$！
