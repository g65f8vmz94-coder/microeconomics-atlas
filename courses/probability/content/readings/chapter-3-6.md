# 均匀随机速率下指数混合模型的联合、边缘、条件密度与条件期望（及 P{Y ≤ X}）

## 题目与条件

来源：龙永红《概率论与数理统计》（第四版）第 3 章 习题三 第 6 题（印刷页第 134 页，PDF 第 144 页；书末答案见印刷页第 283—284 页，PDF 第 293—294 页）。

设随机变量 $X$ 服从区间 $[1, 2]$ 上的均匀分布；在给定 $X = x$ 的条件下，随机变量 $Y$ 服从参数为 $X$（即速率 $\lambda = x$）的指数分布（其条件密度为 $f_{Y \mid X}(y \mid x) = x e^{-x y}, \; y \ge 0$）。依次求：
1. $(X, Y)$ 的联合概率密度函数 $f(x, y)$；
2. $Y$ 的边缘概率密度函数 $f_Y(y)$；
3. 已知 $Y = y$ 时 $X$ 的条件概率密度函数 $f_{X \mid Y}(x \mid y)$；
4. 在 $Y = 1$ 条件下 $X$ 的条件数学期望 $E[X \mid Y = 1]$；
5. 概率 $P\{Y \le X\}$。

---

## 完整解答

### (1) 求 $(X, Y)$ 的联合概率密度函数 $f(x, y)$

因为 $X \sim U[1, 2]$，其边缘密度函数为
$$
f_X(x) = \begin{cases}
1, & 1 \le x \le 2, \\
0, & \text{其他}.
\end{cases}
$$
对任意 $x \in [1, 2]$，给定 $X = x$ 时 $Y \sim e(x)$，条件密度为
$$
f_{Y \mid X}(y \mid x) = \begin{cases}
x e^{-x y}, & y \ge 0, \\
0, & y < 0.
\end{cases}
$$
由连续型密度乘法公式（式 (3.33)：$f(x, y) = f_X(x) f_{Y \mid X}(y \mid x)$），得联合概率密度函数为：
$$
f(x, y) = \begin{cases}
x e^{-x y}, & 1 \le x \le 2, \; y \ge 0, \\
0, & \text{其他}.
\end{cases}
$$

---

### (2) 求 $Y$ 的边缘概率密度函数 $f_Y(y)$

- 当 $y < 0$ 时，$f(x, y) \equiv 0 \implies f_Y(y) = 0$；
- 当 $y \ge 0$ 时，固定 $y$ 对 $x \in [1, 2]$ 积分（使用分部积分法，注意对 $y = 0$ 单独与分母化简极限均得 $\int_1^2 x\,\mathrm{d}x = \frac{3}{2}$）：
  - 若 $y > 0$：
    $$
    \begin{aligned}
    f_Y(y) &= \int_{1}^{2} x e^{-x y}\,\mathrm{d}x \\
           &= \left[ x \left(-\frac{1}{y} e^{-x y}\right) \right]_{1}^{2} + \frac{1}{y} \int_{1}^{2} e^{-x y}\,\mathrm{d}x \\
           &= \frac{e^{-y} - 2 e^{-2 y}}{y} + \left[ -\frac{1}{y^2} e^{-x y} \right]_{1}^{2} \\
           &= \frac{e^{-y} - 2 e^{-2 y}}{y} + \frac{e^{-y} - e^{-2 y}}{y^2} \\
           &= \frac{y(e^{-y} - 2e^{-2y}) + e^{-y} - e^{-2y}}{y^2};
    \end{aligned}
    $$
  - 若 $y = 0$：$f_Y(0) = \int_1^2 x\,\mathrm{d}x = \frac{3}{2}$（恰等于上面公式 $y \to 0^+$ 时的极限；教材印刷页第 283 页分母遗漏 $y^2$ 属排版印刷错漏，详见文末核对说明！）。

