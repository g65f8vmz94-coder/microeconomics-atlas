# 一般正态分布的仿射变换定理、负斜率不等式反向与标准化关系

## 问题与条件

来源：龙永红《概率论与数理统计》（第四版）§2.4 第三部分（含图 2.5、定理 2.6 及推论 1—3 证明要求；印刷页第 74—76 页，PDF 第 84—86 页）。

核心定理与待证推论：
1. **定理 2.6（仿射正态性）**：设 $X \sim N(\mu, \sigma^2)$（$\sigma > 0$），$Y = aX + b$，其中 $a, b$ 为常数且 $a \neq 0$，则
   $$
   Y \sim N(a\mu + b, \; a^2\sigma^2).
   $$
2. **推论 1（标准化）**：若 $X \sim N(\mu, \sigma^2)$，则标准化变量 $Z = \dfrac{X - \mu}{\sigma} \sim N(0, 1)$。
3. **推论 2（正态分布的等价线性表示）**：$X \sim N(\mu, \sigma^2)$ 的充要条件是存在随机变量 $Z \sim N(0, 1)$，使得 $X = \sigma Z + \mu$。
4. **推论 3（分布函数与密度函数换算关系）**：设 $\Phi(x), \varphi(x)$ 为 $N(\mu, \sigma^2)$ 的分布函数与密度函数，$\Phi_0(x), \varphi_0(x)$ 为 $N(0, 1)$ 的分布函数与密度函数，则
   $$
   \Phi(x) = \Phi_0\!\left(\frac{x - \mu}{\sigma}\right), \qquad \varphi(x) = \frac{1}{\sigma} \varphi_0\!\left(\frac{x - \mu}{\sigma}\right).
   $$

---

## 完整讲解

### 1. 学生最容易卡住的三大关口

1. **为什么当 $a < 0$ 时不等式方向会翻转？为什么密度前面变成 $\dfrac{1}{|a|}$ 而不是 $\dfrac{1}{a}$？**
   求 $Y = aX + b$ 的分布函数 $F_Y(y) = P\{aX + b \le y\}$ 时，把常数项 $b$ 移过去得 $aX \le y - b$，接下来两边除以 $a$：**如果 $a > 0$ 不等号保持 $\le$；如果 $a < 0$ 不等号必须反向变成 $\ge$**！反向之后 $P\{X \ge \frac{y-b}{a}\} = 1 - \Phi\left(\frac{y-b}{a}\right)$，对 $y$ 求导时外层的负号和内层导数 $\frac{1}{a} < 0$ 的负号“负负得正”，正好自动合成密度因子 $-\frac{1}{a} = \frac{1}{|a|} > 0$（概率密度绝不可能为负！）。
2. **只凭 $E(aX + b) = a\mu + b$ 和 $D(aX + b) = a^2\sigma^2$ 就能说 $Y$ 服从正态分布吗？**
   **不能！** 期望与方差的线性公式对任何有二阶矩的随机变量都成立，并不能决定分布形状“依然是钟形正态曲线”。这里通过分布函数来验证变换后的密度仍是正态密度。
3. **为什么要把所有一般正态分布 $N(\mu, \sigma^2)$ 转化到 $N(0, 1)$？**
   因为正态密度函数的原函数无法写成初等函数，如果对每对 $(\mu, \sigma^2)$ 都制一张表，工作量无限；借助标准化变换 $Z = \frac{X-\mu}{\sigma}$，只需要制作一张标准正态分布数值表 $\Phi_0(x)$ 就能查算一切一般正态分布的概率。

### 2. 定理 2.6 的严格证明（教材式 (2.81)—(2.86)）

记 $X$ 的分布函数和密度函数为 $\Phi(x), \varphi(x)$，$Y = aX + b$ 的分布函数和密度函数为 $F_Y(y), f_Y(y)$。由分布函数定义：
$$
F_Y(y) = P\{Y \le y\} = P\{aX + b \le y\}.
$$
按 $a$ 的正负分两种情形解关于 $X$ 的不等式：

1. **当 $a > 0$ 时**：除以正数 $a$ 不改变不等号方向，得
   $$
   F_Y(y) = P\!\left\{ X \le \frac{y - b}{a} \right\} = \Phi\!\left(\frac{y - b}{a}\right).
   $$
   两边对 $y$ 求导（使用链式法则）：
   $$
   f_Y(y) = F_Y'(y) = \Phi'\!\left(\frac{y - b}{a}\right) \cdot \frac{1}{a} = \frac{1}{a} \varphi\!\left(\frac{y - b}{a}\right).
   $$

2. **当 $a < 0$ 时**：除以负数 $a$ 必须将不等号 $\le$ 反转为 $\ge$，并注意连续型随机变量单点概率为 $0$：
   $$
   F_Y(y) = P\!\left\{ X \ge \frac{y - b}{a} \right\} = 1 - P\!\left\{ X < \frac{y - b}{a} \right\} = 1 - \Phi\!\left(\frac{y - b}{a}\right).
   $$
   两边对 $y$ 求导（常数的导数为 $0$，留下负号与 $\frac{1}{a}$ 相乘）：
   $$
   f_Y(y) = F_Y'(y) = -\,\Phi'\!\left(\frac{y - b}{a}\right) \cdot \frac{1}{a} = -\frac{1}{a} \varphi\!\left(\frac{y - b}{a}\right).
   $$

