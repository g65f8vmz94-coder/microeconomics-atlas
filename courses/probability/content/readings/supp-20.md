# 由分布函数求概率与密度

## 题目与条件

已知 $F_X(x)$ 在 $x<1$ 时为零，在 $1\le x<e$ 时为 $\ln x$，在 $x\ge e$ 时为一。求 $P(X<2)$、$P(0<X\le3)$、$P(2<X<5/2)$ 及概率密度。

## 完整解答

**已知：**

$$F_X(x)=\begin{cases}
0,&x<1,\\
\ln x,&1\le x<e,\\
1,&x\ge e.
\end{cases}$$

分布函数在1、$e$ 处均连续，故这些点没有额外的点概率。

### （1）三个概率

$$P(X<2)=F_X(2)=\boxed{\ln2\approx0.693147}.$$

由于 $e<3$，且随机变量落在 $[1,e]$ 内的概率为1，

$$P(0<X\le3)=F_X(3)-F_X(0)=\boxed1.$$

$$P\left(2<X<\frac52\right)=F_X\left(\frac52\right)-F_X(2)
=\ln\frac52-\ln2=\boxed{\ln\frac54\approx0.223144}.$$

### （2）概率密度

对分布函数求导：

$$\boxed{f_X(x)=\begin{cases}
\dfrac1x,&1<x<e,\\
0,&\text{其他}.
\end{cases}}$$

密度在有限个端点的具体取值不影响概率。
