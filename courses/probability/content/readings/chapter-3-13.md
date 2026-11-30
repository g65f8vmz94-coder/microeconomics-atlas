# 均方误差准则下最优线性预测公式 L(X) 的证明及与非线性最优预测对比

## 题目与条件

来源：龙永红《概率论与数理统计》（第四版）第 3 章 习题三 第 13 题（印刷页第 134 页，PDF 第 144 页）。

设随机变量 $X, Y$ 的方差均存在（相关系数 $\rho_{X, Y}$ 存在意味着隐含 $\sigma_X = \sqrt{DX} > 0, \; \sigma_Y = \sqrt{DY} > 0$ 且均有限），现仅限用 $X$ 的**一次线性函数（仿射函数）** $g(X) = a X + b$（$a, b \in \mathbb{R}$）去预测 $Y$。证明：在均方误差（MSE）$E\big[(Y - (aX + b))^2\big]$ 最小的意义下，最优线性预测为
$$
L(X) = E Y + \rho_{X, Y} \cdot \frac{\sigma_Y}{\sigma_X}(X - E X),
$$
教材要求证明此式。下文另将它与 §3.4 五中不限函数形式的预测 $E[Y \mid X]$ 作比较。

---

## 完整解答

记 $\mu_X = EX, \; \mu_Y = EY$，$\sigma_X^2 = DX > 0, \; \sigma_Y^2 = DY > 0$，以及简化记号 $\rho = \rho_{X, Y} = \dfrac{\operatorname{cov}(X, Y)}{\sigma_X \sigma_Y}$。

### 1. 证明：把均方误差表为关于斜率 $a$ 与截距 $b$ 的函数并严格极小化

任意线性预测函数均可平移写成关于 $(X - \mu_X)$ 的仿射形式 $g(X) = a(X - \mu_X) + c$（其中新常数 $c = a \mu_X + b$ 与原 $(a, b)$ 一一对应），这样能一眼看出误差平方中的中心化结构！

展开以均方误差为目标的二元目标函数 $\varphi(a, c)$：
$$
\begin{aligned}
\varphi(a, c) &= E\Big[\big((Y - \mu_Y) - a(X - \mu_X) - (c - \mu_Y)\big)^2\Big].
\end{aligned}
$$
注意到由于中心偏离的期望全为零，$E[Y - \mu_Y] = 0$ 且 $E[X - \mu_X] = 0$，从而随机部分 $W = (Y - \mu_Y) - a(X - \mu_X)$ 与确定常数偏置 $(\mu_Y - c)$ 的交叉项期望为零！于是立刻完全分离为两项：
$$
\begin{aligned}
\varphi(a, c)
&= E\Big[\big((Y - \mu_Y) - a(X - \mu_X)\big)^2\Big] + (c - \mu_Y)^2 \\
&= E\big[(Y - \mu_Y)^2\big] - 2 a E\big[(X - \mu_X)(Y - \mu_Y)\big] + a^2 E\big[(X - \mu_X)^2\big] + (c - \mu_Y)^2 \\
&= \sigma_Y^2 - 2 a \operatorname{cov}(X, Y) + a^2 \sigma_X^2 + (c - \mu_Y)^2.
\end{aligned}
$$

把 $\operatorname{cov}(X, Y) = \rho \sigma_X \sigma_Y$ 代入，并按 $a$ 对二次三项式直接配方：
$$
\begin{aligned}
\varphi(a, c)
&= \sigma_X^2 \left( a^2 - 2 \rho \frac{\sigma_Y}{\sigma_X} a + \rho^2 \frac{\sigma_Y^2}{\sigma_X^2} \right) + \sigma_Y^2 (1 - \rho^2) + (c - \mu_Y)^2 \\
&= \sigma_X^2 \left( a - \rho \frac{\sigma_Y}{\sigma_X} \right)^2 + (c - \mu_Y)^2 + \sigma_Y^2(1 - \rho^2).
\end{aligned}
$$

