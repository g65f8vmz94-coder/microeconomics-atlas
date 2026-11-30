# 由连续型密度函数求参数 $a$、分布函数与区间概率

## 题目与条件

来源：龙永红《概率论与数理统计》（第四版）§2.1 练习 2.1 第 12 题（印刷页第 50 页，PDF 第 60 页；书末答案见印刷页第 273 页，PDF 第 283 页）。

已知连续型随机变量 $X$ 的密度函数分别为：

1. $f(x) = a e^{-|x|}$，$x \in (-\infty, +\infty)$；
2. $f(x) = \begin{cases} x, & 0 \le x < 1, \\ 2 - x, & 1 \le x < a, \\ 0, & \text{其他}. \end{cases}$

对每种情形，分别求参数 $a$、分布函数 $F(x)$，以及以下三个概率：
$$
P\left\{ -1 < X \le \frac{\sqrt{2}}{2} \right\}, \qquad P\left\{ \frac{\sqrt{2}}{2} \le X \le \sqrt{2} \right\}, \qquad P\{X > 1\}.
$$

---

## 完整解答

### 解题通法

对于连续型随机变量，密度函数 $f(x)$ 必须满足非负性 $f(x) \ge 0$ 与规范性 $\int_{-\infty}^{+\infty} f(x)\,\mathrm{d}x = 1$，先据此确定待定参数 $a$；再按定义积分 $F(x) = \int_{-\infty}^{x} f(t)\,\mathrm{d}t$ 分段求得分布函数 $F(x)$；最后利用 $P\{c < X \le d\} = P\{c \le X \le d\} = F(d) - F(c)$ 和 $P\{X > 1\} = 1 - F(1)$（连续型单点概率为 $0$，边界含不含等号结果一致）计算各概率。

---

### (1) 双指数形式 $f(x) = a e^{-|x|}$

#### 1. 求参数 $a$
由于 $f(x) = a e^{-|x|}$ 是偶函数（当 $x < 0$ 时 $|x| = -x$，即 $f(x) = a e^x$；当 $x \ge 0$ 时 $|x| = x$，即 $f(x) = a e^{-x}$），由规范性及非负性（要求 $a > 0$）：
$$
\begin{aligned}
1 &= \int_{-\infty}^{+\infty} a e^{-|x|}\,\mathrm{d}x \\
  &= 2 a \int_{0}^{+\infty} e^{-x}\,\mathrm{d}x \\
  &= 2 a \left[ -e^{-x} \right]_{0}^{+\infty} \\
  &= 2 a (0 - (-1)) = 2a.
\end{aligned}
$$
解得 $a = \dfrac{1}{2}$。

#### 2. 求分布函数 $F(x)$
以分界点 $x = 0$ 分两段积分：
- 当 $x < 0$ 时，积分区间内 $|t| = -t$：
  $$
  F(x) = \int_{-\infty}^{x} \frac{1}{2} e^{t}\,\mathrm{d}t = \left[ \frac{1}{2} e^{t} \right]_{-\infty}^{x} = \frac{1}{2} e^{x}.
  $$
- 当 $x \ge 0$ 时，把积分区间拆成 $(-\infty, 0]$ 和 $[0, x]$ 两段：
  $$
  \begin{aligned}
  F(x) &= \int_{-\infty}^{0} \frac{1}{2} e^{t}\,\mathrm{d}t + \int_{0}^{x} \frac{1}{2} e^{-t}\,\mathrm{d}t \\
       &= \frac{1}{2} + \left[ -\frac{1}{2} e^{-t} \right]_{0}^{x} \\
       &= \frac{1}{2} + \frac{1}{2}(1 - e^{-x}) = 1 - \frac{1}{2} e^{-x}.
  \end{aligned}
  $$
综合写出分布函数：
$$
F(x) = \begin{cases}
\dfrac{1}{2} e^{x}, & x < 0, \\
1 - \dfrac{1}{2} e^{-x}, & x \ge 0.
\end{cases}
$$

