---
title: "Windows PowerShell 实用排错备忘：路径、镜像源与 Git 认证"
description: "整理国内 Windows 环境下跑 npm、Git 与 Astro 构建时最常遇到的几个坑及一键解决命令。"
pubDate: 2026-12-05
category: "系统与运维"
tags: ["Windows", "PowerShell", "Git"]
difficulty: "实操"
---

在 Windows 上初次搭建前端或静态博客环境时，大部分报错都和目录位置、网络源以及 Git 身份配置有关。这里把最常见的问题集中写成速查表。

## 1. npm 提示找不到 `package.json`（ENOENT）

出现 `Could not read package.json` 几乎都是因为终端当前不在项目文件夹里。先执行 `cd` 切过去：

```powershell
cd C:\Users\你的用户名\.gemini\antigravity\scratch\项目目录
Test-Path .\package.json   # 返回 True 再运行 npm 命令
```

## 2. `npm install` 卡住不动

如果默认官方源连接较慢，可以按 `Ctrl + C` 中断后临时指定国内镜像源：

```powershell
npm install --registry=https://registry.npmmirror.com --verbose
```

## 3. Git 首次提交提示 `Author identity unknown`

新电脑首次执行 `git commit` 前，先设置全局用户名和邮箱（只需设置一次）：

```powershell
git config --global user.name "你的GitHub用户名"
git config --global user.email "你的邮箱"
```

如果浏览器回调授权卡在 `please complete authentication in your browser...`，在登录弹窗选择 **Sign in with a code（设备码模式）** 通常能一步通过。
