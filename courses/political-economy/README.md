# 政治经济学

《马克思主义政治经济学概论》第二版，人民出版社，2021 年。导论和结束语提供页码索引，四篇十八章均有理解、复习和练习路线。

在此目录运行以下命令。需要 Node.js 20.11 或更新版，预览命令使用 Python 3。

```sh
npm run build
npm test
python3 -m http.server 8000 --bind 127.0.0.1 --directory dist
```

浏览器打开 <http://127.0.0.1:8000/>。`content.js` 保存教材目录、逐章练习、来源索引和提示词，`app.js` 实现互动图、答案和学习记录。课程还可从 `#/prompts` 导出逐章提示词。原件阅读链接由课程书房的 `/reader.html` 和 `/materials.html` 提供。独立预览可阅读正文和练习，教材与课件原件由资料库另行托管。
