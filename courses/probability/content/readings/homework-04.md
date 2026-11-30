# 两次考试、全概率与贝叶斯公式

## 题目与条件

一名学生接连参加同一课程的两次考试。第一次及格的概率为 $p$；若第一次及格，则第二次及格的概率也为 $p$；若第一次不及格，则第二次及格的概率为 $\frac p2$。

1. 若至少有一次及格就能取得某种资格，求取得该资格的概率；
2. 已知第二次已经及格，求第一次及格的概率。

令

$$
A=\{\text{第一次及格}\},\qquad B=\{\text{第二次及格}\}.
$$

题设可以翻译为

$$
P(A)=p,\qquad P(B\mid A)=p,\qquad
P(B\mid\bar A)=\frac p2.
$$

## 完整解答

### 题型识别与建模对象

这是树状分支下的全概率与贝叶斯问题。

第二次及格的概率取决于第一次考试的结果，因此不能直接假设 $A$、$B$ 相互独立。应当先按照第一次及格与否，将样本空间分成 $A$ 和 $\bar A$ 两个分支。

### 解题思路

- “至少有一次及格”可以分成两个互不相容的路径：
  1. 第一次及格；
  2. 第一次不及格、第二次及格。
- “已知第二次及格，反推第一次及格”是典型的贝叶斯公式：

$$
P(A\mid B)=\frac{P(AB)}{P(B)}.
$$

其中分母 $P(B)$ 要使用全概率公式求出。

### 逐步推导

##### （1）取得资格的概率

取得资格的事件是 $A\cup B$。为了避免重复计算，可以将它拆成互不相容的两个事件：

$$
A\cup B=A\cup(\bar A B).
$$

因此

$$
\begin{aligned}
P(A\cup B)
&=P(A)+P(\bar A B)\\
&=P(A)+P(\bar A)P(B\mid\bar A)\\
&=p+(1-p)\frac p2\\
&=\frac{3p-p^2}{2}\\
&=\boxed{\frac{p(3-p)}2}.
\end{aligned}
$$

也可以使用补事件验证：

$$
\begin{aligned}
P(A\cup B)
&=1-P(\bar A\bar B)\\
&=1-P(\bar A)P(\bar B\mid\bar A)\\
&=1-(1-p)\left(1-\frac p2\right)\\
&=\frac{p(3-p)}2.
\end{aligned}
$$

##### （2）已知第二次及格，求第一次及格的概率

先求分子。第一次和第二次都及格的概率为

$$
\begin{aligned}
P(AB)
&=P(A)P(B\mid A)\\
&=p\cdot p=p^2.
\end{aligned}
$$

再由全概率公式求第二次及格的概率：

$$
\begin{aligned}
P(B)
&=P(A)P(B\mid A)+P(\bar A)P(B\mid\bar A)\\
&=p\cdot p+(1-p)\frac p2\\
&=\frac{p(p+1)}2.
\end{aligned}
$$

所以，当 $p>0$ 时，

$$
\begin{aligned}
P(A\mid B)
&=\frac{P(AB)}{P(B)}\\
&=\frac{p^2}{\frac{p(p+1)}2}\\
&=\boxed{\frac{2p}{p+1}}.
\end{aligned}
$$

### 结论

取得资格的概率为

$$
\boxed{P(A\cup B)=\frac{p(3-p)}2}.
$$

已知第二次及格时，第一次及格的概率为

$$
\boxed{P(A\mid B)=\frac{2p}{p+1}},\qquad p>0.
$$
