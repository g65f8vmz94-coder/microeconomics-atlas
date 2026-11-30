# 参数的最大似然估计与矩估计

## 问题与条件

已知从总体 $X$ 中抽取了样本容量为 $n$ 的简单随机样本 $(X_1, \dots, X_n)$，得到样本观测值 $(x_1, \dots, x_n)$，需要求总体分布中未知参数 $\theta = (\theta_1, \dots, \theta_r) \in \Theta$（或参数函数 $g(\theta)$）的点估计。

在 §5.1 确立了评价估计量的标准之后，本节回答**如何系统地构造点估计量**，即两种最经典的方法：
1. **最大似然法（MLE）**：总体分布族已知（$p(x;\theta)$ 或 $f(x;\theta)$ 已知）时，寻找“最有可能产生当前样本”的参数值。
2. **矩法（ME）**：不要求必须知道完整分布类型，只需未知参数能表为总体矩的函数，用样本矩直接替换总体矩。

## 完整讲解

### 1. 理解版

课件例 4 给出一个离散模型。参数 $0<\theta<1$，变量 $X$ 的取值 $0,1,2,3$ 对应概率依次为 $\theta^2,\theta(1-\theta),\theta(1-\theta),(1-\theta)^2$。五次独立观测为 $0,1,3,3,2$（课件 ch4-3，PDF 第 12 页）。

固定这五个数，有序样本的联合概率称为似然函数：
$$
\begin{aligned}
L(\theta)
&=\theta^2\cdot\theta(1-\theta)\cdot(1-\theta)^2\\
&\quad{}\cdot(1-\theta)^2\cdot\theta(1-\theta)\\
&=\theta^4(1-\theta)^6 .
\end{aligned}
$$
这组数据下，哪个参数让联合概率最大？对数似然的导数是 $4/\theta-6/(1-\theta)$，在 $\theta=2/5$ 的左侧为正、右侧为负，所以最大似然估计值是 $2/5$。若重新抽样，代入的观测值与估计值都可能改变。

另一方面，如果我们只知道总体一阶矩 $EX$ 或二阶矩 $EX^2$ 与参数的关系，若所用的绝对矩 $E|X|^k$ 有限，由大数定律可知，样本矩 $A_k = \frac{1}{n}\sum_{i=1}^n X_i^k$ 当 $n$ 较大时依概率接近总体矩 $\alpha_k = EX^k$。于是直接把总体矩替换成样本矩来解方程，就得到**矩估计** $\hat{\theta}_{\mathrm{ME}}$。

### 2. 复习版（定义、适用条件与方法选择）

#### （1）最大似然估计（MLE）的构造步骤与边界情形
1. **写出似然函数**：
   - 离散型取 $L(\theta)=\prod_i p(x_i;\theta)$。连续型取 $L(\theta)=\prod_i f(x_i;\theta)$，即固定观测值后比较各个参数给出的联合密度。连续模型中，正好取到指定样本点的概率为零；如果联合密度在该点连续，小邻域内的概率近似为密度乘以邻域体积。
   - 若支集依赖于参数，先把所有 $x_i$ 属于支集的条件转成对 $\theta$ 的限制。例如 $U[0,\theta]$ 的样本非负，要求 $\theta\ge\max_i x_i$。在允许区域上比较内部和边界，确认是否真的取到最大值，以及是否有多个最大值点（课件 ch4-3，PDF 第 13—15 页）。
2. **可微内部驻点法**。在 $L>0$ 的位置，$\log L$ 与 $L$ 有相同的最大值点。解 $\partial \log L/\partial\theta_j=0$ 得到可微内点候选，再用导数变号、凹性或直接比较函数值检验全局最大，同时检查边界。

