# 泊松大数定律（非同参数独立伯努利试验）的表述与严格证明

## 题目与条件

来源：龙永红《概率论与数理统计》（第四版）§3.5 练习 3.5 第 2 题（印刷页第 132 页，PDF 第 142 页）。

（伯努利大数定律的推广——又称**泊松大数定律**）设 $\mu_n$ 是一列独立的（但不一定同概率的）伯努利试验的前 $n$ 次试验中事件 $A$ 发生的次数，已知其中第 $i$ 次试验中事件 $A$ 发生的概率为 $p_i$（$0 < p_i < 1, \; i = 1, 2, \dots$）。试写出相应的大数定律的形式并加以证明。

---

## 完整解答

### 1. 写出推广后大数定律的数学表述

记前 $n$ 次试验中事件 $A$ 发生的**频率**为 $\dfrac{\mu_n}{n}$，前 $n$ 次试验中各次概率的**算术平均**为 $\bar{p}_n = \dfrac{1}{n}\sum_{i=1}^n p_i$。

**定理（泊松大数定律）**：对任意给定的正数 $\varepsilon > 0$，恒有
$$
\lim_{n \to \infty} P\left\{ \left| \frac{\mu_n}{n} - \frac{1}{n}\sum_{i=1}^{n} p_i \right| > \varepsilon \right\} = 0 \qquad \left(\text{等价于 } \lim_{n \to \infty} P\left\{ \left| \frac{\mu_n}{n} - \bar{p}_n \right| < \varepsilon \right\} = 1\right),
$$
即
$$
\frac{\mu_n}{n} - \frac{1}{n}\sum_{i=1}^{n} p_i \xrightarrow{P} 0 \qquad (n \to \infty).
$$

（注意：当每次概率并不相等、且 $\bar{p}_n$ 未必自身有极限时，不能只写收敛到固定常数 $p$，而必须写“频率 $\frac{\mu_n}{n}$ 与平均概率 $\frac{1}{n}\sum_{i=1}^n p_i$ 之差依概率收敛于 $0$”——如果额外存在极限 $p = \lim_{n\to\infty}\frac{1}{n}\sum_{i=1}^n p_i$，则频率也依概率收敛于 $p$。）

---

### 2. 严格证明（指示变量分解 + 方差统一上界 + 切比雪夫不等式）

对每一次试验（$i = 1, 2, \dots, n$），定义指示随机变量：
$$
\xi_i = \begin{cases}
1, & \text{第 } i \text{ 次试验中事件 } A \text{ 发生}, \\
0, & \text{第 } i \text{ 次试验中事件 } A \text{ 不发生}.
\end{cases}
$$
由题设条件可得以下三条基本性质：
1. 前 $n$ 次试验事件 $A$ 发生的总次数等于指示变量之和：$\mu_n = \sum_{i=1}^{n} \xi_i$；
2. 由各次试验相互独立，随机变量 $\xi_1, \xi_2, \dots, \xi_n$ **相互独立**（从而两两不相关）；
3. 第 $i$ 个指示变量服从参数为 $p_i$ 的 $0\text{—}1$ 分布，其期望与方差为：
   $$
   E\xi_i = p_i, \qquad D\xi_i = p_i (1 - p_i).
   $$

**关键一步：寻找所有方差 $D\xi_i$ 的一致上界**：
由于对一切 $p_i \in (0, 1)$，二次函数 $g(p) = p(1 - p) = \frac{1}{4} - \left(p - \frac{1}{2}\right)^2 \le \frac{1}{4}$（最大值在 $p = \frac{1}{2}$ 处取得），因此方差满足**一致有界条件**：
$$
D\xi_i = p_i(1 - p_i) \le \frac{1}{4}, \qquad i = 1, 2, \dots.
$$

接下来考察随机变量（频率）$Y_n = \dfrac{\mu_n}{n} = \dfrac{1}{n}\sum_{i=1}^n \xi_i$：
- 其数学期望为
  $$
  E(Y_n) = \frac{1}{n}\sum_{i=1}^{n} E\xi_i = \frac{1}{n}\sum_{i=1}^{n} p_i = \bar{p}_n;
  $$
- 由各 $\xi_i$ 相互独立，其方差满足
  $$
  D(Y_n) = D\!\left(\frac{1}{n}\sum_{i=1}^{n} \xi_i\right) = \frac{1}{n^2}\sum_{i=1}^{n} D\xi_i = \frac{1}{n^2}\sum_{i=1}^{n} p_i(1 - p_i) \le \frac{1}{n^2}\cdot \frac{n}{4} = \frac{1}{4n}.
  $$

对任意给定的 $\varepsilon > 0$，直接向 $Y_n$ 应用**切比雪夫不等式**：
$$
0 \le P\left\{ \left| \frac{\mu_n}{n} - \frac{1}{n}\sum_{i=1}^{n} p_i \right| > \varepsilon \right\} \le P\big\{ |Y_n - E(Y_n)| \ge \varepsilon \big\} \le \frac{D(Y_n)}{\varepsilon^2} \le \frac{1}{4 n \varepsilon^2}.
$$
当 $n \to \infty$ 时，$\dfrac{1}{4 n \varepsilon^2} \to 0$，由夹逼准则即得：
$$
\lim_{n \to \infty} P\left\{ \left| \frac{\mu_n}{n} - \frac{1}{n}\sum_{i=1}^{n} p_i \right| > \varepsilon \right\} = 0.
$$
（也可看出，只要直接验证定理 3.9 切比雪夫大数定律的全部三个条件——两两不相关、期望方差存在、$D\xi_i \le C = \frac{1}{4}$ 一致有界——亦可一步引用定理 3.9 获证。）证毕。

### 结果汇总与检验

1. **大数定律形式**：$\dfrac{\mu_n}{n} - \dfrac{1}{n}\sum_{i=1}^n p_i \xrightarrow{P} 0$（对任意 $\varepsilon > 0$，$\lim_{n\to\infty} P\!\left\{\left|\frac{\mu_n}{n} - \frac{1}{n}\sum_{i=1}^n p_i\right| > \varepsilon\right\} = 0$）。
2. **特例退化检验**：当所有试验概率相同，即 $p_1 = p_2 = \dots = p_n = p$ 时，平均概率 $\frac{1}{n}\sum_{i=1}^n p_i = p$，上式立即退化为经典的伯努利大数定律 $\frac{\mu_n}{n} \xrightarrow{P} p$（且不等式右界恰好化为 $\frac{pq}{n\varepsilon^2} \le \frac{1}{4n\varepsilon^2}$）。
