# SJM 科技生活 | SJM Tech Life (`life.sjmrebirthtech.com`)

基于 **Astro 4** 构建的实操图文教程专栏子站，与主站 `sjmrebirthtech.com` 完全独立部署在 **Cloudflare Pages**，互不影响且零服务器成本。

## 核心功能

- **首页即教程大厅（`/`）**：支持 4 大专栏分类即时切换、关键词搜索、「只看含关联视频」过滤。
- **教程详情页（`/guides/[...slug]`）**：支持自动步骤目录（TOC）、Shiki 深浅色代码高亮、上下篇跳转，以及可选的**关联视频卡片**（支持 YouTube / Bilibili 一键跳转与内嵌播放器展开）。
- **分类归档页（`/category/[category]`）**、**关于专栏（`/about`）**、**RSS（`/rss.xml`）**、**站点地图（`/sitemap-index.xml`）**。

## 本地预览与构建

```powershell
npm install
npm run build
npm run dev
```

## 如何发布新教程（支持关联视频）

在 `src/content/guides/` 下新建 `.md` 文件：

```markdown
---
title: "教程标题"
description: "一句话概括解决什么问题"
pubDate: 2026-12-10
category: "域名与建站" # 可选: 域名与建站 | AI 与效率 | 数字生活 | 系统与运维
tags: ["Cloudflare", "实操"]
difficulty: "入门"      # 可选: 入门 | 实操 | 进阶
# 如果有配套视频，取消下面两行注释即可自动生成视频卡片与「含视频」标签：
# videoUrl: "https://www.youtube.com/watch?v=xxxxxxxxxxx"
# videoTitle: "配套视频演示"
pinned: false
draft: false
---

这里写正文步骤...
```

## 上线部署步骤（绑定 `life.sjmrebirthtech.com`）

1. 在 GitHub（`sjm197409-deep`）新建空仓库 **`sjmrebirthtech-life`**。
2. 在本项目目录推送代码：
   ```powershell
   git init
   git branch -M main
   git add .
   git commit -m "feat: init sjmrebirthtech-life site"
   git remote add origin https://github.com/sjm197409-deep/sjmrebirthtech-life.git
   git push -u origin main
   ```
3. 登录 Cloudflare → **Workers 和 Pages → 创建 → Pages（继续前往 Pages）→ 导入现有 Git 存储库**：
   - 选择仓库 `sjmrebirthtech-life`
   - 框架预设选 **`Astro`**（构建命令 `npm run build`，输出目录 `dist`）
   - 部署成功后进入 **自定义域 → 设置自定义域**，添加 **`life.sjmrebirthtech.com`** 即可。
   - **完全不会影响**现有的 `sjmrebirthtech.com` 官网以及企业邮箱解析记录。
