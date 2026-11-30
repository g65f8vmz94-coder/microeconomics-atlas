# 三符号信道与观测序列的后验概率

## 题目与条件

- **来源定位**：`概统第一次作业.pdf` 第 3 页第十三题（原题编号 **40**）。
- **独立来源声明**：本题虽与教材习题一第 8 题（`chapter-1-8`）使用相同的发送候选串 `AAAA`、`BBBB`、`CCCC` 与输出 `ABCA`，但**本题显式给出了作业自己独立设定的参数字母**——一般正确传输率 $\alpha$ 与一般先验概率 $p_1, p_2, p_3$，完全独立于教材题目（不得代入教材题目的 $0.6$ 或 $1/3$）。
- **原题内容**：
  将 `A`, `B`, `C` 三个字母之一输入信道，输出为原字母的概率是 $\alpha$，而输出为其他某一字母的概率都是 $\dfrac{1 - \alpha}{2}$。今将字母串 `AAAA`，`BBBB`，`CCCC` 之一输入信道，输入 `AAAA`，`BBBB`，`CCCC` 的概率分别为 $p_1, p_2, p_3$（$p_1 + p_2 + p_3 = 1$），已知输出为 `ABCA`，问输入的是 `AAAA` 的概率是多少？（设信道传输各个字母的工作是相互独立的。）
- **事件设定与参数有效域检查**：
  - 记三个互斥完备的发送假设（先验概率分别为 $p_1, p_2, p_3 \ge 0$，$p_1 + p_2 + p_3 = 1$）：
    - $H_1 = \text{“输入的是 }\texttt{AAAA}\text{”}$，$P(H_1) = p_1$；
    - $H_2 = \text{“输入的是 }\texttt{BBBB}\text{”}$，$P(H_2) = p_2$；
    - $H_3 = \text{“输入的是 }\texttt{CCCC}\text{”}$，$P(H_3) = p_3$。
  - 记观测事件 $E = \text{“信道输出为 }\texttt{ABCA}\text{”}$。
  - **转移概率归一化与参数范围检查**：对任一输入字母，输出为原字母与另两个错字母的总概率之和为 $\alpha + \frac{1-\alpha}{2} + \frac{1-\alpha}{2} = 1$；概率非负要求 $0 \le \alpha \le 1$；此外为保证已知观测事件 $E = \texttt{ABCA}$ 有正概率发生（条件分母 $P(E) > 0$，贝叶斯公式有意义），需要 $0 < \alpha < 1$（若 $\alpha = 1$ 无噪声则不可能输出含三不同字母的 `ABCA`；若 $\alpha = 0$ 则不可能正确输出自身，`AAAA` 也绝不可能产出第 1、4 位的 `A`，详见结尾边界补充）。

## 完整解答

### 1. 计算在各个发送假设下输出 `ABCA` 的条件概率（似然函数）

题设明示“信道传输各个字母的工作是相互独立的”，故每个 4 字母串输出特定串 `A-B-C-A` 的条件概率等于 4 个位置对应单字母转移概率之积：

1. **当输入为 `AAAA`（$H_1$）时**：
   第 1 位 `A->A`（正确，概率 $\alpha$），第 2 位 `A->B`（错，概率 $\frac{1-\alpha}{2}$），第 3 位 `A->C`（错，概率 $\frac{1-\alpha}{2}$），第 4 位 `A->A`（正确，概率 $\alpha$）：
   $$P(E \mid H_1) = \alpha \cdot \frac{1-\alpha}{2} \cdot \frac{1-\alpha}{2} \cdot \alpha = \frac{\alpha^2 (1 - \alpha)^2}{4}.$$

2. **当输入为 `BBBB`（$H_2$）时**：
   第 1 位 `B->A`（错），第 2 位 `B->B`（正确），第 3 位 `B->C`（错），第 4 位 `B->A`（错）（1 正确 3 错）：
   $$P(E \mid H_2) = \frac{1-\alpha}{2} \cdot \alpha \cdot \frac{1-\alpha}{2} \cdot \frac{1-\alpha}{2} = \frac{\alpha (1 - \alpha)^3}{8}.$$

3. **当输入为 `CCCC`（$H_3$）时**：
   第 1 位 `C->A`（错），第 2 位 `C->B`（错），第 3 位 `C->C`（正确），第 4 位 `C->A`（错）（同样 1 正确 3 错）：
   $$P(E \mid H_3) = \frac{1-\alpha}{2} \cdot \frac{1-\alpha}{2} \cdot \alpha \cdot \frac{1-\alpha}{2} = \frac{\alpha (1 - \alpha)^3}{8}.$$