#### 3. 计算三个概率
- 计算 $P\left\{ -1 < X \le \dfrac{\sqrt{2}}{2} \right\}$（注意 $-1 < 0$ 用第一段，$\frac{\sqrt{2}}{2} > 0$ 用第二段）：
  $$
  \begin{aligned}
  P\left\{ -1 < X \le \frac{\sqrt{2}}{2} \right\}
  &= F\left(\frac{\sqrt{2}}{2}\right) - F(-1) \\
  &= \left(1 - \frac{1}{2} e^{-\sqrt{2}/2}\right) - \frac{1}{2} e^{-1} \\
  &= 1 - \frac{1}{2}\left( e^{-\sqrt{2}/2} + e^{-1} \right).
  \end{aligned}
  $$
- 计算 $P\left\{ \dfrac{\sqrt{2}}{2} \le X \le \sqrt{2} \right\}$（两数均大于 $0$，均代入第二段）：
  $$
  \begin{aligned}
  P\left\{ \frac{\sqrt{2}}{2} \le X \le \sqrt{2} \right\}
  &= F(\sqrt{2}) - F\left(\frac{\sqrt{2}}{2}\right) \\
  &= \left(1 - \frac{1}{2} e^{-\sqrt{2}}\right) - \left(1 - \frac{1}{2} e^{-\sqrt{2}/2}\right) \\
  &= \frac{1}{2}\left( e^{-\sqrt{2}/2} - e^{-\sqrt{2}} \right).
  \end{aligned}
  $$
- 计算 $P\{X > 1\}$：
  $$
  \begin{aligned}
  P\{X > 1\} &= 1 - F(1) \\
             &= 1 - \left(1 - \frac{1}{2} e^{-1}\right) \\
             &= \frac{1}{2} e^{-1}.
  \end{aligned}
  $$

---

### (2) 分段三角形密度函数

#### 1. 求参数 $a$
由第二段区间 $1 \le x < a$ 非空及左侧 $[0, 1)$ 面积仅有 $\frac{1}{2} < 1$ 可知必有 $a > 1$；同时为保证 $1 \le x < a$ 上非负性 $2 - x \ge 0$，还需 $a \le 2$。根据规范性 $\int_{-\infty}^{+\infty} f(x)\,\mathrm{d}x = 1$：
$$
\begin{aligned}
1 &= \int_{0}^{1} x\,\mathrm{d}x + \int_{1}^{a} (2 - x)\,\mathrm{d}x \\
  &= \left[ \frac{x^2}{2} \right]_{0}^{1} + \left[ 2x - \frac{x^2}{2} \right]_{1}^{a} \\
  &= \frac{1}{2} + \left( 2a - \frac{a^2}{2} - \left(2 - \frac{1}{2}\right) \right) \\
  &= 2a - \frac{a^2}{2} - 1.
\end{aligned}
$$
整理得一元二次方程：
$$
\begin{aligned}
\frac{a^2}{2} - 2a + 2 &= 0, \\
a^2 - 4a + 4 &= 0, \\
(a - 2)^2 &= 0.
\end{aligned}
$$
解得唯一解 $a = 2$（且恰好满足 $1 < a \le 2$，$f(x)$ 在 $[0, 2]$ 上形成一个关于 $x = 1$ 对称、高为 $1$ 的等腰三角形）。

#### 2. 求分布函数 $F(x)$
把区间分成 $x < 0$、$0 \le x < 1$、$1 \le x < 2$、$x \ge 2$ 四段逐段积分：
- 当 $x < 0$ 时，$F(x) = 0$。
- 当 $0 \le x < 1$ 时：
  $$
  F(x) = \int_{0}^{x} t\,\mathrm{d}t = \frac{1}{2} x^2.
  $$
- 当 $1 \le x < 2$ 时：
  $$
  \begin{aligned}
  F(x) &= \int_{0}^{1} t\,\mathrm{d}t + \int_{1}^{x} (2 - t)\,\mathrm{d}t \\
       &= \frac{1}{2} + \left[ 2t - \frac{t^2}{2} \right]_{1}^{x} \\
       &= \frac{1}{2} + \left(2x - \frac{x^2}{2} - \frac{3}{2}\right) \\
       &= 2x - \frac{1}{2} x^2 - 1.
  \end{aligned}
  $$
- 当 $x \ge 2$ 时，积分覆盖全部支集 $[0, 2]$，故 $F(x) = 1$。

