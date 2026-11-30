import {mkdir, readFile, writeFile} from 'node:fs/promises';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {loadOutline} from './textbook-outline.mjs';

const root = fileURLToPath(new URL('../', import.meta.url));
const map = JSON.parse(await readFile(path.join(root, 'content/book-map.json'), 'utf8'));
const out = path.join(root, 'antigravity-prompts');
const textbookOutline = await loadOutline();
await mkdir(out, {recursive: true});

function promptFor(chapter) {
  const slidePath = chapter.slide ? `${map.teacherSlidesRoot}/${chapter.slide}` : '本章没有在本班 13 章教师课件清单中发现对应文件；不要虚构教师口径。';
  const sectionList = textbookOutline.get(chapter.no).map(({title,page}, index) => `${index + 1}. ${title}（印刷第 ${page} 页，PDF 第 ${page + 12} 页）`).join('\n');
  return `# 第 ${chapter.no} 章 Antigravity 讲稿任务：${chapter.title}

你只负责交付课程文字稿，不写网页代码、不设计组件、不生成图片。Codex 负责程序、计算模型、视觉、测试和接入。请以中文写一份可以逐段进入“课程书房”的完整教学讲稿，服务于本科《货币金融学》的真正理解与考前复习。

## 一、已核实范围

- 主教材：${map.edition}
- 教材文件：${map.textbook}
- 教材印刷页：${chapter.pages}
- 所属篇章：${chapter.part}
- 本班教师课件：${slidePath}
- 开发优先级：${chapter.priority === 1 ? '本班课件/复习范围优先章' : '全书覆盖章；排在本班重点章之后，但不得省略'}

本章目录必须逐项覆盖：

${sectionList}

来源优先顺序：本班教师课件 > 第 12 版教材正文与章末题 > 已核实作业/原题 > 用户整理稿 > 你的补充解释。任何补充解释都要标成“教学解释”或“课堂迁移”，不得伪装成教师原话、教材原题或考试范围。

## 二、本章核心互动

- 互动名称：${chapter.interaction.title}
- 互动类型：${chapter.interaction.type}
- 学生要作出的判断：${chapter.interaction.decision}

讲稿必须先让学生预测，再揭示结果。每一步都写清：题设条件、此刻问题、保持不变的量、发生变化的对象、变化方向或数值、原因、结论和边界。若涉及资金流、资产负债表、债券价格、利率、货币乘数、汇率或政策传导，必须给出可以由程序复算的数据；不得用“图中可见”“显然上升”代替数值或因果说明。

## 三、交付结构（全部必写）

### A. 来源核对表

逐条列出本章使用的教师课件页/教材印刷页/题号；无法核对时明确写“待视觉核对”。区分原题、忠实转述和课堂迁移题。不要引用会随时间变化的统计数据作为稳定结论。

### B. 课程入口文案

写 80—140 字，说明本章解决的真实问题、与前后章的关系，以及学生完成后能做出的具体判断。不要写空泛口号。

### C. 理解版讲稿

围绕“${chapter.interaction.title}”写 3—6 个连续步骤。每步按以下小标题输出：

1. 本步题设
2. 先预测
3. 揭示结果
4. 为什么
5. 图上/账上/数值上发生什么
6. 本步结论
7. 适用条件与不能推出的结论

保持同一个核心对象贯穿各步，让后一步从前一步的状态产生。不要用互不相关的小卡片堆砌概念。

### D. 复习版

按本章目录逐项给出：一句话定义、判断口径、关键关系或公式、成立条件、最常见易错点、标准简答题答题链。所有公式解释符号、单位、时间口径和正负方向。

### E. 完整练习

至少提供一道与核心互动同型的题。若能从教材或本班材料核到原题，写清题号与页码；否则明确标“课堂迁移题，非教材原题”。题目后必须直接给：第一问、学生预测选项、完整分步答案、数值复核、易错答案为什么错、可用于回测的变式题。完整答案不得以“看完动画后解锁”为条件。

### F. 逐项目录覆盖检查

用表格列出“教材小节—理解版位置—复习版位置—练习是否涉及—来源状态”。本章每个小节必须有实际文字，不得只列标题。

### G. 程序交接表

把程序需要的数据单独列成表格：变量名、中文含义、初始值、变化规则、单位、允许范围、程序应验证的不变量、错误输入反馈。若本章不适合数值计算，仍需列出状态节点和因果边。

### H. 自审

逐项回答：是否区分教师结论与教学解释；是否标清原题/转述/迁移；是否先预测后揭示；是否覆盖全部目录小节；是否说明边界；是否存在无法核对的页码或口径。发现问题请直接改稿后再交付，不要只列问题。

## 四、表达约束

- 先说直觉，再给正式口径；但不能牺牲条件、符号和会计对应。
- “看过”“做过”“看答案”与“掌握”分开表述。
- 不把美国制度细节自动写成中国当前制度；涉及现实制度时说明教材语境和日期。
- 不使用伪精确页码、伪原题或未经核对的教师要求。
- 不输出网站代码、组件建议、配色或动画方案。

请一次性交付 A—H 的完整文字稿。`;
}

