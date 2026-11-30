# 概率密度的凸组合

## 题目与条件

$f,g$ 均为概率密度，证明 $h(x)=\alpha f(x)+(1-\alpha)g(x)$（$0\le\alpha\le1$）也是概率密度。

## 完整解答

由于 $f(x),g(x)\ge0$（几乎处处），且 $\alpha,1-\alpha\ge0$，故

$$h(x)\ge0\quad\text{（几乎处处）}.$$

又有

$$\int_{-\infty}^{\infty}h(x)\,dx
=\alpha\int_{-\infty}^{\infty}f(x)\,dx
+(1-\alpha)\int_{-\infty}^{\infty}g(x)\,dx
=\alpha+(1-\alpha)=1.$$

因此 $h$ 满足非负性与归一化条件，**也是概率密度函数**。
