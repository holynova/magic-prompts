# AGENTS.md

## Overview

Zero-build static workbench at `https://tools.xiaosang.cc/magic-prompts/` with **164** entries. The 26 bookmarks include one shared handbook entry. There are 68 followed posts, 16 web finds, 26 standalone handbook notes and 28 Next Token practices through #016.

On 2026-12-29 the update added 8 podcast practices, 1 handbook note, 13 other X posts and 2 Reddit discussions. The previous X deep dive sampled 100 posts per account from 75 builders. This update used incremental searches. Keep stable IDs, link to the primary source and set `adapted: true` plus `sourceDetail` for rewritten templates. For Next Token, use the paragraph permalink and include the chapter and timestamp.

## Files

- `index.html`, `styles.css`, `app.js`: Pure static UI shell, tokens, and 3-pane master-detail workbench (`window.MagicPromptsAPI`).
- `prompts-data.js`: Single source of truth (`PROMPT_CATEGORIES`, `PROMPT_SOURCES`, `QUICK_SCENARIOS`, `MAGIC_PROMPTS`).
- `assets/images/`: 10 local diagrams referenced by `@poteto` entries.
- `llms.txt`: Agent-readable Markdown index generated from `prompts-data.js` via `scripts/generate-llms.mjs`.
- `scripts/check.mjs`: Verifies file presence, `prompts-data.js` integrity (164 entries, 27 `@poteto`, 36 blocks, 28 `next-token`, local images), and `llms.txt` sync.

## Commands

```bash
pnpm run dev     # Serve on http://localhost:4173
pnpm run llms    # Regenerate llms.txt from prompts-data.js
pnpm run check   # Run data, asset, and llms.txt integrity checks
```

## Deploy Contract (`tools-hub.json`)

Because `hub-tools` stages explicit paths listed under `magic-prompts.artifact` in `holynova.github.io/scripts/tools-hub.json`, any new public files (`llms.txt`, `assets/images/*.jpg`) must be included in that artifact array when publishing to `tools.xiaosang.cc`.
