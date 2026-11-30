# 第一象限与斜区域 x > y > 0 上两组指数联合密度的常数及边缘分布

## 题目与条件

来源：龙永红《概率论与数理统计》（第四版）§3.1 练习 3.1 第 5 题（印刷页第 94 页，PDF 第 104 页；书末答案见印刷页第 277 页，PDF 第 287 页）。

设二维随机向量 $(X_1, Y_1)$ 及 $(X_2, Y_2)$ 的联合概率密度函数 $f(x, y)$ 及 $g(x, y)$ 分别为：
$$
f(x, y) = \begin{cases}
k_1 e^{-3x - 4y}, & x > 0, \; y > 0, \\
0, & \text{其他};
\end{cases}
\qquad
g(x, y) = \begin{cases}
k_2 e^{-3x - 4y}, & x > y > 0, \\
0, & \text{其他}.
\end{cases}
$$
1. 求待定常数 $k_1$ 与 $k_2$；
2. 分别求 $(X_1, Y_1)$ 与 $(X_2, Y_2)$ 的边缘概率密度函数 $f_{X_1}(x), f_{Y_1}(y)$ 与 $g_{X_2}(x), g_{Y_2}(y)$。

---

## 完整解答

### 对比提醒：看清支撑区域 $x > 0, y > 0$ 与 $x > y > 0$ 的积分界限差异

两个联合密度的表达式完全一样，都由 $e^{-3x} \cdot e^{-4y}$ 乘以常系数构成，但**支撑区域（非零区域）不同**：
- $f(x, y)$ 的非零区域是整个第一象限 $(0, +\infty) \times (0, +\infty)$，变量 $x, y$ 互相没有约束，二重积分直接拆成两个单积分的乘积；
- $g(x, y)$ 的非零区域仅是直线 $y = x$ **右下方**的八分之一无限角形区域 $x > y > 0$（注意**不是 $0 < x < y$**，务必看清不等号方向：$x$ 始终比 $y$ 大！）。算边缘密度时：
  - 固定 $x > 0$ 对 $y$ 积分，由 $0 < y < x$ 决定 $y$ 只能从 $0$ 积到 $x$；
  - 固定 $y > 0$ 对 $x$ 积分，由 $x > y$ 决定 $x$ 必须从 $y$ 积到 $+\infty$！

---

### (1) 求解第一组密度 $f(x, y)$ 的常数 $k_1$ 及边缘密度

1. **由规范性求常数 $k_1$**：
   $$
   \begin{aligned}
   1 &= \int_{-\infty}^{+\infty}\int_{-\infty}^{+\infty} f(x, y)\,\mathrm{d}x\,\mathrm{d}y \\
     &= \int_{0}^{+\infty} \int_{0}^{+\infty} k_1 e^{-3x - 4y}\,\mathrm{d}x\,\mathrm{d}y \\
     &= k_1 \left(\int_{0}^{+\infty} e^{-3x}\,\mathrm{d}x\right)\left(\int_{0}^{+\infty} e^{-4y}\,\mathrm{d}y\right) \\
     &= k_1 \cdot \frac{1}{3} \cdot \frac{1}{4} = \frac{k_1}{12}.
   \end{aligned}
   $$
   解得 $k_1 = 12$（正值满足 $f(x, y) \ge 0$）。

2. **求边缘密度函数 $f_{X_1}(x)$ 与 $f_{Y_1}(y)$**：
   - 对 $X_1$：当 $x \le 0$ 时，$f(x, y) = 0$ 故 $f_{X_1}(x) = 0$；当 $x > 0$ 时，$y$ 的有效积分域为 $(0, +\infty)$：
     $$
     f_{X_1}(x) = \int_{0}^{+\infty} 12 e^{-3x - 4y}\,\mathrm{d}y = 12 e^{-3x} \left[ -\frac{1}{4} e^{-4y} \right]_{0}^{+\infty} = 12 e^{-3x} \cdot \frac{1}{4} = 3 e^{-3x}.
     $$
   - 对 $Y_1$：当 $y \le 0$ 时，$f_{Y_1}(y) = 0$；当 $y > 0$ 时，$x$ 的有效积分域为 $(0, +\infty)$：
     $$
     f_{Y_1}(y) = \int_{0}^{+\infty} 12 e^{-3x - 4y}\,\mathrm{d}x = 12 e^{-4y} \left[ -\frac{1}{3} e^{-3x} \right]_{0}^{+\infty} = 12 e^{-4y} \cdot \frac{1}{3} = 4 e^{-4y}.
     $$
   汇总为：
   $$
   f_{X_1}(x) = \begin{cases} 3 e^{-3x}, & x > 0, \\ 0, & x \le 0; \end{cases}
   \qquad
   f_{Y_1}(y) = \begin{cases} 4 e^{-4y}, & y > 0, \\ 0, & y \le 0. \end{cases}
   $$

---

### (2) 求解第二组密度 $g(x, y)$ 的常数 $k_2$ 及边缘密度

