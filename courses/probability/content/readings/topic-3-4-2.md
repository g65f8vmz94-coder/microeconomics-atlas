# n 维协方差矩阵定义及非负定性（半正定性）推导

## 问题与条件

来源：龙永红《概率论与数理统计》（第四版）§3.4 二（含定义 3.9 及式 (3.66)；印刷页第 118—119 页，PDF 第 128—129 页）。

核心设定与概念（定义 3.9）：
设 $\mathbf{X} = (X_1, X_2, \dots, X_n)^{\mathrm{T}}$ 是一个 $n$ 维随机向量（写成列向量形式），且每个分量的方差 $D X_i$（$i = 1, 2, \dots, n$）均存在。记元素 $\sigma_{ij} = \operatorname{cov}(X_i, X_j)$（$i, j = 1, 2, \dots, n$），称 $n \times n$ 阶实矩阵
$$
\Sigma = D\mathbf{X} = (\sigma_{ij})_{n \times n} = \begin{pmatrix}
\sigma_{11} & \sigma_{12} & \cdots & \sigma_{1n} \\
\sigma_{21} & \sigma_{22} & \cdots & \sigma_{2n} \\
\vdots & \vdots & \ddots & \vdots \\
\sigma_{n1} & \sigma_{n2} & \cdots & \sigma_{nn}
\end{pmatrix}
$$
为随机向量 $\mathbf{X}$ 的**协方差矩阵**（简称**协方差阵**），并可用向量期望统一表为（见教材第 118 页旁注）：
$$
D\mathbf{X} = E\big[(\mathbf{X} - E\mathbf{X})(\mathbf{X} - E\mathbf{X})^{\mathrm{T}}\big],
$$
其中向量期望 $E\mathbf{X} = (E X_1, E X_2, \dots, E X_n)^{\mathrm{T}}$。

---

## 完整讲解

### 1. 学生最容易卡住的核心问题

1. **为什么把随机向量写成列向量 $\mathbf{X}$、矩阵写成 $(\mathbf{X}-E\mathbf{X})(\mathbf{X}-E\mathbf{X})^{\mathrm{T}}$，而不是 $(\mathbf{X}-E\mathbf{X})^{\mathrm{T}}(\mathbf{X}-E\mathbf{X})$？**
   线性代数中，设 $n \times 1$ 列向量 $\mathbf{u} = \mathbf{X} - E\mathbf{X} = (X_1 - EX_1, \dots, X_n - EX_n)^{\mathrm{T}}$：
   - **内积** $\mathbf{u}^{\mathrm{T}}\mathbf{u} = \sum_{i=1}^n (X_i - EX_i)^2$ 只是一个 $1 \times 1$ 标量（全分量偏离的平方和），丢失了不同分量之间的两两交叉关联；
   - **外积** $\mathbf{u}\mathbf{u}^{\mathrm{T}}$ 是 $(n\times 1)(1\times n) = n\times n$ 矩阵，其第 $(i, j)$ 个元素恰好就是 $(X_i - EX_i)(X_j - EX_j)$！逐元素求数学期望后，第 $(i, j)$ 位就精准变成 $\sigma_{ij} = \operatorname{cov}(X_i, X_j)$，其中主对角线 $\sigma_{ii} = D X_i$ 正是各分量方差，非对角线 $\sigma_{ij}$ 则是两两协方差！

2. **怎样从概率统计的“方差非负”一秒看懂线性代数里的“对称半正定（非负定）”？**
   许多同学在学线性代数时觉得“半正定矩阵（对任意实向量 $\mathbf{a} \in \mathbb{R}^n$ 均有 $\mathbf{a}^{\mathrm{T}} \Sigma \mathbf{a} \ge 0$）”十分抽象。在概率论中，这个二次型有一个直白无误的物理实义——**它就是把随机向量 $\mathbf{X}$ 按权重 $\mathbf{a} = (a_1, \dots, a_n)^{\mathrm{T}}$ 线性投影成一维随机变量 $\mathbf{a}^{\mathrm{T}}\mathbf{X} = \sum_{i=1}^n a_i X_i$ 之后的方差 $\operatorname{Var}(\mathbf{a}^{\mathrm{T}}\mathbf{X})$！** 方差作为平方均值天然不能为负，于是任何合法的协方差矩阵都必然自动对称且半正定！

### 2. 严格推导式 (3.66)：$\operatorname{Var}(\mathbf{a}^{\mathrm{T}}\mathbf{X}) = \mathbf{a}^{\mathrm{T}} (D\mathbf{X}) \mathbf{a}$ 与对称半正定性

取任意确定实常列向量 $\mathbf{a} = (a_1, a_2, \dots, a_n)^{\mathrm{T}} \in \mathbb{R}^n$（教材记作 $\boldsymbol{\lambda} = (\lambda_1, \dots, \lambda_n)^{\mathrm{T}}$）。

#### 推导路径一：展开定理 3.6，与二次型系数逐项对照
记 $Y = \mathbf{a}^{\mathrm{T}}\mathbf{X} = \sum_{i=1}^n a_i X_i$。由定理 3.6（式 (3.64)）与协方差对称性 $\sigma_{ij} = \sigma_{ji}$：
$$
\begin{aligned}
\operatorname{Var}(\mathbf{a}^{\mathrm{T}}\mathbf{X})
&= D\!\left(\sum_{i=1}^{n} a_i X_i\right) \\
&= \sum_{i=1}^{n} a_i^2 \sigma_{ii} + 2 \sum_{1 \le i < j \le n} a_i a_j \sigma_{ij} \\
&= \sum_{i=1}^{n} \sum_{j=1}^{n} a_i a_j \sigma_{ij} \\
&= (a_1, \dots, a_n) \begin{pmatrix} \sigma_{11} & \cdots & \sigma_{1n} \\ \vdots & \ddots & \vdots \\ \sigma_{n1} & \cdots & \sigma_{nn} \end{pmatrix} \begin{pmatrix} a_1 \\ \vdots \\ a_n \end{pmatrix} \\
&= \mathbf{a}^{\mathrm{T}} (D\mathbf{X}) \mathbf{a}.
\end{aligned}
$$

