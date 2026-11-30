# 用切比雪夫不等式估计 $k=1,2,3$ 倍标准差区间概率

## 题目与条件

来源：龙永红《概率论与数理统计》（第四版）§2.2 练习 2.2 第 10 题（印刷页第 62 页，PDF 第 72 页；书末答案见印刷页第 274 页，PDF 第 284 页）。

设随机变量 $X$ 的数学期望为 $\mu$，方差为 $\sigma^2$（$\sigma > 0$，分布具体形式未知）。用切比雪夫不等式分别估计 $X$ 的取值落在以下三个区间内的概率至少为多大：
1. $\mu \pm \sigma$（即区间 $(\mu - \sigma, \mu + \sigma)$ 或 $[\mu - \sigma, \mu + \sigma]$）；
2. $\mu \pm 2\sigma$（即区间 $(\mu - 2\sigma, \mu + 2\sigma)$ 或 $[\mu - 2\sigma, \mu + 2\sigma]$）；
3. $\mu \pm 3\sigma$（即区间 $(\mu - 3\sigma, \mu + 3\sigma)$ 或 $[\mu - 3\sigma, \mu + 3\sigma]$）。

---

## 完整解答

### 公式准备与区间的等价转化

已知 $EX = \mu$，$DX = \sigma^2 > 0$。根据切比雪夫不等式（教材式 (2.35)），对任意 $\varepsilon > 0$，有
$$
P\big\{ |X - \mu| \ge \varepsilon \big\} \le \frac{DX}{\varepsilon^2} = \frac{\sigma^2}{\varepsilon^2}.
$$
取对立事件，得落入以 $\mu$ 为中心、半径为 $\varepsilon$ 的**开区间** $(\mu - \varepsilon, \mu + \varepsilon)$ 内的概率下界：
$$
P\big\{ \mu - \varepsilon < X < \mu + \varepsilon \big\} = P\big\{ |X - \mu| < \varepsilon \big\} = 1 - P\big\{ |X - \mu| \ge \varepsilon \big\} \ge 1 - \frac{\sigma^2}{\varepsilon^2}.
$$
同时注意到包含关系 $\{|X - \mu| < \varepsilon\} \subseteq \{|X - \mu| \le \varepsilon\}$，因此如果把“落在 $\mu \pm k\sigma$ 内”理解为闭区间 $[\mu - k\sigma, \mu + k\sigma]$，其概率也同样不少于 $1 - \frac{\sigma^2}{\varepsilon^2}$（事实上在能取到切比雪夫极值界的三点离散分布中，开区间甚至可能刚好取等或因端点质量而区分开闭边界，而下面按标准对立形式给出普遍有效的保证下界）。

若统一取 $\varepsilon = k\sigma$（其中 $k = 1, 2, 3$），则下界公式简化为与具体 $\mu, \sigma$ 无关的常数：
$$
P\big\{ |X - \mu| < k\sigma \big\} \ge 1 - \frac{\sigma^2}{(k\sigma)^2} = 1 - \frac{1}{k^2}.
$$

### 逐项计算三个区间概率的最小值下界

1. **落在 $\mu \pm \sigma$ 内（即取 $\varepsilon = \sigma$，$k = 1$）**：
   $$
   P\big\{ |X - \mu| < \sigma \big\} \ge 1 - \frac{\sigma^2}{\sigma^2} = 1 - 1 = 0.
   $$
   （注意：此时 $P\{|X - \mu| \ge \sigma\} \le 1$ 仅给出退化下界 $0$，即在分布完全未知时，仅靠一阶方差信息**不能保证**严格开区间 $(\mu - \sigma, \mu + \sigma)$ 内一定有正概率——比如均匀两点分布 $P\{X = \mu - \sigma\} = P\{X = \mu + \sigma\} = \frac{1}{2}$ 就恰好 $100\%$ 落在该开区间之外！）

2. **落在 $\mu \pm 2\sigma$ 内（即取 $\varepsilon = 2\sigma$，$k = 2$）**：
   $$
   P\big\{ |X - \mu| < 2\sigma \big\} \ge 1 - \frac{\sigma^2}{(2\sigma)^2} = 1 - \frac{1}{4} = \frac{3}{4} = 0.75.
   $$
   即任何具有有限且严格正方差的随机变量，落入均值附近正负 $2$ 倍标准差区间内的概率**至少为 $\dfrac{3}{4}$（$75\%$）**。

3. **落在 $\mu \pm 3\sigma$ 内（即取 $\varepsilon = 3\sigma$，$k = 3$）**：
   $$
   P\big\{ |X - \mu| < 3\sigma \big\} \ge 1 - \frac{\sigma^2}{(3\sigma)^2} = 1 - \frac{1}{9} = \frac{8}{9} \approx 0.8889.
   $$
   即任何具有有限且严格正方差的随机变量，落入均值附近正负 $3$ 倍标准差区间内的概率**至少为 $\dfrac{8}{9}$（约 $88.89\%$）**。

### 结果汇总与对比检验

- $\mu \pm \sigma$ 内概率至少为 **$0$**；
- $\mu \pm 2\sigma$ 内概率至少为 **$\dfrac{3}{4}$**（$75\%$）；
- $\mu \pm 3\sigma$ 内概率至少为 **$\dfrac{8}{9}$**（约 $88.89\%$）。

与教材印刷页第 274 页参考答案 `10. 0, 3/4, 8/9.` 完全一致。

**极值可达到性及与正态分布对比检验**：
- 验证第 1 问下界 $0$ 不可再抬高：取对称两点分布 $P\{X = \mu + \sigma\} = P\{X = \mu - \sigma\} = \frac{1}{2}$，算出 $EX = \mu$，$DX = \sigma^2$，此时开区间 $(\mu - \sigma, \mu + \sigma)$ 内的概率确为 $0$（而闭区间 $[\mu - \sigma, \mu + \sigma]$ 概率为 $1$，所以如果把 $\mu \pm \sigma$ 理解为开区间，确界只能是 $0$）；
- 对比正态分布的“$68\text{—}95\text{—}99.7$ 法则”：正态分布落在 $\mu \pm \sigma, \mu \pm 2\sigma, \mu \pm 3\sigma$ 内的概率分别约为 $68.27\%$、$95.45\%$、$99.73\%$，它们全部严格高于切比雪夫下界 $0\%$、$75\%$、$88.89\%$——切比雪夫界之所以偏低，是为了对**所有任意形状的有方差分布**都绝对保险。
若 $\sigma=0$，则 $X=\mu$ 几乎必然成立。此时闭区间退化为单点，概率为 1；严格开区间为空，概率为 0。
