# 导出一般正态分布 N(μ, σ²) 的数学期望与方差

## 题目与条件

来源：龙永红《概率论与数理统计》（第四版）§2.4 练习 2.4 第 6 题（印刷页第 77 页，PDF 第 87 页；对应正文式 (2.74)—(2.76)，印刷页第 72 页，PDF 第 82 页）。

已知服从一般正态分布 $N(\mu, \sigma^2)$（$\mu \in \mathbb{R}, \; \sigma > 0$）的连续型随机变量 $X$ 的概率密度函数为（教材式 (2.74)）：
$$
\varphi(x) = \frac{1}{\sqrt{2\pi}\sigma} e^{-\frac{(x - \mu)^2}{2\sigma^2}}, \qquad -\infty < x < +\infty.
$$
并可运用泊松积分结果 $\int_{-\infty}^{+\infty} e^{-t^2}\,\mathrm{d}t = \sqrt{\pi}$（教材式 (2.75)）。试严格导出正态分布 $N(\mu, \sigma^2)$ 的数学期望 $EX$ 与方差 $DX$。

---

## 完整解答

### 0. 前置核实：先通过变量替换验证密度积分为 1（即 $N(0,1)$ 规范性）

先做中心化与尺度代换：令 $u = \frac{x - \mu}{\sigma}$，即 $x = \mu + \sigma u$，$\mathrm{d}x = \sigma\,\mathrm{d}u$（因 $\sigma > 0$，积分上下限仍为 $(-\infty, +\infty)$）。再顺便验证总积分为 $1$（其中再代换 $t = u/\sqrt{2}$ 利用泊松积分 (2.75)）：
$$
\int_{-\infty}^{+\infty} \varphi(x)\,\mathrm{d}x = \frac{1}{\sqrt{2\pi}} \int_{-\infty}^{+\infty} e^{-u^2 / 2}\,\mathrm{d}u = \frac{\sqrt{2}}{\sqrt{2\pi}} \int_{-\infty}^{+\infty} e^{-t^2}\,\mathrm{d}t = \frac{1}{\sqrt{\pi}} \cdot \sqrt{\pi} = 1.
$$
沿用上述代换，令 $Z=(X-\mu)/\sigma$，则 $X=\mu+\sigma Z$，且 $Z$ 的密度为 $\varphi_0(u)=e^{-u^2/2}/\sqrt{2\pi}$。下面直接从积分求出两个矩。

### 1. 导出数学期望 $EX = \mu$

#### 第 1 步：验证期望存在（绝对可积性）
作代换 $u = \frac{x - \mu}{\sigma}$ 并利用三角不等式 $| \mu + \sigma u | \le |\mu| + \sigma |u|$：
$$
\begin{aligned}
\int_{-\infty}^{+\infty} |x| \varphi(x)\,\mathrm{d}x
&= \int_{-\infty}^{+\infty} |\mu + \sigma u| \frac{1}{\sqrt{2\pi}} e^{-u^2 / 2}\,\mathrm{d}u \\
&\le |\mu| \int_{-\infty}^{+\infty} \frac{1}{\sqrt{2\pi}} e^{-u^2/2}\,\mathrm{d}u + \sigma \cdot 2 \int_{0}^{+\infty} u \cdot \frac{1}{\sqrt{2\pi}} e^{-u^2/2}\,\mathrm{d}u \\
&= |\mu| \cdot 1 + \frac{2\sigma}{\sqrt{2\pi}} \left[ -e^{-u^2/2} \right]_{0}^{+\infty} \\
&= |\mu| + \sqrt{\frac{2}{\pi}}\sigma < +\infty.
\end{aligned}
$$
由此确保广义积分绝对收敛，$EX$ 严格存在。

#### 第 2 步：计算期望积分
同样作代换 $u = \frac{x - \mu}{\sigma}$（$x = \mu + \sigma u$，$\mathrm{d}x = \sigma\,\mathrm{d}u$）：
$$
\begin{aligned}
EX &= \int_{-\infty}^{+\infty} x \cdot \frac{1}{\sqrt{2\pi}\sigma} e^{-\frac{(x-\mu)^2}{2\sigma^2}}\,\mathrm{d}x \\
   &= \int_{-\infty}^{+\infty} (\mu + \sigma u) \frac{1}{\sqrt{2\pi}} e^{-u^2/2}\,\mathrm{d}u \\
   &= \mu \int_{-\infty}^{+\infty} \frac{1}{\sqrt{2\pi}} e^{-u^2/2}\,\mathrm{d}u + \frac{\sigma}{\sqrt{2\pi}} \int_{-\infty}^{+\infty} u e^{-u^2/2}\,\mathrm{d}u.
