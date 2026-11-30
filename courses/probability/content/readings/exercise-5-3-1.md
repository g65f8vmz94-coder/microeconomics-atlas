# 练习 5.3 第 1 题：均匀分布参数置信区间的构造

## 题目与条件

设总体 $X$ 服从 $[0, \theta]$ 上的均匀分布，其中 $\theta > 0$ 为未知参数，$(X_1, \dots, X_n)$ 是取自总体 $X$ 的简单随机样本。试利用枢轴量 $\frac{X_{(n)}}{\theta}$ 导出 $\theta$ 的 $1-\alpha$（$0 < \alpha < 1$）置信区间，其中 $X_{(n)} = \max\{X_1, \dots, X_n\}$。

## 完整解答

1. **求枢轴量 $U = \frac{X_{(n)}}{\theta}$ 的分布函数**：
   先求 $X_{(n)}$ 的分布函数。对任意 $x \in (0, \theta)$，因为 $X_1,\dots,X_n \stackrel{\text{i.i.d.}}{\sim} U[0,\theta]$，所以
   $$
   F_{X_{(n)}}(x) = P\{X_{(n)} \le x\} = \prod_{i=1}^n P\{X_i \le x\} = \left(\frac{x}{\theta}\right)^n.
   $$
   现在令 $U = \frac{X_{(n)}}{\theta}$，则对任意 $u \in (0, 1)$，
   $$
   F_U(u) = P\{U \le u\} = P\{X_{(n)} \le \theta u\} = \left(\frac{\theta u}{\theta}\right)^n = u^n.
   $$
   可见 $U$ 的分布完全已知且不含未知参数 $\theta$，确实是一个枢轴量。

2. **用样本最大值选定区间的左端**。
   因为 $U=X_{(n)}/\theta$ 几乎必然落在 $(0,1)$，取 1 为其右端点，再确定下分位点 $c$。由 $P\{U\le c\}=c^n=\alpha$ 得 $c=\alpha^{1/n}$，于是
   $$
   P\{\alpha^{1/n}<X_{(n)}/\theta<1\}=1-\alpha.
   $$

3. **不等式变形得到置信区间**：
   由于 $\theta > 0$ 且 $X_{(n)} > 0$（概率为 $1$），由 $\sqrt[n]{\alpha} < \frac{X_{(n)}}{\theta} < 1$ 取倒数并同乘 $X_{(n)}$，得
   $$
   X_{(n)} < \theta < \frac{X_{(n)}}{\sqrt[n]{\alpha}}.
   $$
   因此，$\theta$ 的 $1-\alpha$ 置信区间为
   $$
   \left(X_{(n)},\;\; \frac{X_{(n)}}{\sqrt[n]{\alpha}}\right).
   $$

4. **检验**：
   必然有 $X_{(n)} \le \theta$（样本最大值不可能超过均匀分布右端点 $\theta$），所以左端点恰好卡在 $X_{(n)}$；当 $n$ 增大时 $\sqrt[n]{\alpha} \to 1$，右端点也向 $X_{(n)}$ 收缩，且与教材 p.287 答案 $\left(X_{(n)}, \frac{X_{(n)}}{\sqrt[n]{\alpha}}\right)$ 完全一致。

题目见龙永红《概率论与数理统计》第四版，印刷 178 页 / PDF 188 页。书后简答在印刷 287 页 / PDF 297 页。
