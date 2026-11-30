# 协方差定义、基本性质、柯西-施瓦茨不等式及 n 维线性组合的方差

## 问题与条件

来源：龙永红《概率论与数理统计》（第四版）§3.4 一（含定义 3.8、式 (3.57)—(3.65)、定理 3.5 及推论、定理 3.6；印刷页第 115—118 页，PDF 第 125—128 页）。

核心问题与公式框架：
1. **协方差定义（定义 3.8，式 (3.57)—(3.60)）**：设二维随机向量 $(X, Y)$ 的期望 $E(X), E(Y)$ 均存在，若 $E[(X - EX)(Y - EY)]$ 存在，则定义为 $X$ 与 $Y$ 的**协方差**：
   $$
   \operatorname{cov}(X, Y) = E\big[(X - EX)(Y - EY)\big] = E(X Y) - E(X)E(Y).
   $$
2. **协方差六条运算性质（定理 3.5）**与**柯西-施瓦茨不等式（式 (3.63)）**：
   $$
   |\operatorname{cov}(X, Y)| \le E\big|(X - EX)(Y - EY)\big| \le \sqrt{DX}\sqrt{DY}.
   $$
3. **两维及 $n$ 维线性组合的方差公式（式 (3.61)—(3.62) 及定理 3.6 式 (3.64)—(3.65)）**：
   $$
   D\!\left(\sum_{i=1}^{n} \lambda_i X_i\right) = \sum_{i=1}^{n} \lambda_i^2 D X_i + 2\sum_{1 \le i < j \le n} \lambda_i \lambda_j \operatorname{cov}(X_i, X_j).
   $$

---

## 完整讲解

### 1. 学生最容易卡住的四个核心关口

1. **为什么不能直接用 $E(XY)$ 度量关联，而要减去均值中心 $(X - EX)(Y - EY)$？**
   若两个变量各自的均值很大（例如男生身高均在 $1.75\,\text{m}$ 左右、体重在 $68\,\text{kg}$ 左右），即使两人毫无关联，$E(XY)$ 也约等于 $119$；只有先把原点平移到均值交叉点 $(EX, EY)$，考察偏差乘积 $(X - EX)(Y - EY)$ 的均值，才能看清“高于各自平均时对方是否也倾向高于各自平均”（第 I、III 象限同号得正，第 II、IV 象限异号得负）。展开这个中心乘积的期望：
   $$
   \begin{aligned}
   \operatorname{cov}(X, Y) &= E\big[X Y - X \cdot EY - Y \cdot EX + EX \cdot EY\big] \\
                              &= E(X Y) - (EX)(EY) - (EY)(EX) + (EX)(EY) \\
                              &= E(X Y) - E(X)E(Y),
   \end{aligned}
   $$
   即得最常用的简算公式 (3.60)。

2. **如果已知 $DX, DY$ 存在，为什么 $\operatorname{cov}(X, Y)$ 一定存在且满足柯西-施瓦茨不等式 (3.63)？**
   教材第 116 页略去了不等式 (3.63) 的完整代数证明，在此补全学生可直接掌握的二次三项式证法：
   - **存在性**：由基本不等式 $|a b| \le \frac{1}{2}(a^2 + b^2)$，令 $a = X - EX, \; b = Y - EY$，立即有
     $$
     E\big|(X - EX)(Y - EY)\big| \le \frac{1}{2}\big[E(X - EX)^2 + E(Y - EY)^2\big] = \frac{DX + DY}{2} < +\infty,
     $$
     因此协方差必然绝对收敛存在！
   - **不等式 (3.63)**：记 $U = |X - EX|, \; V = |Y - EY|$，对任意实数 $t \in \mathbb{R}$ 构造非负二次型并取期望：
     $$
     g(t) = E\big[(t U - V)^2\big] = t^2 E(U^2) - 2t E(U V) + E(V^2) = (DX)\, t^2 - 2\big(E|X - EX||Y - EY|\big) t + DY \ge 0.
     $$
     当 $DX = 0$ 时，$P\{X = EX\} = 1$，故 $U \equiv 0$（几乎处处），从而两侧同为 $0$；当 $DX > 0$ 时，开口向上的二次函数恒非负等价于判别式 $\Delta \le 0$：
     $$
     \Delta = 4\big(E\big|(X - EX)(Y - EY)\big|\big)^2 - 4\,DX\cdot DY \le 0 \implies E\big|(X - EX)(Y - EY)\big| \le \sqrt{DX}\sqrt{DY}.
     $$
     再结合绝对值不等式 $|\operatorname{cov}(X, Y)| = |E[(X-EX)(Y-EY)]| \le E|(X-EX)(Y-EY)|$，式 (3.63) 完整得证！

