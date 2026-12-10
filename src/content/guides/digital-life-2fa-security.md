---
title: "个人数字账号安全加固清单：2FA、Passkey 与备用码管理"
description: "围绕 GitHub、Cloudflare、Google Workspace 等核心账号，梳理一套不怕换手机、防钓鱼的实用安全配置流程。"
pubDate: 2026-12-09
category: "数字生活"
tags: ["账号安全", "2FA", "Passkey"]
difficulty: "入门"
---

域名、GitHub 仓库和企业邮箱是个人与团队最重要的数字资产。一旦核心账号被盗，损失往往远大于硬件本身；反之，如果 2FA（两步验证）配置得太脆弱，换手机时又可能把自己锁在门外。

下面这套实操标准兼顾**安全性**与**可恢复性**。

## 1. 优先用「Passkey / 认证器 App」，少用短信验证码

- **推荐顺序**：硬件密钥 / Passkey > 支持云同步的 TOTP 认证器 App（或密码管理器内置 2FA） > 短信验证码。
- **核心原因**：短信可能受到 SIM 卡换绑或漫游接收延迟影响，而 Passkey 绑定域名，天然防钓鱼网站。

## 2. 必须妥善保存 Recovery Codes（备用恢复码）

无论是 GitHub、Cloudflare 还是 Google 账号，开启两步验证时都会生成一组一次性的 **备用恢复码（Recovery Codes）**。

建议按以下方式保管：

1. 不要只截一张图放在手机相册（手机丢失时图也会一起没了）。
2. 将恢复码文本存入加密密码管理器，或在离线加密 U 盘/纸质笔记本保留一份备份。

## 3. GitHub 与 Cloudflare 最小自查清单

- **GitHub**：开启 2FA + 绑定 Passkey + 在本地使用 Git Credential Manager 设备码授权，避免明文长期令牌泄漏。
- **Cloudflare**：开启 2FA，定期检查 **管理账户 → 成员** 与 **API 令牌**，清理不再使用的旧 Token。
- **域名锁定**：在域名注册商处确认开启 **Registrar Lock（注册商锁定）** 与 WHOIS 隐私保护。
