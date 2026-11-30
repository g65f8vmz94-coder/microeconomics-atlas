# 单位圆周角衍生变量 X = sinθ 与 Y = cosθ 不相关但不独立的判定

## 题目与条件

来源：龙永红《概率论与数理统计》（第四版）§3.4 例 3.25（印刷页第 120—121 页，PDF 第 130—131 页）。

设随机变量 $\theta$ 服从区间 $[-\pi, \pi]$ 上的均匀分布，令
$$
X = \sin\theta, \qquad Y = \cos\theta.
$$
判断随机变量 $X$ 与 $Y$ 是否**不相关**，并判断它们是否**相互独立**。

---

## 完整解答

### 1. 先检查期望、方差与混合矩，判断 $X$ 与 $Y$ 是否不相关

由于 $\theta \sim U[-\pi, \pi]$，其密度函数为 $f_\theta(t) = \frac{1}{2\pi}$（$-\pi \le t \le \pi$），其余处为 $0$。

1. **计算各自一阶矩（数学期望）**：
   $$
   \begin{aligned}
   EX &= \frac{1}{2\pi} \int_{-\pi}^{\pi} \sin\theta \,\mathrm{d}\theta = \frac{1}{2\pi} \Big[-\cos\theta\Big]_{-\pi}^{\pi} = 0, \\
   EY &= \frac{1}{2\pi} \int_{-\pi}^{\pi} \cos\theta \,\mathrm{d}\theta = \frac{1}{2\pi} \Big[\sin\theta\Big]_{-\pi}^{\pi} = 0.
   \end{aligned}
   $$
2. **检验各自方差是否有限且严格为正**（确保相关系数 $\rho_{X, Y}$ 有定义！）：
   $$
   \begin{aligned}
   DX &= EX^2 - (EX)^2 = \frac{1}{2\pi} \int_{-\pi}^{\pi} \sin^2\theta \,\mathrm{d}\theta = \frac{1}{2\pi} \int_{-\pi}^{\pi} \frac{1 - \cos 2\theta}{2}\,\mathrm{d}\theta = \frac{1}{2}, \\
   DY &= EY^2 - (EY)^2 = \frac{1}{2\pi} \int_{-\pi}^{\pi} \cos^2\theta \,\mathrm{d}\theta = \frac{1}{2\pi} \int_{-\pi}^{\pi} \frac{1 + \cos 2\theta}{2}\,\mathrm{d}\theta = \frac{1}{2}.
   \end{aligned}
   $$
   可见 $DX = DY = \frac{1}{2} \in (0, +\infty)$，完全非退化。
3. **计算混合矩 $E(X Y)$ 与相关系数**：
   $$
   E(X Y) = \frac{1}{2\pi} \int_{-\pi}^{\pi} \sin\theta \cos\theta \,\mathrm{d}\theta = \frac{1}{4\pi} \int_{-\pi}^{\pi} \sin(2\theta)\,\mathrm{d}\theta = \frac{1}{4\pi}\left[-\frac{\cos 2\theta}{2}\right]_{-\pi}^{\pi} = 0.
   $$
   （也可直接由奇偶性看出：$\sin\theta\cos\theta$ 在对称区间 $[-\pi, \pi]$ 上是奇函数，积分必为 $0$。）

于是
$$
\operatorname{cov}(X, Y) = E(X Y) - EX \cdot EY = 0 - 0 \times 0 = 0, \qquad \rho_{X, Y} = \frac{0}{\sqrt{1/2}\sqrt{1/2}} = 0.
$$
所以 **$X$ 与 $Y$ 不相关**。

### 2. 用代数关系与显式事件概率严格证明 $X$ 与 $Y$ 并不独立

虽然 $\rho_{X, Y} = 0$，但由三角恒等式 $\sin^2\theta + \cos^2\theta \equiv 1$，$X$ 与 $Y$ 在每一个样本点处都严格受单位圆方程约束：
$$
X^2 + Y^2 = 1.
$$

用事件概率相乘是否相等（定理 3.1 / 独立性反证）进一步作无可辩驳的验证：
取正阈值 $\frac{\sqrt{2}}{2}$（即 $\cos\frac{\pi}{4} = \sin\frac{\pi}{4}$）。
- 单看 $X > \frac{\sqrt{2}}{2}$：等价于 $\theta \in \left(\frac{\pi}{4}, \frac{3\pi}{4}\right)$，区间长度为 $\frac{\pi}{2}$，概率为
  $$
  P\!\left\{X > \frac{\sqrt{2}}{2}\right\} = \frac{\pi / 2}{2\pi} = \frac{1}{4};
  $$
- 单看 $Y > \frac{\sqrt{2}}{2}$：等价于 $\theta \in \left(-\frac{\pi}{4}, \frac{\pi}{4}\right)$，区间长度为 $\frac{\pi}{2}$，概率为
  $$
  P\!\left\{Y > \frac{\sqrt{2}}{2}\right\} = \frac{\pi / 2}{2\pi} = \frac{1}{4}.
  $$
- 但若两者**同时发生**，则必有 $X^2 + Y^2 > \left(\frac{\sqrt{2}}{2}\right)^2 + \left(\frac{\sqrt{2}}{2}\right)^2 = 1$，这与 $X^2 + Y^2 = 1$ 矛盾（两角区间 $\left(\frac{\pi}{4}, \frac{3\pi}{4}\right)$ 与 $\left(-\frac{\pi}{4}, \frac{\pi}{4}\right)$ 交集为空），故
  $$
  P\!\left\{X > \frac{\sqrt{2}}{2}, \; Y > \frac{\sqrt{2}}{2}\right\} = 0 \neq \frac{1}{4} \times \frac{1}{4} = \frac{1}{16}.
  $$

（或者直观理解：一旦观测到 $X = x$，则 $Y$ 只可能取 $\pm\sqrt{1 - x^2}$ 两个点值，条件分布退化成至多两点分布，而绝不是 $[-1, 1]$ 上的无条件连续反正弦分布！）
因此 **$X$ 与 $Y$ 不独立**。

### 结果汇总与检验

- **$X$ 与 $Y$ 不相关**（$\operatorname{cov}(X, Y) = 0, \; \rho_{X, Y} = 0$）；
- **$X$ 与 $Y$ 不独立**（严格满足单位圆非线性关系 $X^2 + Y^2 = 1$）。

**几何直观检验**：点 $(X, Y)$ 均匀分布在以原点为圆心、半径为 $1$ 的单位圆周上。由于圆周关于 $x$ 轴和 $y$ 轴完全对称，四个象限内的点 $(+,-),(+,+),(-,+),(-,-)$ 对 $(X - 0)(Y - 0)$ 的正负贡献恰好两两抵消，导致最佳线性拟合直线斜率为 $0$（$\rho_{X,Y} = 0$）；但这并不意味着没有关系——恰恰相反，它们之间存在着精确的非线性圆弧依赖关系！
