<p align="center">
  <img src="./assets/readme/hero.svg" width="100%" alt="Magic Prompts — Curated bilingual AI prompt workbench with 67 prompts, instant search, and one-click copy">
</p>

<p align="center">
  <strong>English</strong> · <a href="./README.zh-CN.md">简体中文</a>
</p>

<p align="center">
  <a href="https://tools.xiaosang.cc/magic-prompts/"><strong>Live Demo</strong></a> ·
  <a href="https://github.com/holynova/magic-prompts">Repository</a> ·
  <span>v1.0.0</span>
</p>

**Magic Prompts** (`神奇提示词`) is a minimalist, zero-build web workbench for **67 high-leverage AI prompts** collected from X bookmarks, followed builders, and cross-platform discussions. Every English prompt includes a natural Chinese translation, making it effortless to search, inspect, copy, and share in seconds.

## Preview

<p align="center">
  <img src="./assets/screenshot.png" width="100%" alt="Magic Prompts desktop workbench showing the 3-pane category rail, searchable prompt list, and bilingual Chinese/English detail panel">
</p>

## Highlights

- **67 Curated Prompts (38 Bilingual EN + ZH)** — Organized into 7 categories: UI Taste, Verification & Debugging, Refactoring & Speed, Agent Workflows, Anti-Sycophancy & Writing, Memory & Review, and Creative Generation.
- **Instant Search & Filtering** — Filter by source (`All`, `Bookmarks`, `Following`, `Web`), category, or one-liners, with live keyword matching and keyboard navigation (`/` to search, `↑`/`↓` to browse, `c` to copy).
- **One-Click Copy & Share Cards** — Copy Chinese or original English with a single click, share deep links (`?id=...`), or generate an offline PNG share card with QR code via HTML5 Canvas.
- **Responsive Dark & Light Workbench** — Balanced 3-pane desktop layout with a quiet emerald accent, warm-ivory light mode, and a swipe-to-dismiss mobile bottom sheet.
- **Pure Static Architecture** — Built with vanilla HTML, CSS, and JavaScript (`index.html`, `styles.css`, `app.js`, `prompts-data.js`). No frameworks, no bundler, instant load.

## Quick Start

```bash
git clone https://github.com/holynova/magic-prompts.git
cd magic-prompts
pnpm dev
```

Then open `http://localhost:4173` in your browser (or open `index.html` directly via any static HTTP server).

## Mobile Access

Scan to open **https://tools.xiaosang.cc/magic-prompts/**:

<p>
  <img src="./assets/qr.png" width="160" alt="QR code for https://tools.xiaosang.cc/magic-prompts/">
</p>
