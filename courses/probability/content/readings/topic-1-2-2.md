# 六条概率性质及三事件容斥的完整推导

## 问题与条件

- **来源定位**：龙永红《概率论与数理统计》（第四版）§1.2 四（教材印刷页 13—15 / PDF 页 23—25）；关联习题为练习 1.2 第 3 题；参考郭昕课件 `chap1-1-Guo.pdf`（PDF 页 39—43）与 `chap1-2-Guo.pdf`（PDF 页 1—4）。
- **核心困惑**：教材只给出了性质 1（$P(\emptyset)=0$）与性质 2（有限可加性）的证明，把性质 3—6 与三事件容斥推论都留给了读者，很多同学在推导时会跳过“为什么要先分拆为互斥集合”这一步，或者混淆三事件容斥末尾 $+P(ABC)$ 的符号来源。
- **允许使用的最底端公理与已有结论**：
  - **公理 1**：$P(\Omega) = 1$；
  - **公理 2**：$\forall A,\; P(A) \ge 0$；
  - **公理 3**：对两两互不相容事件列 $A_1, A_2, \dots$，有 $P\left(\bigcup_{i=1}^\infty A_i\right) = \sum_{i=1}^\infty P(A_i)$；
  - **性质 1（教材已证）**：$P(\emptyset) = 0$（令 $A_i = \emptyset$ 代入公理 3）；
  - **性质 2（教材已证，有限可加性）**：对有限个两两互不相容事件 $A_1, \dots, A_n$，$P\left(\bigcup_{i=1}^n A_i\right) = \sum_{i=1}^n P(A_i)$。

## 完整讲解

任何一条概率性质的推导都遵循同一根逻辑链条：**先把原集合拆成互不相容的并集 $\longrightarrow$ 应用性质 2（有限可加性）或公理 1、2 $\longrightarrow$ 移项或合并。**

### 一、逐条分拆与严格推导（性质 3—6）

#### 1. 性质 3（对立事件公式）：$P(\bar{A}) = 1 - P(A)$
- **核心集合分拆**：样本空间 $\Omega$ 被划分为 $A$ 与 $\bar{A}$ 两个互不相容的块：
  $$\Omega = A \cup \bar{A}, \qquad A \cap \bar{A} = \emptyset.$$
- **概率推导**：对等式两端取概率，左端用公理 1（$P(\Omega)=1$），右端用性质 2（有限可加性）：
  $$1 = P(\Omega) = P(A \cup \bar{A}) = P(A) + P(\bar{A}).$$
  移项即得：$P(\bar{A}) = 1 - P(A)$。

#### 2. 性质 4（差事件概率与单调性）：$P(A - B) = P(A) - P(AB)$；特别地，若 $A \supset B$，则 $P(A - B) = P(A) - P(B)$ 且 $P(A) \ge P(B)$
- **核心集合分拆**：把事件 $A$ 按是否同时发生 $B$ 拆为两块：
  $$A = (A - B) \cup (AB), \qquad (A - B) \cap (AB) = (A\bar{B}) \cap (AB) = \emptyset.$$
- **概率推导**：由性质 2 得
  $$P(A) = P(A - B) + P(AB) \implies P(A - B) = P(A) - P(AB).$$
- **包含特例 $A \supset B$ 的推论**：
  - 当 $A \supset B$（即 $B \subset A$）时，公共交集恰等于较小集合 $B$，即 $AB = B$，直接代入得：
    $$P(A - B) = P(A) - P(B).$$
  - 又由公理 2 非负性知 $P(A - B) \ge 0$，于是 $P(A) - P(B) \ge 0$，即：
    $$P(A) \ge P(B) \quad (\text{概率的单调性}).$$
- **防错提示**：若未确认 $A \supset B$，绝不能把 $P(A - B)$ 写成 $P(A) - P(B)$（反例：若 $A, B$ 互斥且概率均为 $0.5$，则 $P(A-B)=P(A)=0.5 \ne 0.5-0.5=0$）。

#### 3. 性质 5（概率的有界性）：$0 \le P(A) \le 1$
- **下界证明**：直接由公理 2 得 $P(A) \ge 0$。
- **上界证明**：利用任何事件都是全空间的子集（$A \subset \Omega$），由刚刚证出的性质 4 单调性及公理 1 得：
  $$P(A) \le P(\Omega) = 1.$$
  （也可由性质 3：$P(A) = 1 - P(\bar{A})$，结合公理 2 的 $P(\bar{A}) \ge 0$ 直接得出 $P(A) \le 1$。）

