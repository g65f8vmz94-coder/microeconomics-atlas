# 标准正态变量的函数分布

## 题目与条件

设 $X\sim N(0,1)$。分别求 $e^X$、$2X^2+1$ 和 $|X|$ 的密度。

## 完整解答

**已知：**$X\sim N(0,1)$，密度 $\varphi(x)=\frac1{\sqrt{2\pi}}e^{-x^2/2}$。

### （1）Y=e^X

$Y>0$。对 $y>0$，

$$F_Y(y)=P(e^X\le y)=P(X\le\ln y)=\Phi(\ln y).$$

求导得

$$\boxed{f_Y(y)=\begin{cases}
\dfrac1{y\sqrt{2\pi}}\exp\!\left[-\dfrac{(\ln y)^2}{2}\right],&y>0,\\
0,&y\le0.
\end{cases}}$$

### （2）Y=2X²+1

$Y\ge1$。对 $y>1$，

$$F_Y(y)=P\left(|X|\le\sqrt{\frac{y-1}{2}}\right)
=2\Phi\left(\sqrt{\frac{y-1}{2}}\right)-1.$$

令 $a(y)=\sqrt{(y-1)/2}$，则 $a'(y)=1/(4a(y))$，因此

$$f_Y(y)=2\varphi(a(y))a'(y)
=\frac{e^{-(y-1)/4}}{2\sqrt{\pi(y-1)}},\quad y>1.$$

$$\boxed{f_Y(y)=\begin{cases}
\dfrac1{2\sqrt{\pi(y-1)}}\exp\!\left[-\dfrac{y-1}{4}\right],&y>1,\\
0,&y\le1.
\end{cases}}$$

注意：平方变换有正、负两个原像，不能只计一支。密度在 $y\downarrow1$ 时无界，但可积；$P(Y=1)=0$，在端点处将密度定义为0不影响概率。

### （3）Y=|X|

对 $y\ge0$，

$$F_Y(y)=P(-y\le X\le y)=2\Phi(y)-1.$$

$$\boxed{f_Y(y)=\begin{cases}
\sqrt{\dfrac2\pi}e^{-y^2/2},&y>0,\\
0,&y\le0.
\end{cases}}$$
