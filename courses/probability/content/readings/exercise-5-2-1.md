# 练习 5.2 第 1 题：四类常见总体参数的矩估计与最大似然估计

## 题目与条件

设 $(X_1, \dots, X_n)$ 是取自总体 $X$ 的简单随机样本，试求下列各总体分布中未知参数的矩估计与最大似然估计：
1. $X$ 的概率密度函数为 $f(x;\alpha) = \begin{cases} (\alpha+1)x^\alpha, & 0 < x < 1, \\ 0, & \text{其他}, \end{cases}$ 其中 $\alpha > -1$ 为未知参数；
2. $X$ 服从参数为 $p$ 的两点分布（$0-1$ 分布），$0 < p < 1$ 为未知参数；
3. $X$ 的概率密度函数为 $f(x;\lambda,\alpha) = \begin{cases} \dfrac{\lambda^\alpha}{\Gamma(\alpha)}x^{\alpha-1}e^{-\lambda x}, & x > 0, \\ 0, & \text{其他}, \end{cases}$ 其中 $\alpha > 0$ 已知，$\lambda > 0$ 为未知参数；
4. $X$ 服从参数为 $\lambda$ 的泊松分布，$\lambda > 0$ 为未知参数。

教材依据：龙永红《概率论与数理统计》（第四版）。题目见印刷页 169，PDF 第 179 页；书末答案见印刷页 287，PDF 第 297 页。

## 完整解答

### （1）幂函数密度分布（$\alpha > -1$ 未知）
- **矩估计**：
  计算总体数学期望：
  $$
  EX = \int_0^1 x \cdot (\alpha+1)x^\alpha\,\mathrm{d}x = (\alpha+1)\int_0^1 x^{\alpha+1}\,\mathrm{d}x = \frac{\alpha+1}{\alpha+2}.
  $$
  令 $\frac{\alpha+1}{\alpha+2} = \bar{X}$，解得 $\alpha+1 = (\alpha+2)\bar{X} \implies \alpha(1-\bar{X}) = 2\bar{X}-1$，即
  $$
  \hat{\alpha}_{\mathrm{ME}} = \frac{2\bar{X}-1}{1-\bar{X}} = \frac{1-2\bar{X}}{\bar{X}-1}.
  $$
- **最大似然估计**：
  对样本观测值 $x_i \in (0,1)$，似然函数与对数似然函数为
  $$
  L(\alpha) = \prod_{i=1}^n (\alpha+1)x_i^\alpha = (\alpha+1)^n \left(\prod_{i=1}^n x_i\right)^\alpha, \qquad \ln L(\alpha) = n\ln(\alpha+1) + \alpha\sum_{i=1}^n \ln x_i.
  $$
  令导数为 $0$：
  $$
  \frac{\mathrm{d}\ln L(\alpha)}{\mathrm{d}\alpha} = \frac{n}{\alpha+1} + \sum_{i=1}^n \ln x_i = 0 \implies \hat{\alpha}_{\mathrm{MLE}} = -\left(1 + \frac{n}{\sum_{i=1}^n \ln X_i}\right).
  $$
  （因 $0 < x_i < 1$，有 $\ln x_i < 0$，故 $\hat{\alpha}_{\mathrm{MLE}} > -1$ 。又有 $\mathrm{d}^2\log L/\mathrm{d}\alpha^2=-n/(\alpha+1)^2<0$，故它是唯一最大值点。）

### （2）两点分布 $B(1, p)$（$0 < p < 1$ 未知）
- **矩估计**：
  $EX = p$，令 $p = \bar{X}$，得 $\hat{p}_{\mathrm{ME}} = \bar{X}$。
- **最大似然估计**：
  分布律 $P\{X=x\} = p^x(1-p)^{1-x}$（$x\in\{0,1\}$）。似然函数与对数似然函数（$0 < \sum x_i < n$）为
  $$
  L(p) = p^{\sum_{i=1}^n x_i}(1-p)^{n - \sum_{i=1}^n x_i}, \qquad \ln L(p) = \left(\sum_{i=1}^n x_i\right)\ln p + \left(n - \sum_{i=1}^n x_i\right)\ln(1-p).
  $$
  令 $\frac{\mathrm{d}\ln L(p)}{\mathrm{d}p} = \frac{\sum x_i}{p} - \frac{n-\sum x_i}{1-p} = 0$，解得 $\hat{p}_{\mathrm{MLE}} = \bar{X}$。

  此处的内点解成立于 $0<\sum_i x_i<n$，对数似然严格凹。全零时 $L(p)=(1-p)^n$ 随 $p\downarrow0$ 逼近上确界；全一时 $L(p)=p^n$ 随 $p\uparrow1$ 逼近上确界。题设 $0<p<1$，这两种样本均无 MLE，形式矩解也不在参数域内。

