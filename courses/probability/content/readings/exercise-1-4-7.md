# 条件概率等式与不等式的判断

## 题目与条件

- **教材来源**：龙永红《概率论与数理统计》（第四版）练习 1.4 第 7 题（教材印刷页 31—32 / PDF 页 41—42）。
- **原题内容**：
  设 $E, F$ 是两个事件，判断下列各结论是否正确，如果正确，说明理由；如果不正确，给出反例。
  （1）$P(E \cap F) \le P(E \mid F)$；
  （2）$P(E \mid F) = P(F \mid E)$；
  （3）$P(E) + P(F) \le P(E \cup F) + P(F \mid E)$；
  （4）$P(E) \le P(E \mid F)$；
  （5）$P(E \cap F \mid F) = P(E \mid F)$。
- **通用隐含前提**：
  各式中只要出现了条件概率 $P(\cdot \mid F)$ 或 $P(\cdot \mid E)$，默认假定相应的条件事件概率严格大于零（即出现 $P(\cdot\mid F)$ 时 $P(F) > 0$，出现 $P(\cdot\mid E)$ 时 $P(E) > 0$），使公式有意义。

## 完整解答

##### （1）判断 $P(E \cap F) \le P(E \mid F)$
- **结论**：**正确**（在 $P(F) > 0$ 前提下恒成立）。
- **理由**：由乘法公式，
  $$P(E \cap F) = P(F)\, P(E \mid F).$$
  由于 $0 < P(F) \le 1$ 且 $P(E \mid F) \ge 0$，两边乘以不大于 $1$ 的非负数必不增大，故：
  $$P(E \cap F) = P(F)\, P(E \mid F) \le 1 \cdot P(E \mid F) = P(E \mid F).$$
  （直观解释：条件概率把原来除以 $1$ 的交集改除以 $P(F) \le 1$，缩小了分母故商不会变小。）

##### （2）判断 $P(E \mid F) = P(F \mid E)$
- **结论**：**不正确**（仅当 $P(E) = P(F)$ 或 $P(E \cap F) = 0$ 时才偶然成立）。
- **反例**：掷一枚均匀骰子，设 $E = \{2\}$（点数为 $2$，$P(E) = 1/6$），$F = \{2, 4, 6\}$（点数为偶数，$P(F) = 3/6 = 1/2$）。此时 $E \cap F = \{2\}$，$P(E \cap F) = 1/6$。计算两边：
  $$P(E \mid F) = \frac{1/6}{1/2} = \frac{1}{3}, \qquad P(F \mid E) = \frac{1/6}{1/6} = 1.$$
  显然 $\dfrac{1}{3} \ne 1$。

##### （3）判断 $P(E) + P(F) \le P(E \cup F) + P(F \mid E)$
- **结论**：**正确**（在 $P(E) > 0$ 前提下恒成立）。
- **理由**：利用一般加法公式移项整理，把左边的 $P(E)+P(F)$ 与右边的 $P(E \cup F)$ 合并成交集：
  $$P(E) + P(F) - P(E \cup F) = P(E \cap F).$$
  因此原不等式完全等价于 $P(E \cap F) \le P(F \mid E)$。由第（1）问对称形式（因 $P(E \cap F) = P(E)\, P(F \mid E)$ 且 $0 < P(E) \le 1$）：
  $$P(E) + P(F) - P(E \cup F) = P(E \cap F) = P(E)\, P(F \mid E) \le P(F \mid E),$$
  移项即得 $P(E) + P(F) \le P(E \cup F) + P(F \mid E)$。

##### （4）判断 $P(E) \le P(E \mid F)$
- **结论**：**不正确**（当 $E$ 与 $F$ 负相关甚至互斥时，条件 $F$ 反而拉低 $E$ 发生的概率）。
- **反例**：掷一枚均匀骰子，设 $E = \{1, 2\}$（$P(E) = 2/6 = 1/3$），$F = \{3, 4\}$（$P(F) = 1/3$）。由于 $E$ 与 $F$ 互不相容（$E \cap F = \emptyset$），所以
  $$P(E \mid F) = \frac{P(\emptyset)}{P(F)} = 0.$$
  此时 $P(E) = \frac{1}{3} > 0 = P(E \mid F)$，不等式反号。
- **拓展理解**：只有当 $E$ 与 $F$ 呈“正相关”即 $P(EF) \ge P(E)P(F)$ 时才满足 $P(E \mid F) \ge P(E)$。

##### （5）判断 $P(E \cap F \mid F) = P(E \mid F)$
- **结论**：**正确**（在 $P(F) > 0$ 前提下恒成立）。
- **理由**：直接运用条件概率定义式与集合交的结合律（注意 $F \cap F = F$）：
  $$P(E \cap F \mid F) = \frac{P\big((E \cap F) \cap F\big)}{P(F)} = \frac{P\big(E \cap (F \cap F)\big)}{P(F)} = \frac{P(E \cap F)}{P(F)} = P(E \mid F).$$
  （直观解释：既然已经把前提锁定为“$F$ 必定发生”，那么再问“$E$ 和 $F$ 都发生”与直接问“$E$ 发生”在 $F$ 的子世界里毫无区别。）

### 判断结果速查表

| 小问 | 原命题 | 结论 | 关键判定依据 |
| :---: | --- | :---: | --- |
| （1） | $P(E \cap F) \le P(E \mid F)$ | **正确** | $P(EF) = P(F)P(E\mid F)$ 且 $P(F) \le 1$ |
| （2） | $P(E \mid F) = P(F \mid E)$ | **错误** | 同分子不同分母：$P(F) \ne P(E)$ 即不等（特例见上） |
| （3） | $P(E)+P(F) \le P(E\cup F)+P(F\mid E)$ | **正确** | 等价于 $P(EF) \le P(F\mid E)$ |
| （4） | $P(E) \le P(E \mid F)$ | **错误** | 互斥或负相关反例可得 $P(E\mid F) < P(E)$ |
| （5） | $P(E \cap F \mid F) = P(E \mid F)$ | **正确** | $(E \cap F) \cap F = E \cap F$ |
