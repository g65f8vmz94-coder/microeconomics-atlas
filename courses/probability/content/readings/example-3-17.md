# 推导两个独立随机变量最大值与最小值的分布函数和密度函数（例 3.17）

## 题目与条件

来源：龙永红《概率论与数理统计》（第四版）§3.3 例 3.17（含式 (3.46)—(3.49) 及第 111 页推广至 $n$ 个变量的旁注；印刷页第 110—111 页，PDF 第 120—121 页）。

设两个相互独立的连续型随机变量 $X$ 与 $Y$ 的分布函数分别为 $F(x)$ 与 $G(y)$，概率密度函数分别为 $f(x)$ 与 $g(y)$。令
$$
M = \max\{X, Y\}, \qquad N = \min\{X, Y\}.
$$
求随机变量 $M$ 与 $N$ 的分布函数和概率密度函数（并补充推广至 $n$ 个相互独立随机变量的情形）。

---

## 完整解答

### 核心思想：用不等式事件逻辑转化代替二重积分

求解“最大值 $\max$”与“最小值 $\min$”的分布函数，**切忌直接硬写二重积分**，而是利用两条极为对称的集合逻辑等价式，借助相互独立性把复合概率直接拆成各自一维分布函数之积：
1. **最大值不超过 $z$ $\iff$ 每一个都不超过 $z$**：
   $$
   \{\max\{X, Y\} \le z\} = \{X \le z, \; Y \le z\} = \{X \le z\} \cap \{Y \le z\};
   $$
2. **最小值大于 $z$ $\iff$ 每一个都大于 $z$**（不能直接写 $\{\min \le z\}$ 为交集！先转成补事件 $\{N > z\}$）：
   $$
   \{\min\{X, Y\} > z\} = \{X > z, \; Y > z\} = \{X > z\} \cap \{Y > z\}.
   $$

### 1. 求最大值 $M = \max\{X, Y\}$ 的分布函数与密度函数

1. **分布函数 $F_M(z)$**（教材式 (3.46)）：
   由事件等价性与 $X, Y$ 的相互独立性（定理 3.1）：
   $$
   \begin{aligned}
   F_M(z) &= P\{M \le z\} \\
          &= P\{\max\{X, Y\} \le z\} \\
          &= P\{X \le z, \; Y \le z\} \\
          &= P\{X \le z\} \, P\{Y \le z\} \\
          &= F(z) G(z), \qquad -\infty < z < +\infty.
   \end{aligned}
   $$
2. **密度函数 $f_M(z)$**（教材式 (3.47)）：
   对 $F_M(z) = F(z) G(z)$ 关于 $z$ 求导（在密度连续点处有 $F'(z) = f(z)$ 且 $G'(z) = g(z)$，应用乘积求导法则）：
   $$
   \begin{aligned}
   f_M(z) = F_M'(z)
   &= F'(z) G(z) + F(z) G'(z) \\
   &= f(z) G(z) + F(z) g(z), \qquad -\infty < z < +\infty.
   \end{aligned}
   $$

### 2. 求最小值 $N = \min\{X, Y\}$ 的分布函数与密度函数

1. **分布函数 $F_N(z)$**（教材式 (3.48)）：
   利用对立事件 $\{N \le z\}^c = \{N > z\}$，再应用独立性：
   $$
   \begin{aligned}
   F_N(z) &= P\{N \le z\} \\
          &= 1 - P\{N > z\} \\
          &= 1 - P\{\min\{X, Y\} > z\} \\
          &= 1 - P\{X > z, \; Y > z\} \\
          &= 1 - P\{X > z\} \, P\{Y > z\} \\
          &= 1 - \big[1 - F(z)\big] \big[1 - G(z)\big], \qquad -\infty < z < +\infty.
   \end{aligned}
   $$
   （也可展开写作 $F_N(z) = F(z) + G(z) - F(z)G(z)$，恰好与容斥原理 $P(\{X \le z\} \cup \{Y \le z\}) = P\{X \le z\} + P\{Y \le z\} - P\{X \le z, Y \le z\}$ 一致！）
2. **密度函数 $f_N(z)$**（教材式 (3.49)）：
   对 $F_N(z) = 1 - [1 - F(z)][1 - G(z)]$ 求导：
   $$
   \begin{aligned}
   f_N(z) = F_N'(z)
   &= -\Big( (-F'(z))[1 - G(z)] + [1 - F(z)](-G'(z)) \Big) \\
   &= f(z) \big[1 - G(z)\big] + g(z) \big[1 - F(z)\big], \qquad -\infty < z < +\infty.
   \end{aligned}
   $$

### 3. 推广至 $n$ 个相互独立随机变量的情形（第 111 页旁注补充）

设 $X_1, X_2, \dots, X_n$ 相互独立，分布函数与密度函数分别为 $F_i(z)$ 与 $f_i(z)$（$i = 1, \dots, n$），令 $M_n = \max\{X_1, \dots, X_n\}$，$N_n = \min\{X_1, \dots, X_n\}$：
- 一般情况：
  $$
  \begin{aligned}
  F_{M_n}(z) &= \prod_{i=1}^{n} F_i(z), & f_{M_n}(z) &= \sum_{i=1}^{n} f_i(z) \prod_{k \neq i} F_k(z), \\
  F_{N_n}(z) &= 1 - \prod_{i=1}^{n} \big[1 - F_i(z)\big], & f_{N_n}(z) &= \sum_{i=1}^{n} f_i(z) \prod_{k \neq i} \big[1 - F_k(z)\big].
  \end{aligned}
  $$
- 当 $X_1, \dots, X_n$ **独立同分布**（公共 $F(z), f(z)$）时，公式进一步简化为：
  $$
  \begin{aligned}
  F_{M_n}(z) &= [F(z)]^n, & f_{M_n}(z) &= n [F(z)]^{n-1} f(z), \\
  F_{N_n}(z) &= 1 - [1 - F(z)]^n, & f_{N_n}(z) &= n [1 - F(z)]^{n-1} f(z).
  \end{aligned}
  $$

### 结果汇总与规范性检验

- **最大值**：$F_M(z) = F(z) G(z)$，$f_M(z) = f(z) G(z) + F(z) g(z)$；
- **最小值**：$F_N(z) = 1 - [1 - F(z)][1 - G(z)]$，$f_N(z) = f(z)[1 - G(z)] + g(z)[1 - F(z)]$。

**物理恒等式交叉检验（$M + N \equiv X + Y$）**：
对任意两实数恒有 $\max\{X, Y\} + \min\{X, Y\} = X + Y$，将本文导出的两个密度相加：
$$
f_M(z) + f_N(z) = f(z)\big[G(z) + 1 - G(z)\big] + g(z)\big[F(z) + 1 - F(z)\big] = f(z) + g(z),
$$
若 $E|X|$ 和 $E|Y|$ 有限，最大值和最小值也可积。由此得 $\int_{-\infty}^{+\infty} z (f_M(z) + f_N(z))\,\mathrm{d}z = \int z f(z)\,\mathrm{d}z + \int z g(z)\,\mathrm{d}z$，即 $E(M) + E(N) = EX + EY$，完美自洽！