### （3）伽马分布 $\mathrm{Ga}(\alpha, \lambda)$（$\alpha$ 已知，$\lambda > 0$ 未知）
- **矩估计**：
  计算总体数学期望（令 $t = \lambda x$）：
  $$
  EX = \int_0^{+\infty} x\cdot\frac{\lambda^\alpha}{\Gamma(\alpha)}x^{\alpha-1}e^{-\lambda x}\,\mathrm{d}x = \frac{1}{\lambda\Gamma(\alpha)}\int_0^{+\infty} t^\alpha e^{-t}\,\mathrm{d}t = \frac{\Gamma(\alpha+1)}{\lambda\Gamma(\alpha)} = \frac{\alpha}{\lambda}.
  $$
  令 $\frac{\alpha}{\lambda} = \bar{X}$，得 $\hat{\lambda}_{\mathrm{ME}} = \frac{\alpha}{\bar{X}}$。
- **最大似然估计**：
  对 $x_i > 0$，似然函数与对数似然函数为
  $$
  L(\lambda) = \frac{\lambda^{n\alpha}}{[\Gamma(\alpha)]^n} \left(\prod_{i=1}^n x_i\right)^{\alpha-1} e^{-\lambda\sum_{i=1}^n x_i}, \qquad \ln L(\lambda) = n\alpha\ln\lambda - n\ln\Gamma(\alpha) + (\alpha-1)\sum_{i=1}^n \ln x_i - \lambda\sum_{i=1}^n x_i.
  $$
  令 $\frac{\mathrm{d}\ln L(\lambda)}{\mathrm{d}\lambda} = \frac{n\alpha}{\lambda} - \sum_{i=1}^n x_i = 0$，解得 $\hat{\lambda}_{\mathrm{MLE}} = \frac{n\alpha}{\sum_{i=1}^n X_i} = \frac{\alpha}{\bar{X}}$。

  密度中乘在 $x$ 前的是率参数 $\lambda$；对数似然二阶导数为 $-n\alpha/\lambda^2<0$，所以得到的正解是唯一最大值点。

### （4）泊松分布 $P(\lambda)$（$\lambda > 0$ 未知）
- **矩估计**：
  $EX = \lambda$，令 $\lambda = \bar{X}$，得 $\hat{\lambda}_{\mathrm{ME}} = \bar{X}$。
- **最大似然估计**：
  分布律 $P\{X=x\} = \frac{\lambda^x}{x!}e^{-\lambda}$（$x=0,1,2,\dots$）。似然函数与对数似然函数为
  $$
  L(\lambda) = \frac{\lambda^{\sum_{i=1}^n x_i}}{\prod_{i=1}^n x_i!} e^{-n\lambda}, \qquad \ln L(\lambda) = \left(\sum_{i=1}^n x_i\right)\ln\lambda - n\lambda - \sum_{i=1}^n \ln(x_i!).
  $$
  令 $\frac{\mathrm{d}\ln L(\lambda)}{\mathrm{d}\lambda} = \frac{\sum_{i=1}^n x_i}{\lambda} - n = 0$（$\sum x_i > 0$），解得 $\hat{\lambda}_{\mathrm{MLE}} = \bar{X}$。

  当 $\sum_i x_i>0$，对数似然导数在 $\bar x$ 处由正转负。若全部为零，$L(\lambda)=e^{-n\lambda}$ 随 $\lambda\downarrow0$ 趋于 $1$，题设 $\lambda>0$ 时上确界取不到；形式矩解 $0$ 也超出参数域。

### 检验
教材印刷页 287 列出以上常用公式（注意第（1）题中 $\frac{2\bar{X}-1}{1-\bar{X}} = \frac{1-2\bar{X}}{\bar{X}-1}$ 仅为分子分母同乘 $-1$ 的等价写法）。