1. **由规范性求常数 $k_2$**：
   非零区域为 $\{(x, y) \mid 0 < y < x < +\infty\}$。先选较简洁的积分次序（先对 $x$ 从 $y$ 积到 $+\infty$，再对 $y$ 从 $0$ 积到 $+\infty$）：
   $$
   \begin{aligned}
   1 &= \iint_{x > y > 0} k_2 e^{-3x - 4y}\,\mathrm{d}x\,\mathrm{d}y \\
     &= k_2 \int_{0}^{+\infty} e^{-4y} \left( \int_{y}^{+\infty} e^{-3x}\,\mathrm{d}x \right) \mathrm{d}y \\
     &= k_2 \int_{0}^{+\infty} e^{-4y} \left( \frac{1}{3} e^{-3y} \right) \mathrm{d}y \\
     &= \frac{k_2}{3} \int_{0}^{+\infty} e^{-7y}\,\mathrm{d}y \\
     &= \frac{k_2}{3} \cdot \frac{1}{7} = \frac{k_2}{21}.
   \end{aligned}
   $$
   解得 $k_2 = 21$（正值满足 $g(x, y) \ge 0$）。
   （**利用第 (1) 问秒验 $k_2 = 21$**：对两个相互独立的指数变量 $X_1 \sim e(3), Y_1 \sim e(4)$，事件 $\{X_1 > Y_1\}$ 发生的概率为 $\frac{4}{3 + 4} = \frac{4}{7}$！将总概率 $1$ 压缩到该区域内，归一化常数自然放大 $\frac{7}{4}$ 倍：$k_2 = 12 \times \frac{7}{4} = 21$！）

2. **求边缘密度函数 $g_{X_2}(x)$**：
   - 当 $x \le 0$ 时，不存在 $y$ 满足 $0 < y < x$，故 $g_{X_2}(x) = 0$；
   - 当 $x > 0$ 时，由约束 $0 < y < x$ 确定积分区间为 $y \in (0, x)$：
     $$
     \begin{aligned}
     g_{X_2}(x) &= \int_{0}^{x} 21 e^{-3x - 4y}\,\mathrm{d}y \\
                &= 21 e^{-3x} \left[ -\frac{1}{4} e^{-4y} \right]_{0}^{x} \\
                &= \frac{21}{4} e^{-3x} \left(1 - e^{-4x}\right).
     \end{aligned}
     $$
   因此：
   $$
   g_{X_2}(x) = \begin{cases}
   \dfrac{21}{4} e^{-3x} \left(1 - e^{-4x}\right), & x > 0, \\
   0, & x \le 0.
   \end{cases}
   $$

3. **求边缘密度函数 $g_{Y_2}(y)$**：
   - 当 $y \le 0$ 时，不存在 $x$ 满足 $x > y > 0$，故 $g_{Y_2}(y) = 0$；
   - 当 $y > 0$ 时，由约束 $x > y$ 确定积分区间为 $x \in (y, +\infty)$：
     $$
     \begin{aligned}
     g_{Y_2}(y) &= \int_{y}^{+\infty} 21 e^{-3x - 4y}\,\mathrm{d}x \\
                &= 21 e^{-4y} \left[ -\frac{1}{3} e^{-3x} \right]_{y}^{+\infty} \\
                &= 21 e^{-4y} \cdot \frac{1}{3} e^{-3y} \\
                &= 7 e^{-7y}.
     \end{aligned}
     $$
   因此：
   $$
   g_{Y_2}(y) = \begin{cases}
   7 e^{-7y}, & y > 0, \\
   0, & y \le 0.
   \end{cases}
   $$

### 结果汇总与规范性检验

- **(1)** $k_1 = 12$；$f_{X_1}(x) = 3e^{-3x}\,(x>0)$（其余 $0$），$f_{Y_1}(y) = 4e^{-4y}\,(y>0)$（其余 $0$）；
- **(2)** $k_2 = 21$；$g_{X_2}(x) = \dfrac{21}{4} e^{-3x}(1 - e^{-4x})\,(x>0)$（其余 $0$），$g_{Y_2}(y) = 7e^{-7y}\,(y>0)$（其余 $0$）。

与教材印刷页第 277 页参考答案完全一致！

**边缘积分为 $1$ 检验**：
- 对 $g_{X_2}(x)$：$\int_0^{+\infty} \frac{21}{4}(e^{-3x} - e^{-7x})\,\mathrm{d}x = \frac{21}{4}\left(\frac{1}{3} - \frac{1}{7}\right) = \frac{21}{4} \cdot \frac{4}{21} = 1$；
- 对 $g_{Y_2}(y)$：$\int_0^{+\infty} 7 e^{-7y}\,\mathrm{d}y = 1$，恰好是参数为 $3 + 4 = 7$ 的指数分布（$Y_2$ 可看作在 $X_1 > Y_1$ 条件下 $\min(X_1, Y_1)$ 的条件分布，而独立指数分布的最小值恰好与排序事件独立且服从 $e(3+4)=e(7)$！）。
