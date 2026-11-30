# 当随机变量序列方差趋于零时由切比雪夫不等式得出的收敛结论

## 题目与条件

来源：龙永红《概率论与数理统计》（第四版）§2.2 练习 2.2 第 11 题（印刷页第 62 页，PDF 第 72 页；注：书末未附本题文字答案）。

设 $X_1, X_2, \dots, X_n, \dots$ 是一列随机变量，它们有相同的数学期望：$EX_n = \mu$（$n = 1, 2, \dots$），方差分别为 $DX_n = \sigma_n^2$。已知当 $n \to \infty$ 时，$\sigma_n^2 \to 0$。由此你能得到什么结论？

---

## 完整解答

### 思路分析：从“波动幅度趋于 0”到“几乎聚集在均值附近”

方差 $\sigma_n^2 = DX_n$ 刻画了随机变量 $X_n$ 在其共同期望 $\mu$ 附近的波动离散程度。直观上，当 $n$ 越来越大、波动方差 $\sigma_n^2$ 越来越小直至趋于 $0$ 时，$X_n$ 取值偏离中心 $\mu$ 的可能性应当也随之消失。借助**切比雪夫不等式**，可以把这句直观判断精确地写成定量的极限概率结论。

### 严格推导与结论表述

因每个随机变量 $X_n$ 均具有相同的数学期望 $EX_n = \mu$ 及有限方差 $DX_n = \sigma_n^2$，任取一个预先给定的任意小正数 $\varepsilon > 0$，对每一个 $n \ge 1$ 应用切比雪夫不等式（教材式 (2.35)），得：
$$
0 \le P\big\{ |X_n - \mu| \ge \varepsilon \big\} = P\big\{ |X_n - EX_n| \ge \varepsilon \big\} \le \frac{DX_n}{\varepsilon^2} = \frac{\sigma_n^2}{\varepsilon^2}.
$$
现在固定 $\varepsilon > 0$，令 $n \to \infty$。已知 $\lim_{n \to \infty} \sigma_n^2 = 0$，而分母 $\varepsilon^2$ 是正的常数，因此不等式右端满足
$$
\lim_{n \to \infty} \frac{\sigma_n^2}{\varepsilon^2} = \frac{0}{\varepsilon^2} = 0.
$$
由数列极限的**夹逼准则（两边夹定理）**，立即推出对**任意**正数 $\varepsilon > 0$，均有：
$$
\lim_{n \to \infty} P\big\{ |X_n - \mu| \ge \varepsilon \big\} = 0,
$$
或者取其对立事件等价地表述为：对任意 $\varepsilon > 0$，
$$
\lim_{n \to \infty} P\big\{ |X_n - \mu| < \varepsilon \big\} = 1.
$$

### 结论的统计意义与与后续章节联系

1. **核心结论（依概率收敛于常数 $\mu$）**：
   随着 $n$ 的增大，随机变量 $X_n$ 的取值以趋近于 $1$ 的概率高度集中在公共数学期望 $\mu$ 的任意小邻域 $(\mu - \varepsilon, \mu + \varepsilon)$ 内，偏离 $\mu$ 超过 $\varepsilon$ 的可能性趋于 $0$。在概率论中（详见第 3 章 §3.5 大数定律），这一重要收敛模式称为随机变量序列 $\{X_n\}$ **依概率收敛于常数 $\mu$**（记作 $X_n \xrightarrow{P} \mu$）。
2. **在后续大数定律与统计估计中的地位（检验与预览）**：
   设 $Y_1, Y_2, \dots, Y_n$ 是相互独立同分布、期望为 $\mu$、方差为 $\sigma^2$ 的随机变量，令样本均值 $X_n = \overline{Y}_n = \frac{1}{n}\sum_{i=1}^n Y_i$。容易算出 $E(X_n) = \mu$，而方差为 $DX_n = \frac{\sigma^2}{n} \to 0$（当 $n \to \infty$）。直接套用本题所得结论，立刻就证明了最著名的**切比雪夫大数定律**（样本均值依概率收敛到总体均值 $\mu$）以及数理统计中参数估计量的**均方一致蕴含相合性**！
