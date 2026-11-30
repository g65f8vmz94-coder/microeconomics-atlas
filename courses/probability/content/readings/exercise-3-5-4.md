# 保险公司安全附加系数 k 与渐近亏损概率公式的证明

## 题目与条件

来源：龙永红《概率论与数理统计》（第四版）§3.5 练习 3.5 第 4 题（印刷页第 132 页，PDF 第 142 页）。

一个保险公司面临的总理赔额为随机变量 $S$，收取的总保费为 $k \mu_S$，其中 $\mu_S = E(S)$ 是 $S$ 的数学期望，$k > 1$（这里 $k - 1 > 0$ 为安全附加系数），$\sigma_S = \sqrt{D(S)} > 0$ 是 $S$ 的标准差。利用渐近正态分布证明：保险公司亏损（即总理赔额超过总保费收入）的概率约为
$$
1 - \Phi_0\!\left((k - 1)\frac{\mu_S}{\sigma_S}\right).
$$

---

## 完整解答

### 1. 明确题目所使用的渐近正态假设

按题设采用总理赔额的正态近似。一个充分条件是 $S$ 由大量独立同分布、具有有限正方差的单份理赔额相加而成。在这一模型下，
$$
\frac{S - \mu_S}{\sigma_S} \stackrel{a}{\sim} N(0, 1).
$$
（补充说明：这一渐近正态性的严格前提是 $S$ 确实满足中心极限定理条件，尤其是分量不可受少数极端巨灾主导或高度正相关；题目直接表述为“利用渐近正态分布证明”。）

### 2. 将“保险公司亏损”事件标准化并推导概率公式

“保险公司亏损”等价于实际发生的总理赔额 $S$ 严格大于其收取的总保费收入 $k \mu_S$，即事件 $\{S > k \mu_S\}$。

对不等式两端同时减去 $\mu_S$，再除以正的标准差 $\sigma_S > 0$（注意保持不等号方向不变）：
$$
\begin{aligned}
P\{\text{亏损}\} &= P\{S > k \mu_S\} \\
               &= P\left\{ \frac{S - \mu_S}{\sigma_S} > \frac{k \mu_S - \mu_S}{\sigma_S} \right\} \\
               &= P\left\{ \frac{S - \mu_S}{\sigma_S} > (k - 1)\frac{\mu_S}{\sigma_S} \right\} \\
               &= 1 - P\left\{ \frac{S - \mu_S}{\sigma_S} \le (k - 1)\frac{\mu_S}{\sigma_S} \right\}.
\end{aligned}
$$

将标准化变量 $\dfrac{S - \mu_S}{\sigma_S}$ 的分布函数用标准正态分布函数 $\Phi_0(\cdot)$ 作渐近替换，立即得证：
$$
P\{S > k \mu_S\} \approx 1 - \Phi_0\!\left((k - 1)\frac{\mu_S}{\sigma_S}\right).
$$

### 3. 精算解读与单调性检验

观察右侧自变量 $(k - 1)\dfrac{\mu_S}{\sigma_S} = \dfrac{k - 1}{\mathrm{CV}(S)}$（其中 $\mathrm{CV}(S) = \frac{\sigma_S}{\mu_S}$ 恰为总理赔额的**变异系数**）：
1. **安全附加系数 $k > 1$ 的作用**：$k > 1$ 保证了括号内的值严格为正，从而使亏损概率小于 $0.5$（若无安全附加即 $k = 1$，则 $1 - \Phi_0(0) = 0.5$，正态近似给出一半的当期亏损概率）；$k$ 越大，亏损概率越低；
2. **保单规模 $n$ 对变异系数倒数 $\mu_S / \sigma_S$ 的放大作用**：当 $S = \sum_{i=1}^n X_i$ 由 $n$ 份独立同分布（均值 $\mu>0$、标准差 $\sigma>0$）保单构成时，$\mu_S = n\mu$ 而 $\sigma_S = \sqrt{n}\sigma$，于是
   $$
   (k - 1)\frac{\mu_S}{\sigma_S} = (k - 1)\frac{\mu}{\sigma}\sqrt{n}.
   $$
   即使安全附加率 $k - 1$ 很小（例如仅加价 $5\%$），只要客户规模 $n$ 扩大，括号内的值就会按 $\sqrt{n}$ 增大，使得亏损概率 $1 - \Phi_0\!\big((k-1)\frac{\mu}{\sigma}\sqrt{n}\big)$ 迅速趋向于 $0$！

### 结果汇总与检验

由 $S \stackrel{a}{\sim} N(\mu_S, \sigma_S^2)$ 标准化直接导出
$$
P\{S > k\mu_S\} \approx 1 - \Phi_0\!\left((k - 1)\frac{\mu_S}{\sigma_S}\right).
$$
在正态近似式中，当 $k \to 1^+$ 时概率趋于 $0.5$，当 $k \to +\infty$ 或 $\mu_S / \sigma_S \to +\infty$ 时亏损概率趋于 $0$，量纲分析（$\mu_S/\sigma_S$ 无量纲，$k-1$ 无量纲）完全自洽。
