# 独立正态随机变量线性组合式 (3.44) 的 n 维推广证明

## 题目与条件

来源：龙永红《概率论与数理统计》（第四版）§3.3 练习 3.3 第 6 题（印刷页第 115 页，PDF 第 125 页；对应正文印刷页第 110 页）。

将公式 (3.44) 推广到 $n$ 个相互独立的随机变量的情形，给出完整陈述与严格证明。

回顾公式 (3.44) 的两变量形式：若 $X, Y$ 相互独立且分别服从正态分布 $N(\mu_1, \sigma_1^2)$ 和 $N(\mu_2, \sigma_2^2)$，则对任意不全为零的常数 $a, b$，有
$$
a X + b Y \sim N\!\left(a\mu_1 + b\mu_2, \;\; a^2\sigma_1^2 + b^2\sigma_2^2\right).
$$

---

## 完整解答

### 1. 写出 $n$ 维推广命题（含平移常数项的一般形式）

**推广命题**：设随机变量 $X_1, X_2, \dots, X_n$ 相互独立，且 $X_i \sim N(\mu_i, \sigma_i^2)$（其中 $\sigma_i > 0$，$i = 1, 2, \dots, n$）。令 $a_1, a_2, \dots, a_n$ 及 $b$ 为任意实常数，且系数 $a_1, a_2, \dots, a_n$ **不全为零**（即 $\sum_{i=1}^n a_i^2 > 0$），则线性组合
$$
Z = \sum_{i=1}^{n} a_i X_i + b
$$
仍服从正态分布，具体为
$$
\sum_{i=1}^{n} a_i X_i + b \sim N\!\left(\sum_{i=1}^{n} a_i \mu_i + b, \;\; \sum_{i=1}^{n} a_i^2 \sigma_i^2\right).
$$
（教材式 (3.44) 不含常数 $b$ 时，只需取 $b = 0$ 即得 $\sum_{i=1}^n a_i X_i \sim N\!\left(\sum_{i=1}^n a_i \mu_i, \; \sum_{i=1}^n a_i^2 \sigma_i^2\right)$。）

### 2. 第一步：先说明非零系数伸缩与平移保持正态分布（引理）

若对单个正态变量 $X \sim N(\mu, \sigma^2)$ 作仿射变换 $U = a X + b$（其中 $a \neq 0$）：
由线性函数分布公式（或分布函数求导），密度函数为
$$
f_U(u) = \frac{1}{|a|} f_X\!\left(\frac{u - b}{a}\right) = \frac{1}{\sqrt{2\pi}\,(|a|\sigma)} \exp\!\left( -\frac{\big[u - (a\mu + b)\big]^2}{2 (a^2\sigma^2)} \right),
$$
即
$$
a X + b \sim N\!\left(a\mu + b, \;\; a^2\sigma^2\right).
$$

### 3. 第二步：对非零系数项的个数 $m$ 用数学归纳法证明

注意原组合中可能有部分系数 $a_i = 0$，那些项满足 $0 \cdot X_i \equiv 0$（对和无影响，也不会产生无穷方差或除零问题）。令非零系数的指标共有 $m$ 个（由条件“不全为零”知 $1 \le m \le n$），不失一般性通过重排编号记这 $m$ 项为 $a_1 X_1, \dots, a_m X_m$（其中每个 $a_k \neq 0$），于是
$$
Z = \sum_{k=1}^{m} a_k X_k + b.
$$

我们先证不含 $b$ 的齐次和 $S_m = \sum_{k=1}^m Y_k$（记 $Y_k = a_k X_k$，由第一步引理 $Y_k \sim N(a_k\mu_k, \; a_k^2\sigma_k^2)$ 且各 $Y_k$ 相互独立）服从 $N\!\left(\sum_{k=1}^m a_k\mu_k, \; \sum_{k=1}^m a_k^2\sigma_k^2\right)$：

1. **奠基步（$m = 1$）**：
   $S_1 = a_1 X_1 \sim N(a_1\mu_1, \; a_1^2\sigma_1^2)$，直接由引理成立。

