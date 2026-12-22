# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Engineers, builders, and AI coding agents searching, reading, and copying curated AI prompts and `@poteto` engineering field notes across desktop and mobile.

## Product Purpose

Combine `magic-prompts` (67 community prompts) and `poteto-handbook` (26 `@poteto` field manual notes, 33 copyable blocks, 10 diagrams) into one distraction-free, zero-build static workbench.

## Positioning

A clean Apple Notes / Linear–style three-pane workbench: single-source truth (`prompts-data.js`), instant keyboard search (`⌘K` / `/`), multi-block copy, local favorites, deep links (`?id=` and legacy `#item-`), and offline QR share cards.

## Operating Context

- Served directly as static files (`index.html`, `styles.css`, `app.js`, `prompts-data.js`, `llms.txt`, `assets/`) via `tools.xiaosang.cc/magic-prompts/` (`hub-tools`).
- Zero build step required at runtime; `pnpm run check` validates data invariants, image paths, and `llms.txt`.

## Capabilities and Constraints

- 92 deduplicated entries (67 existing with `bm-poteto-delusional` enriched + 25 `@poteto` field notes; 26 total under `@poteto` filter).
- Preserve `?id=<id>` and legacy `#item-<id>` deep links, light/dark theme toggle, swipeable mobile bottom sheet, image lightbox, Share Card PNG export, and Umami analytics.
