# 泊松分布乘客数的二项稀释（条件概率、全概率泊松化与期望）

## 题目与条件

来源：龙永红《概率论与数理统计》（第四版）第 2 章习题二第 11 题（印刷页第 84 页，PDF 第 94 页；书末答案见印刷页第 276 页，PDF 第 286 页）。

某班车起点站上车乘客人数 $X$ 服从参数为 $\lambda$（$\lambda > 0$）的泊松分布。每位乘客在中途下车的概率为 $p$（$0 < p < 1$），给定发车人数后，各位乘客是否中途下车相互独立，且每个人的下车概率仍为 $p$。以随机变量 $Y$ 表示中途下车的人数，求：
1. 在发车时有 $n$ 个乘客（$X = n$）的条件下，中途有 $m$ 人下车的条件概率 $P\{Y = m \mid X = n\}$；
2. 中途下车人数 $Y$ 的概率分布；
3. 平均中途有多少人下车（即数学期望 $EY$）。

---

## 完整解答

### 模型结构说明（经典的“泊松随机稀释 / 复合二项—泊松模型”）

这是一道由两层随机性嵌套构成的综合题：
- **第一层（总人数随机）**：起发人数 $X \sim P(\lambda)$，即 $P\{X = n\} = \dfrac{\lambda^n}{n!} e^{-\lambda}$（$n = 0, 1, 2, \dots$）；
- **第二层（给定人数后的独立选择）**：一旦起点站上来了 $X = n$ 位乘客，每位乘客就像一次独立的伯努利试验，以概率 $p$ 选择中途下车，以 $1 - p$ 留在车上。两层结合起来，就构成了无穷和式形式的全概率公式。

### 逐问详细求解

#### (1) 求条件概率 $P\{Y = m \mid X = n\}$
在已知发车时共有 $n$ 名乘客（$X = n$）的条件下，因为这 $n$ 名乘客相互独立且每人下车概率恒为 $p$，所以中途下车人数 $Y$ 在条件 $\{X = n\}$ 下服从参数为 $(n, p)$ 的**二项分布**。因此：
- 当 $n = 0$ 时，只能有 $m = 0$ 且 $P\{Y = 0 \mid X = 0\} = 1 = \mathrm{C}_0^0 p^0 (1-p)^0$；
- 一般地，对任意给定整数 $n \ge 0$ 与 $m = 0, 1, 2, \dots, n$：
  $$
  P\{Y = m \mid X = n\} = \mathrm{C}_n^m p^m (1 - p)^{n - m}, \qquad m = 0, 1, 2, \dots, n
  $$
  （当 $m > n$ 时，中途下车人数不可能超过起点总人数，故条件概率为 $0$）。

#### (2) 求中途下车人数 $Y$ 的概率分布
随机变量 $Y$ 的全部可能取值为非负整数 $m = 0, 1, 2, \dots$。事件 $\{X = n\}$（$n = 0, 1, 2, \dots$）构成样本空间的一个可列完备事件组（划分），而只有在 $n \ge m$ 的分支上才可能出现 $Y = m$（因为 $n < m$ 时 $P\{Y = m \mid X = n\} = 0$）。应用**可列无穷形式的全概率公式**：
$$
\begin{aligned}
P\{Y = m\} &= \sum_{n=0}^{\infty} P\{X = n\} P\{Y = m \mid X = n\} \\
           &= \sum_{n=m}^{\infty} \frac{\lambda^n}{n!} e^{-\lambda} \cdot \mathrm{C}_n^m p^m (1 - p)^{n - m}.
\end{aligned}
$$
把组合数展开为阶乘 $\mathrm{C}_n^m = \dfrac{n!}{m! (n - m)!}$ 并将 $n!$ 约掉，提取与求和指标 $n$ 无关的因子 $\dfrac{(\lambda p)^m}{m!} e^{-\lambda}$ 到和号外面：
$$
\begin{aligned}
P\{Y = m\} &= \sum_{n=m}^{\infty} \frac{\lambda^m \lambda^{n-m}}{n!} e^{-\lambda} \cdot \frac{n!}{m! (n - m)!} p^m (1 - p)^{n - m} \\
           &= \frac{(\lambda p)^m}{m!} e^{-\lambda} \sum_{n=m}^{\infty} \frac{\big[\lambda (1 - p)\big]^{n - m}}{(n - m)!}.
\end{aligned}
$$
在剩下的无穷级数中作下标平移 $k = n - m$（$k = 0, 1, 2, \dots$），由指数函数麦克劳林展开式 $\sum_{k=0}^{\infty} \frac{x^k}{k!} = e^x$ 得：
$$
\sum_{k=0}^{\infty} \frac{\big[\lambda (1 - p)\big]^k}{k!} = e^{\lambda (1 - p)}.
$$
代回乘积并化简指数：
$$
\begin{aligned}
P\{Y = m\} &= \frac{(\lambda p)^m}{m!} e^{-\lambda} \cdot e^{\lambda (1 - p)} \\
           &= \frac{(\lambda p)^m}{m!} e^{-\lambda + \lambda - \lambda p} \\
           &= \frac{(\lambda p)^m}{m!} e^{-\lambda p}, \qquad m = 0, 1, 2, \dots
\end{aligned}
$$
这说明一个非常优美且重要的结论：**中途下车人数 $Y$ 仍然服从泊松分布，只是强度参数按比例稀释为 $\lambda p$，即 $Y \sim P(\lambda p)$！**

#### (3) 求平均中途下车人数 $EY$
因为第 (2) 问已经严格求出 $Y \sim P(\lambda p)$，由参数为 $\mu$ 的泊松变量的均值等于 $\mu$（教材式 (2.61)）立即得出：
$$
EY = \lambda p.
$$

### 结果汇总与检验

- (1) $P\{Y = m \mid X = n\} = \mathrm{C}_n^m p^m (1 - p)^{n - m}$，$m = 0, 1, \dots, n$；
- (2) $Y \sim P(\lambda p)$，即 $P\{Y = m\} = \dfrac{(\lambda p)^m}{m!} e^{-\lambda p}$，$m = 0, 1, 2, \dots$；
- (3) $EY = \lambda p$。

与教材印刷页第 276 页参考答案完全一致！

**直观检验与对称扩展**：
- 均值极其合乎直觉：起点站平均上来 $EX = \lambda$ 位乘客，每人以概率 $p$ 中途下车，于是平均有 $\lambda p$ 人中途下车；
- 由完全对称的推导可知，一直坐到终点站下车的人数 $Z = X - Y$ 也必服从泊松分布 $P(\lambda(1 - p))$，且进一步（结合第 3 章）还会发现 $Y$ 与 $Z$ 竟然相互独立！
