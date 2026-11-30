# 上侧分位数与中间区间的概率

## 题目与条件

来源：龙永红《概率论与数理统计》（第四版）§4.3 练习 4.3 第 1 题（印刷页第 151 页，PDF 第 161 页；所引公式见印刷页第 144 页，PDF 第 154 页）。

验证分布函数上侧分位数有关的两个概率等式（式 (4.10) 与式 (4.11)）：
$$
\text{(4.10)}\;\; P\{X \le F_{1-\alpha}\} = \alpha, \qquad \text{(4.11)}\;\; P\{F_{1-\alpha/2} < X \le F_{\alpha/2}\} = 1 - \alpha,
$$
其中 $0 < \alpha < 1$。按教材定义，所涉及的分位点满足 $P(X>F_\beta)=\beta$。连续分布函数能取到所需的每个概率值；严格单调时分位点还唯一。以下证明只用所选分位点满足该等式。

## 完整解答

### 1. 回顾上侧分位数定义与等价累积关系

依据定义 4.4（式 (4.6)—(4.7)）：对于任意给定水平 $\beta \in (0, 1)$，连续型随机变量 $X$（分布函数为 $F(x)$）的水平 $\beta$ 上侧分位数 $F_\beta$ 满足
$$
P\{X > F_\beta\} = \beta.
$$
由于事件 $\{X \le F_\beta\}$ 与 $\{X > F_\beta\}$ 互为对立事件（补事件），立即得其分布函数值公式（式 (4.7)）：
$$
F(F_\beta) = P\{X \le F_\beta\} = 1 - P\{X > F_\beta\} = 1 - \beta.
$$

### 2. 验证式 (4.10)：$P\{X \le F_{1-\alpha}\} = \alpha$

在等式 $F(F_\beta) = 1 - \beta$ 中，取新水平参数 $\beta = 1 - \alpha$（注意因为 $0 < \alpha < 1$，故 $0 < 1 - \alpha < 1$，完全属于上侧分位数水平参数的合法范围）：
$$
P\{X \le F_{1 - \alpha}\} = F(F_{1 - \alpha}) = 1 - (1 - \alpha) = \alpha.
$$
式 (4.10) 证毕。

（几何意义直观：$F_{1-\alpha}$ 意味着在它**右侧**有高达 $1 - \alpha$ 的面积，从而在它**左侧**恰好只剩下 $1 - (1 - \alpha) = \alpha$ 的下尾面积。）

### 3. 验证式 (4.11)：$P\{F_{1-\alpha/2} < X \le F_{\alpha/2}\} = 1 - \alpha$

由于 $0 < \alpha < 1$，故 $0 < \frac{\alpha}{2} < \frac{1}{2} < 1 - \frac{\alpha}{2} < 1$。
1. 首先说明区间有序性 $F_{1 - \alpha/2} < F_{\alpha/2}$：
   由式 (4.7)，左端点处的分布函数值为
   $$
   F(F_{1 - \alpha/2}) = 1 - \left(1 - \frac{\alpha}{2}\right) = \frac{\alpha}{2},
   $$
   而右端点处的分布函数值为
   $$
   F(F_{\alpha/2}) = 1 - \frac{\alpha}{2}.
   $$
   由于 $\frac{\alpha}{2} < 1 - \frac{\alpha}{2}$（因 $\alpha < 1$）且分布函数 $F(x)$ 单调不减，必有严格大小关系 $F_{1 - \alpha/2} < F_{\alpha/2}$。
2. 再由分布函数区间概率公式 $P\{a < X \le b\} = F(b) - F(a)$：
   $$
   \begin{aligned}
   P\{F_{1 - \alpha/2} < X \le F_{\alpha/2}\}
   &= F(F_{\alpha/2}) - F(F_{1 - \alpha/2}) \\
   &= \left(1 - \frac{\alpha}{2}\right) - \frac{\alpha}{2} \\
   &= 1 - \alpha.
   \end{aligned}
   $$
式 (4.11) 证毕。

### 结果汇总与检验

在连续分布函数 $F(x)$ 满足 $P\{X > F_\beta\} = \beta$ 的条件（$0 < \alpha < 1$）下：
- 令 $\beta = 1 - \alpha$ 直接得 (4.10) $P\{X \le F_{1-\alpha}\} = \alpha$；
- 利用半开区间概率与 $F(F_{\alpha/2}) = 1 - \frac{\alpha}{2}, \; F(F_{1-\alpha/2}) = \frac{\alpha}{2}$ 做差即得 (4.11) $P\{F_{1-\alpha/2} < X \le F_{\alpha/2}\} = 1 - \alpha$。

**用于方差区间。** 式 (4.11) 同样适用于不对称的卡方分布。若有来自正态总体的独立同分布样本，$n\ge2$，$S^2$ 用 $n-1$ 作分母，则自由度 $\nu=n-1$。用两个等尾分位数反解 $\sigma^2$ 得
$$
\left[\frac{(n-1)S^2}{\chi^2_{\alpha/2}(\nu)},\
      \frac{(n-1)S^2}{\chi^2_{1-\alpha/2}(\nu)}\right].
$$
较大的卡方分位数出现在左端点的分母。
