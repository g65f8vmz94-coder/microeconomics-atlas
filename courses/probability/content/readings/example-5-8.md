# 指数分布平均寿命与生存概率的最大似然估计

## 题目与条件

延续 §5.1 例 5.1 的试验：设某种型号电子元件的寿命 $X$（单位：$\mathrm{h}$）服从指数分布 $f(x;\theta) = \frac{1}{\theta}e^{-\frac{x}{\theta}}$（$x>0$），$\theta > 0$ 未知。在独立同分布的抽样模型下，测得 $n=9$ 个正的寿命值：
$$
168, 130, 169, 143, 174, 198, 108, 212, 252 \quad (\bar{x} \approx 172.7).
$$
试求该元件的平均寿命 $\theta = EX$ 以及概率 $P\{X > 180\}$ 的最大似然估计值。

教材依据：龙永红《概率论与数理统计》（第四版）。数据见例 5.1（印刷页 159，PDF 第 169 页），本题见印刷页 166，PDF 第 176 页。

## 完整解答

1. **求平均寿命 $\theta = EX$ 的最大似然估计量**：
   对任意样本观测值 $x_i > 0$（$i=1,\dots,n$），似然函数为
   $$
   L(\theta) = \prod_{i=1}^n \frac{1}{\theta}e^{-\frac{x_i}{\theta}} = \theta^{-n}\exp\left\{-\frac{1}{\theta}\sum_{i=1}^n x_i\right\}.
   $$
   取自然对数得
   $$
   \ln L(\theta) = -n\ln\theta - \frac{1}{\theta}\sum_{i=1}^n x_i.
   $$
   对 $\theta$ 求导并令其为 $0$：
   $$
   \frac{\mathrm{d}\ln L(\theta)}{\mathrm{d}\theta} = -\frac{n}{\theta} + \frac{1}{\theta^2}\sum_{i=1}^n x_i = 0 \implies \theta_0 = \frac{1}{n}\sum_{i=1}^n x_i = \bar{x}.
   $$
   因为驻点唯一（且当 $\theta < \bar{x}$ 时导数为正、$\theta > \bar{x}$ 时导数为负），故 $\hat{\theta} = \bar{X}$ 是 $\theta$ 的最大似然估计量。代入 $\bar{x} = \frac{1554}{9} \approx 172.7$，得平均寿命的最大似然估计值为
   $$
   \hat{\theta} = \bar{x} \approx 172.7\ (\mathrm{h}).
   $$

2. **利用不变性求 $P\{X > 180\}$ 的最大似然估计值**：
   由指数分布密度函数积分，待估概率为 $\theta$ 的函数：
   $$
   g(\theta) = P\{X > 180\} = \int_{180}^{+\infty} \frac{1}{\theta}e^{-\frac{x}{\theta}}\,\mathrm{d}x = e^{-\frac{180}{\theta}}.
   $$
   因为 $g(\theta) = e^{-180/\theta}$ 在 $\theta \in (0,+\infty)$ 上严格单调连续（存在单值反函数），由**最大似然估计的不变性**可知，$P\{X>180\}$ 的最大似然估计量为 $e^{-\frac{180}{\bar{X}}}$。用九个观测的总和先计算，再作最后一次舍入：
   $$
   \widehat{P\{X>180\}}
   =\exp\!\left(-\frac{180\times9}{1554}\right)
   \approx0.352582\approx0.353.
   $$
   若先把样本均值取成 $172.7$ 小时，得到 $e^{-180/172.7}\approx0.352653$。两种算法保留三位小数都与书上相同。

3. **检验**：
   平均寿命约 $172.7\ \mathrm{h}$，因此寿命超过 $180\ \mathrm{h}$ 的概率应略小于 $e^{-1} \approx 0.3679$；估计值 $0.353 < 0.3679$，数值合理，且与教材印刷 p.166 完全一致。
