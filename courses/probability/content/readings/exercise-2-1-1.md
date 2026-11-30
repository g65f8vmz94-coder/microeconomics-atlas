# 风险资产支付与观察随机变量可判定的事件

## 题目与条件

来源：龙永红《概率论与数理统计》（第四版）§2.1 练习 2.1 第 1 题（印刷页第 48—49 页，PDF 第 58—59 页；书末答案见印刷页第 272 页，PDF 第 282 页）。

一种资产在未来的支付事先未知，这样的资产称为**风险资产**。设一种风险资产未来的支付为 $X$，它的取值依赖于未来的自然状态，设未来所有可能的自然状态为 $\Omega = \{\omega_1, \omega_2, \omega_3, \omega_4, \omega_5\}$，$X$ 对状态的依赖关系如下：

| $\omega$ | $\omega_1$ | $\omega_2$ | $\omega_3$ | $\omega_4$ | $\omega_5$ |
| :--- | :--- | :--- | :--- | :--- | :--- |
| $X$ | $3$ | $3$ | $2$ | $2$ | $2$ |

1. 如果在未来我们观察到该资产的支付为 $2$，那么我们能够断定哪些事件一定发生了，哪些事件一定没有发生？举例说明不能确定哪些事件是否发生。
2. 在未来，观察 $X$ 的取值能够确定是否发生的事件有哪些？

---

## 完整解答

### 试验理解与样本点划分

未来的随机试验就是自然状态 $\omega$ 的实现，样本空间 $\Omega = \{\omega_1, \omega_2, \omega_3, \omega_4, \omega_5\}$ 共有 $5$ 个基本事件，因此共有 $2^5 = 32$ 个子集（事件）。
随机变量 $X(\omega)$ 依据支付数值把样本空间划分成两个互斥的水平集（原像集合）：
- $\{X = 3\} = \{\omega_1, \omega_2\}$；
- $\{X = 2\} = \{\omega_3, \omega_4, \omega_5\}$。

观察随机变量 $X$ 的取值，本质上是把我们掌握的信息精确到“$\omega$ 落在哪个水平集内”，但**无法分辨同一水平集内部究竟实现了哪一个具体样本点**。

### (1) 当观察到 $X = 2$ 时的事件判定

观察到 $X = 2$，等价于我们唯一确知的信息是：**真实发生的自然状态 $\omega$ 一定属于事件 $B = \{X = 2\} = \{\omega_3, \omega_4, \omega_5\}$**，且一定不属于补集 $B^c = \{\omega_1, \omega_2\}$。对任意事件 $A \subseteq \Omega$：

1. **一定发生了的事件（必须包含 $B$）**：
   只要事件 $A$ 包含全部 $\{\omega_3, \omega_4, \omega_5\}$（即 $B \subseteq A$），无论具体实现的是 $\omega_3$、$\omega_4$ 还是 $\omega_5$，必有 $\omega \in A$，故 $A$ 一定发生。这样的事件共 $2^2 = 4$ 个：
   $$
   \begin{aligned}
   &\{\omega_3, \omega_4, \omega_5\}, \qquad \{\omega_1, \omega_3, \omega_4, \omega_5\}, \\
   &\{\omega_2, \omega_3, \omega_4, \omega_5\}, \qquad \{\omega_1, \omega_2, \omega_3, \omega_4, \omega_5\} = \Omega.
   \end{aligned}
   $$

2. **一定没有发生的事件（必须与 $B$ 不相交）**：
   只要事件 $A$ 不含 $\omega_3, \omega_4, \omega_5$ 中的任何一个样本点（即 $A \cap B = \varnothing$，等价于 $A \subseteq \{\omega_1, \omega_2\}$），则真实状态 $\omega \in B$ 必不在 $A$ 中，故 $A$ 一定没有发生。这样的事件共 $2^2 = 4$ 个：
   $$
   \varnothing, \qquad \{\omega_1\}, \qquad \{\omega_2\}, \qquad \{\omega_1, \omega_2\}.
   $$