综合两种情况（因为当 $a > 0$ 时 $|a| = a$，当 $a < 0$ 时 $|a| = -a$），可将密度函数统一写作：
$$
f_Y(y) = \frac{1}{|a|} \varphi\!\left(\frac{y - b}{a}\right).
$$
代入正态分布密度函数 $\varphi(x) = \frac{1}{\sqrt{2\pi}\sigma} e^{-\frac{(x-\mu)^2}{2\sigma^2}}$ 并化简指数部分（利用 $a^2 = |a|^2$）：
$$
\begin{aligned}
f_Y(y)
&= \frac{1}{|a| \cdot \sqrt{2\pi}\sigma} \exp\!\left( -\frac{\left(\dfrac{y - b}{a} - \mu\right)^2}{2\sigma^2} \right) \\
&= \frac{1}{\sqrt{2\pi}\,(|a|\sigma)} \exp\!\left( -\frac{\big[y - (a\mu + b)\big]^2}{2 (|a|\sigma)^2} \right), \qquad -\infty < y < +\infty.
\end{aligned}
$$
对照正态密度公式，发现这恰好是均值为 $a\mu + b$、标准差为 $|a|\sigma$（方差为 $a^2\sigma^2$）的正态分布密度函数！故 $Y \sim N(a\mu + b, \; a^2\sigma^2)$。

### 3. 补证教材留作练习的推论 1—3

1. **证明推论 1（标准化）**：
   因为 $Z = \frac{X - \mu}{\sigma} = \frac{1}{\sigma} X - \frac{\mu}{\sigma}$，这是在定理 2.6 中取 $a = \frac{1}{\sigma} > 0$，$b = -\frac{\mu}{\sigma}$。由定理 2.6 立得 $Z$ 服从正态分布，其参数为：
   $$
   E(Z) = \frac{1}{\sigma}\mu - \frac{\mu}{\sigma} = 0, \qquad D(Z) = \left(\frac{1}{\sigma}\right)^2 \sigma^2 = 1.
   $$
   即 $Z = \dfrac{X - \mu}{\sigma} \sim N(0, 1)$。

2. **证明推论 2（充要条件 $X = \sigma Z + \mu$）**：
   - **必要性（$\Rightarrow$）**：已知 $X \sim N(\mu, \sigma^2)$，令 $Z = \frac{X - \mu}{\sigma}$，由推论 1 知 $Z \sim N(0, 1)$，反解即得 $X = \sigma Z + \mu$。
   - **充分性（$\Leftarrow$）**：若存在 $Z \sim N(0, 1)$ 使 $X = \sigma Z + \mu$（因定义正态分布要求 $\sigma > 0$），在定理 2.6 中以 $Z$ 为输入、取 $a = \sigma \neq 0$、$b = \mu$，立得 $X \sim N(\sigma \cdot 0 + \mu, \; \sigma^2 \cdot 1) = N(\mu, \sigma^2)$。

3. **证明推论 3（式 (2.87) 与 (2.88)）**：
   由推论 2 可写出 $X = \sigma Z + \mu$（$Z \sim N(0, 1)$，等价于把 $\sigma > 0$ 作为 $a$ 代入式 (2.82)—(2.83)）：
   $$
   \Phi(x) = P\{X \le x\} = P\{\sigma Z + \mu \le x\} = P\!\left\{ Z \le \frac{x - \mu}{\sigma} \right\} = \Phi_0\!\left(\frac{x - \mu}{\sigma}\right).
   $$
   两边对 $x$ 求导，即得密度函数关系式：
   $$
   \varphi(x) = \Phi'(x) = \frac{1}{\sigma} \Phi_0'\!\left(\frac{x - \mu}{\sigma}\right) = \frac{1}{\sigma} \varphi_0\!\left(\frac{x - \mu}{\sigma}\right).
   $$

### 4. 补充算例：负斜率下的概率

设 $X \sim N(2, 9)$（即 $\mu = 2, \sigma = 3$），令 $Y = -2X + 5$（负斜率 $a = -2, b = 5$）。
- 由定理 2.6 得：$Y \sim N((-2)\cdot 2 + 5, \; (-2)^2 \cdot 9) = N(1, 36)$（均值为 $1$，标准差为 $6$）。
- 验证 $P\{Y \le 7\}$：
  1. 用 $Y$ 的分布标准化：$P\{Y \le 7\} = \Phi_0\!\left(\frac{7 - 1}{6}\right) = \Phi_0(1) \approx 0.8413$；
  2. 直接从 $X$ 化简（务必反向不等号！）：$P\{-2X + 5 \le 7\} = P\{-2X \le 2\} = P\{X \ge -1\} = 1 - \Phi_0\!\left(\frac{-1 - 2}{3}\right) = 1 - \Phi_0(-1) = \Phi_0(1) \approx 0.8413$。
  若有人忘记反转不等号而错写成 $P\{X \le -1\}$，就会得出错误结果 $0.1587$！
