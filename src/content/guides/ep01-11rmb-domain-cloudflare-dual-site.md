---
title: "11元/年持有 .com 域名实战：Workspace 转 Cloudflare 托管 + 零成本建双站"
description: "从 Google Workspace 低价通道购入 .com 域名、理清 Squarespace 关系、Cloudflare 免费 DNS 托管与保住企业邮箱，再到免费搭建主站与教程子站。"
pubDate: 2026-12-10
category: "域名与建站"
tags: ["Cloudflare", "Google Workspace", "Astro", "企业邮箱"]
difficulty: "入门"
videoUrl: "https://youtu.be/9yz_PMSiB1U"
videoTitle: "11元/年持有 .com 域名实战：Workspace 转 Cloudflare 托管 + 零成本建双站"
videoPlatform: "YouTube"
pinned: true
---

本篇是视频《11元/年持有 .com 域名实战》的配套图文笔记，方便你按步骤核对网址、DNS 记录与操作清单。

## 一、核心网址速查

- Google Workspace 官网：<https://workspace.google.com>
- Google 管理后台（管理/取消订阅）：<https://admin.google.com>
- Squarespace 官网（查看域名注册商信息）：<https://squarespace.com>
- Cloudflare 控制台（DNS 与 Pages 托管）：<https://dash.cloudflare.com>

## 二、整体链路梳理

1. **低价注册**：通过对应地区通道（如土耳其区 TRY 计价）完成域名购入与信用卡验证。
2. **理清归属**：Workspace 负责企业邮箱、云端硬盘等办公套件；域名本身的注册商管理会同步到 Squarespace。
3. **Cloudflare 接管 DNS**：在 Cloudflare 添加站点（Free 计划）后，将生成的两条 NS 服务器地址填回 Squarespace 自定义名称服务器。
4. **权衡 Workspace 订阅**：若仅需低价持有域名，确认无重要未备份数据且关键账号已换绑邮箱后，可在 `admin.google.com → 结算 → 订阅` 中安全取消订阅。

## 三、上线网站时如何保住企业邮箱（关键避坑）

将域名绑定到 Cloudflare Pages 上线官网时，遵循 **“删前留后”** 原则：

| 记录类型 | 说明 | 处理方式 |
| --- | --- | --- |
| `A` / `CNAME` (`198.49.23.x` / `squarespace`) | Squarespace 默认停车页占位 | **删除**，让 Pages 自动写入新 CNAME |
| `MX` (`smtp.google.com`) | Google 企业邮箱收件路由 | **保持原样，切勿删除** |
| `TXT` (`_dmarc` / `google._domainkey` / `_spf`) | 邮件认证与防伪造记录 | **保持原样，切勿修改** |

## 四、一个域名免费搭建双站架构

在 Cloudflare Pages 中，你可以用同一枚 `.com` 域名挂载多个独立站点：

- **主域名 `sjmrebirthtech.com`**：企业官网与技术博客
- **子域名 `life.sjmrebirthtech.com`**：实操图文教程专栏（与视频频道双向联动）

每次写完 Markdown 文章后推送代码，Cloudflare Pages 自动完成构建与 HTTPS 证书签发：

```powershell
git add .
git commit -m "guide: update content"
git push
```
