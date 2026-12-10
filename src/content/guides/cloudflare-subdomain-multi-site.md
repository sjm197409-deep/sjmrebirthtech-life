---
title: "一个域名开多个独立站点：Cloudflare 子域名 + Pages 零成本分流实操"
description: "手把手演示如何在不干扰主站和 Google 企业邮箱的前提下，用子域名（如 life.sjmrebirthtech.com）零成本挂载第二个独立网站。"
pubDate: 2026-12-10
category: "域名与建站"
tags: ["Cloudflare", "子域名", "Pages"]
difficulty: "入门"
pinned: false
---

很多人注册完 `.com` 域名并搭好主站后，会疑惑：这个域名是不是只能放这一个网站？答案是**完全不是**。

通过 **二级子域名（Subdomain）**，一个主域名可以在 Cloudflare 免费配额下轻松挂出几十个彼此独立的网站或在线工具，且**完全不影响主站和企业邮箱**。

## 一、常见子域名规划示例

| 子域名 | 用途 | 对应托管方式 |
| --- | --- | --- |
| `sjmrebirthtech.com` | 品牌官网与正式博客 | Cloudflare Pages（仓库 A） |
| `life.sjmrebirthtech.com` | 科技生活与实操教程专栏 | Cloudflare Pages（仓库 B） |
| `docs.sjmrebirthtech.com` | 产品与操作手册 | Cloudflare Pages（仓库 C） |
| `tools.sjmrebirthtech.com` | 在线小工具或 Workers 应用 | Cloudflare Workers |

## 二、哪些 DNS 记录名字不要占用？

配置子域名之前，先看一眼域名现有的 DNS 记录，避开已用于邮件的保留前缀即可：

- **必须保持原样**：根域名 `MX`（`smtp.google.com`）、`_dmarc`、`google._domainkey`、`_spf` 相关 `TXT` 记录。
- **建议保留**：`mail`（如果后续需要网页邮箱或邮件服务入口）。

除此之外，像 `life`、`lab`、`nav`、`docs`、`tools` 都可以放心使用。

## 三、3 分钟完成新子站上线

1. 在 GitHub 新建一个独立仓库（例如 `sjmrebirthtech-life`），推送代码。
2. 打开 Cloudflare → **Workers 和 Pages → 创建 → Pages → 导入现有 Git 存储库**。
3. 框架预设选择 **Astro**（构建命令 `npm run build`，输出目录 `dist`），点击 **保存并部署**。
4. 进入该项目的 **自定义域 → 设置自定义域**，填入 `life.sjmrebirthtech.com`。
5. Cloudflare 会自动在 DNS 里生成一条 `life` 指向 `*.pages.dev` 的 `CNAME` 记录，并签发免费 HTTPS 证书。

> 小技巧：当某个子站以后需要下线或迁移时，只需在 Cloudflare Pages 删除自定义域并清理那一条 `CNAME` 记录，不会对主站和邮箱产生任何副作用。
