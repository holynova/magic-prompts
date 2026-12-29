<p align="center">
  <img src="./assets/readme/hero.svg" width="100%" alt="Magic Prompts 神奇提示词 — 164 条高杠杆 AI 提示词、@poteto 实战手册与 Next Token 播客典藏工作台">
</p>

<p align="center">
  <a href="./README.md">English</a> · <strong>简体中文</strong>
</p>

<p align="center">
  <a href="https://tools.xiaosang.cc/magic-prompts/"><strong>在线体验</strong></a> ·
  <a href="https://github.com/holynova/magic-prompts">GitHub 仓库</a> ·
  <span>v1.2.0</span>
</p>

**神奇提示词（Magic Prompts）** 收录 164 条提示词和实践笔记，包括 26 条收藏、68 条关注、16 条全网精选、26 篇独立的 `@poteto` 手册笔记和 28 条 Next Token 播客实践。手册筛选还包含一条与收藏合并的笔记，共 27 篇。

**2026-12-29 更新**　新增 24 条。搜索 `#016` 可读 [Next Token 年终特辑](https://nexttoken.tv/weekly/016/transcript) 的 8 条实践，点击作者可跳到对应发言。另有 13 条 X 关注、1 篇 [@poteto 的项目决策笔记](https://x.com/poteto/status/2137630422595231887) 和 2 条社区实践。搜索「整理改写」可查看本批模板。中英文均根据来源重新编写。

## 界面预览

<p align="center">
  <img src="./assets/screenshot.png" width="100%" alt="神奇提示词三栏工作台界面预览">
</p>

## 核心特性

- **164 条统一典藏（含 `@poteto` 专题、Next Token 播客与 X 一线实战）** — 支持按 6 个来源（全部 / 收藏 / 关注 / 全网 / `@poteto` / 播客）、8 大场景分类、「一句话」与「★ 收藏」实时筛选，第二列仅展示短句标题、作者与日期。
- **多段 Prompt 与原帖图解** — 既支持经典中英双语提示词点击即复制，也支持 `@poteto` 多段可复制代码块（共 36 段，支持单块切换中文/EN）、原帖配图灯箱放大与 `<details>` 原帖全文。
- **键盘导航、深链与 Agent 友好** — 支持 `⌘K` / `/` 聚焦搜索、`↑`/`↓` 切换条目、`?id=` 与兼容 `#item-` 深链、离线 PNG 分享卡片，以及供 AI Agent 直接读取的 `llms.txt`。
- **纯静态零依赖** — 原生 HTML / CSS / JavaScript 实现，无需打包即可运行。

## 本地运行与校验

```bash
git clone https://github.com/holynova/magic-prompts.git
cd magic-prompts
pnpm run check
pnpm run dev
```

启动后访问 `http://localhost:4173` 即可预览。

## 手机扫码访问

扫码直达 **https://tools.xiaosang.cc/magic-prompts/**：

<p>
  <img src="./assets/qr.png" width="160" alt="神奇提示词在线访问二维码 https://tools.xiaosang.cc/magic-prompts/">
</p>
