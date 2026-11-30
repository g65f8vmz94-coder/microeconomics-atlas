# 对数正态终值下欧式股票看涨期权在到期时刻的期望价值

## 题目与条件

来源：龙永红《概率论与数理统计》（第四版）第 2 章习题二第 13 题（印刷页第 84 页，PDF 第 94 页；书末答案见印刷页第 276 页，PDF 第 286 页）。

设某人持有一个股票期权（欧式看涨期权），那么他能在未来到期时刻 $T$（$T > 0$）以一个固定的行权价格 $K$（$K > 0$）买入 $1$ 单位的某种股票（如果他愿意的话）。已知每单位该股票现在的价格为 $S(0) = y$（$y > 0$），未来时刻 $T$ 的价格相对变化比值 $S(T)/S(0)$ 服从参数为 $\mu = 0, \sigma^2 = T$ 的对数正态分布，即
$$
S(T) = y e^X, \qquad X \sim N(0, T).
$$
求该期权在 $T$ 时刻的期望价值（注：此处求到期收益期望价值，不作无风险利率贴现）。

---

## 完整解答

### 期权收益结构与积分区域确定

1. **看涨期权在到期时刻 $T$ 的到期支付 $V$**：
   由于期权赋予持有人“以固定行权价 $K$ 买入股票的权利而非义务”：
   - 如果届时股票市场价 $S(T) > K$，理性持有人一定会行使期权：按合同价 $K$ 买入并按市场价 $S(T)$ 估值，净获得收益 $S(T) - K = y e^X - K > 0$；
   - 如果届时市场价 $S(T) \le K$，以 $K$ 买入反而不如直接按市价 $S(T)$ 购买合算，持有人就会放弃行权，此时期权到期价值为 $0$。
   因此期权在 $T$ 时刻的价值为随机变量函数：
   $$
   V = \max\big\{ S(T) - K, \; 0 \big\} = \max\big\{ y e^X - K, \; 0 \big\}.
   $$

2. **解出正收益的临界区域**：
   因为 $y > 0, K > 0$，触发正向收益的条件为：
   $$
   y e^X - K > 0 \iff e^X > \frac{K}{y} \iff X > \ln\!\left(\frac{K}{y}\right) = -\ln\!\left(\frac{y}{K}\right).
   $$

### 详细积分计算过程（配方法 + 标准化转化为标准正态分布函数 $\Phi_0$）

已知 $X \sim N(0, T)$（均值为 $0$，方差 $\sigma^2 = T$，标准差为 $\sqrt{T} > 0$），其密度函数为 $f_X(x) = \dfrac{1}{\sqrt{2\pi T}} e^{-\frac{x^2}{2T}}$。由连续型随机变量函数数学期望公式（定理 2.1(2)）：
$$
E(V) = \int_{-\infty}^{+\infty} \max\{y e^x - K, \; 0\} f_X(x)\,\mathrm{d}x = \int_{-\ln(y/K)}^{+\infty} (y e^x - K) \frac{1}{\sqrt{2\pi T}} e^{-\frac{x^2}{2T}}\,\mathrm{d}x.
$$
（先确认广义积分收敛：因为正态密度中的负二次项控制了 $e^x$ 的增长，故 $\int_{\mathbb{R}} e^x f_X(x)\,\mathrm{d}x = e^{T/2} < +\infty$ 有限，拆成两项各自绝对收敛。）

记临界下限为 $c = -\dfrac{\ln(y/K)}{\sqrt{T}}$。先作标准化变量替换 $z = \dfrac{x}{\sqrt{T}}$（即 $x = \sqrt{T} z$，$\mathrm{d}x = \sqrt{T}\,\mathrm{d}z$；当 $x = -\ln(y/K)$ 时 $z = c$），把积分拆为两项分别计算：
$$
E(V) = \underbrace{y \int_{c}^{+\infty} e^{\sqrt{T} z} \frac{1}{\sqrt{2\pi}} e^{-\frac{z^2}{2}}\,\mathrm{d}z}_{I_1} - \underbrace{K \int_{c}^{+\infty} \frac{1}{\sqrt{2\pi}} e^{-\frac{z^2}{2}}\,\mathrm{d}z}_{I_2}.
$$

