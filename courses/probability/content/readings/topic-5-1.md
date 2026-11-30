# 点估计与评价标准（无偏性、有效性、相合性）

## 问题与条件

已知总体 $X$ 的分布族形式（或部分矩特征），但其中含有未知参数 $\theta \in \Theta$（$\Theta$ 称为参数空间）。现从总体中抽取简单随机样本 $(X_1, \dots, X_n)$，得到样本观测值 $(x_1, \dots, x_n)$。

我们需要回答两个核心问题：
1. 如何用样本构造统计量 $\hat{\theta}(X_1, \dots, X_n)$ 去“猜出”未知参数 $\theta$（即**点估计**）？
2. 同一个未知参数往往可以构造出不止一个估计量（例如均值可以用 $\bar{X}$、$X_1$、或 $\frac{X_{(1)}+X_{(n)}}{2}$），究竟依据什么标准评价哪一个估计量更好？

## 完整讲解

### 1. 理解版

教材例 5.1 给出 9 个电子元件的寿命观测，单位为小时，待估参数是其平均寿命 $\theta$：
$$
168, 130, 169, 143, 174, 198, 108, 212, 252.
$$
如果只用第 1 个数 $168$ 作为估计，或者用最大值和最小值的平均 $\frac{108+252}{2}=180$ 作为估计，抑或用全部 $9$ 个数的平均 $\bar{x}=1554/9\approx172.7$ 作为估计，它们在数轴上都给出了一个“点”去近似 $\theta$。

既然估计量 $\hat{\theta}(X_1,\dots,X_n)$ 是随机变量，单凭一次抽样的结果高低无法评判优劣，必须回到**重复抽样下的长期统计表现**：
1. **平均而言不偏高也不偏低**——如果反复抽样很多次，估计值的平均中心应当正好落在真值 $\theta$ 上，这就是**无偏性**（$E\hat{\theta}=\theta$）。
2. **围绕真值的平均平方误差有多大？** 两个估计量都无偏时，均方误差等于方差。方差较小者按教材标准更有效；这一比较本身并不规定每个误差区间内的概率都更大。
3. **样本量越大越靠拢真值**——当样本容量 $n \to \infty$ 时，估计量应当以越来越接近 $1$ 的概率收敛到真值 $\theta$，这就是**相合性（一致性）**（$\hat{\theta}_n \xrightarrow{P} \theta$）。

### 2. 复习版（定义、适用条件与方法选择）

#### （1）点估计与估计量/估计值
- 构造不含未知参数的统计量 $\hat{\theta}(X_1,\dots,X_n)$ 称为 $\theta$ 的**估计量**（随机变量），代入具体样本值 $(x_1,\dots,x_n)$ 得到的数值 $\hat{\theta}(x_1,\dots,x_n)$ 称为**估计值**。若待估对象是参数函数 $g(\theta)$，则选取一个由样本算出的统计量 $T(X_1,\dots,X_n)$ 来估计 $g(\theta)$。

#### （2）无偏性与渐近无偏性
- **定义**：若对一切 $\theta \in \Theta$ 均有 $E_\theta\hat{\theta} = \theta$，则称 $\hat{\theta}$ 为 $\theta$ 的**无偏估计量**；若 $\lim_{n\to\infty} E_\theta\hat{\theta} = \theta$，则称 $\hat{\theta}$ 为**渐近无偏估计量**。
- **典型结论**：
  - 若总体期望存在，$\bar X$ 是 $\mu$ 的无偏估计。若样本独立同分布、总体方差有限且 $n\ge2$，修正样本方差 $S^2=\frac{1}{n-1}\sum_{i=1}^n(X_i-\bar X)^2$ 是 $\sigma^2$ 的无偏估计。
  - 未修正样本方差（样本二阶中心矩）$B_2 = S_0^2 = \frac{1}{n}\sum_{i=1}^n(X_i-\bar{X})^2$ 满足 $E(S_0^2)=\frac{n-1}{n}\sigma^2$，当总体方差为正时，在有限样本下有偏，随 $n$ 增大渐近无偏。
