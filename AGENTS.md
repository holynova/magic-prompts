# AGENTS.md

## Overview

Zero-build static workbench unifying **Magic Prompts** (67 curated prompts), **Poteto Field Manual** (26 `@poteto` engineering notes, 33 copyable blocks, 10 diagrams), **Next Token Podcast** (20 prompts & best practices from `#001`–`#015`), and **X Following Deep-Mine** (28 prompts & best practices from 75 AI builders' latest 100 tweets) into **140** deduplicated entries (`https://tools.xiaosang.cc/magic-prompts/`).

## Files

- `index.html`, `styles.css`, `app.js`: Pure static UI shell, tokens, and 3-pane master-detail workbench (`window.MagicPromptsAPI`).
- `prompts-data.js`: Single source of truth (`PROMPT_CATEGORIES`, `PROMPT_SOURCES`, `QUICK_SCENARIOS`, `MAGIC_PROMPTS`).
- `assets/images/`: 10 local diagrams referenced by `@poteto` entries.
- `llms.txt`: Agent-readable Markdown index generated from `prompts-data.js` via `scripts/generate-llms.mjs`.
- `scripts/check.mjs`: Verifies file presence, `prompts-data.js` integrity (140 entries, 26 `@poteto`, 33 blocks, 20 `next-token`, local images), and `llms.txt` sync.

## Commands

```bash
pnpm run dev     # Serve on http://localhost:4173
pnpm run llms    # Regenerate llms.txt from prompts-data.js
pnpm run check   # Run data, asset, and llms.txt integrity checks
```

## Deploy Contract (`tools-hub.json`)

Because `hub-tools` stages explicit paths listed under `magic-prompts.artifact` in `holynova.github.io/scripts/tools-hub.json`, any new public files (`llms.txt`, `assets/images/*.jpg`) must be included in that artifact array when publishing to `tools.xiaosang.cc`.