#### 1. 计算第一项积分 $I_1$（指数配方技巧）
合并被积函数中的 $e$ 指数幂并配成完全平方：
$$
\sqrt{T} z - \frac{z^2}{2} = -\frac{1}{2}\left( z^2 - 2\sqrt{T} z + T - T \right) = \frac{T}{2} - \frac{(z - \sqrt{T})^2}{2}.
$$
提取常数因子 $e^{T/2}$ 到积分号外：
$$
I_1 = y e^{\frac{T}{2}} \int_{c}^{+\infty} \frac{1}{\sqrt{2\pi}} e^{-\frac{(z - \sqrt{T})^2}{2}}\,\mathrm{d}z.
$$
再作平移替换 $u = z - \sqrt{T}$（$\mathrm{d}u = \mathrm{d}z$，下限变为 $c - \sqrt{T} = -\dfrac{\ln(y/K)}{\sqrt{T}} - \sqrt{T}$），最后利用标准正态分布对称性 $\int_{a}^{+\infty} \varphi_0(u)\,\mathrm{d}u = 1 - \Phi_0(a) = \Phi_0(-a)$：
$$
\begin{aligned}
I_1 &= y e^{\frac{T}{2}} \int_{-\frac{\ln(y/K)}{\sqrt{T}} - \sqrt{T}}^{+\infty} \frac{1}{\sqrt{2\pi}} e^{-\frac{u^2}{2}}\,\mathrm{d}u \\
    &= y e^{\frac{T}{2}} \left[ 1 - \Phi_0\!\left( -\frac{\ln(y/K)}{\sqrt{T}} - \sqrt{T} \right) \right] \\
    &= y e^{\frac{T}{2}} \Phi_0\!\left( \frac{\ln(y/K)}{\sqrt{T}} + \sqrt{T} \right).
\end{aligned}
$$

#### 2. 计算第二项积分 $I_2$
同样利用标准正态右尾对称公式 $\int_{c}^{+\infty} \varphi_0(z)\,\mathrm{d}z = 1 - \Phi_0(c) = \Phi_0(-c)$：
$$
I_2 = K \big[1 - \Phi_0(c)\big] = K \Phi_0(-c) = K \Phi_0\!\left(\frac{\ln(y/K)}{\sqrt{T}}\right).
$$

#### 3. 相减得期望价值 $E(V)$
将 $I_1$ 与 $I_2$ 相减：
$$
E(V) = y e^{\frac{T}{2}} \Phi_0\!\left( \frac{\ln(y/K)}{\sqrt{T}} + \sqrt{T} \right) - K \Phi_0\!\left( \frac{\ln(y/K)}{\sqrt{T}} \right).
$$
（注：教材印刷页第 276 页把自然对数 $\ln$ 写作 $\log$，即 $y e^{\frac{T}{2}}\Phi_0\!\left(\frac{\log(y/K)}{\sqrt{T}} + \sqrt{T}\right) - K\Phi_0\!\left(\frac{\log(y/K)}{\sqrt{T}}\right)$，在数学教材记法中两者完全一致。）

### 结果汇总与极限特例检验

- 该期权在 $T$ 时刻的期望价值为：
  $$
  y e^{\frac{T}{2}} \Phi_0\!\left( \frac{\ln(y/K)}{\sqrt{T}} + \sqrt{T} \right) - K \Phi_0\!\left( \frac{\ln(y/K)}{\sqrt{T}} \right).
  $$

**金融与极限双检验**：
1. **零行权价检验（$K \to 0^+$）**：当 $K \to 0^+$ 时，$\ln(y/K) \to +\infty$，两个 $\Phi_0(\cdot)$ 均趋于 $1$，第二项趋于 $0$，因此 $E(V) \to y e^{T/2}$；对照例 2.31 的对数正态均值公式，当 $\mu = 0, \sigma^2 = T$ 时 $E[S(T)] = y E(e^X) = y e^{0 + T/2} = y e^{T/2}$，精确吻合！
2. **到期极限检验（$T \to 0^+$）**：若 $y > K$ 则 $\frac{\ln(y/K)}{\sqrt{T}} \to +\infty$，结果趋于 $y - K$；若 $y < K$ 则 $\frac{\ln(y/K)}{\sqrt{T}} \to -\infty$，两个 $\Phi_0$ 均趋于 $0$，结果趋于 $0$；若 $y=K$，两个正态分布函数的自变量分别为 $\sqrt T$ 与 $0$，极限均为 $1/2$，两项相抵。三种情形均得到 $(y-K)^+$。

这里求的是题给概率模型中的到期支付期望。计算时刻与测度都由题意固定；定价所需的风险中性模型及贴现参数没有在本题中给出。
