# 推导一般连续随机向量和密度及独立情形的卷积公式（例 3.14）

## 题目与条件

来源：龙永红《概率论与数理统计》（第四版）§3.3 例 3.14（含图 3.5 及式 (3.38)—(3.42)；印刷页第 108—109 页，PDF 第 118—119 页）。

设二维连续型随机向量 $(X, Y)$ 的联合概率密度函数为 $f(x, y)$。
1. 求随机变量之和 $Z = X + Y$ 的概率密度函数 $f_Z(z)$（一般情形，不假设 $X$ 与 $Y$ 独立）；
2. 特别地，当 $X$ 与 $Y$ 相互独立（各自边缘密度为 $f_X(x), f_Y(y)$）时，导出和密度的**卷积公式**。

---

## 完整解答

### 思路分析（半平面区域积分 + 变元平移剥离上限 $z$）

要求和变量 $Z = X + Y$ 的分布，先通过累积分布函数 $F_Z(z) = P\{X + Y \le z\}$ 计算概率。平面上不等式 $x + y \le z$ 表示直线 $x + y = z$ 左下方的整个半平面区域 $D_z = \{(x, y) \mid x + y \le z\}$（如教材图 3.5）。

将二重积分写成先对 $x$（或先对 $y$）后对另一变量的累次积分后，巧妙作一次平移代换 $u = x + y$ 并利用非负函数 Fubini/Tonelli 交换积分次序，就能把未知参数 $z$ 干干净净地推到最外层定积分的上限，然后无需直接“对含参反常积分求导”，只需一眼认出一维累积分布定义 $F_Z(z) = \int_{-\infty}^z f_Z(u)\,\mathrm{d}u$ 即可读出密度函数！

### 1. 推导一般连续型和密度公式（式 (3.38)—(3.40)）

对任意实数 $z \in (-\infty, +\infty)$，设 $D_z = \{(x, y) \mid x + y \le z\}$。由连续型随机向量区域积分公式（式 (3.36)）：
$$
F_Z(z) = P\{Z \le z\} = P\{X + Y \le z\} = \iint_{D_z} f(x, y)\,\mathrm{d}x\,\mathrm{d}y.
$$
固定 $y \in (-\infty, +\infty)$，在区域 $D_z$ 中 $x$ 满足 $-\infty < x \le z - y$，把二重积分化成先对 $x$ 积分、再对 $y$ 积分的累次积分：
$$
F_Z(z) = \int_{-\infty}^{+\infty} \mathrm{d}y \int_{-\infty}^{z - y} f(x, y)\,\mathrm{d}x.
$$
在内层关于 $x$ 的积分中，对固定 $y$ 作线性平移替换 $u = x + y$（即 $x = u - y$，$\mathrm{d}x = \mathrm{d}u$；当 $x \to -\infty$ 时 $u \to -\infty$，当 $x = z - y$ 时上限变为 $u = z$）：
$$
F_Z(z) = \int_{-\infty}^{+\infty} \mathrm{d}y \int_{-\infty}^{z} f(u - y, \; y)\,\mathrm{d}u.
$$
由于概率密度函数恒非负（$f(u - y, y) \ge 0$）且全平面可积，根据 Tonelli 定理允许直接交换两重积分次序，先对 $y$ 积分、后对 $u$ 积分：
$$
F_Z(z) = \int_{-\infty}^{z} \left[ \int_{-\infty}^{+\infty} f(u - y, \; y)\,\mathrm{d}y \right] \mathrm{d}u.
$$
对比连续型随机变量分布函数的积分定义 $F_Z(z) = \int_{-\infty}^{z} f_Z(u)\,\mathrm{d}u$（且由微积分求导 $F_Z'(z)$，几乎处处成立），立刻认出中括号内（以 $z$ 替换 $u$）就是 $Z = X + Y$ 的概率密度函数（教材式 (3.39)）：
$$
f_Z(z) = \int_{-\infty}^{+\infty} f(z - y, \; y)\,\mathrm{d}y, \qquad -\infty < z < +\infty.
$$
对称地，如果在第一步改成先对 $y$ 积分（$y \le z - x$）再作替换 $u = x + y$ 并交换积分次序（或者直接在式 (3.39) 中令 $x = z - y$），同样得到完全等价的另一对称形式（教材式 (3.40)）：
$$
f_Z(z) = \int_{-\infty}^{+\infty} f(x, \; z - x)\,\mathrm{d}x, \qquad -\infty < z < +\infty.
$$

### 2. 导出相互独立情形的卷积公式（式 (3.41)—(3.42)）

若进一步已知随机变量 $X$ 与 $Y$ **相互独立**，各自边缘概率密度为 $f_X(x)$ 和 $f_Y(y)$，则由定理 3.4 可知联合密度几乎处处分解为乘积：
$$
f(x, y) = f_X(x) f_Y(y).
$$
代入上面推导的一般公式 (3.39) 与 (3.40)，立即得到相互独立连续随机变量之和的密度函数公式——**卷积公式**：
$$
f_Z(z) = \int_{-\infty}^{+\infty} f_X(x) f_Y(z - x)\,\mathrm{d}x = \int_{-\infty}^{+\infty} f_X(z - y) f_Y(y)\,\mathrm{d}y.
$$
记作卷积运算 $f_X * f_Y$，并且从以上两式互相等价立刻看到卷积满足交换律（教材式 (3.42)）：
$$
f_Z(z) = (f_X * f_Y)(z) = (f_Y * f_X)(z).
$$

### 结果汇总与验证

- 一般和密度：$f_{X+Y}(z) = \int_{-\infty}^{+\infty} f(z - y, y)\,\mathrm{d}y = \int_{-\infty}^{+\infty} f(x, z - x)\,\mathrm{d}x$；
- 独立卷积公式：$f_{X+Y}(z) = \int_{-\infty}^{+\infty} f_X(x) f_Y(z - x)\,\mathrm{d}x = \int_{-\infty}^{+\infty} f_X(z - y) f_Y(y)\,\mathrm{d}y$。

**规范性检验**：对一般公式 (3.40) 全实轴积分，交换次序令 $y = z - x$：
$$
\int_{-\infty}^{+\infty} f_Z(z)\,\mathrm{d}z = \int_{-\infty}^{+\infty} \left(\int_{-\infty}^{+\infty} f(x, z - x)\,\mathrm{d}z\right)\mathrm{d}x = \int_{-\infty}^{+\infty} \int_{-\infty}^{+\infty} f(x, y)\,\mathrm{d}y\,\mathrm{d}x = 1,
$$
总积分为 $1$ 且非负，验证无误！
