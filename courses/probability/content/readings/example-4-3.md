# 泊松总体简单随机样本的联合概率分布（式 (4.5)）

## 题目与条件

来源：龙永红《概率论与数理统计》（第四版）§4.1 例 4.3（印刷页第 139 页，PDF 第 149 页）。

设总体 $X$ 服从参数为 $\lambda > 0$ 的泊松分布 $P(\lambda)$（即 $P\{X = m\} = \frac{\lambda^m}{m!} e^{-\lambda}, \; m = 0, 1, 2, \dots$），$(X_1, X_2, \dots, X_n)$ 为来自该总体的容量为 $n$ 的简单随机样本。求该样本的联合概率分布 $P\{X_1 = i_1, \; X_2 = i_2, \dots, X_n = i_n\}$。

---

## 完整解答

### 1. 明确总体分布律与样本取值范围

因为总体 $X \sim P(\lambda)$，对于任一非负整数 $m \in \{0, 1, 2, \dots\}$，其概率分布律为
$$
p(m) = P\{X = m\} = \frac{\lambda^m}{m!} e^{-\lambda}.
$$
由简单随机样本定义，$X_1, X_2, \dots, X_n$ 相互独立且同分布于 $P(\lambda)$，各观测下标 $i_1, i_2, \dots, i_n$ 均取**非负整数**（$i_k \in \{0, 1, 2, \dots\}$，$1 \le k \le n$）。

### 2. 由独立连乘导出联合概率分布（式 (4.5)）

记样本观测总和为 $s_n = i_1 + i_2 + \dots + i_n$。由离散独立同分布样本联合分布乘法公式：
$$
\begin{aligned}
P\{X_1 = i_1, \; X_2 = i_2, \dots, X_n = i_n\}
&= \prod_{k=1}^{n} P\{X_k = i_k\} \\
&= \prod_{k=1}^{n} \frac{\lambda^{i_k}}{i_k!} e^{-\lambda} \\
&= \frac{\lambda^{\sum_{k=1}^n i_k}}{i_1!\, i_2!\, \cdots \, i_n!} \left(e^{-\lambda}\right)^n \\
&= \frac{\lambda^{s_n}}{i_1!\, i_2!\, \cdots \, i_n!} \, e^{-n\lambda},
\end{aligned}
$$
其中 $i_k \in \{0, 1, 2, \dots\}$（$1 \le k \le n$），而 $s_n = i_1 + i_2 + \dots + i_n$（若任一 $i_k$ 不是非负整数，则联合概率为 $0$）。

### 结果汇总与检验

$$
P\{X_1 = i_1, \; X_2 = i_2, \dots, X_n = i_n\} = \frac{\lambda^{s_n}}{i_1!\, i_2!\, \cdots \, i_n!} \, e^{-n\lambda},
$$
其中 $i_k$ 取非负整数（$1 \le k \le n$），$s_n = \sum_{k=1}^n i_k$。

**检验（归一化及与练习 5.2 第 2 题对比）**：
1. **归一化检验**：对一切非负整数组求和 $\sum_{i_1=0}^\infty \cdots \sum_{i_n=0}^\infty \prod_{k=1}^n \frac{\lambda^{i_k}}{i_k!} e^{-\lambda} = \left(\sum_{m=0}^\infty \frac{\lambda^m}{m!} e^{-\lambda}\right)^n = 1^n = 1$；
2. **和期末真题的联系**。观测固定后，似然中随 $\lambda$ 变化的因子为 $\lambda^{s_n}e^{-n\lambda}$。若 $s_n>0$，最大似然估计值为 $\bar x=s_n/n$。经管期末 B 卷第 6 题的十个观测合计 20，因此曲线在 $\lambda=2$ 处达到峰值。若所有观测都为零且参数域仍为 $\lambda>0$，似然在 $\lambda\downarrow0$ 时趋近上确界，域内没有最大值。
