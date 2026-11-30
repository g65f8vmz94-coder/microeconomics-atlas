# 计算正态分布的三阶与四阶中心矩及偏度与峰度

## 题目与条件

来源：龙永红《概率论与数理统计》（第四版）第 2 章习题二第 6 题（印刷页第 84 页，PDF 第 94 页；书末答案见印刷页第 276 页，PDF 第 286 页）。

设随机变量 $X \sim N(\mu, \sigma^2)$（$\mu \in \mathbb{R}, \; \sigma > 0$）。求三阶中心矩 $E[(X - \mu)^3]$、四阶中心矩 $E[(X - \mu)^4]$，进而求其偏度（skewness）
$$
s = E\!\left[\left(\frac{X - \mu}{\sigma}\right)^3\right]
$$
和峰度（kurtosis）
$$
k = E\!\left[\left(\frac{X - \mu}{\sigma}\right)^4\right].
$$

---

## 完整解答

### 思路分析（先标准化为 $Z \sim N(0, 1)$，再检验绝对收敛并用分部积分）

因为 $X \sim N(\mu, \sigma^2)$，根据定理 2.6 的推论 1，令标准化随机变量
$$
Z = \frac{X - \mu}{\sigma} \sim N(0, 1), \qquad \text{即 } X - \mu = \sigma Z,
$$
其中 $Z$ 的概率密度函数为标准正态密度 $\varphi_0(z) = \dfrac{1}{\sqrt{2\pi}} e^{-z^2 / 2}$。

由此可见：
- **偏度 $s = E(Z^3)$、峰度 $k = E(Z^4)$ 与 $\mu, \sigma$ 完全无关**（体现了标准化把位置参数 $\mu$ 与尺度参数 $\sigma$ 都消去后留下的纯粹分布形状特征）；
- 一旦算出 $E(Z^3)$ 与 $E(Z^4)$，中心矩直接由 $E[(X - \mu)^3] = \sigma^3 E(Z^3)$ 和 $E[(X - \mu)^4] = \sigma^4 E(Z^4)$ 立即得出。

### 分步求解

#### 第 1 步：检验标准正态各阶绝对矩收敛（确保中心矩及偏度峰度存在）
令 $n$ 为正整数（此处需 $n = 3, 4$），利用偶函数性质与代换 $t = z^2 / 2$（$\mathrm{d}t = z\,\mathrm{d}z \implies z\,\mathrm{d}z$ 配幂次）：
$$
\int_{-\infty}^{+\infty} |z|^3 \varphi_0(z)\,\mathrm{d}z = \frac{2}{\sqrt{2\pi}} \int_{0}^{+\infty} z^3 e^{-z^2/2}\,\mathrm{d}z = \frac{2}{\sqrt{2\pi}} \int_{0}^{+\infty} (2t) e^{-t}\,\mathrm{d}t = \frac{4}{\sqrt{2\pi}} < +\infty.
$$
同样地，当 $|z| \to +\infty$ 时 $e^{-z^2/2}$ 比任何多项式 $z^4$ 衰减得更快，故 $E(Z^3)$ 与 $E(Z^4)$ 对应的广义积分都绝对收敛（严格存在有限）。

#### 第 2 步：求三阶中心矩 $E[(X - \mu)^3]$ 与偏度 $s$
由标准化代换与期望表达式：
$$
s = E(Z^3) = \int_{-\infty}^{+\infty} z^3 \cdot \frac{1}{\sqrt{2\pi}} e^{-z^2/2}\,\mathrm{d}z.
$$
由于广义积分绝对收敛，积分区间 $(-\infty, +\infty)$ 关于原点对称，且被积函数 $z^3 \varphi_0(z)$ 是**奇函数**，因此积分为 $0$：
$$
s = E(Z^3) = 0.
$$
代回 $X - \mu = \sigma Z$，立得三阶中心矩：
$$
E\big[(X - \mu)^3\big] = \sigma^3 E(Z^3) = 0.
$$
（几何意义：正态分布关于 $\mu$ 严格左右对称，既不左偏也不右偏，故偏度恒为 $0$。）

