# 课程书房

六门课的在线学习入口、课程源码和配套资料。

[打开课程书房 · Cloudflare Pages](https://kechengshufang.pages.dev/) · [GitHub Pages 备用入口](https://g65f8vmz94-coder.github.io/microeconomics-atlas/) · [课程书房原站](https://course-library-mingze.synb636.chatgpt.site/) · [下载整套源码 ZIP](https://github.com/g65f8vmz94-coder/microeconomics-atlas/archive/refs/heads/course-library.zip) · [课程书房源码](courses/course-library) · [讲稿与审核](https://course-library-mingze.synb636.chatgpt.site/course-status.html)

## 课程

| 课程 | 在线学习 | GitHub 源码 | 收录范围（2026 年 11 月 30 日） |
| --- | --- | --- | --- |
| 中级微观经济学 | [市场之中](https://microeconomics-atlas-mingze.synb636.chatgpt.site/catalog) | [课程源码](courses/intermediate-microeconomics) · [上游固定版本](https://github.com/g65f8vmz94-coder/microeconomics-atlas/tree/71ea8253ad00966fc448209f59b41ca1fdbc54dc) | 20 章、90 节、151 道章末题 |
| 概率论与数理统计 | [概率之间](https://probability-atlas-mingze.synb636.chatgpt.site/contents) | [课程源码](courses/probability) | 第 1—5 章、27 节、三套闭卷诊断与首考复盘 |
| 管理经济学 | [决策书房](https://manage-economics-mingze.synb636.chatgpt.site/#/contents) | [课程源码](courses/managerial-economics) | 28 个单元、54 道练习 |
| 政治经济学 | [政经笔记](https://course-library-mingze.synb636.chatgpt.site/courses/political-economy/#/contents) | [课程源码](courses/political-economy) | 18 章，导论与结束语另有补稿任务 |
| 货币金融学 | [资金之间](https://course-library-mingze.synb636.chatgpt.site/courses/money-and-banking/#/contents) | [课程源码](courses/money-and-banking) | 25 章、29 个单元，7 个教材细目待补 |
| 马克思主义原理 | [原理之间](https://course-library-mingze.synb636.chatgpt.site/courses/marxist-principles/#/contents) | [课程源码](courses/marxist-principles) | 导论至第七章、32 个单元 |

## 教材与练习资料

资料目录按课程列出 142 份教材、课件、作业、试卷及配套讲解，每份都提供在线阅读和原件下载。另有 6 个阅读副本、题图和历史版本随本次发布归档。

[按科目阅读或下载](MATERIALS.md) · [GitHub 资料发布页](https://github.com/g65f8vmz94-coder/microeconomics-atlas/releases/tag/course-library-2026-11-30) · [课程书房在线资料库](https://course-library-mingze.synb636.chatgpt.site/materials.html) · [文件大小与 SHA-256 清单](materials.json)

[资料库原始目录](catalog.json)保留了原题与详解的配对、讲解入口、阅读副本和题图关系，可与资料原件一并还原。

## 网站构建与发布

在本分支的仓库根目录运行以下命令，可以在空目录中生成并检查同一份可发布网站。使用 Python 3.9 或更高版本。

```sh
python3 tools/build-pages.py --output _site
python3 tools/check-pages.py _site
```

网站从 `gh-pages` 分支根目录发布。六科主入口沿用原学习网址；资料目录、返回导航和三个备用课程可以直接在 Pages 使用。

Cloudflare Pages 连接本仓库的 `course-library` 分支。在此分支提交更新时，Cloudflare 自动执行上述构建与检查，并将 `_site` 发布到正式网址。
