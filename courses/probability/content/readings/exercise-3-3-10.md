# 离散型情形下期望可加性式 (3.53) 与独立乘积式 (3.54) 的证明

## 题目与条件

来源：龙永红《概率论与数理统计》（第四版）§3.3 练习 3.3 第 10 题（印刷页第 115 页，PDF 第 125 页；对应正文印刷页第 113—114 页）。

对二维离散型随机向量 $(X, Y)$，证明教材式 (3.53) 与式 (3.54)：
1. **式 (3.53)（一般可加性）**：对任意两个离散型随机变量 $X, Y$，如果其数学期望 $E(X), E(Y)$ 均存在，则 $E(X + Y)$ 存在，且
   $$
   E(X + Y) = E(X) + E(Y);
   $$
2. **式 (3.54)（独立可乘性）**：设 $X, Y$ 为任意两个相互独立的离散型随机变量，如果其数学期望 $E(X), E(Y)$ 均存在，则 $E(X Y)$ 存在，且
   $$
   E(X Y) = E(X) \cdot E(Y).
   $$

---

## 完整解答

### 1. 准备工作：离散联合分布与“期望存在”的严格含义

设离散型随机向量 $(X, Y)$ 的可能取值为 $(x_i, y_j)$（$i, j = 1, 2, \dots$，可以是有限个或可列无穷个），联合概率分布及边缘概率分布分别记为
$$
p_{ij} = P\{X = x_i, \; Y = y_j\}, \qquad p_i^X = \sum_{j} p_{ij}, \qquad p_j^Y = \sum_{i} p_{ij}.
$$

根据数学期望的定义（第 2 章绝对收敛要求）：$E(X)$ 与 $E(Y)$ 均存在，**当且仅当**级数绝对收敛，即
$$
\sum_{i} |x_i| \, p_i^X < +\infty, \qquad \sum_{j} |y_j| \, p_j^Y < +\infty,
$$
此时 $E(X) = \sum_{i} x_i p_i^X$，$E(Y) = \sum_{j} y_j p_j^Y$。

（说明：对于无穷级数情形，**务必先证绝对收敛**才能任意交换二重求和次序、合并同类项以及把双重和拆成两项单重和之积或之和——教材第 114 页脚注 ① 专门提示了这一严格步骤。）

---

### 2. 证明（1）：式 (3.53) $E(X + Y)$ 的存在性与 $E(X + Y) = E(X) + E(Y)$

1. **先证明绝对收敛性（即 $E(X + Y)$ 存在）**：
   因为所有项均为非负实数，非负重级数可以任意交换求和次序与拆项（广义 Tonelli 定理）。由三角不等式 $|x_i + y_j| \le |x_i| + |y_j|$ 得：
   $$
   \begin{aligned}
   \sum_{i} \sum_{j} |x_i + y_j| \, p_{ij}
   &\le \sum_{i} \sum_{j} |x_i| \, p_{ij} + \sum_{i} \sum_{j} |y_j| \, p_{ij} \\
   &= \sum_{i} |x_i| \left(\sum_{j} p_{ij}\right) + \sum_{j} |y_j| \left(\sum_{i} p_{ij}\right) \\
   &= \sum_{i} |x_i| \, p_i^X + \sum_{j} |y_j| \, p_j^Y < +\infty.
   \end{aligned}
   $$
   若将所有满足 $x_i + y_j = z_k$ 的项按 $Z = X + Y$ 的不同取值 $z_k$ 合并，设 $p_k^Z = P\{X + Y = z_k\} = \sum_{x_i + y_j = z_k} p_{ij}$，非负级数重排和不变，故
   $$
   \sum_{k} |z_k| p_k^Z = \sum_{k} \left|\sum_{x_i + y_j = z_k} (x_i + y_j) p_{ij}\right| \le \sum_{i} \sum_{j} |x_i + y_j| p_{ij} < +\infty,
   $$
   从而 $E(X + Y)$ 必定存在，且双重级数 $\sum_{i, j} (x_i + y_j) p_{ij}$ **绝对收敛**。

2. **再证明等式成立**：
   因为上述二重级数绝对收敛，不仅可按 $z_k$ 合并为 $E(X + Y)$，也可合法地拆成两个绝对收敛级数并各自按行、按列求和：
   $$
   \begin{aligned}
   E(X + Y) &= \sum_{k} z_k p_k^Z \\
            &= \sum_{i} \sum_{j} (x_i + y_j) \, p_{ij} \\
            &= \sum_{i} \sum_{j} x_i p_{ij} + \sum_{j} \sum_{i} y_j p_{ij} \\
            &= \sum_{i} x_i \left(\sum_{j} p_{ij}\right) + \sum_{j} y_j \left(\sum_{i} p_{ij}\right) \\
            &= \sum_{i} x_i p_i^X + \sum_{j} y_j p_j^Y \\
            &= E(X) + E(Y).
   \end{aligned}
   $$
   （注意：这一过程**从未要求 $X$ 与 $Y$ 独立**，对任意相依二维离散向量均成立！）

---

### 3. 证明（2）：式 (3.54) 当 $X, Y$ 独立时 $E(X Y)$ 存在且 $E(X Y) = E(X) E(Y)$

由于 $X$ 与 $Y$ 相互独立，由定理 3.3 对一切 $(i, j)$ 均有联合概率因式分解：
$$
p_{ij} = p_i^X p_j^Y.
$$

1. **先证明绝对收敛性（即 $E(X Y)$ 存在）**：
   利用非负级数乘积性质：
   $$
   \begin{aligned}
   \sum_{i} \sum_{j} |x_i y_j| \, p_{ij}
   &= \sum_{i} \sum_{j} \big(|x_i| p_i^X\big) \big(|y_j| p_j^Y\big) \\
   &= \left(\sum_{i} |x_i| \, p_i^X\right) \left(\sum_{j} |y_j| \, p_j^Y\right) < +\infty.
   \end{aligned}
   $$
   记 $W = X Y$，同值合并后同样满足 $\sum_m |w_m| P\{W = w_m\} \le \sum_{i, j} |x_i y_j| p_{ij} < +\infty$，所以 $E(X Y)$ 存在，且 $\sum_{i, j} x_i y_j p_i^X p_j^Y$ 绝对收敛。

2. **再证明等式成立**：
   由绝对收敛双重级数（柯西乘积）的分离性质，可以直接拆作两个绝对收敛单级数之积：
   $$
   \begin{aligned}
   E(X Y) &= \sum_{i} \sum_{j} x_i y_j \, p_{ij} \\
          &= \sum_{i} \sum_{j} \big(x_i p_i^X\big)\big(y_j p_j^Y\big) \\
          &= \left(\sum_{i} x_i p_i^X\right) \left(\sum_{j} y_j p_j^Y\right) \\
          &= E(X) \cdot E(Y).
   \end{aligned}
   $$

### 结果汇总与检验

离散型随机向量下式 (3.53) 与式 (3.54) 的存在性及等式均获严格证明。

**边界检验**：若去掉“$E(X), E(Y)$ 绝对收敛”这一前提（例如构造柯西型重尾离散分布使级数仅条件收敛或发散），则重排求和对无穷级数可能改变极限甚至使 $E(X+Y)$ 不存在；反过来，$E(X+Y)$ 存在也未必意味着 $E(X)$ 和 $E(Y)$ 各自存在（例如取 $Y = -X$，则 $X + Y \equiv 0$ 期望为 $0$，而 $E(X)$ 可以不存在）。
