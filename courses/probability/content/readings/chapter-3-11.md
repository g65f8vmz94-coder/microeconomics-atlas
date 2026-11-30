# 由二元正态线性条件期望反向证明相关系数恒等于参数 ρ

## 题目与条件

来源：龙永红《概率论与数理统计》（第四版）第 3 章 习题三 第 11 题（印刷页第 134 页，PDF 第 144 页）。

设二维随机向量 $(X, Y)$ 服从二元正态分布 $N(\mu_1, \mu_2, \sigma_1^2, \sigma_2^2, \rho)$（其中 $\sigma_1 > 0, \; \sigma_2 > 0, \; |\rho| < 1$）。第 134 页题面写 $\sigma_1,\sigma_2$；这里按第 93 页式 (3.18) 的参数记号写边缘方差 $\sigma_1^2,\sigma_2^2$，两个 $\sigma_i$ 各指标准差。利用已导出的条件数学期望公式（例 3.28 式 (3.81)）：
$$
E[X \mid Y] = \mu_1 + \frac{\sigma_1}{\sigma_2} \rho (Y - \mu_2),
$$
证明 $X$ 与 $Y$ 的相关系数恰好就是二元正态密度中的参数 $\rho$，即：
$$
\rho_{X, Y} = \rho.
$$

---

## 完整解答

### 1. 说明一、二阶矩存在性与边缘均值、方差参数识别

因为 $(X, Y) \sim N(\mu_1, \mu_2, \sigma_1^2, \sigma_2^2, \rho)$，根据第 3.1 节（印刷页第 93 页）给出的边缘密度，其两个一维边缘分布分别为：
$$
X \sim N(\mu_1, \sigma_1^2), \qquad Y \sim N(\mu_2, \sigma_2^2),
$$
从而数学期望与方差（正且有限）已知为：
$$
E X = \mu_1, \qquad E Y = \mu_2, \qquad D X = \sigma_1^2 > 0, \qquad D Y = \sigma_2^2 > 0.
$$
同时由 $E(X^2) < +\infty, \; E(Y^2) < +\infty$ 及柯西-施瓦茨不等式可知 $E|X Y| \le \sqrt{E(X^2)E(Y^2)} < +\infty$，$E|(X-\mu_1)(Y-\mu_2)| < +\infty$，这严格保障下面全期望公式和已知因子提取公式的使用完全合法！
（实际上哪怕不预先引用 $E X = \mu_1$，直接对条件期望两边用全期望公式也能反推出 $E X = E(E[X\mid Y]) = \mu_1 + \frac{\sigma_1}{\sigma_2}\rho(EY - \mu_2) = \mu_1$。）

### 2. 用重期望公式与条件期望提因子法计算协方差 $\operatorname{cov}(X, Y)$

直接从中心化协方差定义式 (3.57) 出发，内部先嵌套关于 $Y$ 的条件期望（全期望公式 (3.79)）：
$$
\begin{aligned}
\operatorname{cov}(X, Y) &= E\big[(X - \mu_1)(Y - \mu_2)\big] \\
                         &= E\Big( E\big[(X - \mu_1)(Y - \mu_2) \mid Y\big] \Big).
\end{aligned}
$$

由于在给定 $Y$ 的条件下，因子 $g(Y) = Y - \mu_2$ 是一个仅与条件变量 $Y$ 有关的函数（视为已知常数，满足“提已知因子”条件 (3.78)），将 $(Y - \mu_2)$ 提到内层条件期望算子外面，再利用条件期望的线性性 (3.76) 展开：
$$
\begin{aligned}
\operatorname{cov}(X, Y) &= E\Big[ (Y - \mu_2) \cdot E[X - \mu_1 \mid Y] \Big] \\
                         &= E\Big[ (Y - \mu_2) \cdot \big(E[X \mid Y] - \mu_1\big) \Big].
\end{aligned}
$$

将已知条件期望公式 $E[X \mid Y] = \mu_1 + \dfrac{\sigma_1}{\sigma_2}\rho (Y - \mu_2)$ 代入中括号内：
$$
E[X \mid Y] - \mu_1 = \frac{\sigma_1}{\sigma_2} \rho (Y - \mu_2).
$$
代入并提出常数系数，恰好化归为一元方差 $D Y = E\big[(Y - \mu_2)^2\big] = \sigma_2^2$：
$$
\begin{aligned}
\operatorname{cov}(X, Y) &= E\left[ (Y - \mu_2) \cdot \frac{\sigma_1}{\sigma_2} \rho (Y - \mu_2) \right] \\
                         &= \frac{\sigma_1}{\sigma_2} \rho \cdot E\big[(Y - \mu_2)^2\big] \\
                         &= \frac{\sigma_1}{\sigma_2} \rho \cdot D Y \\
                         &= \frac{\sigma_1}{\sigma_2} \rho \cdot \sigma_2^2 \\
                         &= \rho \, \sigma_1 \sigma_2.
\end{aligned}
$$

### 3. 代入相关系数定义式完成证明

将 $\operatorname{cov}(X, Y) = \rho \sigma_1 \sigma_2$ 与 $DX = \sigma_1^2, \; DY = \sigma_2^2$ 代入相关系数定义 (3.68)：
$$
\rho_{X, Y} = \frac{\operatorname{cov}(X, Y)}{\sqrt{D X}\sqrt{D Y}} = \frac{\rho \, \sigma_1 \sigma_2}{\sigma_1 \sigma_2} = \rho.
$$
（亦可选择未中心化的途径 $E(X Y) = E\big(Y E[X \mid Y]\big) = \mu_1\mu_2 + \frac{\sigma_1}{\sigma_2}\rho\, E[Y(Y-\mu_2)] = \mu_1\mu_2 + \rho\sigma_1\sigma_2$，同样一步得 $\operatorname{cov}(X, Y) = \rho\sigma_1\sigma_2$。）

证毕。

### 结果汇总与检验

由条件期望公式 $E[X \mid Y] = \mu_1 + \frac{\sigma_1}{\sigma_2}\rho(Y - \mu_2)$ 及边缘方差 $DY = \sigma_2^2$、$DX = \sigma_1^2$，通过重期望法则与已知因子提取性质严格推得 $\operatorname{cov}(X, Y) = \rho\sigma_1\sigma_2$，进而 $\rho_{X, Y} = \rho$。

**逻辑闭环检验**：
在教材第 3.1 节刚引入二元正态分布 $N(\mu_1, \mu_2, \sigma_1^2, \sigma_2^2, \rho)$ 密度公式 (3.18) 时，$\rho$ 还只是出现在密度函数指数项里的一个记号参数；直到 §3.4 定义了相关系数并通过本题证明 $\rho_{X, Y} = \rho$，才完成了“二元正态分布参数 $\rho$ 的概率统计学含义正是分量相关系数”的逻辑闭环（避免了不通过积分硬算 $\iint xy f(x,y)\mathrm{d}x\mathrm{d}y$ 的繁琐运算！）。