### 2. 用全概率公式求收到 `ABCA` 的总概率 $P(E)$

由全概率公式（并注意到条件 $p_2 + p_3 = 1 - p_1$）：
$$\begin{aligned}
P(E)
&= P(H_1) P(E \mid H_1) + P(H_2) P(E \mid H_2) + P(H_3) P(E \mid H_3) \\
&= p_1 \frac{\alpha^2 (1 - \alpha)^2}{4} + (p_2 + p_3) \frac{\alpha (1 - \alpha)^3}{8} \\
&= \frac{\alpha (1 - \alpha)^2}{8} \Big[ 2 p_1 \alpha + (p_2 + p_3)(1 - \alpha) \Big] \\
&= \frac{\alpha (1 - \alpha)^2}{8} \Big[ 2 p_1 \alpha + (1 - p_1)(1 - \alpha) \Big].
\end{aligned}$$

### 3. 用贝叶斯公式计算后验概率 $P(H_1 \mid E)$

当 $0 < \alpha < 1$ 时（且 $p_1 + p_2 + p_3 = 1$），分母中的共同公因式 $\dfrac{\alpha(1-\alpha)^2}{8} > 0$ 且括号内至少有一项正，因此分母 $P(E) > 0$。代入贝叶斯公式并约去公因式 $\dfrac{\alpha(1-\alpha)^2}{8}$：
$$\begin{aligned}
P(H_1 \mid E)
&= \frac{P(H_1) P(E \mid H_1)}{P(E)} \\
&= \frac{p_1 \cdot \frac{2\alpha \cdot \alpha(1-\alpha)^2}{8}}{\frac{\alpha (1-\alpha)^2}{8} \big[ 2 p_1 \alpha + (p_2 + p_3)(1 - \alpha) \big]} \\
&= \frac{2 p_1 \alpha}{2 p_1 \alpha + (p_2 + p_3)(1 - \alpha)} \\
&= \frac{2 p_1 \alpha}{2 p_1 \alpha + (1 - p_1)(1 - \alpha)}.
\end{aligned}$$
（注：分母亦可整理为 $(3 p_1 - 1)\alpha + (1 - p_1)$，即最终后验公式为 $\dfrac{2 p_1 \alpha}{(3 p_1 - 1)\alpha + 1 - p_1}$。）

### 4. 最终答案与极端边界及教材数值检验

- **最终答案**：在 $0 < \alpha < 1$ 的噪声信道下，已知输出为 `ABCA`，输入的是 `AAAA` 的概率为
  $$P(\texttt{AAAA} \mid \texttt{ABCA}) = \frac{2 p_1 \alpha}{2 p_1 \alpha + (p_2 + p_3)(1 - \alpha)} = \frac{2 p_1 \alpha}{2 p_1 \alpha + (1 - p_1)(1 - \alpha)}.$$
- **边界情况检验**：
  1. **完全无记忆噪声检验（$\alpha = \frac{1}{3}$）**：当 $\alpha = \frac{1}{3}$ 时，$\frac{1-\alpha}{2} = \frac{1}{3}$，此时输出与输入字母完全独立，观测结果不携带任何信息，代入上式得：
     $$P(H_1 \mid E) = \frac{2 p_1 (1/3)}{2 p_1 (1/3) + (1-p_1)(2/3)} = \frac{2p_1}{2p_1 + 2 - 2p_1} = p_1,$$
     后验精准退化为先验 $p_1$！
  2. **退化值 $\alpha = 1$ 与 $\alpha = 0$**：当 $\alpha = 1$（无干扰信道）时只能收到全同字符，观测 `ABCA` 是零概率不可能事件；当 $\alpha = 0$（必错信道）时 `AAAA` 不能输出 `A`，三个可能输入各有至少一位必须正确传输才能得到 `ABCA`，故输出该序列的概率也为零。故仅 $0 < \alpha < 1$ 时条件有效。
  3. **交叉核对教材习题一第 8 题**：将教材参数 $\alpha = 0.6$ 与等先验 $p_1 = p_2 = p_3 = \frac{1}{3}$ 代入作业通式，得 $\dfrac{2(1/3)(0.6)}{2(1/3)(0.6) + (2/3)(0.4)} = \dfrac{0.4}{0.4 + 0.8/3} = 0.6$，与教材在该先验假设下的结果一致。
