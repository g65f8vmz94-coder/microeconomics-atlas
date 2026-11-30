# 正态边缘能否推出二元正态分布？含 $1+\sin x\sin y$ 的反例

## 题目与条件

来源：龙永红《概率论与数理统计》（第四版）§3.1 练习 3.1 第 11 题（印刷页第 95 页，PDF 第 105 页；正文提示见第 94 页旁注，PDF 第 104 页）。

如果已知两个一维边缘分布分别为正态分布 $X \sim N(\mu_1, \sigma_1^2)$，$Y \sim N(\mu_2, \sigma_2^2)$，那么二维随机向量 $(X, Y)$ **一定服从二元正态分布吗？** 并详细分析下面的具体例子：
设 $(X, Y)$ 的联合概率密度函数为
$$
f(x, y) = \frac{1}{2\pi} e^{-\frac{x^2 + y^2}{2}} (1 + \sin x \sin y), \qquad -\infty < x, y < +\infty.
$$

---

## 完整解答

### 总结论先行

**不一定！** 仅知道 $X$ 和 $Y$ 各自是一维正态分布，**不能推出** $(X, Y)$ 服从二元正态分布。下面通过逐项剖析题目所给的经典非高斯反例 $f(x, y)$，来严格证明“联合合法 $\to$ 两边缘均为正态 $\to$ 但联合绝非二元正态”。

### 对例题 $f(x, y) = \dfrac{1}{2\pi} e^{-\frac{x^2 + y^2}{2}} (1 + \sin x \sin y)$ 的三步分析

#### 第 1 步：验证 $f(x, y)$ 是一个合法的二维概率密度函数
检验密度函数的两条基本性质：
1. **非负性**：因为对一切实数 $x, y$ 都有 $|\sin x| \le 1$、$|\sin y| \le 1$，所以 $-1 \le \sin x \sin y \le 1$，从而 $1 + \sin x \sin y \ge 0$；又因子 $\frac{1}{2\pi} e^{-\frac{x^2+y^2}{2}} > 0$，故对一切 $(x, y) \in \mathbb{R}^2$ 均有：
   $$
   f(x, y) \ge 0.
   $$
2. **规范性（全平面二重积分为 $1$）**：
   先求关于 $y$（或 $x$）的定积分时拆成两项（这两项均被 $\frac{1}{2\pi} e^{-(x^2+y^2)/2}$ 绝对控制收敛，允许直接拆积分与用 Fubini 定理）：
   $$
   \int_{-\infty}^{+\infty} \int_{-\infty}^{+\infty} f(x, y)\,\mathrm{d}x\,\mathrm{d}y = \left(\int_{-\infty}^{+\infty} \frac{1}{\sqrt{2\pi}} e^{-\frac{x^2}{2}}\,\mathrm{d}x\right)\left(\int_{-\infty}^{+\infty} \frac{1}{\sqrt{2\pi}} e^{-\frac{y^2}{2}}\,\mathrm{d}y\right) + \frac{1}{2\pi}\left(\int_{-\infty}^{+\infty} \sin x \, e^{-\frac{x^2}{2}}\,\mathrm{d}x\right)\left(\int_{-\infty}^{+\infty} \sin y \, e^{-\frac{y^2}{2}}\,\mathrm{d}y\right).
   $$
   前一部分就是两个标准正态密度积分的乘积 $1 \times 1 = 1$；而后一部分中，被积函数 $\sin t \, e^{-t^2/2}$ 是 $(-\infty, +\infty)$ 上绝对可积的**奇函数**（因 $|\sin t \, e^{-t^2/2}| \le e^{-t^2/2}$），因此其积分为 $0$：
   $$
   \int_{-\infty}^{+\infty} \sin t \, e^{-\frac{t^2}{2}}\,\mathrm{d}t = 0.
   $$
   故全平面二重积分等于 $1 + 0 = 1$。这证实 $f(x, y)$ 确实是某个二维连续型随机向量 $(X, Y)$ 的合法联合概率密度函数。

#### 第 2 步：求 $X$ 和 $Y$ 的边缘概率密度（证明两者都是标准正态分布 $N(0, 1)$）
对固定 $x \in \mathbb{R}$，利用上述奇函数积分归零性质计算 $f_X(x)$：
$$
\begin{aligned}
f_X(x) &= \int_{-\infty}^{+\infty} \frac{1}{2\pi} e^{-\frac{x^2 + y^2}{2}} (1 + \sin x \sin y)\,\mathrm{d}y \\
       &= \frac{1}{\sqrt{2\pi}} e^{-\frac{x^2}{2}} \int_{-\infty}^{+\infty} \frac{1}{\sqrt{2\pi}} e^{-\frac{y^2}{2}}\,\mathrm{d}y + \frac{1}{\sqrt{2\pi}} e^{-\frac{x^2}{2}} \sin x \int_{-\infty}^{+\infty} \frac{1}{\sqrt{2\pi}} \sin y \, e^{-\frac{y^2}{2}}\,\mathrm{d}y \\
       &= \frac{1}{\sqrt{2\pi}} e^{-\frac{x^2}{2}} \cdot 1 + \frac{1}{\sqrt{2\pi}} e^{-\frac{x^2}{2}} \sin x \cdot 0 \\
       &= \frac{1}{\sqrt{2\pi}} e^{-\frac{x^2}{2}}, \qquad -\infty < x < +\infty.
\end{aligned}
$$
即 $X \sim N(0, 1)$。由于 $f(x, y)$ 关于 $x, y$ 完全对称，同理算得：
$$
f_Y(y) = \frac{1}{\sqrt{2\pi}} e^{-\frac{y^2}{2}}, \qquad -\infty < y < +\infty,
$$
即 $Y \sim N(0, 1)$。

#### 第 3 步：证明 $(X, Y)$ 绝不是二元正态分布
题给密度是连续函数，在 $(\pi/2,-\pi/2)$ 取值为零。任意非退化二元正态模型的标准密度也连续，且处处为正。取上述点，两密度之差严格为正；由连续性，在足够小的邻域内差仍为正。因而这两种密度给该邻域的概率不同。退化联合正态分布集中在一条直线上，而题给分布具有二维密度，直线的概率为零。

### 结果汇总与拓展检验

- **结论**：$X \sim N(\mu_1, \sigma_1^2)$、$Y \sim N(\mu_2, \sigma_2^2)$ **不能**推出 $(X, Y)$ 服从二元正态分布；例题中 $f(x, y)$ 的两个边缘分布均严格为标准正态分布 $N(0, 1)$，但 $(X, Y)$ 在点 $(\pi/2, -\pi/2)$ 处密度值为 $0$，故不是二元正态分布。

**相关性核对。** 两个边缘都是标准正态，均值为零。记标准正态密度为 $\phi$。利用 $\phi'(x)=-x\phi(x)$ 分部积分，得到
$$
\int_{\mathbb R} x\sin x\,\phi(x)\,\mathrm dx
=\int_{\mathbb R}\cos x\,\phi(x)\,\mathrm dx=e^{-1/2}.
$$
最后一个等式来自标准正态的特征函数。因此本例 $\operatorname{Cov}(X,Y)=e^{-1}$，两个变量并不独立。
