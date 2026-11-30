# 证明包含与互斥条件下的条件概率性质

## 题目与条件

- **教材来源**：龙永红《概率论与数理统计》（第四版）练习 1.4 第 2 题（教材印刷页 31 / PDF 页 41）。
- **相关学习**　[复习要点](review.html#measure-proof)
- **原题内容**：
  已知 $A$ 是概率空间 $(\Omega, P)$ 上的事件，$P(A) > 0$。证明：
  （1）如果 $B \supset A$，则 $P(B \mid A) = 1$；
  （2）如果 $B_1, B_2$ 是 $(\Omega, P)$ 上的两个事件，且 $B_1 B_2 = \emptyset$，则
  $$P(B_1 + B_2 \mid A) = P(B_1 \mid A) + P(B_2 \mid A).$$
- **证明前提与工具**：
  - 已知条件 $P(A) > 0$ 保证条件概率定义式 $P(\cdot \mid A) = \dfrac{P(\cdot \cap A)}{P(A)}$ 分母非零且良定；
  - 其余推导仅使用原概率测度 $P$ 的性质及事件集合运算律（交集分配律）。

## 完整解答

##### （1）证明：若 $B \supset A$，则 $P(B \mid A) = 1$
- **本步问题**：为什么已知一个比 $A$ 更大的集合 $B$，在 $A$ 发生的条件下 $B$ 就必然发生（概率为 $1$）？
- **严格证明**：
  1. 因为 $B \supset A$（即 $A \subset B$），属于 $A$ 的每一个样本点必定也属于 $B$，因此交集等于较小集合 $A$：
     $$B \cap A = A.$$
  2. 根据条件概率的定义公式（教材式 1.2，由于 $P(A) > 0$ 允许作分母）：
     $$P(B \mid A) = \frac{P(B \cap A)}{P(A)} = \frac{P(A)}{P(A)} = 1.$$
  证毕。

##### （2）证明：若 $B_1 B_2 = \emptyset$，则 $P(B_1 + B_2 \mid A) = P(B_1 \mid A) + P(B_2 \mid A)$
- **本步问题**：如何在固定条件事件 $A$ 之后，把交集事件 $(B_1 + B_2) \cap A$ 拆分成两个互不相容事件并应用原测度 $P$ 的有限可加性？
- **严格证明**：
  1. 根据条件概率的定义公式，分子中的交并结合式用集合第一分配律展开：
     $$(B_1 + B_2) \cap A = (B_1 \cup B_2) \cap A = (B_1 \cap A) \cup (B_2 \cap A).$$
  2. 检查右端两项是否互不相容：已知 $B_1 B_2 = \emptyset$，故
     $$(B_1 \cap A) \cap (B_2 \cap A) = (B_1 \cap B_2) \cap A = \emptyset \cap A = \emptyset.$$
     说明 $B_1 \cap A$ 与 $B_2 \cap A$ 依然是两两互不相容事件！
  3. 对概率测度 $P$ 应用有限可加性（性质 2）：
     $$P\big((B_1 + B_2) \cap A\big) = P\big((B_1 \cap A) \cup (B_2 \cap A)\big) = P(B_1 \cap A) + P(B_2 \cap A).$$
  4. 两边同时除以大于零的常数 $P(A)$，并逆用条件概率定义即得：
     $$\begin{aligned}
     P(B_1 + B_2 \mid A)
     &= \frac{P\big((B_1 + B_2) \cap A\big)}{P(A)} \\
     &= \frac{P(B_1 \cap A) + P(B_2 \cap A)}{P(A)} \\
     &= \frac{P(B_1 \cap A)}{P(A)} + \frac{P(B_2 \cap A)}{P(A)} \\
     &= P(B_1 \mid A) + P(B_2 \mid A).
     \end{aligned}$$
     证毕。

### 结论意义检验

- 第（1）问中取 $B = \Omega$（因为总有 $\Omega \supset A$），立刻得到 $P(\Omega \mid A) = 1$，验证了条件概率测度的规范性；
- 第（2）问说明只要原事件 $B_1, B_2$ 互斥，不管它们各自和条件 $A$ 有什么交叠，限制在 $A$ 内之后仍保持互斥可加；该结论可由公理 3 同理推广到可数个互不相容事件。
