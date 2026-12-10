---
title: "用 AI 辅助搭建和维护个人内容站：从零到上线的提效习惯"
description: "如何用结构化需求、本地类型检查与 Git 自动部署，把 AI 变成真正可控的个人建站与写作搭档。"
pubDate: 2026-12-07
category: "AI 与效率"
tags: ["AI工具", "Astro", "自动化"]
difficulty: "实操"
---

借助 AI 编程助手，现在一个人也能在半小时内从零搭好一套支持搜索、分类筛选、RSS 和暗黑模式的静态网站。但想要长期用得顺手，关键在于把**重复动作流程化**。

## 1. 内容与样式分离，只改一个配置文件

在项目里把站点名称、域名、分类、联系邮箱统一收口到 `src/config/site.ts`，以后想改导航菜单或增加新分类时，不需要满项目翻找 `.astro` 文件。

## 2. 写完 Markdown 后的标准发布三步曲

每次新增一篇实操教程，养成先本地校验、再推送的习惯，可以避免线上构建失败：

```powershell
# 1. 本地确认格式与类型无误
npm run build

# 2. 提交并推送到 GitHub
git add .
git commit -m "guide: add new tutorial"
git push
```

## 3. 给图文教程关联视频卡片

如果后续你在 YouTube 或 Bilibili 录了配套操作视频，只需在文章头部的 Frontmatter 里加上 `videoUrl` 字段：

```yaml
videoUrl: "https://www.youtube.com/watch?v=你的视频ID"
videoTitle: "配套视频演示标题"
```

页面顶部就会自动出现「关联视频教程」卡片，列表卡片也会自动带上 **「含视频」** 标记。