#### 观察非负平方和直接锁定唯一全局最小值
由于 $\sigma_X^2 > 0$，前两项均为非负实平方，最后一项 $\sigma_Y^2(1 - \rho^2)$ 是与决策参数 $(a, c)$ 无关的常数，因此：
$$
\varphi(a, c) \ge \sigma_Y^2 (1 - \rho^2),
$$
等号成立（达到全局最小均方误差）**当且仅当两个平方项同时为零**，即：
$$
a^* = \rho_{X, Y} \cdot \frac{\sigma_Y}{\sigma_X}, \qquad c^* = \mu_Y = EY
$$
（等价于原截距 $b^* = EY - a^* EX$）。将其代回 $L(X) = a^*(X - EX) + c^*$，立即证得最优线性预测为：
$$
L(X) = E Y + \rho_{X, Y} \cdot \frac{\sigma_Y}{\sigma_X}(X - E X),
$$
且其最小均方误差（线性预测极限精度）为：
$$
\min_{a, b \in \mathbb{R}} E\big[(Y - (aX + b))^2\big] = \sigma_Y^2 (1 - \rho_{X, Y}^2).
$$

（备注：对 $\psi(a, b) = E[(Y - aX - b)^2]$ 分别求偏导数 $\frac{\partial\psi}{\partial b} = -2E(Y - aX - b) = 0 \implies b = EY - aEX$ 和 $\frac{\partial\psi}{\partial a} = -2E[X(Y - aX - b)] = 0 \implies a DX = \operatorname{cov}(X, Y)$，结合二阶黑塞矩阵 $H = 2\begin{pmatrix} EX^2 & EX \\ EX & 1 \end{pmatrix}$ 行列式 $4DX > 0$ 正定，亦得同一唯一极小解。）

---

### 2. 核心拓展：比较最优线性预测 $L(X)$ 与 §3.4 全局最优预测 $E[Y \mid X]$

在 §3.4 五（印刷页第 124 页）中，教材放开了“预测函数必须是直线”的限制，允许 $g(X)$ 取**任意（平方可积）函数**，证明了全局最优平方误差预测是条件期望 $E[Y \mid X]$。将两者作严格数学与误差比较：

1. **误差大小不等关系**：
   因为一切线性函数 $aX + b$ 都属于“全体 $X$ 的函数”这一更大函数空间，所以最优条件期望的均方误差必然不超过（一般严格小于）最优线性预测的均方误差。由 §3.4 正交分解恒等式：
   $$
   E\big[(Y - L(X))^2\big] = E\big[(Y - E[Y \mid X])^2\big] + E\Big[\big(E[Y \mid X] - L(X)\big)^2\Big],
   $$
   两边差值恰好等于真实条件期望曲线 $E[Y \mid X]$ 到最佳拟合直线 $L(X)$ 之间的平均平方距离！
2. **何时两者相等？何时非线性占优？**
   - **相等的情形**：当且仅当条件期望本身恰是一条直线 $P\{E[Y \mid X] = L(X)\} = 1$ 时（最著名的例子便是**二元正态分布**，见例 3.28 式 (3.81)！），线性预测已经达到所有函数能达到的理论极限，两者均给出同一预测与同一最小均方误差 $\sigma_Y^2(1 - \rho^2)$；
   - **非线性严格更优的反例检验**：取一个对称二次关系 $X \sim U[-1, 1], \; Y = X^2$：
     因 $\operatorname{cov}(X, Y) = E(X^3) - 0 = 0 \implies \rho_{X, Y} = 0$，最优线性预测只能用常数均值 $L(X) \equiv EY = \frac{1}{3}$，均方误差高达 $DY = \frac{4}{45}$；而若允许非线性函数，条件期望 $E[Y \mid X] = X^2$ 可以**零误差**完美预测（$\text{MSE} = 0$）！

### 结果汇总与检验

在均方误差最小的意义下，最优线性预测为
$$
L(X) = E Y + \rho_{X, Y} \cdot \frac{\sigma_Y}{\sigma_X}(X - E X),
$$
最小线性均方误差为 $\sigma_Y^2(1 - \rho_{X, Y}^2)$，恒大于等于任意函数意义下最优预测 $E[Y \mid X]$ 的误差 $E[D[Y \mid X]]$。

**系数边界检验**：当 $\rho_{X, Y} = 0$（不相关）时，直线退化为水平线 $L(X) \equiv EY$，线性信息利用率为零；当 $|\rho_{X, Y}| = 1$ 时，残差均方误差 $\sigma_Y^2(1 - 1) = 0$，直线以概率 $1$ 精确通过所有散点！

若另外考虑退化情形，$DX=0$ 时 $X=EX$ 几乎必然，所有仿射预测都是常数，最优预测值为 $EY$；只要 $aEX+b=EY$ 就可达到。若 $DY=0$，则直接预测常数 $EY$，均方误差为零。这两种情形不必定义相关系数。