综合写出分布函数：
$$
F(x) = \begin{cases}
0, & x < 0, \\
\dfrac{1}{2} x^2, & 0 \le x < 1, \\
2x - \dfrac{1}{2} x^2 - 1, & 1 \le x < 2, \\
1, & x \ge 2.
\end{cases}
$$

#### 3. 计算三个概率
注意定位每个点属于哪一段：$-1 < 0$，$0 < \frac{\sqrt{2}}{2} \approx 0.707 < 1$，$1 < \sqrt{2} \approx 1.414 < 2$：

- 计算 $P\left\{ -1 < X \le \dfrac{\sqrt{2}}{2} \right\}$：
  $$
  \begin{aligned}
  P\left\{ -1 < X \le \frac{\sqrt{2}}{2} \right\}
  &= F\left(\frac{\sqrt{2}}{2}\right) - F(-1) \\
  &= \frac{1}{2}\left(\frac{\sqrt{2}}{2}\right)^2 - 0 \\
  &= \frac{1}{2} \cdot \frac{1}{2} = \frac{1}{4}.
  \end{aligned}
  $$
- 计算 $P\left\{ \dfrac{\sqrt{2}}{2} \le X \le \sqrt{2} \right\}$：
  $$
  \begin{aligned}
  P\left\{ \frac{\sqrt{2}}{2} \le X \le \sqrt{2} \right\}
  &= F(\sqrt{2}) - F\left(\frac{\sqrt{2}}{2}\right) \\
  &= \left( 2\sqrt{2} - \frac{1}{2}(\sqrt{2})^2 - 1 \right) - \frac{1}{4} \\
  &= (2\sqrt{2} - 2) - \frac{1}{4} \\
  &= 2\sqrt{2} - \frac{9}{4}.
  \end{aligned}
  $$
- 计算 $P\{X > 1\}$：
  $$
  \begin{aligned}
  P\{X > 1\} &= 1 - F(1) \\
             &= 1 - \left(2\cdot 1 - \frac{1}{2}\cdot 1^2 - 1\right) \\
             &= 1 - \frac{1}{2} = \frac{1}{2}.
  \end{aligned}
  $$

### 结果汇总与检验

- **(1)** $a = \dfrac{1}{2}$；$F(x) = \begin{cases} \frac{1}{2}e^x, & x < 0, \\ 1 - \frac{1}{2}e^{-x}, & x \ge 0; \end{cases}$
  三个概率依次为：$1 - \dfrac{1}{2}\left(e^{-\sqrt{2}/2} + e^{-1}\right)$、$\dfrac{1}{2}\left(e^{-\sqrt{2}/2} - e^{-\sqrt{2}}\right)$、$\dfrac{1}{2}e^{-1}$。
- **(2)** $a = 2$；$F(x) = \begin{cases} 0, & x < 0, \\ \frac{1}{2}x^2, & 0 \le x < 1, \\ 2x - \frac{1}{2}x^2 - 1, & 1 \le x < 2, \\ 1, & x \ge 2; \end{cases}$
  三个概率依次为：$\dfrac{1}{4}$、$2\sqrt{2} - \dfrac{9}{4}$、$\dfrac{1}{2}$。

**检验**：
- 对 (1)：在 $x = 0$ 处两段均得 $F(0) = \frac{1}{2}$，连续；由于 $f(x)$ 关于 $0$ 对称，$P\{X > 1\} = P\{X < -1\} = F(-1) = \frac{1}{2}e^{-1}$，吻合！
- 对 (2)：在 $x = 1$ 处两段均得 $F(1) = \frac{1}{2}$，在 $x = 2$ 处均得 $1$，分布函数全程连续；$f(x)$ 是底为 $2$、高为 $1$ 的对称三角形，总面积 $\frac{1}{2}\times 2\times 1 = 1$，中线 $x=1$ 右侧面积恰好为 $\frac{1}{2}$，与 $P\{X > 1\} = \frac{1}{2}$ 完全吻合（注：印刷页第 50 页正文中第三个概率是 $P\{X > 1\}$，部分 OCR 工具易误识为 $P\{|X| > 1\}$，已核对教材原页图与书末答案确认）。
