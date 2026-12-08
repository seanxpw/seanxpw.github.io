# Xiaopei Wang · Academic homepage

This is a static adaptation of [Simon Gravelle’s academic template](https://github.com/simongravelle/simongravelle.github.io/tree/bfebbb0379f38ad7c628e2291b1ef8f509a32f4c), based on Wowchemy. It uses the template’s published stylesheet and profile layout.

Open `index.html` directly, or run `python -m http.server 8000 --bind 127.0.0.1` from the repository root and visit `http://localhost:8000/`. GitHub Pages can serve the repository root directly.

## 快速改文字

用编辑器打开 [index.html](index.html)，按 `Ctrl+F` 搜索 `编辑区`，或直接搜索下表中的英文标题。

| 想改什么 | 搜索什么 | 修改位置 |
| --- | --- | --- |
| 浏览器标签页和分享文案 | `浏览器标题和分享描述` | 修改 `<title>` 里的文字，以及对应 `<meta>` 的 `content` |
| 顶部名字和菜单 | `顶部名字和导航` | 修改链接标签里的显示文字 |
| 左栏姓名、身份、学校和链接 | `左栏个人资料和链接` | 修改显示文字。更换链接地址时改 `href` |
| 个人简介 | `About me` | 修改标题下面的两段 `<p>` 内容 |
| 研究方向 | `Research interests` | 每条方向对应一个 `<li>` |
| 教育与工作经历 | `Education 教育经历`、`Experience 工作经历` | 修改学位、学校、日期或工作描述 |
| 联系邮箱 | 搜索当前邮箱地址 | 同时修改左栏邮件按钮的 `mailto:`、页脚的 `mailto:` 和页脚显示的地址 |

只改显示文字时，保留两侧的 HTML 标签和已有的 `id`。例如把 `<h2>About me</h2>` 改成 `<h2>Biography</h2>`，保存后刷新本地预览。

## 素材和样式

- 更新头像时，替换 `assets/xiaopei-wang.jpg`。
- 暂时撤下的内容放在本地 Git 忽略的 `.drafts/homepage-hidden-sections.html`。当前 CV 原样保存在同样由 Git 忽略的 `assets/xiaopei-wang-cv.pdf`。
- 调整样式时，编辑 `styles.css`。模板的原版样式在 `assets/gravelle-theme.css`。

The template is distributed under [GPL-3.0](LICENSE). The [Wowchemy notice](assets/wowchemy-LICENSE.md) and [Font Awesome Free font license](assets/fontawesome-LICENSE.txt) are included separately. The portrait and CV are Xiaopei Wang’s personal materials.
