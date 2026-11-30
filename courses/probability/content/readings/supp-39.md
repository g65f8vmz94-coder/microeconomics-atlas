# 华氏温度转为摄氏温度

## 题目与条件

$T\sim N(98.6,2)$，$\Theta=\frac59(T-32)$，求 $\Theta$ 的密度。

## 完整解答

按正态分布 $N(\mu,\sigma^2)$ 的记号，$E(T)=98.6$，$\operatorname{Var}(T)=2$。

正态变量的线性变换仍为正态：

$$E(\Theta)=\frac59(98.6-32)=37,$$

$$\operatorname{Var}(\Theta)=\left(\frac59\right)^2\times2=\frac{50}{81}.$$

因此

$$\boxed{\Theta\sim N\left(37,\frac{50}{81}\right)}.$$

$$\boxed{f_\Theta(\theta)=\frac9{10\sqrt\pi}
\exp\!\left[-\frac{81(\theta-37)^2}{100}\right],\qquad -\infty<\theta<\infty.}$$