#### 推导路径二：利用向量矩阵期望的线性性一步完成
由矩阵乘法结合律，注意到标量 $\mathbf{a}^{\mathrm{T}}(\mathbf{X} - E\mathbf{X}) = (\mathbf{X} - E\mathbf{X})^{\mathrm{T}}\mathbf{a}$ 与外积期望线性性：
$$
\begin{aligned}
\operatorname{Var}(\mathbf{a}^{\mathrm{T}}\mathbf{X})
&= E\Big[\big(\mathbf{a}^{\mathrm{T}}\mathbf{X} - E(\mathbf{a}^{\mathrm{T}}\mathbf{X})\big)^2\Big] \\
&= E\Big[\big(\mathbf{a}^{\mathrm{T}}(\mathbf{X} - E\mathbf{X})\big)\big((\mathbf{X} - E\mathbf{X})^{\mathrm{T}}\mathbf{a}\big)\Big] \\
&= \mathbf{a}^{\mathrm{T}} \, E\big[(\mathbf{X} - E\mathbf{X})(\mathbf{X} - E\mathbf{X})^{\mathrm{T}}\big] \, \mathbf{a} \\
&= \mathbf{a}^{\mathrm{T}} (D\mathbf{X}) \mathbf{a}.
\end{aligned}
$$

#### 由此立得协方差矩阵 $D\mathbf{X}$ 的三大核心结构特征
1. **实对称性**：由 $\sigma_{ij} = \operatorname{cov}(X_i, X_j) = \operatorname{cov}(X_j, X_i) = \sigma_{ji}$，有 $(D\mathbf{X})^{\mathrm{T}} = D\mathbf{X}$；
2. **半正定性（非负定性）**：由任何随机变量方差非负的本质，对一切实向量 $\mathbf{a} \in \mathbb{R}^n$ 均有
   $$
   \mathbf{a}^{\mathrm{T}} (D\mathbf{X}) \mathbf{a} = \operatorname{Var}(\mathbf{a}^{\mathrm{T}}\mathbf{X}) \ge 0.
   $$
3. **退化边界（何时不是严格正定？）**：
   若存在某个非零向量 $\mathbf{a} \neq \mathbf{0}$ 使得 $\mathbf{a}^{\mathrm{T}} (D\mathbf{X}) \mathbf{a} = 0$，则 $\operatorname{Var}(\mathbf{a}^{\mathrm{T}}\mathbf{X}) = 0$，这当且仅当该线性组合几乎处处退化为常数，即存在常数 $c$ 使得
   $$
   P\{\mathbf{a}^{\mathrm{T}}\mathbf{X} = c\} = 1
   $$
   （换言之，分量之间以概率 $1$ 存在精确仿射线性依赖！此时矩阵 $D\mathbf{X}$ 奇异、行列式为 $0$，仅半正定而**非严格正定**）。反之，只要 $X_1, \dots, X_n$ 的任意非零线性组合方差都严格大于 $0$，则 $D\mathbf{X}$ **严格正定**。

### 3. 具体维度检验：$n = 2$ 与相关矩阵对照

- **二维情形（以例题及投资组合常见的 $2 \times 2$ 矩阵为例）**：
  $$
  \Sigma = \begin{pmatrix} \sigma_1^2 & \rho\sigma_1\sigma_2 \\ \rho\sigma_1\sigma_2 & \sigma_2^2 \end{pmatrix}.
  $$
  主对角元 $\sigma_1^2, \sigma_2^2 \ge 0$；二阶行列式 $\det(\Sigma) = \sigma_1^2 \sigma_2^2 (1 - \rho^2) \ge 0$。若 $\sigma_1, \sigma_2 > 0$，半正定性充要等价于 $1 - \rho^2 \ge 0 \iff |\rho| \le 1$；且 $\det(\Sigma) = 0 \iff |\rho| = 1 \iff$ 两变量几乎处处线性相关！
- **反例检验（判断矩阵能否充当合法协方差阵）**：
  矩阵 $A = \begin{pmatrix} 1 & 2 \\ 2 & 1 \end{pmatrix}$ 虽然对称且对角线全为正数，但 $\det(A) = 1 - 4 = -3 < 0$（取 $\mathbf{a} = (1, -1)^{\mathrm{T}}$ 得 $\mathbf{a}^{\mathrm{T}} A \mathbf{a} = -2 < 0$），这对应相关系数为 $2 > 1$、使得 $D(X_1 - X_2) = -2 < 0$ 的荒谬结果，因此 $A$ **绝对不可能是任何二维随机向量的协方差矩阵**！
- **相关矩阵的半正定性**：若记标准差均正的标准化向量 $\mathbf{Z} = \left(\frac{X_1 - EX_1}{\sqrt{\sigma_{11}}}, \dots, \frac{X_n - EX_n}{\sqrt{\sigma_{nn}}}\right)^{\mathrm{T}}$，其协方差阵恰好是**相关系数矩阵 $R = (\rho_{ij})_{n\times n}$**（主对角线全为 $1$），故任何相关系数矩阵同样必定对称且半正定。
