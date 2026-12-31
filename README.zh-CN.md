<p align="center">
  <img src="./assets/readme/hero.svg" width="100%" alt="Magic Prompts 神奇提示词 — 提示词与最佳实践工作台">
</p>

<p align="center">
  <a href="./README.md">English</a> · <strong>简体中文</strong>
</p>

<p align="center">
  <a href="https://tools.xiaosang.cc/magic-prompts/"><strong>在线体验</strong></a> ·
  <a href="https://github.com/holynova/magic-prompts">GitHub 仓库</a> ·
  <span>v1.3.2</span>
</p>

**神奇提示词（Magic Prompts）** 收录 180 条提示词与手册笔记，另设 [最佳实践](https://tools.xiaosang.cc/magic-prompts/?section=practices) 板块，收录 16 条做法。提示词库包括 26 条收藏、68 条关注、16 条全网精选、26 篇独立的 @poteto 手册笔记和 44 条 Next Token 提示词。手册筛选还包含一条与收藏合并的笔记，共 27 篇。

**2026-12-29 更新**　根据 [Next Token #016 官方 Markdown 全文](https://nexttoken.tv/weekly/016/transcript.md) 整理了 24 条提示词和 16 条最佳实践。[浏览本期提示词](https://tools.xiaosang.cc/magic-prompts/?episode=016) 可直接复制模板。切到「最佳实践」可按主题查看节目实例、步骤和验证方法。模板和步骤均经过编辑整理，点击作者可回到对应发言。此次还收录了 13 条 X 关注、1 篇 [@poteto 的项目决策笔记](https://x.com/poteto/status/2137630422595231887) 和 2 条社区讨论。

## 界面预览

<p align="center">
  <img src="./assets/screenshot.png" width="100%" alt="神奇提示词三栏工作台界面预览">
</p>

## 核心特性

- **180 条提示词与手册（含 `@poteto` 专题、Next Token 播客与 X 一线实战）** — 支持按 6 个来源（全部 / 收藏 / 关注 / 全网 / `@poteto` / 播客）、8 大场景分类、「一句话」与「★ 收藏」实时筛选，第二列仅展示短句标题、作者与日期。
- **多段 Prompt 与原帖图解** — 正文可自由选取，按 ⌘C 或 Ctrl+C 复制选中部分。点击复制按钮可复制整条提示词或单独一段。多步/多场景提示词会拆成同一页面内的独立代码块，各自复制；`@poteto` 手册的 38 个代码块可单独切换中英文，也可放大配图、展开原帖。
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
