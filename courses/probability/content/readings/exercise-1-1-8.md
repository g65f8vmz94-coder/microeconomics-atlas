# 用文氏图证明并事件的互斥分解

## 题目与条件

- **教材来源**：龙永红《概率论与数理统计》（第四版）练习 1.1 第 8 题（教材印刷页 9 / PDF 页 19）。
- **相关学习**　[理解讲解](learn-1-2.html#step-inclusion-exclusion)
- **原题内容**：
  证明下列关系式并用文氏图表示：
  $$A \cup B = A \cup (B - A) = (A - B) \cup (B - A) \cup (A \cap B).$$
- **证明目标（完整两重含义）**：
  1. 严格证明三个集合表示包含完全相同的样本点，即 $A \cup B = A \cup (B-A)$ 且 $A \cup B = (A-B) \cup (B-A) \cup (A \cap B)$；
  2. 顺带指出右端两式各自都是**两两互不相容事件的并**，这也是概率加法公式（下一节）的集合前提。

## 完整解答

### 一、严格集合代数证明

为严格证明集合相等，只需证明对样本空间 $\Omega$ 中的任意样本点 $\omega$，它属于左边集合当且仅当它属于右边集合（亦可通过集合分配律与吸收律等价推导，两种方法并呈如下）。

#### 第一式证明：$A \cup B = A \cup (B - A)$

**方法 1（元素逐点归属法）**：
- **从左向右（$A \cup B \subset A \cup (B-A)$）**：
  任取 $\omega \in A \cup B$，则至少满足 $\omega \in A$ 或 $\omega \in B$：
  - 若 $\omega \in A$，显然有 $\omega \in A \cup (B - A)$；
  - 若 $\omega \notin A$，则必有 $\omega \in B$ 且 $\omega \notin A$，即 $\omega \in B - A$，故也有 $\omega \in A \cup (B - A)$。
  因此 $A \cup B \subset A \cup (B - A)$。
- **从右向左（$A \cup (B-A) \subset A \cup B$）**：
  显然 $B - A \subset B$，故 $A \cup (B - A) \subset A \cup B$。
- **互斥性确认**：由于 $B - A = B \cap \bar{A}$，故
  $$A \cap (B - A) = (A \cap \bar{A}) \cap B = \emptyset \cap B = \emptyset.$$
  即 $A$ 与 $B - A$ 互不相容。

**方法 2（事件运算律代数法）**：
利用差集定义 $B - A = B\bar{A}$、第二分配律 $A \cup (B \cap C) = (A \cup B) \cap (A \cup C)$ 以及补集律 $A \cup \bar{A} = \Omega$：
$$\begin{aligned}
A \cup (B - A)
&= A \cup (B \cap \bar{A}) \\
&= (A \cup B) \cap (A \cup \bar{A}) \\
&= (A \cup B) \cap \Omega \\
&= A \cup B.
\end{aligned}$$

---

#### 第二式证明：$A \cup B = (A - B) \cup (B - A) \cup (A \cap B)$

**方法 1（元素逐点归属法）**：
任取样本点 $\omega \in A \cup B$，按照它是否同时属于 $A$、$B$ 穷尽地分成三种互斥情形：
1. $\omega \in A$ 且 $\omega \notin B$ $\iff \omega \in A - B$；
2. $\omega \notin A$ 且 $\omega \in B$ $\iff \omega \in B - A$；
3. $\omega \in A$ 且 $\omega \in B$ $\iff \omega \in A \cap B$。

这三种情况互斥且穷尽了“$\omega \in A$ 或 $\omega \in B$”的所有可能，因此左右两端所含样本点完全相同，等式成立！

**方法 2（事件运算律代数法）**：
先把 $(A - B) \cup (A \cap B)$ 合并：利用第一分配律与 $B \cup \bar{B} = \Omega$，
$$\begin{aligned}
(A - B) \cup (A \cap B)
&= (A \cap \bar{B}) \cup (A \cap B) \\
&= A \cap (\bar{B} \cup B) \\
&= A \cap \Omega = A.
\end{aligned}$$
于是右端简化为 $A \cup (B - A)$，再由已证的第一式即得 $A \cup B$：
$$\begin{aligned}
(A - B) \cup (B - A) \cup (A \cap B)
&= \big[(A - B) \cup (A \cap B)\big] \cup (B - A) \\
&= A \cup (B - A) = A \cup B.
\end{aligned}$$
同时容易逐对检验三块 $(A-B)$、$(B-A)$、$(A \cap B)$ 的互斥性：
- $(A - B) \cap (B - A) = (A\bar{B}) \cap (B\bar{A}) = (A\bar{A})(B\bar{B}) = \emptyset$；
- $(A - B) \cap (A \cap B) = A(\bar{B}B) = \emptyset$；
- $(B - A) \cap (A \cap B) = B(\bar{A}A) = \emptyset$。

---

### 二、文氏图构造说明与三式对比

在矩形样本空间 $\Omega$ 中绘制两个相交的圆 $A$ 和 $B$，整个“花生形”并集区域 $A \cup B$ 可按以下三种等价方式拼出：

| 对应表达式 | 区域划分方式 | 各组成部分说明 | 后续求概率意义 |
| --- | --- | --- | --- |
| $A \cup B$ | 两个有重叠的完整圆并集 | 左圆 $A$ 与右圆 $B$ 直接重叠覆盖 | 不能直接将两圆面积相加（$AB$ 算了两遍） |
| $A \cup (B - A)$ | 左全圆 + 右新月 | 完整的圆 $A$，加上剔除交集后的右月牙形区域 $B - A$ | 互斥两块直接相加：$P(A \cup B) = P(A) + P(B - A)$ |
| $(A - B) \cup (B - A) \cup (A \cap B)$ | 左新月 + 右新月 + 中间透镜 | “仅 $A$”左月牙 $A - B$、“仅 $B$”右月牙 $B - A$、中心公共透镜区 $A \cap B$ | 互斥三块分解，也可写成 $P(A)+P(B)-P(AB)$ 的集合基础 |
