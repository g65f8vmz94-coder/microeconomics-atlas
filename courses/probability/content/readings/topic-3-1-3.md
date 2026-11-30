# 二元正态分布的联合密度、参数对应与边缘分布推导

## 问题与条件

来源：龙永红《概率论与数理统计》（第四版）§3.1 第四部分“二元正态分布”（印刷页第 92—94 页，PDF 第 102—104 页）。

设二维连续型随机向量 $(X, Y)$ 具有如下联合概率密度函数（教材式 (3.18)）：
$$
\varphi(x, y) = \frac{1}{2\pi \sigma_1 \sigma_2 \sqrt{1 - \rho^2}} \exp\!\left\{ -\frac{1}{2(1 - \rho^2)} \left[ \frac{(x - \mu_1)^2}{\sigma_1^2} - 2\rho \frac{(x - \mu_1)(y - \mu_2)}{\sigma_1 \sigma_2} + \frac{(y - \mu_2)^2}{\sigma_2^2} \right] \right\},
$$
其中 $-\infty < x, y < +\infty$，参数满足 $\mu_1, \mu_2 \in \mathbb{R}$、$\sigma_1 > 0$、$\sigma_2 > 0$、$|\rho| < 1$，记作 $(X, Y) \sim N(\mu_1, \mu_2; \; \sigma_1^2, \sigma_2^2; \; \rho)$。

本专题重点讲清三个必考且易混的理论问题：
1. 如何通过配方积分从二元联合密度严格推出边缘分布 $X \sim N(\mu_1, \sigma_1^2)$ 与 $Y \sim N(\mu_2, \sigma_2^2)$（参数与边缘的对应关系）？
2. 五个参数各自承担什么几何与概率角色？什么时候联合密度刚好分裂成两个边缘密度的乘积？
3. 为什么“二元正态 $\implies$ 两个边缘正态”永远正确，而“两个边缘都是正态 $\implies$ 二元正态”却不一定成立？

---

## 完整讲解

### 1. 参数含义与图形直观

二元正态密度曲线在三维空间 $(x, y, z)$ 中呈现为一座以点 $(\mu_1, \mu_2)$ 为山峰顶点的**单峰钟形小山**（教材图 3.3），用水平面 $z = c$ 去横切这座山峰，等高线是一族同心**椭圆**：
- **$\mu_1, \mu_2$**：两个分量各自的数学期望，决定峰顶的中心坐标 $(\mu_1, \mu_2)$；
- **$\sigma_1, \sigma_2$（$> 0$）**：两个分量各自的标准差（方差为 $\sigma_1^2, \sigma_2^2$），分别决定山峰沿 $x$ 方向和 $y$ 方向的胖瘦展宽；
- **$\rho$（$|\rho| < 1$）**：两分量的相关系数，决定等高线椭圆主轴相对于坐标轴的“倾斜扭转程度”。当 $\rho = 0$ 时椭圆主轴平行于坐标轴；当 $\rho > 0$ 时椭圆向右上—左下倾斜（正相关）；当 $\rho < 0$ 时向左上—右下倾斜（负相关）。

### 2. 从联合密度配方法严格导出边缘分布（教材印刷页第 93 页推导细化）

先作标准化变量替换以简化记号：对给定的固定 $x \in \mathbb{R}$，设
$$
u = \frac{x - \mu_1}{\sigma_1}, \qquad t = \frac{y - \mu_2}{\sigma_2} \quad (\text{积分变量 } y = \mu_2 + \sigma_2 t, \; \mathrm{d}y = \sigma_2\,\mathrm{d}t).
$$
按照边缘密度公式 $\varphi_X(x) = \int_{-\infty}^{+\infty} \varphi(x, y)\,\mathrm{d}y$，代入上述变量替换（$\sigma_2$ 恰好约掉分母上的 $\sigma_2$）：
$$
\varphi_X(x) = \int_{-\infty}^{+\infty} \frac{1}{2\pi \sigma_1 \sqrt{1 - \rho^2}} \exp\!\left\{ -\frac{u^2 - 2\rho u t + t^2}{2(1 - \rho^2)} \right\} \mathrm{d}t.
$$
**关键一步：把指数分子中关于积分变量 $t$ 的二次式 $t^2 - 2\rho u t + u^2$ 配成完全平方**：
$$
t^2 - 2\rho u t + u^2 = (t - \rho u)^2 + (1 - \rho^2) u^2.
$$
除以分母 $2(1 - \rho^2)$ 后，指数自动裂解为**不含 $t$ 的项**与**只含 $t$ 的正态平方项**之和：
$$
-\frac{u^2 - 2\rho u t + t^2}{2(1 - \rho^2)} = -\frac{(1 - \rho^2) u^2}{2(1 - \rho^2)} - \frac{(t - \rho u)^2}{2(1 - \rho^2)} = -\frac{u^2}{2} - \frac{(t - \rho u)^2}{2(1 - \rho^2)}.
$$
将与积分变量 $t$ 无关的因子 $\dfrac{1}{\sqrt{2\pi}\sigma_1} e^{-u^2 / 2}$ 提到积分号外面：
$$
\varphi_X(x) = \frac{1}{\sqrt{2\pi}\sigma_1} e^{-\frac{u^2}{2}} \int_{-\infty}^{+\infty} \frac{1}{\sqrt{2\pi}\sqrt{1 - \rho^2}} \exp\!\left\{ -\frac{(t - \rho u)^2}{2(1 - \rho^2)} \right\} \mathrm{d}t.
$$
仔细观察右边的积分：被积函数恰恰好是**均值为 $\rho u$、方差为 $1 - \rho^2$（标准差为 $\sqrt{1 - \rho^2} > 0$）的一元正态分布密度函数**！而任何概率密度函数在整个 $(-\infty, +\infty)$ 上的积分恒等于 $1$！因此无需再硬算泊松积分，直接得该积分等于 $1$。

