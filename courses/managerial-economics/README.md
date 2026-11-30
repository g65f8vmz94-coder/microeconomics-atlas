# 决策书房

管理经济学第 13 版。28 个单元分别提供理解、复习和练习入口，课程涵盖企业行为、选址、定价、竞争、博弈、融资与投资。站内资料包含 22 份已核对的课件、题库、笔记、融资作业及工作簿。[公开网站](https://manage-economics-mingze.synb636.chatgpt.site/)

## 本地阅读

在本目录运行 `python3 -m http.server 4174 --bind 127.0.0.1`，打开 <http://127.0.0.1:4174/>。成品入口在根目录 `index.html`。`assets/materials/` 中的文件对应课程资料页提供的原件，可以直接查阅。

## 编辑与重建

讲稿及题目保存在 `content/`，交互图在 `charts/`。使用 Node.js 20 或以上版本，运行 `npm ci` 和 `npm run build` 生成可独立部署的 `dist/`。`npm run check:pricing`、`npm run check:finance` 和 `npm run check:investment` 分别核对定价、融资和投资内容。课程资料的文件名、大小和 SHA-256 记录在 `content/materials.json`。

课堂资料和题库保留各自来源。本校期末出题范围及下半学期投资课件在课程中按已确认范围标示。
