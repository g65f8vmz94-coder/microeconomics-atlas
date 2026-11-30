# 货币金融学

米什金《货币金融学》第 12 版。25 章、29 个互动单元，含 95 个预测步骤与 138 个印刷目录条目。

在此目录运行以下命令。需要 Node.js 20.11 或更新版，预览命令使用 Python 3。

```sh
npm test
python3 -m http.server 8000 --bind 127.0.0.1 --directory dist
```

浏览器打开 <http://127.0.0.1:8000/>。`npm test` 会先重建课程和逐章提示词。`npm run build` 单独生成静态网站，`npm run prompts` 导出逐章写作任务。

`models/` 保存债券、股票、准备金、外汇等计算模型，`src/` 是界面源码。`content/textbook-readings.txt` 列出印刷小节、页码及对应段落。`content/reviewed-readings.json` 保存上站的 389 段审定复习正文，保留 LaTeX 公式和加粗标记，构建时使用随项目提供的 KaTeX 输出 MathML。`content/manuscript-reviews.json` 登记审核日期。后续修改正文可直接编辑相应章节和段落，再运行测试。各小节已有的来源边界和待补标记保存在课程数据中。

课程资料通过课程书房原件阅读入口打开。教材、课件、作业原卷、作者个人笔记及原始回稿由原资料库另行管理。