3. **定理 3.5 的全部 6 条协方差性质及其证明细节**（教材第 116 页留作练习）：
   设各相关随机变量的方差均存在：
   - **(1) $\operatorname{cov}(X, X) = D X$**：由定义直接得 $E[(X - EX)(X - EX)] = E[(X - EX)^2] = DX$。
   - **(2) $\operatorname{cov}(X, Y) = \operatorname{cov}(Y, X)$**：乘法交换律 $(X - EX)(Y - EY) = (Y - EY)(X - EX)$。
   - **(3) $\operatorname{cov}(a X, b Y) = ab\operatorname{cov}(X, Y)$**（$a, b$ 为任意常数）：
     $\operatorname{cov}(aX, bY) = E[(aX - aEX)(bY - bEY)] = ab\, E[(X - EX)(Y - EY)] = ab\operatorname{cov}(X, Y)$。（补充推论：常平移项会被中心化吞掉，故 $\operatorname{cov}(aX + c, \; bY + d) = ab\operatorname{cov}(X, Y)$！）
   - **(4) $\operatorname{cov}(C, X) = 0$**（$C$ 为任意常数）：因 $EC = C$，故 $C - EC \equiv 0$，乘积恒为 $0$。
   - **(5) $\operatorname{cov}(X_1 + X_2, \; Y) = \operatorname{cov}(X_1, Y) + \operatorname{cov}(X_2, Y)$**：
     $$
     \begin{aligned}
     \operatorname{cov}(X_1 + X_2, \; Y)
     &= E\big[\big((X_1 - EX_1) + (X_2 - EX_2)\big)(Y - EY)\big] \\
     &= E\big[(X_1 - EX_1)(Y - EY)\big] + E\big[(X_2 - EX_2)(Y - EY)\big] \\
     &= \operatorname{cov}(X_1, Y) + \operatorname{cov}(X_2, Y).
     \end{aligned}
     $$
   - **(6) 若 $X$ 与 $Y$ 相互独立，则 $\operatorname{cov}(X, Y) = 0$**：由式 (3.54) 独立时 $E(XY) = EX\,EY$，代入式 (3.60) 即得 $\operatorname{cov}(X, Y) = EX\,EY - EX\,EY = 0$。（务必注意：**反之不成立**！即 $\operatorname{cov}(X, Y) = 0$ 仅说明无线性相关，不能倒推 $X, Y$ 独立。）

4. **为什么 $D(\sum_{i=1}^n \lambda_i X_i)$ 的交叉项前面有一个“$2$”？$n$ 维展开（定理 3.6）的证明与双写法对照！**
   教材第 118 页将定理 3.6（式 (3.64)）的证明留作练习，下面完整补出并指出常见丢系数的陷阱：
   利用方差即自身协方差（性质 (1)）与协方差的双线性性质（性质 (3)、(5)）：
   $$
   \begin{aligned}
   D\!\left(\sum_{i=1}^{n} \lambda_i X_i\right)
   &= \operatorname{cov}\!\left(\sum_{i=1}^{n} \lambda_i X_i, \;\; \sum_{j=1}^{n} \lambda_j X_j\right) \\
   &= \sum_{i=1}^{n} \sum_{j=1}^{n} \lambda_i \lambda_j \operatorname{cov}(X_i, X_j).
   \end{aligned}
   $$
   把这个 $n \times n$ 网格上的二重求和按指标 $(i, j)$ 拆成三部分：
   - **主对角线（$i = j$，共 $n$ 项）**：由性质 (1) 得 $\sum_{i=1}^n \lambda_i^2 \operatorname{cov}(X_i, X_i) = \sum_{i=1}^n \lambda_i^2 DX_i$；
   - **上三角与下三角（$i < j$ 与 $i > j$）**：由对称性性质 (2) 知每对无序指标 $\{i, j\}$（$1 \le i < j \le n$）恰好在 $(i, j)$ 与 $(j, i)$ 处**各出现一次且相等**！合并同类项即得双倍交叉项：
     $$
     \sum_{i \neq j} \lambda_i \lambda_j \operatorname{cov}(X_i, X_j) = 2 \sum_{1 \le i < j \le n} \lambda_i \lambda_j \operatorname{cov}(X_i, X_j).
     $$
   因此完整公式为
   $$
   D\!\left(\sum_{i=1}^{n} \lambda_i X_i + c\right) = \sum_{i=1}^{n} \lambda_i^2 D X_i + 2\sum_{1 \le i < j \le n} \lambda_i \lambda_j \operatorname{cov}(X_i, X_j).
   $$
   - **易错对比**：如果写全下标 $\sum_{i=1}^n \sum_{j=1}^n$，**不能**再乘 $2$；如果只写有序对 $\sum_{1 \le i < j \le n}$，**必须**乘 $2$！
   - 特别地，记 $n = 2, \lambda_1 = \lambda_2 = 1$ 得 $D(X + Y) = DX + DY + 2\operatorname{cov}(X, Y)$；记 $n = 2, \lambda_1 = 1, \lambda_2 = -1$ 得 $D(X - Y) = DX + DY - 2\operatorname{cov}(X, Y)$；记 $n = 3$ 展开则有 $3$ 个平方项和 $\mathrm{C}_3^2 = 3$ 个双倍交叉项。
   - **“两两不相关”即可退化到平方和**（式 (3.65)）：教材式 (3.65) 要求“两两独立”，但从式 (3.64) 证明立刻看出，实际上只需**两两不相关**（$\forall i < j, \; \operatorname{cov}(X_i, X_j) = 0$），所有交叉项就已经全为零！因此第 117 页旁注“$X$ 与 $Y$ 相互独立是式 (3.62) 成立的**充分条件但不是必要条件**”同样适用于 $n$ 维情形。