2. **衔接步（$m = 2$，即教材例 3.15 卷积证明的核心步骤）**：
   因为 $Y_1 \sim N(\nu_1, \tau_1^2)$ 与 $Y_2 \sim N(\nu_2, \tau_2^2)$ 相互独立（记 $\nu_k = a_k\mu_k, \; \tau_k^2 = a_k^2\sigma_k^2 > 0$），由独立变量和的卷积公式：
   $$
   \begin{aligned}
   f_{Y_1 + Y_2}(z) &= \int_{-\infty}^{+\infty} f_{Y_1}(y) f_{Y_2}(z - y)\,\mathrm{d}y \\
                    &= \frac{1}{2\pi \tau_1 \tau_2} \int_{-\infty}^{+\infty} \exp\!\left\{ -\frac{1}{2}\left[ \frac{(y - \nu_1)^2}{\tau_1^2} + \frac{(z - y - \nu_2)^2}{\tau_2^2} \right] \right\}\,\mathrm{d}y.
   \end{aligned}
   $$
   作平移代换 $u = y - \nu_1, \; w = z - \nu_1 - \nu_2$，中括号内的平方和按 $u$ 配方：
   $$
   \frac{u^2}{\tau_1^2} + \frac{(w - u)^2}{\tau_2^2} = \frac{\tau_1^2 + \tau_2^2}{\tau_1^2 \tau_2^2}\left(u - \frac{\tau_1^2}{\tau_1^2 + \tau_2^2}w\right)^2 + \frac{w^2}{\tau_1^2 + \tau_2^2}.
   $$
   利用正态核积分 $\int_{-\infty}^{+\infty} \exp\!\left(-\frac{\tau_1^2 + \tau_2^2}{2\tau_1^2 \tau_2^2}(u - u_0)^2\right)\mathrm{d}u = \sqrt{2\pi}\cdot \frac{\tau_1 \tau_2}{\sqrt{\tau_1^2 + \tau_2^2}}$，约去 $\tau_1 \tau_2$ 即得
   $$
   f_{Y_1 + Y_2}(z) = \frac{1}{\sqrt{2\pi}\sqrt{\tau_1^2 + \tau_2^2}} \exp\!\left( -\frac{\big[z - (\nu_1 + \nu_2)\big]^2}{2(\tau_1^2 + \tau_2^2)} \right),
   $$
   即 $Y_1 + Y_2 \sim N(\nu_1 + \nu_2, \; \tau_1^2 + \tau_2^2)$。

3. **归纳步（由 $m - 1$ 推至 $m$，$m \ge 3$）**：
   假设对 $m - 1$ 成立，即 $S_{m-1} = \sum_{k=1}^{m-1} Y_k \sim N\!\left(\sum_{k=1}^{m-1} a_k\mu_k, \; \sum_{k=1}^{m-1} a_k^2\sigma_k^2\right)$。
   由于 $Y_1, \dots, Y_{m-1}, Y_m$ 相互独立，前 $m - 1$ 个变量的函数 $S_{m-1}$ 与第 $m$ 个变量 $Y_m$ **相互独立**。因此把两变量卷积结果（$m = 2$）应用于独立的 $S_{m-1}$ 与 $Y_m$，立即得
   $$
   S_m = S_{m-1} + Y_m \sim N\!\left(\sum_{k=1}^{m} a_k\mu_k, \;\; \sum_{k=1}^{m} a_k^2\sigma_k^2\right).
   $$

4. **恢复零系数项与平移常数 $+b$**：
   由于被忽略的项满足 $a_i = 0 \implies a_i\mu_i = 0, \; a_i^2\sigma_i^2 = 0$，把全部 $1 \le i \le n$ 写回求和符号上并加上常平移 $+b$（取 $a = 1$ 代入第一步引理），即证得
   $$
   \sum_{i=1}^{n} a_i X_i + b \sim N\!\left(\sum_{i=1}^{n} a_i\mu_i + b, \;\; \sum_{i=1}^{n} a_i^2\sigma_i^2\right).
   $$

### 结果汇总与检验

$$
\sum_{i=1}^{n} a_i X_i + b \sim N\!\left(\sum_{i=1}^{n} a_i \mu_i + b, \;\; \sum_{i=1}^{n} a_i^2 \sigma_i^2\right) \qquad \left(\sum_{i=1}^{n} a_i^2 > 0\right).
$$

**特例与边界检验**：
1. **样本均值分布检验**（衔接第 4 章数理统计基础）：当 $X_1, \dots, X_n$ 独立同分布于 $N(\mu, \sigma^2)$ 时，取 $a_1 = \dots = a_n = \frac{1}{n}, \; b = 0$，立刻得到 $\bar{X} = \frac{1}{n}\sum_{i=1}^n X_i \sim N\!\left(\mu, \; \frac{\sigma^2}{n}\right)$。
2. **退化边界提醒**：若允许全部 $a_i = 0$，则 $Z \equiv b$ 是单点退化常变量，方差为 $0$，不再有正态密度函数；题目假设“系数不全为零”正是为了保证方差 $\sum a_i^2\sigma_i^2 > 0$。
