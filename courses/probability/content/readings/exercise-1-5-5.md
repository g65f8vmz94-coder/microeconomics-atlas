# 三个独立事件取补后的独立性

## 题目与条件

- **教材来源**：龙永红《概率论与数理统计》（第四版）练习 1.5 第 5 题（教材印刷页 38 / PDF 页 48）。
- **相关学习**　[复习要点](review-1-5.html#formal-2)
- **原题内容**：
  若事件 $A, B, C$ 相互独立，证明 $\bar{A}, \bar{B}, C$ 亦相互独立。
- **证明目标与展开清单**：
  已知 $A, B, C$ 满足定义 1.6（相互独立），即同时成立以下四条等式：
  1. $P(AB) = P(A)P(B)$；
  2. $P(AC) = P(A)P(C)$；
  3. $P(BC) = P(B)P(C)$；
  4. $P(ABC) = P(A)P(B)P(C)$。

  要直接证明 $\bar{A}, \bar{B}, C$ **相互独立**（不可混用只验证两两独立，也不能只验证三者交！），依据定义 1.6 必须完整验证它们的全部 **4 条**子集乘积等式：
  - 两两乘积（3 条）：$P(\bar{A}\bar{B}) = P(\bar{A})P(\bar{B})$、$P(\bar{A}C) = P(\bar{A})P(C)$、$P(\bar{B}C) = P(\bar{B})P(C)$；
  - 三者乘积（1 条）：$P(\bar{A}\bar{B}C) = P(\bar{A})P(\bar{B})P(C)$。

## 完整解答

### 1. 逐项验证三条“两两独立”等式

##### （a）验证 $P(\bar{A} C) = P(\bar{A}) P(C)$
将事件 $C$ 拆分为与 $A$ 相交和与 $\bar{A}$ 相交的两块互斥并集：$C = (AC) \cup (\bar{A}C)$。由有限可加性与已知 $P(AC) = P(A)P(C)$：
$$\begin{aligned}
P(\bar{A} C) &= P(C) - P(AC) \\
             &= P(C) - P(A) P(C) \\
             &= \big[1 - P(A)\big] P(C) \\
             &= P(\bar{A}) P(C).
\end{aligned}$$

##### （b）验证 $P(\bar{B} C) = P(\bar{B}) P(C)$
与（a）完全对称，利用 $C = (BC) \cup (\bar{B}C)$ 及 $P(BC) = P(B)P(C)$：
$$\begin{aligned}
P(\bar{B} C) &= P(C) - P(BC) \\
             &= P(C) - P(B) P(C) \\
             &= \big[1 - P(B)\big] P(C) \\
             &= P(\bar{B}) P(C).
\end{aligned}$$

##### （c）验证 $P(\bar{A} \bar{B}) = P(\bar{A}) P(\bar{B})$
利用第一对偶律（德摩根律）$\bar{A}\bar{B} = \overline{A \cup B}$、性质 3 与一般加法公式（性质 6），并代入 $P(AB) = P(A)P(B)$：
$$\begin{aligned}
P(\bar{A}\bar{B}) &= 1 - P(A \cup B) \\
                  &= 1 - \big[P(A) + P(B) - P(AB)\big] \\
                  &= 1 - P(A) - P(B) + P(A) P(B) \\
                  &= \big[1 - P(A)\big]\big[1 - P(B)\big] \\
                  &= P(\bar{A}) P(\bar{B}).
\end{aligned}$$

---

### 2. 验证第 4 条“三者联合独立”等式 $P(\bar{A}\bar{B}C) = P(\bar{A})P(\bar{B})P(C)$

- **本步问题**：如何在已知 $A, B, C$ 全部独立等式的条件下，同时把两个取补事件 $\bar{A}\bar{B}$ 与 $C$ 的三交概率拆开？
- **推导过程**：
  利用德摩根律 $\bar{A}\bar{B} = \overline{A \cup B}$，事件 $\bar{A}\bar{B}C$ 恰好等于从事件 $C$ 中刨除落在 $(A \cup B)$ 里面的部分，即差事件：
  $$\bar{A}\bar{B}C = C \cap \overline{A \cup B} = C - (A \cup B).$$
  注意集合第一分配律：$C \cap (A \cup B) = (AC) \cup (BC)$，因此由差事件概率公式（性质 4）与一般加法公式（性质 6）：
  $$\begin{aligned}
  P(\bar{A}\bar{B}C)
  &= P(C) - P\big((AC) \cup (BC)\big) \\
  &= P(C) - \big[P(AC) + P(BC) - P(ABC)\big] \\
  &= P(C) - P(AC) - P(BC) + P(ABC).
  \end{aligned}$$
  代入题设给出的三个独立乘积公式（$P(AC)=P(A)P(C)$、$P(BC)=P(B)P(C)$、$P(ABC)=P(A)P(B)P(C)$），并提取公因式 $P(C)$：
  $$\begin{aligned}
  P(\bar{A}\bar{B}C)
  &= P(C) - P(A)P(C) - P(B)P(C) + P(A)P(B)P(C) \\
  &= \big[1 - P(A) - P(B) + P(A)P(B)\big] P(C) \\
  &= \big[1 - P(A)\big]\big[1 - P(B)\big] P(C) \\
  &= P(\bar{A}) P(\bar{B}) P(C).
  \end{aligned}$$

---

### 3. 完整总结论

上面已经逐一严密证得 $\bar{A}, \bar{B}, C$ 之间所有 $2$ 元子集与 $3$ 元全集的概率均等于各事件概率的连乘积，因此依据定义 1.6，$\bar{A}, \bar{B}, C$ **相互独立**。证毕。

- 本题也是性质 1 在 $n=3,m=2$ 时的特例。若只知道原事件两两独立，前面三条二元乘积仍成立；是否还有三元乘积，需要另行核对 $P(ABC)=P(A)P(B)P(C)$。