#### 第 3 步：求四阶中心矩 $E[(X - \mu)^4]$ 与峰度 $k$
考察四阶标准矩 $k = E(Z^4)$：
$$
k = E(Z^4) = \int_{-\infty}^{+\infty} z^4 \cdot \frac{1}{\sqrt{2\pi}} e^{-z^2/2}\,\mathrm{d}z.
$$
使用一次**分部积分法**：把 $z^4 e^{-z^2/2}$ 拆成 $u = z^3$ 与 $\mathrm{d}v = z e^{-z^2/2}\,\mathrm{d}z = -\,\mathrm{d}\!\left(e^{-z^2/2}\right)$：
$$
\begin{aligned}
E(Z^4) &= \frac{1}{\sqrt{2\pi}} \int_{-\infty}^{+\infty} z^3 \cdot \left( z e^{-z^2/2} \right) \mathrm{d}z \\
       &= \frac{1}{\sqrt{2\pi}} \left[ -z^3 e^{-z^2/2} \right]_{-\infty}^{+\infty} + 3 \int_{-\infty}^{+\infty} z^2 \cdot \frac{1}{\sqrt{2\pi}} e^{-z^2/2}\,\mathrm{d}z.
\end{aligned}
$$
逐项计算右端两项：
- 第一项（边界极限）：由洛必达法则，$\lim_{z \to \pm\infty} z^3 e^{-z^2/2} = 0$，故边界项为 $0$；
- 第二项：积分 $\int_{-\infty}^{+\infty} z^2 \frac{1}{\sqrt{2\pi}} e^{-z^2/2}\,\mathrm{d}z$ 恰好是标准正态分布 $Z \sim N(0, 1)$ 的方差 $DZ = E(Z^2) = 1$！

于是：
$$
k = E(Z^4) = 0 + 3 E(Z^2) = 3 \times 1 = 3.
$$
代回 $X - \mu = \sigma Z$，立得四阶中心矩：
$$
E\big[(X - \mu)^4\big] = \sigma^4 E(Z^4) = 3\sigma^4.
$$

### 结果汇总与检验

- $E\big[(X - \mu)^3\big] = 0$；
- $E\big[(X - \mu)^4\big] = 3\sigma^4$；
- 偏度 $s = 0$；
- 峰度 $k = 3$。

**换元伽马积分与统计意义检验**：
1. **换元直算检验 $E(Z^4) = 3$**：令 $t = z^2/2$（仅算正半轴再乘 $2$），$\mathrm{d}z = \frac{\mathrm{d}t}{\sqrt{2t}}$，利用 $\int_0^{+\infty} t^{3/2} e^{-t}\,\mathrm{d}t = \Gamma\left(\frac{5}{2}\right) = \frac{3}{2}\cdot\frac{1}{2}\sqrt{\pi}$：
   $$
   E(Z^4) = \frac{2}{\sqrt{2\pi}} \int_{0}^{+\infty} (2t)^2 e^{-t} \frac{\mathrm{d}t}{\sqrt{2t}} = \frac{4}{\sqrt{\pi}} \Gamma\!\left(\frac{5}{2}\right) = \frac{4}{\sqrt{\pi}} \cdot \frac{3}{4}\sqrt{\pi} = 3,
   $$
   完全吻合。
2. **与正态高阶矩通用递推检验**：用相同分部积分法易知 $E(Z^{2m}) = (2m - 1)!!$（如 $m=1$ 得 $1$，$m=2$ 得 $1\times 3 = 3$，$m=3$ 得 $15$）；题目使用四阶标准矩定义峰度，故正态分布的峰度为 $3$。若用另一种常见记法“超额峰度” $k-3$，对应值为 $0$。
