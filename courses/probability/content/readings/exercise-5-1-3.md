# 练习 5.1 第 3 题：正态均值三个线性估计的无偏性与有效性比较

## 题目与条件

设 $(X_1, X_2, X_3)$ 是取自总体 $N(\mu, 1)$ 的简单随机样本。考察 $\mu$ 的三个估计量：
$$
\hat{\mu}_1 = \frac{2}{3}X_1 - \frac{1}{3}X_2 + \frac{2}{3}X_3, \quad \hat{\mu}_2 = \frac{1}{3}X_1 + \frac{1}{3}X_2 + \frac{1}{3}X_3, \quad \hat{\mu}_3 = \frac{1}{2}X_1 + X_2 - \frac{1}{2}X_3.
$$
试证明它们都是 $\mu$ 的无偏估计量，并指出哪一个估计量最为有效。

## 完整解答

1. **证明三者均为 $\mu$ 的无偏估计量**：
   因为 $EX_1 = EX_2 = EX_3 = \mu$，由期望的线性性质分别计算：
   $$
   \begin{aligned}
   E\hat{\mu}_1 &= \left(\frac{2}{3} - \frac{1}{3} + \frac{2}{3}\right)\mu = 1\cdot\mu = \mu, \\
   E\hat{\mu}_2 &= \left(\frac{1}{3} + \frac{1}{3} + \frac{1}{3}\right)\mu = 1\cdot\mu = \mu, \\
   E\hat{\mu}_3 &= \left(\frac{1}{2} + 1 - \frac{1}{2}\right)\mu = 1\cdot\mu = \mu.
   \end{aligned}
   $$
   因此，$\hat{\mu}_1, \hat{\mu}_2, \hat{\mu}_3$ 均为 $\mu$ 的无偏估计量。

2. **计算各自的方差并比较有效性**：
   因为 $X_1, X_2, X_3$ 相互独立且 $DX_1 = DX_2 = DX_3 = 1$，所以
   $$
   \begin{aligned}
   D\hat{\mu}_1 &= \left(\frac{2}{3}\right)^2 + \left(-\frac{1}{3}\right)^2 + \left(\frac{2}{3}\right)^2 = \frac{4+1+4}{9} = 1, \\
   D\hat{\mu}_2 &= \left(\frac{1}{3}\right)^2 + \left(\frac{1}{3}\right)^2 + \left(\frac{1}{3}\right)^2 = \frac{3}{9} = \frac{1}{3}, \\
   D\hat{\mu}_3 &= \left(\frac{1}{2}\right)^2 + 1^2 + \left(-\frac{1}{2}\right)^2 = \frac{1}{4} + 1 + \frac{1}{4} = \frac{3}{2}.
   \end{aligned}
   $$
   比较方差大小：$D\hat{\mu}_2 = \frac{1}{3} < 1 = D\hat{\mu}_1 < \frac{3}{2} = D\hat{\mu}_3$。

3. **结论**：
   在题给三个估计量中，$\hat{\mu}_2=\bar X$ 的方差最小。

4. **检验**：
   由 Cauchy-Schwarz 不等式，对任意线性无偏估计 $\sum_{i=1}^3 c_i X_i$（$\sum c_i=1$），方差 $\sum c_i^2 \ge \frac{1}{3}\left(\sum c_i\right)^2 = \frac{1}{3}$，仅当 $c_1=c_2=c_3=\frac{1}{3}$ 时取等号，与 $\hat{\mu}_2$ 最优及教材 p.287 答案“$\hat{\mu}_2$ 最为有效”完全一致。

**来源与页码**　龙永红《概率论与数理统计》第四版，练习 5.1 第 3 题，印刷 163 页 / PDF 173 页。书后简答在印刷 287 页 / PDF 297 页。
