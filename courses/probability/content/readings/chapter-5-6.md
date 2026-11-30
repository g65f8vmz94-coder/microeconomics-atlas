# 习题五第 6 题：均匀分布参数 MLE 的无偏修正与置信区间构造

## 题目与条件

设总体 $X \sim U[0, \theta]$，其中 $\theta > 0$ 为未知参数，$(X_1,\dots,X_n)$ 是取自 $X$ 的简单随机样本。
1. 修正 $\theta$ 的最大似然估计 $\hat{\theta}_{\mathrm{MLE}}$ 为无偏估计 $\hat{\theta}$；
2. 利用无偏估计 $\hat{\theta}$ 构造 $\theta$ 的 $1-\alpha$（$0 < \alpha < 1$）置信区间。

## 完整解答

### （1）求最大似然估计并修正为无偏估计
当 $0 \le x_i \le \theta$（$i=1,\dots,n$）时，似然函数 $L(\theta) = \theta^{-n}$（当 $\theta \ge X_{(n)}$），否则为 $0$，其中 $X_{(n)} = \max\{X_1,\dots,X_n\}$。因为 $\theta^{-n}$ 随 $\theta$ 增大而单调减小，故 $\theta$ 的最大似然估计量为
$$
\hat{\theta}_{\mathrm{MLE}} = X_{(n)}.
$$
为检验其无偏性，先求 $X_{(n)}$ 的分布函数与密度函数。对 $0 < x < \theta$：
$$
F_{X_{(n)}}(x) = [P\{X_1 \le x\}]^n = \left(\frac{x}{\theta}\right)^n \implies f_{X_{(n)}}(x) = \frac{nx^{n-1}}{\theta^n}.
$$
计算其数学期望：
$$
E\left[X_{(n)}\right] = \int_0^\theta x \cdot \frac{nx^{n-1}}{\theta^n}\,\mathrm{d}x = \frac{n}{\theta^n}\cdot\frac{\theta^{n+1}}{n+1} = \frac{n}{n+1}\theta.
$$
可见 $X_{(n)}$ 有偏（系统性偏小）。将其乘以常数 $\frac{n+1}{n}$ 进行修正，令
$$
\hat{\theta} = \frac{n+1}{n}X_{(n)},
$$
则 $E\hat{\theta} = \frac{n+1}{n}\cdot\frac{n}{n+1}\theta = \theta$，即 $\hat{\theta} = \frac{n+1}{n}X_{(n)}$ 是 $\theta$ 的无偏估计量。

### （2）利用 $\hat{\theta}$ 构造 $\theta$ 的 $1-\alpha$ 置信区间
基于 $\hat{\theta}$，构造与未知参数 $\theta$ 的比值枢轴量：
$$
U = \frac{n}{n+1}\cdot\frac{\hat{\theta}}{\theta} = \frac{X_{(n)}}{\theta}.
$$
对任意 $u \in (0,1)$，有
$$
F_U(u) = P\left\{\frac{X_{(n)}}{\theta} \le u\right\} = P\{X_{(n)} \le \theta u\} = \left(\frac{\theta u}{\theta}\right)^n = u^n.
$$
由 $U$ 的分布可取 $c_2 = 1$、$c_1 = \sqrt[n]{\alpha}$，使得
$$
P\left\{\sqrt[n]{\alpha} < \frac{X_{(n)}}{\theta} < 1\right\} = 1^n - (\sqrt[n]{\alpha})^n = 1 - \alpha.
$$
不等式变形得 $X_{(n)} < \theta < \frac{X_{(n)}}{\sqrt[n]{\alpha}}$，即 $\theta$ 的 $1-\alpha$ 置信区间为
$$
\left(X_{(n)},\;\; \frac{X_{(n)}}{\sqrt[n]{\alpha}}\right).
$$
用修正后的估计量表示同一区间，两端为
$$
\left(\frac{n}{n+1}\hat{\theta},\;\; \frac{n}{(n+1)\sqrt[n]{\alpha}}\hat{\theta}\right).
$$

### 检验
两问结果均与教材印刷 p.288 答案完全一致。

教材定位：印刷页 204 / PDF 第 214 页。书后简答在印刷页 288 / PDF 第 298 页。
