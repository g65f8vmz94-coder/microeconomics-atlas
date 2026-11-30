# 课程书房

第 19 版，2026 年 11 月 30 日。首页汇集六门课程，政治经济学、货币金融学与马克思主义基本原理三门课随书房发布。[公开网站](https://course-library-mingze.synb636.chatgpt.site/)

## 本地阅读

在本目录运行 `python3 scripts/preview.py`，打开 <http://127.0.0.1:4395/>。首页、三门站内课程和审核状态从本地加载。资料筛选、原件下载和 PDF 翻页使用已公开的资料服务，需要联网。中级微观、概率和管理经济学的首页链接指向各自的公开站点。

## 构建

使用 Node.js 20 或以上版本运行 `npm run build` 和 `npm test`。`src/` 包含页面模板、样式、交互和带许可证的阅读组件。`content/courses.json` 维护六科入口。`course-previews/` 和 `content/reviewed-snapshot.json` 保存随书房发布的三科内容及 SHA-256 校验值。`handoffs/` 保存审核状态页提供的四份公开文本。

`dist/` 提供可直接托管在域名根目录的网页。重建会生成 `dist/server/index.js`。自托管完整资料服务时需准备 `BUCKET` 对象存储和相应的公开资料目录及文件。上传权限通过服务器环境配置。

书房封面的市场插画来自《市场之中》，许可随 `src/assets/market-license.txt` 提供。PDF.js、KaTeX、Marked 及附属字体与软件的许可证位于 `src/vendor/`。[插画来源](https://github.com/g65f8vmz94-coder/microeconomics-atlas)
