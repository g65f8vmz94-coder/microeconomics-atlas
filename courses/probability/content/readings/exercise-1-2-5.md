# 按互斥部分合并三个事件

## 题目与条件

- **教材来源**：龙永红《概率论与数理统计》（第四版）练习 1.2 第 5 题（教材印刷页 15 / PDF 页 25；书后简答印刷页 270 / PDF 页 280）。
- **原题内容**：
  已知 $P(A) = 0.4$，$P(B\bar{A}) = 0.2$，$P(C\bar{A}\bar{B}) = 0.1$，求 $P(A + B + C)$。
- **符号与题眼辨析**：
  - 题干并没有给出 $P(B)$、$P(C)$ 以及各交集的概率，因此**不能直接套用三事件容斥公式**；
  - 相反，题目给的恰恰是“$A$”“$A$ 不发生但 $B$ 发生（$B\bar{A}$）”“$A, B$ 都不发生但 $C$ 发生（$C\bar{A}\bar{B}$）”这三个**互不相容增量块**的概率！

## 完整解答

### 1. 本步问题与互斥分解构造

如何把三事件并集 $A + B + C$（即 $A \cup B \cup C$）写成题目所给那三个事件 $A$、$B\bar{A}$、$C\bar{A}\bar{B}$ 的并？

- **逐步剥离增量**：
  1. 先收入整个事件 $A$；
  2. 对 $A + B$，在 $A$ 之外新增加的区域恰好是“$B$ 发生而 $A$ 不发生”，即 $B\bar{A}$，且由集合关系得 $A \cup B = A \cup B\bar{A}$；
  3. 再并入 $C$ 时，需要且仅需要补充那些既不在 $A$ 里也不在 $B$ 里、只属于 $C$ 的样本点，即 $C \cap \overline{A \cup B} = C\bar{A}\bar{B}$。
- **验证三块两两互不相容**：
  - $A \cap (B\bar{A}) = (A \cap \bar{A}) \cap B = \emptyset$；
  - $A \cap (C\bar{A}\bar{B}) = (A \cap \bar{A}) \cap (C\bar{B}) = \emptyset$；
  - $(B\bar{A}) \cap (C\bar{A}\bar{B}) = (B \cap \bar{B}) \cap (C\bar{A}) = \emptyset$。
- **验证三块并集等于 $A \cup B \cup C$**（用事件运算律校验）：
  $$\begin{aligned}
  A \cup (B\bar{A}) \cup (C\bar{A}\bar{B})
  &= (A \cup B) \cup \big(C \cap \overline{A \cup B}\big) \\
  &= \big[(A \cup B) \cup C\big] \cap \big[(A \cup B) \cup \overline{A \cup B}\big] \\
  &= (A \cup B \cup C) \cap \Omega \\
  &= A \cup B \cup C = A + B + C.
  \end{aligned}$$

### 2. 直接应用有限可加性计算概率

既然三块 $A$、$B\bar{A}$、$C\bar{A}\bar{B}$ 两两互不相容，由有限可加性（性质 2），直接将已知概率相加：
$$\begin{aligned}
P(A + B + C)
&= P(A) + P(B\bar{A}) + P(C\bar{A}\bar{B}) \\
&= 0.4 + 0.2 + 0.1 \\
&= 0.7.
\end{aligned}$$

### 3. 最终答案与检验

- **最终答案**：$P(A + B + C) = 0.7$。
- **合理性检验**：
  1. 对照教材书后简答印刷页 270（PDF 页 280）：`5. 0.7.`，完全一致；
  2. 有界性与互补检验：剩余未纳入 $A+B+C$ 的部分为 $\bar{A}\bar{B}\bar{C}$，其概率为 $1 - 0.7 = 0.3 \in [0, 1]$，完全合法。
