# 推导二维连续随机向量商 Z = X/Y 的一般概率密度公式（例 3.16）

## 题目与条件

来源：龙永红《概率论与数理统计》（第四版）§3.3 例 3.16（含图 3.6 及式 (3.45)；印刷页第 110 页，PDF 第 120 页）。

设二维连续型随机向量 $(X, Y)$ 的联合概率密度函数为 $f(x, y)$（直线 $y=0$ 的平面面积为零，故在联合密度下 $P\{Y=0\}=0$，商以概率 $1$ 有意义）。求随机变量 $Z = \dfrac{X}{Y}$ 的概率密度函数 $f_Z(z)$。

---

## 完整解答

### 思路分析（分象限去分母 $Y$ 符号是核心关键）

按照一般连续函数变换的区域分布函数法，先写 $F_Z(z) = P\left\{\frac{X}{Y} \le z\right\} = \iint_{D_z} f(x, y)\,\mathrm{d}x\,\mathrm{d}y$，其中区域 $D_z = \left\{(x, y) \;\middle|\; \frac{x}{y} \le z\right\}$（教材图 3.6）。

**千万不能直接写 $x \le z y$！** 把不等式 $\dfrac{x}{y} \le z$ 两边同时乘以分母 $y$ 时，必须按照 $y$ 的正负分成上下两半平面讨论：
- 在上半平面 **$y > 0$** 中，同乘正数 $y$ 不改不等号：$x \le z y$（射线 $x = z y$ 左侧扇形）；
- 在下半平面 **$y < 0$** 中，同乘负数 $y$ **必须反转不等号**：$x \ge z y$（射线 $x = z y$ 右侧扇形）；
- 直线 $y = 0$ 在平面上面积为 $0$，事件 $\{Y = 0\}$ 的概率为 $0$，在二重积分中可以安全忽略。

### 严格推导过程（式 (3.45)）

对任意实数 $z \in (-\infty, +\infty)$，将积分区域 $D_z$ 按 $y > 0$ 与 $y < 0$ 拆成两部分写出累次积分：
$$
\begin{aligned}
F_Z(z) &= P\!\left\{ \frac{X}{Y} \le z \right\} \\
       &= \iint_{D_z} f(x, y)\,\mathrm{d}x\,\mathrm{d}y \\
       &= \int_{0}^{+\infty} \left[ \int_{-\infty}^{z y} f(x, y)\,\mathrm{d}x \right] \mathrm{d}y + \int_{-\infty}^{0} \left[ \int_{z y}^{+\infty} f(x, y)\,\mathrm{d}x \right] \mathrm{d}y.
\end{aligned}
$$
（也可使用例 3.14 的换元法进一步严谨验证可导性与密度的表达式：分别在第一项中令 $x = u y$（$y > 0$ 时 $\mathrm{d}x = y\,\mathrm{d}u$，上限 $u = z$），在第二项中令 $x = u y$（$y < 0$ 时 $x$ 从 $z y$ 增至 $+\infty$ 对应 $u = x/y$ 从 $z$ 降至 $-\infty$，故 $\int_{z y}^{+\infty} f(x, y)\,\mathrm{d}x = \int_{-\infty}^{z} f(u y, y)(-y)\,\mathrm{d}u$），然后合并并交换积分次序！）

先展示上述**换元变限合并法**与教材直接求导法的等价性：
- 在第一项内层令 $x = u y$（$y > 0$）：$\int_{-\infty}^{z y} f(x, y)\,\mathrm{d}x = \int_{-\infty}^{z} y f(u y, y)\,\mathrm{d}u$；
- 在第二项内层令 $x = u y$（$y < 0$，故 $\mathrm{d}x = y\,\mathrm{d}u$，且 $x \to +\infty \implies u \to -\infty$）：
  $$
  \int_{z y}^{+\infty} f(x, y)\,\mathrm{d}x = \int_{z}^{-\infty} f(u y, y) y\,\mathrm{d}u = \int_{-\infty}^{z} (-y) f(u y, y)\,\mathrm{d}u.
  $$
把两项合并并用绝对值 $|y|$ 统一（因 $y > 0$ 时 $|y| = y$，$y < 0$ 时 $|y| = -y$），再因被积函数非负允许交换积分次序：
$$
\begin{aligned}
F_Z(z) &= \int_{0}^{+\infty}\int_{-\infty}^{z} y f(u y, y)\,\mathrm{d}u\,\mathrm{d}y + \int_{-\infty}^{0}\int_{-\infty}^{z} (-y) f(u y, y)\,\mathrm{d}u\,\mathrm{d}y \\
       &= \int_{-\infty}^{z} \left[ \int_{0}^{+\infty} y f(u y, y)\,\mathrm{d}y + \int_{-\infty}^{0} (-y) f(u y, y)\,\mathrm{d}y \right] \mathrm{d}u \\
       &= \int_{-\infty}^{z} \left[ \int_{-\infty}^{+\infty} |y| f(u y, y)\,\mathrm{d}y \right] \mathrm{d}u.
\end{aligned}
$$
对 $F_Z(z)$ 求导（教材亦等价写作直接对前式分别变上限、变下限求导：$f_Z(z) = \int_0^{+\infty} y f(zy, y)\,\mathrm{d}y - \int_{-\infty}^0 y f(zy, y)\,\mathrm{d}y$），立刻得到 $Z = \dfrac{X}{Y}$ 的概率密度函数（教材式 (3.45)）：
$$
f_Z(z) = \int_{-\infty}^{+\infty} |y| f(z y, \; y)\,\mathrm{d}y, \qquad -\infty < z < +\infty.
$$

### 结果汇总与经典应用检验

- 商随机变量 $Z = \dfrac{X}{Y}$ 的概率密度函数为（教材式 (3.45)）：
  $$
  f_Z(z) = \int_{-\infty}^{+\infty} |y| f(z y, \; y)\,\mathrm{d}y.
  $$

**常见误区与实例检验**：
1. **警惕忘记绝对值符号**：如果错误漏掉负半轴反转，把 $|y|$ 误写为 $y$，对于偶对称联合密度 $f(-x, -y) = f(x, y)$（例如 $X, Y$ 独立标准正态），奇函数 $y f(zy, y)$ 全轴积分将会算出荒谬的 $0$！而加上 $|y|$ 后：
   $$
   f_Z(z) = \int_{-\infty}^{+\infty} |y| \frac{1}{2\pi} e^{-\frac{y^2(1 + z^2)}{2}}\,\mathrm{d}y = \frac{1}{\pi} \int_{0}^{+\infty} y e^{-\frac{1+z^2}{2}y^2}\,\mathrm{d}y = \frac{1}{\pi(1 + z^2)}
   $$
   （标准柯西分布，总积分恰好为 $1$），完美无误！
2. **特别提示**：若已知 $X$ 与 $Y$ 相互独立，则式 (3.45) 自动特化为 $f_Z(z) = \int_{-\infty}^{+\infty} |y| f_X(z y) f_Y(y)\,\mathrm{d}y$；同时也可以将角色对调，推出 $Y/X$ 的密度公式 $\int_{-\infty}^{+\infty} |x| f(x, z x)\,\mathrm{d}x$。