3. **不能确定是否发生的事件（与 $B$ 有真交集且未完全包含 $B$）**：
   只要事件 $A$ 既包含 $B = \{\omega_3, \omega_4, \omega_5\}$ 的**部分（非全部）元素**（例如只含 $1$ 个或 $2$ 个元素），再任意搭配 $\{\omega_1, \omega_2\}$ 的子集，就既可能发生也可能不发生，共有 $32 - 4 - 4 = 24$ 个。
   举最典型的例子，如 $B$ 的 $6$ 个非空真子集：
   $$
   \{\omega_3\}, \quad \{\omega_4\}, \quad \{\omega_5\}, \quad \{\omega_3, \omega_4\}, \quad \{\omega_3, \omega_5\}, \quad \{\omega_4, \omega_5\}
   $$
   （教材书末答案即举出了这 $6$ 个事件为例；当然再添入 $\omega_1$ 或 $\omega_2$，例如 $\{\omega_1, \omega_3\}$ 等，同样不能确定是否发生）。原因很直观：比如对 $\{\omega_3\}$，虽然支付为 $2$，但真实状态可能是 $\omega_3$（此时发生），也可能是 $\omega_4$ 或 $\omega_5$（此时未发生）。

### (2) 观察 $X$ 的取值总能确定是否发生的事件

所谓“观察 $X$ 的取值能够确定是否发生”，是指**无论 $X$ 最终取 $2$ 还是取 $3$，我们都能明确判断事件 $A$ 究竟发生了还是没发生**。这要求 $A$ 既不能把 $\{\omega_1, \omega_2\}$ 劈开，也不能把 $\{\omega_3, \omega_4, \omega_5\}$ 劈开，即事件 $A$ 必须是这两个原子事件 $\{X = 3\} = \{\omega_1, \omega_2\}$ 和 $\{X = 2\} = \{\omega_3, \omega_4, \omega_5\}$ 的并。因此这样的事件共有 $2^2 = 4$ 个：
$$
\varnothing, \qquad \{\omega_1, \omega_2\}, \qquad \{\omega_3, \omega_4, \omega_5\}, \qquad \Omega.
$$
（它们恰好构成由随机变量 $X$ 生成的事件域 / $\sigma$-代数：当 $X = 3$ 时，$\{\omega_1, \omega_2\}$ 与 $\Omega$ 发生，$\varnothing$ 与 $\{\omega_3, \omega_4, \omega_5\}$ 不发生；当 $X = 2$ 时，$\{\omega_3, \omega_4, \omega_5\}$ 与 $\Omega$ 发生，$\varnothing$ 与 $\{\omega_1, \omega_2\}$ 不发生。）

### 结果汇总与检验

- 第 (1) 问（当观察到 $X = 2$ 时）：
  - 一定发生（4 个）：$\{\omega_3,\omega_4,\omega_5\}$，$\{\omega_1,\omega_3,\omega_4,\omega_5\}$，$\{\omega_2,\omega_3,\omega_4,\omega_5\}$，$\Omega$；
  - 一定没发生（4 个）：$\varnothing$，$\{\omega_1\}$，$\{\omega_2\}$，$\{\omega_1,\omega_2\}$；
  - 不能确定（24 个，如 $\{\omega_3\}$、$\{\omega_4\}$、$\{\omega_5\}$、$\{\omega_3,\omega_4\}$、$\{\omega_3,\omega_5\}$、$\{\omega_4,\omega_5\}$ 等）。
- 第 (2) 问（观察 $X$ 的取值可判定的全部事件，共 4 个）：$\varnothing$，$\{\omega_1,\omega_2\}$，$\{\omega_3,\omega_4,\omega_5\}$，$\Omega$。

**计数与对偶检验**：$4 + 4 + 24 = 32 = 2^5$，恰好穷尽 $\Omega$ 的所有事件；“一定发生”的 4 个事件与“一定没发生”的 4 个事件恰好互为补集（如 $\Omega^c = \varnothing$，$\{\omega_3,\omega_4,\omega_5\}^c = \{\omega_1,\omega_2\}$），逻辑自洽。