\end{aligned}
$$
观察两个积分（由于前一步已证明两者各自绝对收敛）：
- 第一个积分就是标准正态密度总积分，等于 $1$；
- 第二个被积函数 $u e^{-u^2/2}$ 是对称区间 $(-\infty, +\infty)$ 上的**奇函数**，且积分绝对收敛，故其积分为 $0$！

因此：
$$
EX = \mu \cdot 1 + \frac{\sigma}{\sqrt{2\pi}} \cdot 0 = \mu.
$$

### 2. 导出方差 $DX = \sigma^2$

将已算出的 $EX = \mu$ 代入方差定义式 $DX = \int_{-\infty}^{+\infty} (x - \mu)^2 \varphi(x)\,\mathrm{d}x$，并同样作变量替换 $u = \frac{x - \mu}{\sigma}$（$x - \mu = \sigma u$，$\mathrm{d}x = \sigma\,\mathrm{d}u$）：
$$
\begin{aligned}
DX &= \int_{-\infty}^{+\infty} (x - \mu)^2 \frac{1}{\sqrt{2\pi}\sigma} e^{-\frac{(x-\mu)^2}{2\sigma^2}}\,\mathrm{d}x \\
   &= \frac{\sigma^2}{\sqrt{2\pi}} \int_{-\infty}^{+\infty} u^2 e^{-u^2/2}\,\mathrm{d}u.
\end{aligned}
$$
对积分 $\int_{-\infty}^{+\infty} u^2 e^{-u^2/2}\,\mathrm{d}u$ 使用分部积分法：令 $A(u) = u$，而 $\mathrm{d}B(u) = u e^{-u^2/2}\,\mathrm{d}u = -\,\mathrm{d}\!\left(e^{-u^2/2}\right)$（即凑微分），于是：
$$
\begin{aligned}
\int_{-\infty}^{+\infty} u^2 e^{-u^2/2}\,\mathrm{d}u
&= \int_{-\infty}^{+\infty} u \cdot \big(u e^{-u^2/2}\big)\,\mathrm{d}u \\
&= \left[ -u e^{-u^2/2} \right]_{-\infty}^{+\infty} + \int_{-\infty}^{+\infty} e^{-u^2/2}\,\mathrm{d}u.
\end{aligned}
$$
由洛必达法则可知当 $u \to \pm\infty$ 时 $u e^{-u^2/2} \to 0$，故边界项为 $0$；而余下的积分 $\int_{-\infty}^{+\infty} e^{-u^2/2}\,\mathrm{d}u = \sqrt{2\pi}$。代入前式即得：
$$
DX = \frac{\sigma^2}{\sqrt{2\pi}} \cdot \sqrt{2\pi} = \sigma^2.
$$

### 结果汇总与性质关联检验

- 对任意正态分布 $N(\mu, \sigma^2)$（$\sigma > 0$）：
  $$
  EX = \mu, \qquad DX = \sigma^2.
  $$

**两条路径交叉检验**：
1. **由标准正态分布倒推**：若令 $\mu = 0, \sigma = 1$，上述积分立即证明对标准正态变量 $Z \sim N(0, 1)$ 有 $EZ = 0$、$DZ = 1$；再利用关系 $X = \mu + \sigma Z$ 和期望方差线性性质，也能同样得 $EX = \mu + \sigma EZ = \mu$、$DX = \sigma^2 DZ = \sigma^2$。
2. **几何意义核对**：正态密度 $\varphi(x)$ 关于直线 $x = \mu$ 对称，中心位置正是期望 $\mu$；$\sigma$ 决定曲线拐点 $\mu \pm \sigma$ 距中心的横向跨度，从而方差 $\sigma^2$ 精确刻画了钟形曲线的展宽分散程度。
