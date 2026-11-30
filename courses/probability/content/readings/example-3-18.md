# 矩形均匀分布上两随机变量乘积的密度函数

## 题目与条件

来源：龙永红《概率论与数理统计》（第四版）§3.3 例 3.18（印刷页第 111 页，PDF 第 121 页）。

设二维随机向量 $(X, Y)$ 在矩形区域
$$
G = \{ (x, y) \mid 0 \le x \le 2, \; 0 \le y \le 1 \}
$$
上服从均匀分布，求以 $X$ 和 $Y$ 为边长的矩形面积 $S = X Y$ 的密度函数 $f(s)$（同时先求其分布函数 $F(s)$）。

---

## 完整解答

### 1. 写出 $(X, Y)$ 的联合密度与 $S$ 的取值范围

矩形 $G$ 的面积为 $2 \times 1 = 2$，故 $(X, Y)$ 的联合概率密度函数为
$$
f_{X, Y}(x, y) = \begin{cases}
\dfrac{1}{2}, & (x, y) \in G \text{（即 } 0 \le x \le 2, \; 0 \le y \le 1 \text{）}, \\
0, & \text{其他}.
\end{cases}
$$

由于在 $G$ 上恒有 $0 \le X \le 2$ 且 $0 \le Y \le 1$，乘积 $S = X Y$ 的全部可能取值必然落在区间 $[0, 2]$ 内：
- 当 $s \le 0$ 时，$F(s) = P\{X Y \le s\} = 0$（注意直线 $xy = 0$ 在 $G$ 中只占边界，二维连续分布下边界概率为 $0$）；
- 当 $s \ge 2$ 时，$G$ 中所有点都满足 $x y \le 2 \le s$，故 $F(s) = P\{X Y \le s\} = 1$。

### 2. 分段求解 $0 < s < 2$ 时的分布函数 $F(s)$

当 $0 < s < 2$ 时，事件 $\{X Y \le s\}$ 在矩形 $G$ 内对应的区域为曲线 $y = \dfrac{s}{x}$ 的**下方及左侧**部分。求该部分面积有两种完全等价的剖分方式：

**方法一（利用补事件 $\{X Y > s\}$，积分一次即可完成）**：
在 $G$ 内，满足 $x y > s$ 即 $y > \dfrac{s}{x}$ 的点必须先满足 $\dfrac{s}{x} < 1 \iff x > s$，因此区域 $G \cap \{xy > s\}$ 仅横跨 $s < x \le 2$、纵跨 $\dfrac{s}{x} < y \le 1$：
$$
\begin{aligned}
F(s) &= 1 - P\{X Y > s\} \\
     &= 1 - \int_{s}^{2} \mathrm{d}x \int_{s / x}^{1} \frac{1}{2}\,\mathrm{d}y \\
     &= 1 - \frac{1}{2} \int_{s}^{2} \left(1 - \frac{s}{x}\right) \mathrm{d}x \\
     &= 1 - \frac{1}{2} \Big[ x - s \ln x \Big]_{s}^{2} \\
     &= 1 - \frac{1}{2} \Big( (2 - s) - s(\ln 2 - \ln s) \Big) \\
     &= \frac{s}{2}\big(1 + \ln 2 - \ln s\big).
\end{aligned}
$$

**方法二（直接积分布区域 $\{X Y \le s\}$ 验证）**：
将 $G \cap \{xy \le s\}$ 按直线 $x = s$ 拆为左侧矩形 $[0, s] \times [0, 1]$ 与右侧曲边梯形 $\{s \le x \le 2, \; 0 \le y \le s/x\}$：
$$
\begin{aligned}
F(s) &= \frac{1}{2} \left( s \times 1 + \int_{s}^{2} \frac{s}{x}\,\mathrm{d}x \right) \\
     &= \frac{s}{2} + \frac{s}{2}(\ln 2 - \ln s) \\
     &= \frac{s}{2}\big(1 + \ln 2 - \ln s\big).
\end{aligned}
$$
两种剖分得到完全相同的分布函数：
$$
F(s) = \begin{cases}
0, & s \le 0, \\
\dfrac{s}{2}(1 + \ln 2 - \ln s), & 0 < s < 2, \\
1, & s \ge 2.
\end{cases}
$$

### 3. 对 $F(s)$ 求导得到概率密度函数 $f(s)$

注意 $F(s)$ 在全实轴上连续（检验边界值：$\lim_{s \to 0^+} \frac{s}{2}(1 + \ln 2 - \ln s) = 0 = F(0)$，且 $F(2^-) = \frac{2}{2}(1 + \ln 2 - \ln 2) = 1 = F(2)$）。

在开区间 $(0, 2)$ 内对 $F(s)$ 求导：
$$
\begin{aligned}
f(s) = F'(s) &= \frac{1}{2}(1 + \ln 2 - \ln s) + \frac{s}{2}\left(-\frac{1}{s}\right) \\
              &= \frac{1}{2}(\ln 2 - \ln s) = \frac{1}{2} \ln\!\left(\frac{2}{s}\right).
\end{aligned}
$$
而在 $s < 0$ 及 $s > 2$ 上 $f(s) = 0$（端点 $s = 0, 2$ 可任意规定，通常并入“其他”记为 $0$）。

### 结果汇总与检验

乘积 $S = X Y$ 的密度函数为
$$
f(s) = \begin{cases}
\dfrac{1}{2}(\ln 2 - \ln s), & 0 < s < 2, \\
0, & \text{其他}.
\end{cases}
$$

**性质与数值检验**：
1. **非负性与无界边界特征**：当 $0 < s < 2$ 时，$\ln 2 > \ln s$，故 $f(s) > 0$；当 $s \to 0^+$ 时 $f(s) \to +\infty$，这是因为双曲线 $xy = s$ 靠近坐标轴附近所截取的细条面积随 $s$ 的变化率趋于无穷，属于反常可积密度函数。
2. **规范性与期望双重校验**：
   - 规范性：$\int_{0}^{2} \frac{1}{2}(\ln 2 - \ln s)\,\mathrm{d}s = \frac{1}{2}\big[ s\ln 2 - (s\ln s - s) \big]_{0^+}^{2} = \frac{1}{2}(2\ln 2 - 2\ln 2 + 2) = 1$；
   - 期望校验：一方面由密度积分得 $E(S) = \int_0^2 \frac{s}{2}(\ln 2 - \ln s)\,\mathrm{d}s = \frac{1}{2}\left[\frac{s^2}{2}\ln 2 - \frac{s^2}{2}\ln s + \frac{s^2}{4}\right]_{0^+}^2 = \frac{1}{2}$；另一方面，在矩形 $G$ 上均匀分布等价于 $X \sim U[0, 2]$ 与 $Y \sim U[0, 1]$ **相互独立**，故 $E(S) = E(X)E(Y) = 1 \times \frac{1}{2} = \frac{1}{2}$，两者完全吻合。
