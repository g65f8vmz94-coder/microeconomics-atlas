# 由指数分布概率密度推导分布函数、数学期望与方差

## 题目与条件

来源：龙永红《概率论与数理统计》（第四版）§2.4 练习 2.4 第 3 题（印刷页第 77 页，PDF 第 87 页；对应正文式 (2.69)—(2.72)，印刷页第 71 页，PDF 第 81 页）。

已知服从参数为 $\lambda$（$\lambda > 0$）的指数分布随机变量 $X$ 的概率密度函数为（教材式 (2.69)）：
$$
f(x) = \begin{cases}
\lambda e^{-\lambda x}, & x \ge 0, \\
0, & x < 0.
\end{cases}
$$
从密度函数 $f(x)$ 出发，完整导出 $X$ 的分布函数 $F(x)$、数学期望 $EX$ 和方差 $DX$。

---

## 完整解答

### 0. 前置核对：密度函数规范性

由 $\lambda > 0$，$f(x) \ge 0$ 处处成立，且
$$
\int_{-\infty}^{+\infty} f(x)\,\mathrm{d}x = \int_{0}^{+\infty} \lambda e^{-\lambda x}\,\mathrm{d}x = \left[ -e^{-\lambda x} \right]_{0}^{+\infty} = 0 - (-1) = 1.
$$

### 1. 导出分布函数 $F(x)$（教材式 (2.70)）

根据连续型随机变量分布函数的积分定义 $F(x) = \int_{-\infty}^{x} f(t)\,\mathrm{d}t$，按分界点 $x = 0$ 分两段求解：
- **当 $x < 0$ 时**：在积分区间 $(-\infty, x]$ 内恒有 $f(t) = 0$，故
  $$
  F(x) = \int_{-\infty}^{x} 0\,\mathrm{d}t = 0.
  $$
- **当 $x \ge 0$ 时**：将积分区间拆为 $(-\infty, 0)$ 与 $[0, x]$，第一段积分为 $0$，于是
  $$
  F(x) = \int_{0}^{x} \lambda e^{-\lambda t}\,\mathrm{d}t = \left[ -e^{-\lambda t} \right]_{0}^{x} = 1 - e^{-\lambda x}.
  $$

综上，$X$ 的分布函数为：
$$
F(x) = \begin{cases}
1 - e^{-\lambda x}, & x \ge 0, \\
0, & x < 0.
\end{cases}
$$

### 2. 导出数学期望 $EX$（教材式 (2.71)）

由期望定义，且注意到 $x \ge 0$ 时 $|x| f(x) = x f(x)$（从而只要算出收敛即可确保绝对收敛）：
$$
EX = \int_{-\infty}^{+\infty} x f(x)\,\mathrm{d}x = \int_{0}^{+\infty} x \lambda e^{-\lambda x}\,\mathrm{d}x.
$$
采用分部积分法：令 $u = x$，$\mathrm{d}v = \lambda e^{-\lambda x}\,\mathrm{d}x = -\,\mathrm{d}(e^{-\lambda x})$，则 $\mathrm{d}u = \mathrm{d}x$，$v = -e^{-\lambda x}$。注意到由洛必达法则（因 $\lambda > 0$），$\lim_{x \to +\infty} x e^{-\lambda x} = \lim_{x \to +\infty} \frac{x}{e^{\lambda x}} = \lim_{x \to +\infty} \frac{1}{\lambda e^{\lambda x}} = 0$：
$$
\begin{aligned}
EX &= \left[ -x e^{-\lambda x} \right]_{0}^{+\infty} + \int_{0}^{+\infty} e^{-\lambda x}\,\mathrm{d}x \\
   &= (0 - 0) + \left[ -\frac{1}{\lambda} e^{-\lambda x} \right]_{0}^{+\infty} \\
   &= 0 - \left(-\frac{1}{\lambda}\right) \\
   &= \frac{1}{\lambda}.
\end{aligned}
$$

### 3. 导出方差 $DX$（教材式 (2.72)）

先用分部积分法计算二阶原点矩 $EX^2 = \int_{0}^{+\infty} x^2 \lambda e^{-\lambda x}\,\mathrm{d}x$。令 $u = x^2$，$v = -e^{-\lambda x}$（由洛必达法则同样有 $\lim_{x \to +\infty} x^2 e^{-\lambda x} = 0$）：
$$
\begin{aligned}
EX^2 &= \left[ -x^2 e^{-\lambda x} \right]_{0}^{+\infty} + \int_{0}^{+\infty} 2x e^{-\lambda x}\,\mathrm{d}x \\
     &= 0 + \frac{2}{\lambda} \int_{0}^{+\infty} x \lambda e^{-\lambda x}\,\mathrm{d}x \\
     &= \frac{2}{\lambda} EX \\
     &= \frac{2}{\lambda} \cdot \frac{1}{\lambda} = \frac{2}{\lambda^2}.
\end{aligned}
$$
（中间巧用上一步求得的 $EX = \frac{1}{\lambda}$ 直接避免第二次从头分部积分！）

再代入方差简化公式 $DX = EX^2 - (EX)^2$：
$$
DX = \frac{2}{\lambda^2} - \left(\frac{1}{\lambda}\right)^2 = \frac{2}{\lambda^2} - \frac{1}{\lambda^2} = \frac{1}{\lambda^2}.
$$

### 结果汇总与检验

- 分布函数：$F(x) = \begin{cases} 1 - e^{-\lambda x}, & x \ge 0, \\ 0, & x < 0; \end{cases}$
- 数学期望：$EX = \dfrac{1}{\lambda}$；
- 方差：$DX = \dfrac{1}{\lambda^2}$（标准差 $\sigma = \sqrt{DX} = \dfrac{1}{\lambda} = EX$）。

**量纲与特例检验**：
- 若 $X$ 的单位是小时（h），速率参数 $\lambda$（每小时平均发生次数）的单位是 $\text{h}^{-1}$，于是 $EX = \frac{1}{\lambda}$ 单位为 $\text{h}$，$DX = \frac{1}{\lambda^2}$ 单位为 $\text{h}^2$，完全自洽；
- 指数分布具有一个醒目标志：**均值与标准差严格相等**（变异系数恒等于 $1$），并且与 §2.2 练习 2.2 第 2(2) 题取 $\lambda = \frac{1}{2}$ 算出 $EX = 2$ 完全吻合。
