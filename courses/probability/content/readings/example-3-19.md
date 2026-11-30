# 连续型联合密度下乘积期望的计算

## 题目与条件

来源：龙永红《概率论与数理统计》（第四版）§3.3 例 3.19（印刷页第 112 页，PDF 第 122 页）。

设二维连续型随机向量 $(X, Y)$ 的概率密度函数由例 3.4 中的 $g(x, y)$ 给出，即
$$
g(x, y) = \begin{cases}
8xy, & 0 \le x \le y \le 1, \\
0, & \text{其他},
\end{cases}
$$
求乘积函数 $Z = X Y$ 的数学期望 $E(X Y)$。

---

## 完整解答

### 1. 明确求解策略：使用二维期望公式而非先求分布

按照二维连续型随机向量函数期望公式（式 (3.51) / 式 (3.52)）：
$$
E(X Y) = \int_{-\infty}^{+\infty} \int_{-\infty}^{+\infty} x y \, g(x, y)\,\mathrm{d}x\,\mathrm{d}y.
$$
无需求出 $Z = X Y$ 的密度函数，直接在 $g(x, y)$ 的非零支撑三角形 $D = \{(x, y) \mid 0 \le x \le y \le 1\}$ 上计算二重积分即可。

### 2. 化为累次积分并计算 $E(X Y)$

固定外层变量 $x \in [0, 1]$，由不等式 $0 \le x \le y \le 1$ 确定内层变量 $y$ 的积分区间为 $[x, 1]$：
$$
\begin{aligned}
E(X Y) &= \iint_{0 \le x \le y \le 1} x y \cdot 8 x y \, \mathrm{d}x\,\mathrm{d}y \\
        &= \int_{0}^{1} \mathrm{d}x \int_{x}^{1} 8 x^2 y^2 \,\mathrm{d}y \\
        &= \int_{0}^{1} 8 x^2 \left[ \frac{y^3}{3} \right]_{x}^{1} \mathrm{d}x \\
        &= \frac{8}{3} \int_{0}^{1} \left(x^2 - x^5\right) \mathrm{d}x \\
        &= \frac{8}{3} \left[ \frac{x^3}{3} - \frac{x^6}{6} \right]_{0}^{1} \\
        &= \frac{8}{3} \left(\frac{1}{3} - \frac{1}{6}\right) = \frac{8}{3} \times \frac{1}{6} = \frac{4}{9}.
\end{aligned}
$$

### 结果汇总与检验

$$
E(X Y) = \frac{4}{9}.
$$

**双角度检验**：
1. **交换积分次序校验**：改为先积 $x \in [0, y]$、后积 $y \in [0, 1]$：
   $$
   \begin{aligned}
   E(X Y) &= \int_{0}^{1} \mathrm{d}y \int_{0}^{y} 8 x^2 y^2\,\mathrm{d}x \\
           &= \int_{0}^{1} 8 y^2 \cdot \frac{y^3}{3}\,\mathrm{d}y = \frac{8}{3}\int_{0}^{1} y^5\,\mathrm{d}y = \frac{8}{3} \cdot \frac{1}{6} = \frac{4}{9},
   \end{aligned}
   $$
   与原顺序完全一致。
2. **与 $E(X)E(Y)$ 对比校验**：由例 3.4 与例 3.23 的边缘密度 $g_X(x) = 4x(1-x^2)$（$0\le x\le 1$）、$g_Y(y) = 4y^3$（$0\le y\le 1$）可得 $E(X) = \frac{8}{15}, \; E(Y) = \frac{4}{5}$，乘积 $E(X)E(Y) = \frac{32}{75} = \frac{96}{225}$，而 $E(XY) = \frac{4}{9} = \frac{100}{225} > \frac{96}{225}$。这说明 $E(XY) \neq E(X)E(Y)$（因为 $0\le X\le Y\le 1$ 使得 $X$ 与 $Y$ 既不独立且正相关），同时由于 $0 \le XY \le 1$，$E(XY) = \frac{4}{9} \in (0, 1)$ 大小合理。
