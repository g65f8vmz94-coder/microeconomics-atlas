# 事件运算与概率公式

## 题目与条件

原题位于第一次作业 PDF 第 1 页，原页仅显示小题号“（2）”。已知

$$
P(A)=\frac12,\quad P(B)=\frac13,\quad P(C)=\frac15,
$$

$$
P(AB)=\frac1{10},\quad P(AC)=\frac1{15},\quad
P(BC)=\frac1{20},\quad P(ABC)=\frac1{30}.
$$

求下列事件的概率：

$$
A\cup B,\quad \bar A\bar B,\quad A\cup B\cup C,
\quad \bar A\bar B\bar C,\quad \bar A\bar B C,
\quad (\bar A\bar B)\cup C.
$$

这里相邻书写表示交集，例如

$$
AB=A\cap B,\qquad BC=B\cap C.
$$

## 完整解答

### 题型识别与建模对象

这是“事件运算 + 概率加法公式”题。关键不是套一个统一公式，而是先把每个符号翻译成事件关系：

- 横线表示补事件；
- 相邻书写表示交集；
- $\cup$ 表示并集；
- “只有 $C$ 发生”表示 $\bar A\bar B C$；
- “三个事件都不发生”表示 $\bar A\bar B\bar C$。

### 解题思路

题目已经给出三个两两交集 $P(AB)$、$P(AC)$、$P(BC)$ 以及三者交集 $P(ABC)$。因此：

- 两事件并集使用两事件加法公式；
- 三事件并集使用容斥公式；
- “都不发生”使用补事件；
- “只有 $C$ 发生”从 $C$ 中排除同时发生 $A$ 或 $B$ 的部分。

### 逐步推导

##### （1）求 $P(A\cup B)$

使用两事件加法公式：

$$
\begin{aligned}
P(A\cup B)
&=P(A)+P(B)-P(AB)\\
&=\frac12+\frac13-\frac1{10}\\
&=\frac{11}{15}.
\end{aligned}
$$

减去 $P(AB)$，是因为 $A$ 与 $B$ 的公共部分在 $P(A)+P(B)$ 中被重复计算了一次。

##### （2）求 $P(\bar A\bar B)$

原图在 $A$ 和 $B$ 上各有一条横线。两件事都没有发生就是并事件的补事件。

$$P(\bar A\bar B)=1-P(A\cup B)=1-\frac{11}{15}=\frac{4}{15}.$$

##### （3）求 $P(A\cup B\cup C)$

使用三事件的容斥公式：

$$
\begin{aligned}
P(A\cup B\cup C)
={}&P(A)+P(B)+P(C)\\
&-P(AB)-P(AC)-P(BC)+P(ABC).
\end{aligned}
$$

代入数据：

$$
\begin{aligned}
P(A\cup B\cup C)
&=\frac12+\frac13+\frac15
-\frac1{10}-\frac1{15}-\frac1{20}+\frac1{30}\\
&=\frac{30+20+12-6-4-3+2}{60}\\
&=\frac{51}{60}=\frac{17}{20}.
\end{aligned}
$$

最后加回 $P(ABC)$，是因为三者公共部分在减去三个两两交集时被多减了一次。

##### （4）求 $P(\bar A\bar B\bar C)$

$\bar A\bar B\bar C$ 表示三个事件都不发生，它正是 $A\cup B\cup C$ 的补事件。由德摩根律：

$$
\bar A\bar B\bar C=\overline{A\cup B\cup C}.
$$

因此

$$
P(\bar A\bar B\bar C)
=1-P(A\cup B\cup C)
=1-\frac{17}{20}
=\frac3{20}.
$$

##### （5）求 $P(\bar A\bar B C)$

$\bar A\bar B C$ 表示“只有 $C$ 发生”。从整个事件 $C$ 中去掉同时落入 $A$ 或 $B$ 的部分：

$$
\begin{aligned}
P(\bar A\bar B C)
&=P(C)-P(AC)-P(BC)+P(ABC)\\
&=\frac15-\frac1{15}-\frac1{20}+\frac1{30}\\
&=\frac7{60}.
\end{aligned}
$$

这里加回 $P(ABC)$ 的原因仍然是：它同时包含在 $AC$ 与 $BC$ 中，刚才被减了两次。

##### （6）求 $P((\bar A\bar B)\cup C)$

先求

$$
P(\bar A\bar B)=1-P(A\cup B)
=1-\frac{11}{15}
=\frac4{15}.
$$

再使用两事件加法公式。注意

$$
(\bar A\bar B)\cap C=\bar A\bar B C,
$$

所以

$$
\begin{aligned}
P((\bar A\bar B)\cup C)
&=P(\bar A\bar B)+P(C)-P(\bar A\bar B C)\\
&=\frac4{15}+\frac15-\frac7{60}\\
&=\frac7{20}.
\end{aligned}
$$

### 结论

$$
\boxed{P(A\cup B)=\frac{11}{15}}
$$

$$
\boxed{P(\bar A\bar B)=\frac4{15}}
$$

$$
\boxed{P(A\cup B\cup C)=\frac{17}{20}}
$$

$$
\boxed{P(\bar A\bar B\bar C)=\frac3{20}}
$$

$$
\boxed{P(\bar A\bar B C)=\frac7{60}}
$$

$$
\boxed{P((\bar A\bar B)\cup C)=\frac7{20}}
$$
