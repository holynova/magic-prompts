# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Engineers, builders, and AI coding agents searching, reading, and copying curated AI prompts and `@poteto` engineering field notes across desktop and mobile.

## Product Purpose

Combine community prompts, the `@poteto` field manual, Next Token podcast practices and workflows shared on X in a zero-build static workbench.

## Positioning

A clean Apple Notes / Linear–style three-pane workbench: single-source truth (`prompts-data.js`), instant keyboard search (`⌘K` / `/`), multi-block copy, local favorites, deep links (`?id=` and legacy `#item-`), and offline QR share cards.

## Operating Context

- Served directly as static files (`index.html`, `styles.css`, `app.js`, `prompts-data.js`, `llms.txt`, `assets/`) via `tools.xiaosang.cc/magic-prompts/` (`hub-tools`).
- Zero build step required at runtime; `pnpm run check` validates data invariants, image paths, and `llms.txt`.

## Capabilities and Constraints

- 180 library entries across 26 bookmarks, 68 followed posts, 16 web finds, 26 standalone handbook notes and 44 Next Token prompts. The separate Best Practices section (`?section=practices`) contains 16 guides with examples, steps and acceptance criteria. Including the shared bookmark, the handbook contains 27 notes, 38 copyable blocks and 10 diagrams.
- Default Apple Notes warm-paper light theme (`#FAF9F6`) with instant dark toggle (`#0B0C0E`), minimal list rows (Title + Author + Date only), preserve `?id=<id>` and legacy `#item-<id>` deep links, swipeable mobile bottom sheet, image lightbox, Share Card PNG export, and Umami analytics.