故 $Y$ 的边缘概率密度函数为：
$$
f_Y(y) = \begin{cases}
\dfrac{y(e^{-y} - 2e^{-2y}) + e^{-y} - e^{-2y}}{y^2}, & y > 0, \\
\dfrac{3}{2}, & y = 0, \\
0, & y < 0.
\end{cases}
$$
（归一化验证：换序积分 $\int_0^{+\infty} \left(\int_1^2 x e^{-xy}\,\mathrm{d}x\right)\mathrm{d}y = \int_1^2 \left(\int_0^{+\infty} x e^{-xy}\,\mathrm{d}y\right)\mathrm{d}x = \int_1^2 1\,\mathrm{d}x = 1$；也可验证原函数 $-\frac{e^{-y}-e^{-2y}}{y}$ 在 $[0^+, +\infty)$ 处求导得 $f_Y(y)$，且 $\lim_{y\to 0^+}\frac{e^{-y}-e^{-2y}}{y} = 1$，故积分精确等于 $1$！）

---

### (3) 求已知 $Y = y$（$y > 0$）时 $X$ 的条件密度函数 $f_{X \mid Y}(x \mid y)$

由连续型条件密度定义（贝叶斯密度公式）$f_{X \mid Y}(x \mid y) = \dfrac{f(x, y)}{f_Y(y)}$，对任意 $y > 0$：
$$
f_{X \mid Y}(x \mid y) = \begin{cases}
\dfrac{y^2 \, x e^{-x y}}{y(e^{-y} - 2e^{-2y}) + e^{-y} - e^{-2y}}, & 1 \le x \le 2, \\
0, & \text{其他}.
\end{cases}
$$
（在 $y=0$ 处，如选取由联合密度连续延伸的版本，$f_Y(0)=3/2$，则 $f_{X\mid Y}(x\mid0)=2x/3$，$1\le x\le2$。对于 $y>0$，若 $1 \le x \le 2$，分式值等于 $\dfrac{x e^{-x y}}{f_Y(y)}$。）

---

### (4) 求 $Y = 1$ 时 $X$ 的条件数学期望 $E[X \mid Y = 1]$

先代入 $y = 1$ 求分母 $f_Y(1)$ 的精确值：
$$
f_Y(1) = (e^{-1} - 2e^{-2}) + (e^{-1} - e^{-2}) = 2e^{-1} - 3e^{-2}.
$$
再计算分子积分 $\int_1^2 x^2 e^{-x}\,\mathrm{d}x$（两次分部积分，用原函数 $-\left(x^2 + 2x + 2\right)e^{-x}$）：
$$
\begin{aligned}
\int_{1}^{2} x^2 e^{-x}\,\mathrm{d}x
&= \Big[ -(x^2 + 2x + 2) e^{-x} \Big]_{1}^{2} \\
&= (1 + 2 + 2)e^{-1} - (4 + 4 + 2)e^{-2} \\
&= 5 e^{-1} - 10 e^{-2}.
\end{aligned}
$$
因此：
$$
\begin{aligned}
E[X \mid Y = 1] &= \int_{1}^{2} x \, f_{X \mid Y}(x \mid 1)\,\mathrm{d}x \\
                &= \frac{\int_1^2 x^2 e^{-x}\,\mathrm{d}x}{f_Y(1)} \\
                &= \frac{5 e^{-1} - 10 e^{-2}}{2 e^{-1} - 3 e^{-2}} = \frac{5 e - 10}{2 e - 3}.
\end{aligned}
$$
代入 $e \approx 2.7182818$（或 $e^{-1} \approx 0.367879, \; e^{-2} \approx 0.135335$）：
$$
E[X \mid Y = 1] = \frac{5(2.7182818) - 10}{2(2.7182818) - 3} = \frac{3.591409}{2.436564} \approx 1.4740 \quad (\text{教材取三位小数 } 1.474).
$$

---

### (5) 求概率 $P\{Y \le X\}$

直接在支撑区域 $1 \le x \le 2, \; y \ge 0$ 上求事件 $\{Y \le X\}$ 的二重积分（先积 $y$ 从 $0$ 到 $x$，再积 $x$ 从 $1$ 到 $2$）：
$$
\begin{aligned}
P\{Y \le X\} &= \int_{1}^{2} \mathrm{d}x \int_{0}^{x} x e^{-x y}\,\mathrm{d}y \\
             &= \int_{1}^{2} \Big[ -e^{-x y} \Big]_{y=0}^{y=x}\,\mathrm{d}x \\
             &= \int_{1}^{2} \left(1 - e^{-x^2}\right)\mathrm{d}x \\
             &= 1 - \int_{1}^{2} e^{-x^2}\,\mathrm{d}x.
