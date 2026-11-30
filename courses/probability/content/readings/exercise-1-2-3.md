# 由概率公理证明性质 3—6 及其推论

## 题目与条件

- **教材来源**：龙永红《概率论与数理统计》（第四版）练习 1.2 第 3 题（教材印刷页 15 / PDF 页 25，对应正文印刷页 12—13）。
- **相关学习**　[复习要点](review-1-2.html#formal-3)
- **原题内容**：
  由概率的公理化定义推导概率测度的其他性质：性质 3—性质 6 以及性质 6 的推论。
- **已给前提（来自定义 1.2 及文中已证部分）**：
  - **公理 1**：$P(\Omega) = 1$；
  - **公理 2**：对任意事件 $A$，$P(A) \ge 0$；
  - **公理 3**：对任意可数个两两互不相容事件 $A_1, A_2, \dots$，$P\left(\bigcup_{i=1}^\infty A_i\right) = \sum_{i=1}^\infty P(A_i)$；
  - **已证性质 1**：$P(\emptyset) = 0$；
  - **已证性质 2（有限可加性）**：对任意有限个两两互不相容事件 $A_1, \dots, A_n$，$P\left(\bigcup_{i=1}^n A_i\right) = \sum_{i=1}^n P(A_i)$。

## 完整解答

##### 1. 证明性质 3（对立事件公式）：$P(\bar{A}) = 1 - P(A)$
- **本步问题**：如何把事件 $A$ 与其对立事件 $\bar{A}$ 联系到规范公理 $P(\Omega) = 1$ 上？
- **证明过程**：
  由对立事件的定义，任何事件 $A$ 与其补事件 $\bar{A}$ 满足：
  $$\Omega = A \cup \bar{A}, \qquad A \cap \bar{A} = \emptyset.$$
  因为 $A$ 与 $\bar{A}$ 互不相容，由有限可加性（性质 2）及规范性（公理 1）：
  $$1 = P(\Omega) = P(A \cup \bar{A}) = P(A) + P(\bar{A}).$$
  移项即得：
  $$P(\bar{A}) = 1 - P(A).$$

##### 2. 证明性质 4（差事件公式与包含单调性）
待证内容：对任意事件 $A, B$，$P(A - B) = P(A) - P(AB)$；特别地，若 $A \supset B$，则（1）$P(A - B) = P(A) - P(B)$，（2）$P(A) \ge P(B)$。
- **证明一般式 $P(A - B) = P(A) - P(AB)$**：
  将事件 $A$ 按样本点是否属于 $B$ 分解成两块互斥并集：
  $$A = (A - B) \cup (AB), \qquad (A - B) \cap (AB) = (A \cap \bar{B}) \cap (A \cap B) = A \cap (\bar{B} \cap B) = \emptyset.$$
  由有限可加性（性质 2）：
  $$P(A) = P(A - B) + P(AB) \implies P(A - B) = P(A) - P(AB).$$
- **证明特例（1）（当 $A \supset B$ 时）**：
  当 $A \supset B$（即 $B \subset A$）时，$B$ 中所有样本点都在 $A$ 中，故 $AB = B$。代入上式立即得：
  $$P(A - B) = P(A) - P(B).$$
- **证明特例（2）（当 $A \supset B$ 时，$P(A) \ge P(B)$）**：
  由非负性（公理 2），事件 $A - B$ 的概率满足 $P(A - B) \ge 0$。结合（1）式即有：
  $$P(A) - P(B) = P(A - B) \ge 0 \implies P(A) \ge P(B).$$

##### 3. 证明性质 5（概率有界性）：$0 \le P(A) \le 1$
- **证明过程**：
  - 由非负性（公理 2），对任何事件 $A$ 直接有 $P(A) \ge 0$；
  - 又对任何事件 $A$ 恒有 $A \subset \Omega$（样本空间包含所有事件），结合性质 4（2）的单调性及公理 1（$P(\Omega)=1$）：
    $$P(A) \le P(\Omega) = 1.$$
  - 合起来即得：$0 \le P(A) \le 1$。

##### 4. 证明性质 6（一般加法公式）：$P(A \cup B) = P(A) + P(B) - P(AB)$
- **本步问题**：$A$ 与 $B$ 未必互斥，不能直接相加，必须先转换成互斥并集。
- **证明过程**：
  1. 利用教材练习 1.1 第 8 题的集合分解式，把并集 $A \cup B$ 拆为 $A$ 与 $B - A$ 两个互不相容事件的并：
     $$A \cup B = A \cup (B - A), \qquad A \cap (B - A) = A \cap (B \cap \bar{A}) = (A \cap \bar{A}) \cap B = \emptyset.$$
  2. 由有限可加性（性质 2）得：
     $$P(A \cup B) = P(A) + P(B - A).$$
  3. 对 $P(B - A)$ 运用已证的性质 4（注意 $BA = AB$）：
     $$P(B - A) = P(B) - P(BA) = P(B) - P(AB).$$
  4. 将第 3 步代入第 2 步即证得：
     $$P(A \cup B) = P(A) + P(B) - P(AB).$$

##### 5. 证明性质 6 的推论（三事件容斥公式）
待证公式：
$$\begin{aligned}
P(A \cup B \cup C) ={}& P(A) + P(B) + P(C) \\
&- P(AB) - P(AC) - P(BC) + P(ABC).
\end{aligned}$$
- **证明过程**：
  1. 先把 $(A \cup B)$ 整体看作一个事件，对两事件 $(A \cup B)$ 与 $C$ 应用性质 6：
     $$P(A \cup B \cup C) = P\big((A \cup B) \cup C\big) = P(A \cup B) + P(C) - P\big((A \cup B)C\big).$$
  2. 对其中的 $P(A \cup B)$ 再次应用性质 6：
     $$P(A \cup B) = P(A) + P(B) - P(AB).$$
  3. 对交并混合事件 $(A \cup B)C$ 使用第一分配律展开，得 $(A \cup B)C = (AC) \cup (BC)$，再对事件 $AC$ 与 $BC$ 应用性质 6（其中交集 $(AC) \cap (BC) = ABC$）：
     $$\begin{aligned}
     P\big((A \cup B)C\big)
     &= P(AC \cup BC) \\
     &= P(AC) + P(BC) - P\big((AC)(BC)\big) \\
     &= P(AC) + P(BC) - P(ABC).
     \end{aligned}$$
  4. 将第 2、3 两步的结果一并代回第 1 步并去括号整理：
     $$\begin{aligned}
     P(A \cup B \cup C)
     &= \big[P(A) + P(B) - P(AB)\big] + P(C) - \big[P(AC) + P(BC) - P(ABC)\big] \\
     &= P(A) + P(B) + P(C) - P(AB) - P(AC) - P(BC) + P(ABC).
     \end{aligned}$$
     证毕。

### 证明严谨性复核

- 所有推导仅依赖公理 1、2、3 经由性质 1、2 向下递推：先有补与差，再有单调有界性，然后推出两事件加法公式，最后借结合律与分配律推出三事件容斥，逻辑无任何循环或跳跃。