3. **离散参数/整数参数（如超几何分布捕获-再捕获）**：当参数 $\theta$ 取整数时不能求导，改用相邻比值 $R(N) = \frac{L(N)}{L(N-1)}$ 与 $1$ 比较，找出单峰位置（`ch4-3` 例 7）。
4. **最大似然估计的不变性**。若 $\hat\theta$ 使似然最大，估计参数函数 $g(\theta)$ 时可将 $\hat\theta$ 代入。对于一一映射，这是参数的重新命名。更一般地，若多个 $\theta$ 对应同一 $u$，可定义 $L_g(u)=\sup_{\theta:\,g(\theta)=u}L(\theta)$，那么 $u=g(\hat\theta)$ 一定取得这个函数的最大值。

#### （2）矩估计（ME）的构造步骤与注意点
1. **记号对照**：教材记总体矩 $\alpha_k = EX^k$、$\beta_k = E(X-EX)^k$，样本矩 $A_k = \frac{1}{n}\sum_{i=1}^n X_i^k$、$B_k = \frac{1}{n}\sum_{i=1}^n (X_i-\bar{X})^k$（课件 `ch4-3` 记样本原点矩为 $M_k$、样本中心矩为 $M_k'$）。
2. **求法**：将待估参数 $\theta$ 解成总体矩的函数 $\theta = g(\alpha_1,\dots,\alpha_l; \beta_2,\dots,\beta_s)$，再用 $A_k, B_k$ 分别替换 $\alpha_k, \beta_k$。
3. **非唯一性与低阶矩**。不同矩关系可给出不同的矩估计，如教材例 5.10 的第二问。教材建议在能识别参数时先试低阶矩。严格对应二阶中心矩的样本量是 $B_2=n^{-1}\sum_i(X_i-\bar X)^2$。课件也介绍用 $S^2$ 估计方差的另一种做法（PDF 第 23 页）；$S^2$ 的分母为 $n-1$，据此代入会得到另一个估计。最后确认矩方程是否有解、解是否在参数空间内。

#### （3）方法选择建议
- 总体分布族明确时，可以根据分布律或密度写似然，再检验最大值能否取得。
- 总体分布未知或似然方程极其复杂：选用 **ME**（仅需矩条件，计算简便）。

### 3. 独立巩固小题与完整解答

#### 两道经管真题

第 1 题据 2020 学年第二学期期末 B 卷第 7 题（PDF 第 3 页）。第 2 题据 2023—2024 学年第二学期期中 A 卷第 8 题（PDF 第 2 页）。
1. （分段密度与矩估计、无偏性判别）设总体 $X$ 的概率密度函数为
   $$
   f(x;\lambda) = \begin{cases} \lambda, & 0 < x < 1, \\ 1-\lambda, & 1 \le x < 2, \\ 0, & \text{其他}, \end{cases}
   $$
   其中 $0 \le \lambda < 1$ 为未知参数。$(X_1,\dots,X_n)$ 为来自总体 $X$ 的样本，$\bar{X}$ 为样本均值。
   （1）求参数 $\lambda$ 的矩估计量 $\hat{\lambda}_{\mathrm{ME}}$；
   （2）判断 $\bar{X}^2$ 是否为 $\lambda^2$ 的无偏估计，并说明理由。
2. （二项分布矩估计与 MLE）设总体 $X \sim B(m, p)$，其中正整数 $m$ 已知，$p \in (0,1)$ 未知。$(X_1,\dots,X_n)$ 为样本，观测值为 $(x_1,\dots,x_n)$，求 $p$ 的矩估计与最大似然估计。

