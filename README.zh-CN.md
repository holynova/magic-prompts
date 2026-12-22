<p align="center">
  <img src="./assets/readme/hero.svg" width="100%" alt="Magic Prompts 神奇提示词 — 140 条高杠杆 AI 提示词、@poteto 实战手册与 Next Token 播客典藏工作台">
</p>

<p align="center">
  <a href="./README.md">English</a> · <strong>简体中文</strong>
</p>

<p align="center">
  <a href="https://tools.xiaosang.cc/magic-prompts/"><strong>在线体验</strong></a> ·
  <a href="https://github.com/holynova/magic-prompts">GitHub 仓库</a> ·
  <span>v1.1.0</span>
</p>

**神奇提示词（Magic Prompts）** 现已整合原有的 67 条精选提示词、完整 **26 篇 `@poteto` 程序员实战手册**（与原有重叠条目去重合并）、**20 条 Next Token 播客最佳实践**与 **28 条 X 关注深度挖掘提示词**，总计 **140 条**，采用暖纸亮色为默认的苹果备忘录式三栏工作台设计。

## 界面预览

<p align="center">
  <img src="./assets/screenshot.png" width="100%" alt="神奇提示词三栏工作台界面预览">
</p>

## 核心特性

- **140 条统一典藏（含 `@poteto` 专题、Next Token 播客与 X 一线实战）** — 支持按 6 个来源（全部 / 收藏 / 关注 / 全网 / `@poteto` / 播客）、8 大场景分类、「一句话」与「★ 收藏」实时筛选，第二列仅展示短句标题、作者与日期。
- **多段 Prompt 与原帖图解** — 既支持经典中英双语提示词点击即复制，也支持 `@poteto` 多段可复制代码块（共 33 段，支持单块切换中文/EN）、原帖配图灯箱放大与 `<details>` 原帖全文。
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
