# 正态寿命的最大标准差

## 题目与条件

$X\sim N(160,\sigma^2)$，要求 $P(120<X\le200)\ge0.80$，求允许的最大 $\sigma$。

## 完整解答

标准化并利用对称性：

$$P(120<X\le200)=\Phi\left(\frac{40}{\sigma}\right)
-\Phi\left(-\frac{40}{\sigma}\right)
=2\Phi\left(\frac{40}{\sigma}\right)-1.$$

因此要求

$$\Phi\left(\frac{40}{\sigma}\right)\ge0.9
\iff\frac{40}{\sigma}\ge\Phi^{-1}(0.9).$$

$$\boxed{\sigma_{\max}=\frac{40}{\Phi^{-1}(0.9)}\approx31.21\text{ h}}.$$

图片中的解答采用查表近似 $\Phi^{-1}(0.9)\approx1.282$，得到 $40/1.282\approx31.20$ h。使用该查表值作答时，写 **31.20 h** 与原图一致。
