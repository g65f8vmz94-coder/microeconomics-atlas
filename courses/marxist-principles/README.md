# 马克思主义基本原理

《马克思主义基本原理》（高等教育出版社，2023 年版）。导论及七章涵盖 21 个编号节、69 个正文条目和 32 个互动教学单元。

在此目录运行以下命令。需要 Node.js 20.11 或更新版，预览命令使用 Python 3。

```sh
npm run build
npm test
python3 -m http.server 8000 --bind 127.0.0.1 --directory dist
```

浏览器打开 <http://127.0.0.1:8000/>。`content/course.js` 管理教材目录和页码，`content/lesson.js`、`content/section-lessons.js` 保存教学单元、互动流程和题目。`content/antigravity-manuscripts.js` 与 `content/sample-reading.js` 保存已公开的审定讲稿，`content/sources.js` 记录原件页码和题源。

`npm run audit:content` 核验全书课程内容。`npm run build` 核验课程后生成静态网站 `dist/`，并导出 `docs/generated/已审核题解.json`。公开课程的正文、互动和题解均可离线构建。核对教材 PDF、老师提供的原始材料或分章回稿时，需要另行取得原件。课程书房在 `/courses/marxist-principles/` 挂载这门课，通过站内阅读器打开原件。