将 $u = \dfrac{x - \mu_1}{\sigma_1}$ 代回，立刻获得 $X$ 的边缘概率密度函数：
$$
\varphi_X(x) = \frac{1}{\sqrt{2\pi}\sigma_1} e^{-\frac{(x - \mu_1)^2}{2\sigma_1^2}}, \qquad -\infty < x < +\infty \implies X \sim N(\mu_1, \sigma_1^2).
$$
（同时附带验证联合密度本身的规范性：再对 $x$ 积分即得 $\int_{-\infty}^{+\infty}\varphi_X(x)\,\mathrm{d}x = 1$！）

由 $x$ 与 $y$ 地位的完全对称性，对 $x$ 积分同样立刻得出 $Y$ 的边缘概率密度：
$$
\varphi_Y(y) = \frac{1}{\sqrt{2\pi}\sigma_2} e^{-\frac{(y - \mu_2)^2}{2\sigma_2^2}}, \qquad -\infty < y < +\infty \implies Y \sim N(\mu_2, \sigma_2^2).
$$

### 3. 核心结论与两大经典易错边界

1. **核心结论 (1)：参数一一对应**
   若 $(X, Y) \sim N(\mu_1, \mu_2; \; \sigma_1^2, \sigma_2^2; \; \rho)$，则其两个边缘分布必是一元正态分布，分别为 $X \sim N(\mu_1, \sigma_1^2)$ 与 $Y \sim N(\mu_2, \sigma_2^2)$——正好对应二元正态的前四个参数。
2. **核心结论 (2)：$\rho = 0$ 与密度乘积分解（式 (3.19)）**
   将 $\rho = 0$ 代入式 (3.18)，交叉项消失，分母 $\sqrt{1 - 0} = 1$，立即得到：
   $$
   \varphi(x, y) = \frac{1}{\sqrt{2\pi}\sigma_1} e^{-\frac{(x-\mu_1)^2}{2\sigma_1^2}} \cdot \frac{1}{\sqrt{2\pi}\sigma_2} e^{-\frac{(y-\mu_2)^2}{2\sigma_2^2}} = \varphi_X(x)\varphi_Y(y).
   $$
   反之若 $\varphi(x, y) \equiv \varphi_X(x)\varphi_Y(y)$，在点 $(x, y) = (\mu_1, \mu_2)$ 处比较常数因子得 $\frac{1}{2\pi\sigma_1\sigma_2\sqrt{1-\rho^2}} = \frac{1}{2\pi\sigma_1\sigma_2}$，唯一迫使 $\rho = 0$（这为 §3.2 例 3.11 证明“二元正态下独立等价于不相关 $\rho = 0$”铺平道路）。
3. **易错边界 A：边缘分布不能唯一确定联合分布**
   保持前四个参数 $(\mu_1, \mu_2, \sigma_1^2, \sigma_2^2)$ 不变，任意改换不同的相关系数 $\rho \in (-1, 1)$（如 $\rho = 0$ 与 $\rho = 0.8$），得到的联合密度完全不同，但投影出来的边缘分布全都是同一个 $N(\mu_1, \sigma_1^2)$ 和 $N(\mu_2, \sigma_2^2)$！
4. **易错边界 B：两边缘都是正态分布，联合分布未必是二元正态分布（第 94 页旁注）**
   例如构造反例（见练习 3.1 第 11 题）：$f(x, y) = \frac{1}{2\pi} e^{-\frac{x^2+y^2}{2}} (1 + \sin x \sin y)$，尽管把 $x$ 或 $y$ 积掉后由于奇函数项 $\int_{\mathbb{R}} \sin t \, e^{-t^2/2}\,\mathrm{d}t = 0$ 而得到两个标准正态边缘 $N(0, 1)$，但该联合密度在某些点（如 $(\pi/2, -\pi/2)$）等于 $0$，绝非任何非退化二元正态分布。