const index = [`# 货币金融学全书 Antigravity 提示词索引`, ``, `版次：${map.edition}`, `目录依据：${map.verifiedFrom}`, ``];
const anthology = [`# 货币金融学全书逐章完整提示词合集`, ``, `以下 25 份任务可按章分别复制给 Antigravity。`, ``];
for (const chapter of map.chapters) {
  const name = `ch${String(chapter.no).padStart(2, '0')}.md`;
  const prompt = promptFor(chapter);
  await writeFile(path.join(out, name), prompt);
  anthology.push(prompt, ``, `---`, ``);
  index.push(`- [第 ${chapter.no} 章 ${chapter.title}](./${name})｜${chapter.priority === 1 ? '本班优先' : '全书覆盖'}｜${chapter.interaction.title}`);
}
const taskTable = map.chapters.map(chapter => `| ${chapter.no} | ${chapter.title} | ${chapter.pages} | ${chapter.slide || '无本班课件，勿虚构'} | ${textbookOutline.get(chapter.no).map(s=>s.title+'（'+s.page+' 页）').join('、')} | ${chapter.interaction.title}：${chapter.interaction.decision} |`).join('\n');
const master = `# 货币金融学全书 Antigravity 一次性派发提示词

你只负责交付课程文字稿，不写网页代码、不设计组件、不生成图片。Codex 负责程序、计算模型、视觉、测试和接入。请以米什金《货币金融学》第12版（中国人民大学出版社）为主线，按下表第1—25章分别写出可进入“课程书房”的完整中文讲稿。每章必须独立成稿，标题写“第N章｜章名”，不得把多章合并成泛泛摘要。

来源优先顺序：本班教师课件 > 第12版教材正文与章末题 > 已核实作业/原题 > 用户整理稿 > 你的补充解释。没有本班课件的章，必须明确写“本章未发现本班教师课件”；补充题统一标“课堂迁移题，非教材原题”。不虚构页码、题号、教师原话、考试范围或当前制度。

每章都按 A—H 交付：A来源核对表；B 80—140字课程入口；C围绕指定互动写3—6步理解版，每步含题设、先预测、揭示、原因、图/账/数值变化、结论与边界；D按全部教材小节写复习版；E至少一道可直接查看完整答案的练习，含预测、分步答案、数值复核、错误诊断与变式；F逐项目录覆盖表；G程序交接表，列变量/状态、单位、变化规则、不变量与错误反馈；H自审并在交付前修正。涉及资金流、资产负债表、利率、债券、货币乘数、汇率或政策传导时，必须给出程序可复算数据。完整答案不设解锁门槛。

|章|章名|教材印刷页|本班课件|必须覆盖的小节|核心互动与判断|
|---:|---|---|---|---|---|
${taskTable}

表达要求：先直觉后正式口径；条件、符号、单位、时点和正负方向齐全；区分存量/流量、名义/实际、个体银行/银行体系、美国教材制度/中国现实制度；区分“看过、做过、看答案、掌握”。请从第1章开始连续交付到第25章；如果一次输出长度不足，就在完整结束当前章后停止，并明确下一次从第几章继续，不能截断一章。`;
index.push(``, `- [全书一次性派发提示词](./全书一次性派发提示词.md)`, `- [全书 25 章完整提示词合集](./全书逐章完整提示词合集.md)`);
await writeFile(path.join(out, 'README.md'), index.join('\n'));
await writeFile(path.join(out, '全书一次性派发提示词.md'), master);
await writeFile(path.join(out, '全书逐章完整提示词合集.md'), anthology.join('\n'));
console.log(`已生成 ${map.chapters.length} 份逐章 Antigravity 提示词：${out}`);
