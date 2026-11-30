# 练习 5.1 第 2 题：0-1 分布中平方概率的无偏估计

## 题目与条件

设总体 $X$ 服从参数为 $p$（$0\le p\le1$，两个端点也满足下述恒等式）的 $0-1$ 分布，$(X_1,\dots,X_n)$（$n \ge 2$）是取自 $X$ 的简单随机样本。试证明：
$$
\widehat{p^2} = \bar{X}^2 - \frac{S^2}{n}
$$
是 $p^2$ 的无偏估计。

## 完整解答

1. **写出总体特征与样本统计量的期望**：
   总体 $X \sim B(1, p)$，故其数学期望与方差分别为
   $$
   EX = p, \qquad DX = p(1-p).
   $$
   由样本均值与修正样本方差的性质，有
   $$
   E\bar{X} = EX = p, \qquad D\bar{X} = \frac{DX}{n} = \frac{p(1-p)}{n}, \qquad ES^2 = DX = p(1-p).
   $$

2. **计算 $\bar{X}^2$ 的期望并消去偏差**：
   利用关系式 $E(\bar{X}^2) = D\bar{X} + (E\bar{X})^2$，得
   $$
   E(\bar{X}^2) = \frac{p(1-p)}{n} + p^2.
   $$
   再代入 $E\left(\frac{S^2}{n}\right) = \frac{ES^2}{n} = \frac{p(1-p)}{n}$，于是
   $$
   \begin{aligned}
   E\left(\bar{X}^2 - \frac{S^2}{n}\right) &= E(\bar{X}^2) - \frac{1}{n}ES^2 \\
   &= \left[\frac{p(1-p)}{n} + p^2\right] - \frac{p(1-p)}{n} \\
   &= p^2.
   \end{aligned}
   $$
   因此，$\widehat{p^2} = \bar{X}^2 - \frac{S^2}{n}$ 是 $p^2$ 的无偏估计量。

3. **检验**：
   事实上，对于任意存在二阶矩的总体，若 $EX=\mu$、$DX=\sigma^2$，都有 $E\left(\bar{X}^2 - \frac{S^2}{n}\right) = \mu^2$；此处 $0-1$ 分布只是 $\mu=p$ 的特例，结果恒成立。

**来源与页码**　龙永红《概率论与数理统计》第四版，练习 5.1 第 2 题，印刷 163 页 / PDF 173 页。
