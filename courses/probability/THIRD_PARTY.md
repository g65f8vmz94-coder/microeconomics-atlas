# 资源来源

- KaTeX 0.16.22：数学排版。随项目保留 MIT 许可证，见 `vendor/katex/LICENSE`。运行时只用构建后的HTML/MathML与本地字体，JavaScript排版器用于构建。API依据 <https://katex.org/docs/api.html>。
- 字体：中文使用设备自带宋体/中文衬线与系统无衬线回退，不捆绑系统字体文件。数学字体随KaTeX分发，遵守其许可证。
- 教材、课件：来源和引用边界见课程页面的原件页码和题源说明。教材及课件的版权不因本站实现而改变。
- 网站版式、交互与教学分步代码：本轮独立实现，没有复制“市场之中”的AGPL源码、图片或市场封面。复用了用户指定的方法与约束。
- 没有生成插画、背景音乐、付费服务或外部API调用。

## Marked 17.0.5

构建时解析作者的 Markdown 正文。取自本机已安装的 Marked 分发文件，保留 MIT 许可证于 `vendor/marked/LICENSE.md`。项目来源：https://github.com/markedjs/marked 。不在浏览器运行，不接受用户输入的任意 HTML；构建渲染器对原始 HTML 做转义并限制链接形式。
