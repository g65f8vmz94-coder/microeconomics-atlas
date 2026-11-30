# 第一象限与斜区域指数联合密度下协方差 cov(X1, Y1) 和 cov(X2, Y2) 的计算

## 题目与条件

来源：龙永红《概率论与数理统计》（第四版）§3.4 练习 3.4 第 2 题（印刷页第 125 页，PDF 第 135 页；所引密度见 §3.1 练习 3.1 第 5 题，印刷页第 94 页，PDF 第 104 页；书末答案见印刷页第 280 页，PDF 第 290 页）。

回顾练习 3.1 第 5 题的两组二维随机向量 $(X_1, Y_1)$ 与 $(X_2, Y_2)$，它们的联合概率密度函数分别为：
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
其中已由归一化求得待定常数 $k_1 = 12, \; k_2 = 21$，且边缘密度函数分别为：
- $f_{X_1}(x) = 3e^{-3x}\;(x>0)$，$f_{Y_1}(y) = 4e^{-4y}\;(y>0)$（其余处均为 $0$）；
- $g_{X_2}(x) = \dfrac{21}{4}e^{-3x}(1 - e^{-4x})\;(x>0)$，$g_{Y_2}(y) = 7e^{-7y}\;(y>0)$（其余处均为 $0$）。

求协方差 $\operatorname{cov}(X_1, Y_1)$ 和 $\operatorname{cov}(X_2, Y_2)$。

---

## 完整解答

### 1. 求第一组向量 $(X_1, Y_1)$ 的协方差 $\operatorname{cov}(X_1, Y_1)$

观察 $f(x, y)$ 与其边缘密度函数 $f_{X_1}(x)$、$f_{Y_1}(y)$ 的关系：
对全平面任意 $(x, y) \in \mathbb{R}^2$，当 $x > 0, y > 0$ 时有 $12 e^{-3x - 4y} = (3e^{-3x}) \cdot (4e^{-4y})$；当 $x \le 0$ 或 $y \le 0$ 时左右两边均为 $0$。因此处处成立
$$
f(x, y) = f_{X_1}(x) f_{Y_1}(y).
$$
由定理 3.4（连续型独立性充要判据）可知 **$X_1$ 与 $Y_1$ 相互独立**（实际上 $X_1 \sim e(3), \; Y_1 \sim e(4)$ 且独立）。再由协方差性质（定理 3.5(6)）立即得：
$$
\operatorname{cov}(X_1, Y_1) = 0.
$$

（直接积分验证：$E X_1 = \frac{1}{3}, \; E Y_1 = \frac{1}{4}$，$E(X_1 Y_1) = \int_0^{+\infty} 3x e^{-3x}\,\mathrm{d}x \int_0^{+\infty} 4y e^{-4y}\,\mathrm{d}y = \frac{1}{3}\cdot\frac{1}{4} = \frac{1}{12}$，故 $\operatorname{cov}(X_1, Y_1) = \frac{1}{12} - \frac{1}{12} = 0$。）

---

### 2. 求第二组向量 $(X_2, Y_2)$ 的协方差 $\operatorname{cov}(X_2, Y_2)$

虽表达式形式相同，但区域 $x > y > 0$（不是矩形直积！）破坏了独立性。利用公式 $\operatorname{cov}(X_2, Y_2) = E(X_2 Y_2) - E X_2 \cdot E Y_2$ 逐步求解（这里用到标准指数积分公式 $\int_0^{+\infty} t \, e^{-\lambda t}\,\mathrm{d}t = \frac{1}{\lambda^2}$ 与 $\int_0^{+\infty} t^2 e^{-\lambda t}\,\mathrm{d}t = \frac{2}{\lambda^3}$，$\lambda > 0$）：

