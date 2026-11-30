# 正态总体样本方差作为总体方差的相合估计

## 题目与条件

设总体 $X \sim N(\mu,\sigma^2)$，其中 $\sigma^2>0$。$(X_1,\dots,X_n)$（$n \ge 2$）为其简单随机样本。试证明：修正样本方差 $S^2 = \frac{1}{n-1}\sum_{i=1}^n (X_i - \bar{X})^2$ 是 $\sigma^2$ 的相合估计量。

## 完整解答

1. **写出 $S^2$ 的期望与方差**：
   由例 5.2 及例 5.4 中对正态总体样本方差的结论（$\frac{(n-1)S^2}{\sigma^2} \sim \chi^2(n-1)$），已知
   $$
   ES^2 = \sigma^2, \qquad DS^2 = \frac{2\sigma^4}{n-1}.
   $$

2. **应用切比雪夫不等式**：
   对任意给定的 $\varepsilon > 0$，将切比雪夫不等式应用于随机变量 $S^2$：
   $$
   0 \le P\{|S^2 - \sigma^2| \ge \varepsilon\} = P\{|S^2 - ES^2| \ge \varepsilon\} \le \frac{DS^2}{\varepsilon^2} = \frac{2\sigma^4}{\varepsilon^2(n-1)}.
   $$

3. **取极限得出相合性**：
   当 $n \to \infty$ 时，右端 $\frac{2\sigma^4}{\varepsilon^2(n-1)} \to 0$，由夹逼准则得
   $$
   \lim_{n\to\infty} P\{|S^2 - \sigma^2| \ge \varepsilon\} = 0.
   $$
   根据弱相合估计量的定义，$S^2$ 是 $\sigma^2$ 的相合估计量。

4. **检验**：
   利用连续映射定理（见 `ch4-4`），由 $S^2 \xrightarrow{P} \sigma^2$ 且函数 $g(u)=\sqrt{u}$ 在 $(0,+\infty)$ 上连续，还可以进一步推出样本标准差 $S$ 是总体标准差 $\sigma$ 的相合估计量。

**来源与页码**　龙永红《概率论与数理统计》第四版，例 5.6，印刷 162—163 页 / PDF 172—173 页。
