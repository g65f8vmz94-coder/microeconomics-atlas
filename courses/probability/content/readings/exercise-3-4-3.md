# 线性变换和差正态向量下的协方差 cov(X, Y) 与 cov(X1, X2)

## 题目与条件

来源：龙永红《概率论与数理统计》（第四版）§3.4 练习 3.4 第 3 题（印刷页第 125 页，PDF 第 135 页；所引题目见 §3.3 练习 3.3 第 5 题，印刷页第 115 页，PDF 第 125 页；书末答案见印刷页第 280 页，PDF 第 290 页）。

回顾练习 3.3 第 5 题：已知 $(X, Y)$ 为二维随机向量，记 $X_1 = X + Y, \; X_2 = X - Y$，$(X_1, X_2)$ 的联合概率密度函数为
$$
\varphi(x_1, x_2) = \frac{1}{2\sqrt{3}\,\pi} \exp\!\left\{ -\frac{1}{2} \left[ \frac{(x_1 - 4)^2}{3} + (x_2 - 2)^2 \right] \right\}, \qquad (x_1, x_2) \in \mathbb{R}^2.
$$
求 $\operatorname{cov}(X, Y)$ 和 $\operatorname{cov}(X_1, X_2)$。

---

## 完整解答

### 1. 识别 $(X_1, X_2)$ 的联合结构并求出 $\operatorname{cov}(X_1, X_2)$

观察 $\varphi(x_1, x_2)$ 的代数结构，可将常数项分解为 $2\sqrt{3}\,\pi = \sqrt{2\pi \cdot 3} \cdot \sqrt{2\pi \cdot 1}$，把联合密度拆成两个一维正态密度乘积：
$$
\varphi(x_1, x_2) = \left[ \frac{1}{\sqrt{2\pi}\cdot\sqrt{3}} e^{-\frac{(x_1 - 4)^2}{2 \times 3}} \right] \cdot \left[ \frac{1}{\sqrt{2\pi}\cdot 1} e^{-\frac{(x_2 - 2)^2}{2 \times 1}} \right] = \varphi_1(x_1) \varphi_2(x_2).
$$
因此 **$X_1$ 与 $X_2$ 相互独立**，且 $X_1 \sim N(4, 3)$（方差 $D X_1 = 3$）、$X_2 \sim N(2, 1)$（方差 $D X_2 = 1$）。

由独立变量协方差为零（定理 3.5(6)），立即得：
$$
\operatorname{cov}(X_1, X_2) = 0.
$$

### 2. 利用线性关系与协方差双线性性质求 $\operatorname{cov}(X, Y)$

由 $X_1 = X + Y$ 与 $X_2 = X - Y$ 反解出 $X$ 和 $Y$：
$$
X = \frac{X_1 + X_2}{2}, \qquad Y = \frac{X_1 - X_2}{2}.
$$
直接代入协方差双线性展开（定理 3.5 性质 (1)—(5)）：
$$
\begin{aligned}
\operatorname{cov}(X, Y) &= \operatorname{cov}\!\left(\frac{X_1 + X_2}{2}, \;\; \frac{X_1 - X_2}{2}\right) \\
                         &= \frac{1}{4}\Big[ \operatorname{cov}(X_1, X_1) - \operatorname{cov}(X_1, X_2) + \operatorname{cov}(X_2, X_1) - \operatorname{cov}(X_2, X_2) \Big] \\
                         &= \frac{1}{4}\big[ D X_1 - 0 + 0 - D X_2 \big] \\
                         &= \frac{3 - 1}{4} = \frac{1}{2}.
\end{aligned}
$$

（注意符号顺序：$X_1$ 对应和、方差较大为 $3$，$X_2$ 对应差、方差较小为 $1$；交叉项 $\operatorname{cov}(X_1, X_2) = \operatorname{cov}(X_2, X_1) = 0$ 抵消，$DX_1 - DX_2 = 3 - 1 = +2$，故除以 $4$ 得正的 $\frac{1}{2}$！）

### 结果汇总与检验

$$
\operatorname{cov}(X, Y) = \frac{1}{2}, \qquad \operatorname{cov}(X_1, X_2) = 0.
$$
与教材印刷页第 280 页参考答案完全一致。

**反代方差公式双重验证**：
1. 已知练习 3.3 第 5 题已求得 $X \sim N(3, 1)$（$DX = 1$）与 $Y \sim N(1, 1)$（$DY = 1$）；
2. 将 $\operatorname{cov}(X, Y) = \frac{1}{2}$ 反代回 $X_1 = X + Y$ 与 $X_2 = X - Y$ 的方差计算：
   - $D X_1 = D(X + Y) = DX + DY + 2\operatorname{cov}(X, Y) = 1 + 1 + 2\cdot\frac{1}{2} = 3$；
   - $D X_2 = D(X - Y) = DX + DY - 2\operatorname{cov}(X, Y) = 1 + 1 - 2\cdot\frac{1}{2} = 1$；
   恰与已知 $(X_1, X_2)$ 的两个方差 $3, 1$ 完全吻合，并可直接读出 $X$ 与 $Y$ 的相关系数为 $\rho_{X, Y} = \frac{1/2}{\sqrt{1}\sqrt{1}} = \frac{1}{2}$！