1. **计算各自数学期望 $E X_2$ 与 $E Y_2$**：
   - 由 $g_{X_2}(x) = \frac{21}{4}\left(e^{-3x} - e^{-7x}\right)$（$x > 0$）：
     $$
     \begin{aligned}
     E X_2 &= \int_{0}^{+\infty} x \cdot \frac{21}{4}\left(e^{-3x} - e^{-7x}\right)\mathrm{d}x \\
           &= \frac{21}{4}\left(\frac{1}{3^2} - \frac{1}{7^2}\right) \\
           &= \frac{21}{4} \cdot \frac{49 - 9}{9 \times 49} = \frac{21}{4} \cdot \frac{40}{441} = \frac{10}{21}.
     \end{aligned}
     $$
   - 由 $g_{Y_2}(y) = 7 e^{-7y}$（$y > 0$），识别出 $Y_2 \sim e(7)$，故
     $$
     E Y_2 = \int_{0}^{+\infty} y \cdot 7 e^{-7y}\,\mathrm{d}y = \frac{1}{7}.
     $$

2. **计算混合矩 $E(X_2 Y_2)$**：
   在区域 $0 < y < x < +\infty$ 上先对 $x \in (y, +\infty)$ 分部积分（用 $\int_y^{+\infty} x e^{-3x}\,\mathrm{d}x = \left[-\frac{x}{3}e^{-3x} - \frac{1}{9}e^{-3x}\right]_y^{+\infty} = \left(\frac{y}{3} + \frac{1}{9}\right)e^{-3y}$）：
   $$
   \begin{aligned}
   E(X_2 Y_2) &= \int_{0}^{+\infty} \mathrm{d}y \int_{y}^{+\infty} x y \cdot 21 e^{-3x - 4y}\,\mathrm{d}x \\
              &= 21 \int_{0}^{+\infty} y e^{-4y} \left(\int_{y}^{+\infty} x e^{-3x}\,\mathrm{d}x\right)\mathrm{d}y \\
              &= 21 \int_{0}^{+\infty} y e^{-4y} \left(\frac{y}{3} + \frac{1}{9}\right)e^{-3y}\,\mathrm{d}y \\
              &= 7 \int_{0}^{+\infty} y^2 e^{-7y}\,\mathrm{d}y + \frac{7}{3}\int_{0}^{+\infty} y e^{-7y}\,\mathrm{d}y \\
              &= 7 \cdot \frac{2}{7^3} + \frac{7}{3} \cdot \frac{1}{7^2} \\
              &= \frac{2}{49} + \frac{1}{21} = \frac{6 + 7}{147} = \frac{13}{147}.
   \end{aligned}
   $$

3. **代入协方差简算公式**：
   $$
   \begin{aligned}
   \operatorname{cov}(X_2, Y_2) &= E(X_2 Y_2) - E X_2 \cdot E Y_2 \\
                                &= \frac{13}{147} - \frac{10}{21} \times \frac{1}{7} \\
                                &= \frac{13}{147} - \frac{10}{147} = \frac{3}{147} = \frac{1}{49}.
   \end{aligned}
   $$

### 结果汇总与检验

$$
\operatorname{cov}(X_1, Y_1) = 0, \qquad \operatorname{cov}(X_2, Y_2) = \frac{1}{49}.
$$
与教材印刷页第 280 页参考答案完全一致。

**无记忆性变量分解的秒算校验（极高优雅度验证）**：
记 $Z = X_2 - Y_2 > 0$。作线性替换 $x = y + z$（雅可比行列式为 $1$），则 $(Z, Y_2)$ 的联合密度为
$$
h(z, y) = 21 e^{-3(y + z) - 4y} = \big(3 e^{-3z}\big) \cdot \big(7 e^{-7y}\big), \qquad z > 0, \; y > 0.
$$
这表明 **$Z \sim e(3)$ 与 $Y_2 \sim e(7)$ 竟然相互独立**！于是立刻重写 $X_2 = Y_2 + Z$：
- $E X_2 = E Y_2 + E Z = \frac{1}{7} + \frac{1}{3} = \frac{10}{21}$；
- $\operatorname{cov}(X_2, Y_2) = \operatorname{cov}(Y_2 + Z, \; Y_2) = \operatorname{cov}(Y_2, Y_2) + \operatorname{cov}(Z, Y_2) = D Y_2 + 0 = \frac{1}{7^2} = \frac{1}{49}$！
而且 $X_2 > Y_2$ 迫使 $X_2$ 与 $Y_2$ 同向偏大，协方差自然严格为正（$+\frac{1}{49} > 0$）。
