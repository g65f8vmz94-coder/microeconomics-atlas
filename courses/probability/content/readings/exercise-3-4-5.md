# 例 3.23 两个分量的相关系数

## 题目与条件

来源：龙永红《概率论与数理统计》（第四版）§3.4 练习 3.4 第 5 题（印刷页第 125 页，PDF 第 135 页；所引例 3.23 见印刷页第 117—118 页，PDF 第 127—128 页；书末答案见印刷页第 280 页，PDF 第 290 页）。

求例 3.23 中随机变量 $X$ 与 $Y$ 的相关系数 $\rho_{X, Y}$。其中例 3.23 设二维连续型随机向量 $(X, Y)$ 的联合概率密度函数为（引自例 3.4）：
$$
g(x, y) = \begin{cases}
8xy, & 0 \le x \le y \le 1, \\
0, & \text{其他}.
\end{cases}
$$

---

## 完整解答

### 1. 求出边缘密度并算得协方差 $\operatorname{cov}(X, Y)$ 与各自方差 $DX, \; DY$

为保证本题完整独立可读，完整写出从联合密度出发的计算链条（同例 3.23）：

1. **边缘概率密度函数**：
   - 当 $0 \le x \le 1$ 时，$g_X(x) = \int_x^1 8xy\,\mathrm{d}y = 4x(1 - x^2)$（其余处为 $0$）；
   - 当 $0 \le y \le 1$ 时，$g_Y(y) = \int_0^y 8xy\,\mathrm{d}x = 4y^3$（其余处为 $0$）。

2. **数学期望与方差**：
   $$
   \begin{aligned}
   EX &= \int_{0}^{1} 4x^2(1 - x^2)\,\mathrm{d}x = 4\left(\frac{1}{3} - \frac{1}{5}\right) = \frac{8}{15}, \\
   EX^2 &= \int_{0}^{1} 4x^3(1 - x^2)\,\mathrm{d}x = 4\left(\frac{1}{4} - \frac{1}{6}\right) = \frac{1}{3}, \\
   DX &= EX^2 - (EX)^2 = \frac{1}{3} - \frac{64}{225} = \frac{11}{225};
   \end{aligned}
   $$
   $$
   \begin{aligned}
   EY &= \int_{0}^{1} 4y^4\,\mathrm{d}y = \frac{4}{5}, \\
   EY^2 &= \int_{0}^{1} 4y^5\,\mathrm{d}y = \frac{2}{3}, \\
   DY &= EY^2 - (EY)^2 = \frac{2}{3} - \frac{16}{25} = \frac{2}{75} = \frac{6}{225}.
   \end{aligned}
   $$

3. **混合矩与协方差**：
   $$
   E(X Y) = \int_{0}^{1} \mathrm{d}x \int_{x}^{1} 8 x^2 y^2 \,\mathrm{d}y = \frac{8}{3}\int_{0}^{1} (x^2 - x^5)\,\mathrm{d}x = \frac{4}{9},
   $$
   $$
   \operatorname{cov}(X, Y) = E(X Y) - EX \cdot EY = \frac{4}{9} - \frac{8}{15}\cdot\frac{4}{5} = \frac{100 - 96}{225} = \frac{4}{225}.
   $$

### 2. 代入相关系数公式 (3.68) 求解 $\rho_{X, Y}$

由于 $DX = \frac{11}{225} > 0$ 且 $DY = \frac{6}{225} > 0$，由相关系数定义式 (3.68)：
$$
\begin{aligned}
\rho_{X, Y} &= \frac{\operatorname{cov}(X, Y)}{\sqrt{DX}\sqrt{DY}} \\
            &= \frac{\dfrac{4}{225}}{\sqrt{\dfrac{11}{225}}\cdot\sqrt{\dfrac{6}{225}}} \\
            &= \frac{4 / 225}{\sqrt{66} / 225} \\
            &= \frac{4}{\sqrt{66}} = \frac{2\sqrt{66}}{33} \approx 0.4924.
\end{aligned}
$$

### 结果汇总与检验

$$
\rho_{X, Y} = \frac{4}{\sqrt{66}} = \frac{2\sqrt{66}}{33} \approx 0.4924.
$$
与教材印刷页第 280 页参考答案 $4/\sqrt{66}$ 完全一致。

**合理性检验**：
- 值域检验：$0 < \frac{4}{\sqrt{66}} < \frac{4}{\sqrt{64}} = 0.5 < 1$，满足 $|\rho_{X,Y}| \le 1$；
- 符号与物理意义检验：由于约束 $0 \le X \le Y \le 1$，当 $X$ 越接近 $1$ 时 $Y$ 被迫挤压到接近 $1$ 的高位区间，二者呈现中等强度的正线性相关性（$\rho \approx +0.4924$）。
