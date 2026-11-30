# 指数分布参数的枢轴量构造与置信区间

## 题目与条件

设总体 $X$ 的概率密度函数为
$$
f(x;\theta) = \begin{cases} \dfrac{1}{\theta}e^{-\frac{x}{\theta}}, & x > 0, \\[6pt] 0, & x \le 0, \end{cases}
$$
其中 $\theta > 0$ 为未知参数。$(X_1,\dots,X_n)$ 为取自总体 $X$ 的简单随机样本。试：
1. 证明 $\frac{2n\bar{X}}{\theta} \sim \chi^2(2n)$；
2. 求 $\theta$ 的置信水平为 $1-\alpha$（$0 < \alpha < 1$）的置信区间。

## 完整解答

1. **证明（1）枢轴量服从 $\chi^2(2n)$ 分布**：
   对每个 $i=1,\dots,n$，令 $Y_i = \frac{2}{\theta}X_i$。因 $X_i$ 的分布函数为 $F_X(x) = 1 - e^{-x/\theta}$（$x>0$），故当 $y > 0$ 时，
   $$
   F_{Y_i}(y) = P\left\{\frac{2}{\theta}X_i \le y\right\} = P\left\{X_i \le \frac{\theta y}{2}\right\} = 1 - e^{-y/2},
   $$
   其密度为 $f_{Y_i}(y) = \frac{1}{2}e^{-y/2}$（$y>0$），这正是自由度为 $2$ 的卡方分布 $\chi^2(2)$（即速率为 $1/2$、尺度为 2 的指数分布，参见教材练习 2.5 第 6 题）。
   由于 $X_1,\dots,X_n$ 相互独立，故 $Y_1,\dots,Y_n$ 相互独立且均服从 $\chi^2(2)$。由 $\chi^2$ 分布的可加性，有
   $$
   \sum_{i=1}^n \frac{2}{\theta}X_i \sim \chi^2(2n).
   $$
   又因 $\sum_{i=1}^n \frac{2}{\theta}X_i = \frac{2}{\theta}\sum_{i=1}^n X_i = \frac{2n\bar{X}}{\theta}$，故
   $$
   \frac{2n\bar{X}}{\theta} \sim \chi^2(2n).
   $$

2. **求解（2）$\theta$ 的 $1-\alpha$ 置信区间**：
   由例 5.8 知 $\bar{X}$ 是 $\theta$ 的最大似然估计。由（1）知 $u = \frac{2n\bar{X}}{\theta}$ 的分布只依赖已知样本容量 $n$（为 $\chi^2(2n)$），不含任何未知参数，因此可取作枢轴量。
   对给定的置信水平 $1-\alpha$，按等尾分配原则取上侧分位数 $\chi^2_{1-\alpha/2}(2n)$ 与 $\chi^2_{\alpha/2}(2n)$，使得
   $$
   P\left\{\chi^2_{1-\alpha/2}(2n) < \frac{2n\bar{X}}{\theta} < \chi^2_{\alpha/2}(2n)\right\} = 1 - \alpha.
   $$
   由于 $\theta > 0$ 且 $\bar{X} > 0$，对不等式取倒数并同乘 $2n\bar{X}$（注意不等号方向反转）：
   $$
   P\left\{\frac{2n\bar{X}}{\chi^2_{\alpha/2}(2n)} < \theta < \frac{2n\bar{X}}{\chi^2_{1-\alpha/2}(2n)}\right\} = 1 - \alpha.
   $$
   因此，$\theta$ 的 $1-\alpha$ 置信区间为
   $$
   \left(\frac{2n\bar{X}}{\chi^2_{\alpha/2}(2n)},\;\; \frac{2n\bar{X}}{\chi^2_{1-\alpha/2}(2n)}\right).
   $$

3. **检验**：
   因 $\chi^2_{\alpha/2}(2n) > \chi^2_{1-\alpha/2}(2n) > 0$（当 $0<\alpha<1$），故左端点 $\frac{2n\bar{X}}{\chi^2_{\alpha/2}(2n)}$ 严格小于右端点 $\frac{2n\bar{X}}{\chi^2_{1-\alpha/2}(2n)}$，且当 $n$ 增大时 $\chi^2_{\alpha/2}(2n)/(2n) \to 1$、$\chi^2_{1-\alpha/2}(2n)/(2n) \to 1$，区间两端都向 $\bar{X}$ 收缩，且保持上下限的次序。

题目见龙永红《概率论与数理统计》第四版，印刷 172 页 / PDF 182 页。
