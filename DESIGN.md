# Design System — Magic Prompts + @poteto Field Manual

## Layout

- **Desktop (`> 900px`)**: Three-pane Apple Notes workbench (`[232–256px rail] | [320–392px list] | [1fr reading pane]`), `100dvh` height with independent quiet scrollbars.
- **Mobile (`<= 900px`)**: Sticky filter bar + list view + swipeable bottom sheet detail drawer (`wireSheetGesture`).

## Tokens

- **Light (default — Apple Notes warm paper)**: `--bg: #FAF9F6`, `--surface: #FFFFFF`, `--en-bg: #F4F1EA`, `--ink: #171614`, `--ink-muted: #635E58`, `--accent: #16804B`.
- **Dark (toggleable)**: `--bg: #0B0C0E`, `--surface: #121316`, `--en-bg: #0E0F12`, `--ink: #F2F2F4`, `--ink-muted: #8B8F9C`, `--accent: #34C77B`.
- **Hairlines**: `0.5px solid var(--border)`, subtle surface elevation on active list item only.
- **Typography**: System sans stack for titles/prose (`clamp(1.3125rem, 2.2vw, 1.5rem)` note title, `15px` prose at `1.7` line-height, `66ch` measure); monospace for verbatim English prompts and code blocks.
- **List Pane Density**: Each `.wb-item` row displays strictly Title + Author + Date (no prompt content preview), keeping scanning tight and distraction-free.

## Interaction Rules

- Theme switches synchronously without partial surface color lag.
- Block language toggles (`中文`/`EN`) and Favorites (`★`) update the DOM surgically without collapsing `<details>` or resetting scroll.
- Zero eyebrows, zero marketing taglines, zero helper captions inside cards.