\end{aligned}
$$

**用标准正态分布函数 $\Phi_0(\cdot)$ 精确表示与数值计算**：
注意 $e^{-x^2}$ 没有初等原函数，但做代换 $t = \sqrt{2}\,x$（即 $\mathrm{d}x = \frac{\mathrm{d}t}{\sqrt{2}}$）即可立刻化为标准正态积分：
$$
\begin{aligned}
\int_{1}^{2} e^{-x^2}\,\mathrm{d}x
&= \frac{1}{\sqrt{2}} \int_{\sqrt{2}}^{2\sqrt{2}} e^{-t^2/2}\,\mathrm{d}t \\
&= \sqrt{\pi} \int_{\sqrt{2}}^{2\sqrt{2}} \frac{1}{\sqrt{2\pi}} e^{-t^2/2}\,\mathrm{d}t \\
&= \sqrt{\pi} \Big[\Phi_0(2\sqrt{2}) - \Phi_0(\sqrt{2})\Big].
\end{aligned}
$$
查精确标准正态值（$\sqrt{2} \approx 1.4142, \; 2\sqrt{2} \approx 2.8284, \; \sqrt{\pi} \approx 1.77245$）：
- $\Phi_0(2\sqrt{2}) \approx 0.997661$，$\Phi_0(\sqrt{2}) \approx 0.921350$；
- 于是 $\int_1^2 e^{-x^2}\,\mathrm{d}x \approx 1.77245 \times (0.997661 - 0.921350) \approx 0.13526$；
- 从而精确概率为
  $$
  P\{Y \le X\} = 1 - \int_{1}^{2} e^{-x^2}\,\mathrm{d}x \approx 1 - 0.13526 = 0.8647.
  $$
（注：用复合辛普森公式验证 $\int_1^2 e^{-x^2}\mathrm{d}x \approx 0.135257$，得 $0.86474$。）

---

### 结果汇总与检验（附教材第 283—284 页印刷勘误说明）

1. $f(x, y) = x e^{-xy}$（$1 \le x \le 2, \; y \ge 0$），其他为 $0$；
2. $f_Y(y) = \dfrac{y(e^{-y}-2e^{-2y}) + e^{-y}-e^{-2y}}{y^2}$（$y > 0$），$f_Y(0)=\frac{3}{2}$，$f_Y(y)=0$（$y<0$）；
3. $f_{X \mid Y}(x \mid y) = \dfrac{y^2 x e^{-xy}}{y(e^{-y}-2e^{-2y}) + e^{-y}-e^{-2y}}$（$1 \le x \le 2, \; y > 0$），其他为 $0$；
4. $E[X \mid Y = 1] = \dfrac{5e - 10}{2e - 3} \approx 1.474$；
5. $P\{Y \le X\} = 1 - \sqrt{\pi}\big[\Phi_0(2\sqrt{2}) - \Phi_0(\sqrt{2})\big] \approx 0.8647$。

**【教材印刷页第 283—284 页参考答案核对与勘误】**：
1. **第 (2)、(3) 问的因子。** 令 $g(y)=(y+1)e^{-y}-(2y+1)e^{-2y}$。第 283 页将边缘密度写为 $g(y)$；由联合密度对 $x$ 积分应得 $g(y)/y^2$。当 $y\to0^+$，$g(y)\to0$，正确边缘的右极限为 $3/2$。两式各自在正半轴上都恰好积分为 $1$，仅靠归一化不能分辨。第 284 页相应的条件密度分子应为 $y^2xe^{-xy}$，分母为 $g(y)$。第 (4) 问取 $y=1$，这个因子等于 $1$。
2. **第 (5) 问的数值。** 第 284 页列 $0.8655$。按题意积分 $1-\int_1^2 e^{-x^2}\,\mathrm dx$ 得 $0.864742742\ldots$，保留四位小数为 $0.8647$。
