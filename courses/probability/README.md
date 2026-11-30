# 概率之间

概率论与数理统计课程，第 17 版。学习范围为龙永红第四版教材第 1—5 章，共 27 节。教材题、作业、历年卷和两份模拟卷各自标明出处。闭卷诊断在交卷后显示解答，个人作答由当前浏览器保存。[公开网站](https://probability-atlas-mingze.synb636.chatgpt.site/)

## 本地阅读

在本目录运行 `python3 -m http.server 4173 --bind 127.0.0.1 --directory dist`，打开 <http://127.0.0.1:4173/>。课程目录为 `/contents.html`，闭卷诊断为 `/diagnostics.html`，首考复盘为 `/diagnostic-recap.html`。

## 编辑与重建

`content/` 保存课程目录、题目和发布讲稿，`src/` 保存交互与样式，`scripts/` 负责生成网页。构建所需的 KaTeX、Marked 和字体保存在 `vendor/`。使用 Node.js 20 或以上版本运行 `npm run build`，再执行 `npm test`。`dist/` 是可部署的成品，包含预排版的公式、完整答案与离线缓存程序。网页版题源说明保留课件章号、教材印刷页和 PDF 页。[第三方资源](THIRD_PARTY.md)
