# 两点分布参数 p 的大样本渐近置信区间推导

## 题目与条件

设总体 $X$ 服从参数为 $p$（$0 < p < 1$ 未知）的两点分布（$0-1$ 分布），$(X_1, \dots, X_n)$ 为其简单随机样本。试推导当样本容量 $n$ 充分大时参数 $p$ 的 $1-\alpha$ 近似置信区间（包括二次不等式解法与常用简化公式）。

## 完整解答

1. **构造大样本渐近枢轴量**：
   用样本比例 $\bar X$ 估计 $p$。当样本中既有 0 又有 1 时，它也是开参数空间 $0<p<1$ 中的最大似然估计。由伯努利模型， $EX = p$，$DX = p(1-p)$。基于 $\bar{X}$ 构造标准化统计量
   $$
   u = \frac{\bar{X} - EX}{\sqrt{DX/n}} = \frac{\bar{X} - p}{\sqrt{p(1-p)/n}}.
   $$
   根据中心极限定理（定理 3.11），当 $n$ 足够大时，$u$ 近似服从标准正态分布 $N(0,1)$。

2. **方法一：解关于 $p$ 的二次不等式（Wilson 近似区间）**：
   对给定的置信水平 $1-\alpha$，有
   $$
   P\left\{\left|\frac{\bar{X} - p}{\sqrt{p(1-p)/n}}\right| < u_{\alpha/2}\right\} \approx 1 - \alpha.
   $$
   两边平方并去分母，不等式 $\frac{(\bar{X}-p)^2}{p(1-p)/n} < u_{\alpha/2}^2$ 等价于
   $$
   n(\bar{X}-p)^2 < u_{\alpha/2}^2 p(1-p) \iff \left[n + u_{\alpha/2}^2\right]p^2 - \left[2n\bar{X} + u_{\alpha/2}^2\right]p + n\bar{X}^2 < 0.
   $$
   记 $a = n + u_{\alpha/2}^2 > 0$，$b = -2n\bar{X} - u_{\alpha/2}^2$，$c = n\bar{X}^2$，解出二次方程的两个实根
   $$
   p_1 = \frac{-b - \sqrt{b^2 - 4ac}}{2a}, \qquad p_2 = \frac{-b + \sqrt{b^2 - 4ac}}{2a}.
   $$
   于是 $(p_1, p_2)$ 即为 $p$ 的置信水平近似为 $1-\alpha$ 的置信区间。

3. **方法二：用 $\bar{X}$ 替换分母中的 $p$（常用简化近似区间）**：
   当观测到的成功和失败次数都足够多，可以使用简化公式。对固定 $0<p<1$，由大数定律 $\bar{X} \xrightarrow{P} p$，可以证明将分母中的 $p$ 替换为 $\bar{X}$ 后，统计量
   $$
   \frac{\bar{X} - p}{\sqrt{\bar{X}(1-\bar{X})/n}}
   $$
   仍然近似服从 $N(0,1)$ 分布。于是
   $$
   P\left\{\left|\frac{\bar{X} - p}{\sqrt{\bar{X}(1-\bar{X})/n}}\right| < u_{\alpha/2}\right\} \approx 1 - \alpha,
   $$
   不等式变形即得常用的简化渐近置信区间：
   $$
   \left(\bar{X} - u_{\alpha/2}\sqrt{\frac{\bar{X}(1-\bar{X})}{n}},\;\; \bar{X} + u_{\alpha/2}\sqrt{\frac{\bar{X}(1-\bar{X})}{n}}\right).
   $$

4. **检验**：
   Wilson 区间的端点落在 $[0,1]$ 内。全为失败时下界是 0，全为成功时上界是 1。此时简化公式给出零标准误，不能据此认为比例已经精确确定。两种方法都源于正态近似。

题目见龙永红《概率论与数理统计》第四版，印刷 176、177 页 / PDF 186、187 页。