#### 4. 性质 6（一般加法公式）：$P(A \cup B) = P(A) + P(B) - P(AB)$
- **核心集合分拆（练习 1.1 第 8 题第一式）**：把并集拆为完整的 $A$ 与剔除 $A$ 之后的月牙块 $B - A$：
  $$A \cup B = A \cup (B - A), \qquad A \cap (B - A) = \emptyset.$$
- **概率推导**：
  1. 先对互斥并集应用性质 2：$P(A \cup B) = P(A) + P(B - A)$；
  2. 再对 $P(B - A)$ 应用性质 4（注意 $B - A = B - AB$）：$P(B - A) = P(B) - P(AB)$；
  3. 合并两步即得：
     $$P(A \cup B) = P(A) + P(B) - P(AB).$$

---

### 二、推论（三事件容斥公式）的逐行证明

**要证公式**：
$$\begin{aligned}
P(A \cup B \cup C) ={}& P(A) + P(B) + P(C) \\
&- P(AB) - P(AC) - P(BC) + P(ABC).
\end{aligned}$$

**严格推导**：
1. 先将三事件看作两块 $(A \cup B)$ 与 $C$ 的并集，应用性质 6（二事件加法公式）：
   $$P(A \cup B \cup C) = P\big((A \cup B) \cup C\big) = P(A \cup B) + P(C) - P\big((A \cup B)C\big).$$
2. 展开第一项 $P(A \cup B) = P(A) + P(B) - P(AB)$。
3. 对最后一项使用事件第一分配律拆成两事件并集：$(A \cup B)C = (AC) \cup (BC)$。
   再次对 $(AC)$ 与 $(BC)$ 应用性质 6，并注意它们的交集 $(AC) \cap (BC) = ABC$：
   $$\begin{aligned}
   P\big((A \cup B)C\big)
   &= P(AC \cup BC) \\
   &= P(AC) + P(BC) - P\big((AC)(BC)\big) \\
   &= P(AC) + P(BC) - P(ABC).
   \end{aligned}$$
4. 把第 2 步与第 3 步代回第 1 步（特别留神负号分配进括号后，$- (-P(ABC))$ 变成 $+ P(ABC)$）：
   $$\begin{aligned}
   P(A \cup B \cup C)
   &= \big[P(A) + P(B) - P(AB)\big] + P(C) - \big[P(AC) + P(BC) - P(ABC)\big] \\
   &= P(A) + P(B) + P(C) - P(AB) - P(AC) - P(BC) + P(ABC).
   \end{aligned}$$

**为什么末尾是 $+P(ABC)$？（计数核对法）**：考察三集合文氏图正中心的公共小三角区 $ABC$ 在右端每一项中被算的净次数：
- 在 $P(A) + P(B) + P(C)$ 里被加了 $1 + 1 + 1 = 3$ 次；
- 在 $-P(AB) - P(AC) - P(BC)$ 里被减了 $1 + 1 + 1 = 3$ 次；
- 此时该区域净得 $3 - 3 = 0$ 次（被扣光了），必须再加回 $+P(ABC)$ 才使所有区域恰好各被计入 $1$ 次。

### 三、推理链条总览表

| 性质 | 依赖公理 / 前序性质 | 核心集合分拆恒等式 | 常见错用警报 |
| --- | --- | --- | --- |
| 性质 3：$P(\bar{A})=1-P(A)$ | 公理 1 + 性质 2 | $\Omega = A \cup \bar{A}$ | 忘记 $\bar{A}$ 与 $A$ 必须互斥且全覆盖 |
| 性质 4：$P(A-B)=P(A)-P(AB)$ | 性质 2 + 公理 2 | $A = (A-B) \cup AB$ | 未判 $B \subset A$ 就直接写 $P(A)-P(B)$ |
| 性质 5：$0 \le P(A) \le 1$ | 公理 1, 2 + 性质 4 | $A \subset \Omega$ | 算出超过 $1$ 或小于 $0$ 未立即检查 |
| 性质 6：$P(A\cup B)=P(A)+P(B)-P(AB)$ | 性质 2 + 性质 4 | $A \cup B = A \cup (B-A)$ | 非互斥事件漏减 $P(AB)$ |
| 推论：三事件容斥 | 性质 6 + 第一分配律 | $(A\cup B)C = AC \cup BC$ | 末尾错减 $-P(ABC)$ |
