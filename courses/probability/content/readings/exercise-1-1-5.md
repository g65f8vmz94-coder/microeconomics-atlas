# 例 1.9 中指定事件的等价表示

## 题目与条件

- **教材来源**：龙永红《概率论与数理统计》（第四版）练习 1.1 第 5 题（教材印刷页 9 / PDF 页 19；关联教材印刷页 7—8 例 1.9 与“想一想”）。
- **相关学习**　[理解讲解](learn-1-1.html#step-demorgan)
- **原题内容**：
  写出教材例 1.9 中（5）、（8）、（10）、（11）等事件的其他表示方法。
- **沿用例 1.9 设定**：
  甲、乙、丙三人各射一次靶，记 $A = \text{“甲中靶”}$，$B = \text{“乙中靶”}$，$C = \text{“丙中靶”}$。例 1.9 原书给出的表达式分别为：
  - （5）“三人中至少有一人中靶”：$A + B + C$；
  - （8）“三人中至少两人中靶”：$AB + AC + BC$；
  - （10）“三人中至多一人中靶”：$A\bar{B}\bar{C} + \bar{A}B\bar{C} + \bar{A}\bar{B}C + \bar{A}\bar{B}\bar{C}$；
  - （11）“三人中至多两人中靶”：$\overline{ABC}$。

## 完整解答

用其他方式表达同一个事件，常见思路有两条：**对立事件转换法（用德摩根律改写）** 和 **按互不相容的原子事件拆拼法（枚举计数）**。以下对四个指定事件分别给出等价表示并验证所覆盖的原子块完全一致。

##### （1）对例 1.9（5）“三人中至少有一人中靶”（原书：$A + B + C$）
- **对立转换法（最常用）**：
  “至少有一人中靶”的对立事件是“三人均未中靶”（$\bar{A}\bar{B}\bar{C}$）。因此原事件等价于对立事件再取对立：
  $$\overline{\bar{A}\bar{B}\bar{C}} \quad (\text{或记作 } \Omega - \bar{A}\bar{B}\bar{C}).$$
- **互斥全拆法（便于直接求和算概率）**：
  把“至少 1 人中靶”按恰中 $1$ 人、$2$ 人、$3$ 人拆为两两互斥的 $7$ 个原子块之和：
  $$(A\bar{B}\bar{C} + \bar{A}B\bar{C} + \bar{A}\bar{B}C) + (AB\bar{C} + A\bar{B}C + \bar{A}BC) + ABC.$$
- **逐步互斥化拆法（不重复不遗漏）**：
  $$A + \bar{A}B + \bar{A}\bar{B}C.$$
  （解释：或者甲中；或者甲不中但乙中；或者甲乙都不中但丙中。三项两两互不相容，覆盖全同 7 块。）

##### （2）对例 1.9（8）“三人中至少两人中靶”（原书：$AB + AC + BC$）
- **互斥原子拆分法（直接按中靶人数分类）**：
  “至少 2 人中靶”分为“恰好 2 人中靶”（3 块）与“三人全中靶”（1 块）：
  $$AB\bar{C} + A\bar{B}C + \bar{A}BC + ABC.$$
  或者写成较紧凑的互斥三块分解：$AB + A\bar{B}C + \bar{A}BC$（注意：$AB$ 已同时包含了 $AB\bar{C}$ 与 $ABC$）。
- **对立事件表达法（接续第（10）问）**：
  “至少 2 人中靶”的对立事件恰为“至多 1 人中靶”：
  $$\overline{A\bar{B}\bar{C} + \bar{A}B\bar{C} + \bar{A}\bar{B}C + \bar{A}\bar{B}\bar{C}} = \overline{\bar{A}\bar{B} + \bar{A}\bar{C} + \bar{B}\bar{C}}.$$
  （解释：后一式 $\bar{A}\bar{B} + \bar{A}\bar{C} + \bar{B}\bar{C}$ 表示“至少两人未中靶”，这正与“至多一人中靶”完全同义。）

##### （3）对例 1.9（10）“三人中至多一人中靶”（原书：$A\bar{B}\bar{C} + \bar{A}B\bar{C} + \bar{A}\bar{B}C + \bar{A}\bar{B}\bar{C}$）
- **对立事件转换法（大幅化简）**：
  “至多 1 人中靶”的对立事件是“至少 2 人中靶”（$AB + AC + BC$），直接取补集：
  $$\overline{AB + AC + BC}.$$
  进一步利用两次德摩根律化开可得：
  $$\overline{AB + AC + BC} = (\overline{AB})(\overline{AC})(\overline{BC}) = (\bar{A}+\bar{B})(\bar{A}+\bar{C})(\bar{B}+\bar{C}).$$
- **对称缩并写法（等价于“至少两人未中靶”）**：
  把至少两个人没中靶的两两组合并在一起：
  $$\bar{A}\bar{B} + \bar{A}\bar{C} + \bar{B}\bar{C}.$$
  （验证：$\bar{A}\bar{B} = \bar{A}\bar{B}C + \bar{A}\bar{B}\bar{C}$，另两项各补进 $A\bar{B}\bar{C}$ 和 $\bar{A}B\bar{C}$，并集恰好是同样的 4 个原子块。）

##### （4）对例 1.9（11）“三人中至多两人中靶”（原书：$\overline{ABC}$）
- **德摩根律展开法（对应教材例 1.9（6）“至少一人未中靶”）**：
  $$\bar{A} + \bar{B} + \bar{C}.$$
- **互斥人数拆分法（0 人中、1 人中、2 人中全部合并）**：
  $$\bar{A}\bar{B}\bar{C} + (A\bar{B}\bar{C} + \bar{A}B\bar{C} + \bar{A}\bar{B}C) + (AB\bar{C} + A\bar{B}C + \bar{A}BC).$$
- **紧凑三块互斥写法**：$\bar{A} + A\bar{B} + AB\bar{C}$。

### 等价性校验总结

| 例 1.9 题号 | 原书写法 | 典型替代表示（简明对立 / 互斥拆拼） | 共同包含原子块数 |
| --- | --- | --- | ---: |
| （5） | $A + B + C$ | $\overline{\bar{A}\bar{B}\bar{C}}$；或 $A + \bar{A}B + \bar{A}\bar{B}C$ | 7 块（除 $\bar{A}\bar{B}\bar{C}$） |
| （8） | $AB + AC + BC$ | $AB\bar{C} + A\bar{B}C + \bar{A}BC + ABC$；或 $\overline{\bar{A}\bar{B} + \bar{A}\bar{C} + \bar{B}\bar{C}}$ | 4 块 |
| （10） | $A\bar{B}\bar{C} + \bar{A}B\bar{C} + \bar{A}\bar{B}C + \bar{A}\bar{B}\bar{C}$ | $\overline{AB + AC + BC}$；或 $\bar{A}\bar{B} + \bar{A}\bar{C} + \bar{B}\bar{C}$ | 4 块 |
| （11） | $\overline{ABC}$ | $\bar{A} + \bar{B} + \bar{C}$；或 $\bar{A} + A\bar{B} + AB\bar{C}$ | 7 块（除 $ABC$） |

- **核心提示**：求概率时优先把并集改写成**互斥形式**（如 $A+\bar{A}B+\bar{A}\bar{B}C$）或**单块补事件**（如 $\overline{ABC}$、$\overline{\bar{A}\bar{B}\bar{C}}$），可以直接相加或用 $1 - P(\cdot)$ 避免重叠扣减误差。