#### 完整解答
1. **第 1 题解答**：
   - **（1）求 $\lambda$ 的矩估计量**：
     先计算总体一阶矩 $EX$：
     $$
     EX = \int_0^1 \lambda x\,\mathrm{d}x + \int_1^2 (1-\lambda)x\,\mathrm{d}x = \frac{\lambda}{2} + (1-\lambda)\cdot\frac{3}{2} = \frac{3}{2} - \lambda.
     $$
     令总体期望等于样本均值 $\bar{X}$，即 $\frac{3}{2} - \lambda = \bar{X}$，解得 $\lambda$ 的矩估计量为
     $$
     \hat{\lambda}_{\mathrm{ME}} = \frac{3}{2} - \bar{X}.
     $$
     这是原卷采用的形式矩估计；给定观测后，只有 $1/2<\bar x\le3/2$ 时，解才落在题设的 $[0,1)$ 内。

   - **（2）检验 $\bar{X}^2$ 是否为 $\lambda^2$ 的无偏估计**：
     先算 $EX^2$ 与 $DX$：
     $$
     \begin{aligned}
     EX^2 &= \int_0^1 \lambda x^2\,\mathrm{d}x + \int_1^2 (1-\lambda)x^2\,\mathrm{d}x = \frac{\lambda}{3} + (1-\lambda)\cdot\frac{7}{3} = \frac{7}{3} - 2\lambda, \\
     DX &= EX^2 - (EX)^2 = \left(\frac{7}{3}-2\lambda\right) - \left(\frac{3}{2}-\lambda\right)^2 = \frac{1}{12} + \lambda - \lambda^2.
     \end{aligned}
     $$
     于是
     $$
     E(\bar{X}^2) = D\bar{X} + (E\bar{X})^2 = \frac{1}{n}DX + (EX)^2 = \frac{1}{n}\left(\frac{1}{12}+\lambda-\lambda^2\right) + \left(\frac{3}{2}-\lambda\right)^2.
     $$
     无偏要求这个期望对每一个允许的 $\lambda$ 都等于 $\lambda^2$。取 $\lambda=0$，左边为 $1/(12n)+9/4$，右边为零，因此无偏条件不成立。

2. **第 2 题解答**：
   - **矩估计**：因为 $X \sim B(m, p)$，所以 $EX = mp$。令 $mp = \bar{X}$，解得 $\hat{p}_{\mathrm{ME}} = \frac{\bar{X}}{m}$（估计值为 $\frac{\bar{x}}{m}$）。
   - **最大似然估计**：分布律为 $p(x;p) = C_m^x p^x (1-p)^{m-x}$（$x=0,1,\dots,m$）。似然函数为
     $$
     L(p) = \prod_{i=1}^n C_m^{x_i} p^{x_i}(1-p)^{m-x_i} = \left(\prod_{i=1}^n C_m^{x_i}\right) p^{\sum_{i=1}^n x_i} (1-p)^{mn - \sum_{i=1}^n x_i}.
     $$
     取对数（若 $0 < \sum x_i < mn$）：
     $$
     \ln L(p) = \ln\left(\prod_{i=1}^n C_m^{x_i}\right) + \left(\sum_{i=1}^n x_i\right)\ln p + \left(mn - \sum_{i=1}^n x_i\right)\ln(1-p).
     $$
     令导数为 $0$：
     $$
     \frac{\mathrm{d}\ln L(p)}{\mathrm{d}p} = \frac{\sum_{i=1}^n x_i}{p} - \frac{mn - \sum_{i=1}^n x_i}{1-p} = 0 \implies \hat{p}_{\mathrm{MLE}} = \frac{\sum_{i=1}^n x_i}{mn} = \frac{\bar{x}}{m}.
     $$
     在 $0<\sum_i x_i<mn$ 时，对数似然严格凹，所得内点是唯一最大值。如果全为零，$L(p)=(1-p)^{mn}$ 在 $p\downarrow0$ 时逼近上确界；如果全为 $m$，$L(p)=p^{mn}$ 在 $p\uparrow1$ 时逼近上确界。原题规定 $0<p<1$，两个端点都取不到，因而这两种样本没有 MLE，形式矩解 $0$ 或 $1$ 也在参数域之外。

**来源与页码**：龙永红《概率论与数理统计》（第四版）§5.2，印刷页 p.163–169（PDF p.173–179）；参考课件 `ch4-3`（PDF p.1–24）。