- **平方后的目标是什么？** 对独立同分布且 $0<\sigma^2<\infty$ 的样本，$E(\bar X^2)=\mu^2+\sigma^2/n$。若目标是均值的平方 $\mu^2$，则在 $n\ge2$ 时减去 $S^2/n$ 就能消除这项偏差。经管期末 B 卷第 8(2) 题正是这一情形。第 7(2) 题的目标另为密度参数的平方 $\lambda^2$，原题的 $E(X)=3/2-\lambda$。复用平方期望公式前，要重新写明待估量。[对照第 7(2) 题与第 8(2) 题](stats-5-1.html#squared-estimators-parameter)

#### （3）均方误差（MSE）与有效性
- **课件 `ch4-4` 与教材的对照**：
  - 课件 `ch4-4` 引入**均方误差** $\operatorname{MSE}_\theta(\hat{\theta}) = E_\theta(\hat{\theta}-\theta)^2 = D_\theta\hat{\theta} + (E_\theta\hat{\theta}-\theta)^2$，当 $\hat{\theta}$ 无偏时 $\operatorname{MSE}_\theta(\hat{\theta}) = D_\theta\hat{\theta}$。
  - 教材定义 5.2 用方差比较同一参数的两个无偏估计量，方差严格较小的一方更有效。若方差随参数变化，要说明比较在哪些参数值上成立。课件第 2 页的一致比较要求对所有参数均不大于，至少在一处严格小于。
  - 若某估计量在所有无偏估计量中都达到最小方差，可称为最小方差无偏估计。若只考察由独立同分布样本构成的线性无偏估计 $\sum_{i=1}^n c_iX_i$，其中权重为常数且 $\sum_i c_i=1$，则柯西不等式给出 $\sum_i c_i^2\ge1/n$。等权的 $\bar X$ 在这个线性估计量族内方差最小。
  - 经管期中 A 卷第 7 题比较四个泊松均值估计量。第一式须先验证 $a+b+c=1$，再比较权重平方和。其余估计量的权重以卷面的各式为准，第三、四式用到了 $X_4$。[查看原题的四组权重](stats-5-1.html#estimator-comparison)

#### （4）相合性（弱相合）
- **定义**：若对任意 $\varepsilon > 0$，有 $\lim_{n\to\infty} P\{|\hat{\theta}_n - \theta| < \varepsilon\} = 1$（即 $\hat{\theta}_n \xrightarrow{P} \theta$），则称 $\hat{\theta}_n$ 为 $\theta$ 的（弱）相合估计量。
- **常用判别法**：
  1. **辛钦大数定律**：对固定的正整数 $k$，若 $E|X|^k<\infty$，则样本 $k$ 阶原点矩 $A_k = \frac{1}{n}\sum_{i=1}^n X_i^k \xrightarrow{P} EX^k$。
  2. **切比雪夫不等式充分条件**：若 $\lim_{n\to\infty} E\hat{\theta}_n = \theta$ 且 $\lim_{n\to\infty} D\hat{\theta}_n = 0$，则由 $P\{|\hat{\theta}_n - \theta| \ge \varepsilon\} \le \frac{E(\hat{\theta}_n - \theta)^2}{\varepsilon^2} = \frac{D\hat{\theta}_n + (E\hat{\theta}_n - \theta)^2}{\varepsilon^2} \to 0$，立即推出 $\hat{\theta}_n$ 相合。
  3. **连续映射定理**（`ch4-4` p.14）：若 $\hat{\theta}_n \xrightarrow{P} \theta$ 且 $g$ 连续，则 $g(\hat{\theta}_n) \xrightarrow{P} g(\theta)$（例如 $S^2 \xrightarrow{P} \sigma^2 \implies S \xrightarrow{P} \sigma$）。

### 3. 独立巩固小题与完整解答

#### 巩固小题（经管期末 B 卷第 8 题，PDF 第 4 页）
设 $X_1, X_2, \dots, X_6$ 是来自总体 $X$ 的简单随机样本，已知 $EX=\mu$，$DX=\sigma^2 > 0$，样本均值和修正样本方差分别记为 $\bar{X}, S^2$。
1. 确定常数 $a$，使得 $\hat{\mu} = \frac{a}{2}(X_1+X_2) + \frac{1-a}{2}(X_3+X_4+X_5-X_6)$ 是 $\mu$ 的无偏估计，并在题给的单参数估计量族内使方差最小；
2. 求常数 $b$ 使得 $\bar{X}^2 - bS^2$ 是 $\mu^2$ 的无偏估计；
3. 若已知 $\mu=0$，求常数 $c$ 使得 $c\sum_{k=1}^3 (X_{k+1}-kX_k)^2$ 是 $\sigma^2$ 的无偏估计。

#### 完整解答
1. **先检验无偏性，再最小化方差**：
   $$
   \begin{aligned}
   E\hat{\mu} &= \frac{a}{2}(EX_1+EX_2) + \frac{1-a}{2}(EX_3+EX_4+EX_5-EX_6) \\
   &= \frac{a}{2}(2\mu) + \frac{1-a}{2}(2\mu) = (a + 1 - a)\mu = \mu.
   \end{aligned}
   $$
   故对**任意实数** $a$，$\hat{\mu}$ 均为 $\mu$ 的无偏估计。再由样本独立性计算方差：
   $$
   \begin{aligned}
   D\hat{\mu} &= \frac{a^2}{4}(DX_1+DX_2) + \frac{(1-a)^2}{4}(DX_3+DX_4+DX_5+DX_6) \\
   &= \frac{a^2}{2}\sigma^2 + (1-a)^2\sigma^2 = \left(\frac{3}{2}a^2 - 2a + 1\right)\sigma^2.
   \end{aligned}
   $$
   对 $a$ 求导并令其为 $0$，得 $3a - 2 = 0 \implies a = \frac{2}{3}$（在题给族内，二次项系数为正，取得唯一最小值 $\frac{1}{3}\sigma^2$）。
2. **利用 $E(\bar{X}^2) = D\bar{X} + (E\bar{X})^2$ 消去偏差**：
   已知 $E\bar{X}=\mu$，$D\bar{X}=\frac{\sigma^2}{6}$，$ES^2=\sigma^2$，于是
   $$
   E(\bar{X}^2 - bS^2) = \left(\frac{\sigma^2}{6} + \mu^2\right) - b\sigma^2 = \mu^2 + \left(\frac{1}{6}-b\right)\sigma^2.
   $$
   令其对任意 $\sigma^2 > 0$ 恒等于 $\mu^2$，得 $b = \frac{1}{6}$（一般样本容量 $n$ 下为 $b=\frac{1}{n}$）。
3. **计算二次型期望**：
   由于 $\mu=0$ 且 $X_1,\dots,X_4$ 独立同分布，有 $E(X_i^2)=\sigma^2$，$E(X_iX_j)=0$（$i\ne j$）。展开各项：
   $$
   \begin{aligned}
   E\left[\sum_{k=1}^3 (X_{k+1}-kX_k)^2\right] &= \sum_{k=1}^3 \left(EX_{k+1}^2 - 2kE(X_{k+1}X_k) + k^2 EX_k^2\right) \\
   &= \sum_{k=1}^3 (1+k^2)\sigma^2 = (2 + 5 + 10)\sigma^2 = 17\sigma^2.
   \end{aligned}
   $$
   令 $c \cdot 17\sigma^2 = \sigma^2$，解得 $c = \frac{1}{17}$。

---

**来源与页码**：龙永红《概率论与数理统计》（第四版）§5.1，印刷页 p.158–163（PDF p.168–173）；参考课件 `ch4-4`（PDF p.1–20）。
