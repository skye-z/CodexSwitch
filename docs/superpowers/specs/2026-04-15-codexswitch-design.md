# CodexSwitch Design

**Date:** 2026-04-15

## Goal
Build a Wails desktop client named `CodexSwitch` that edits `C:\Users\{UserName}\.codex\managed_config.toml` to toggle Codex experimental features.

## Product Constraints
- Tech stack: Go + Wails + Viper + Vite + React + shadcn/ui
- Window size: 300x600
- Frameless window
- Single page only
- Header title `CodexSwitch` opens the GitHub project in the system browser
- Main area is a scrollable feature toggle list
- Footer has `应用` and `恢复默认` buttons
- Visual draft lives in `design.html`

## Data Model
The app manages a built-in feature manifest. Each feature item contains:
- `key`
- `label`
- `description`
- `confidence` (`confirmed` or `inferred`)
- `defaultValue`
- `tags`

UI state is derived from:
1. Built-in manifest defaults
2. Values currently stored in `managed_config.toml`

All toggles are written under:

```toml
[features]
<key> = true|false
```

## Feature Scope
Version 1 should include all currently known manageable feature keys discovered from:
- local Codex runtime evidence (`logs_2.sqlite`)
- prior app.asar / Statsig mapping analysis
- `config.schema.json` as reference only

The manifest should distinguish:
- confirmed canonical keys
- inferred but useful keys

Hotkey/window-related items are not shown in a dedicated UI group, but should keep tags for future targeting and testing.

## Read/Write Rules
- Missing `managed_config.toml` is valid; app shows defaults and creates the file on apply.
- Writes should preserve non-feature sections when possible.
- Before writing, create a timestamped backup in `~/.codex`.
- `恢复默认` resets the in-memory UI state to manifest defaults; it does not write until `应用` is clicked.

## UX
- Compact desktop-tool visual style
- Single scrolling list, no grouped sections in V1
- Footer actions remain visible while the list scrolls
- Each item shows title, short description, confidence badge, and switch
- Success/failure states should surface clearly

## Error Handling
- Parsing failure: show error and refuse overwrite
- Backup failure: block write
- Write failure: show error and keep local state unchanged

## Implementation Shape
- Go backend: config path resolution, TOML read/write, backup, feature manifest exposure, browser open command
- React frontend: render list, stage edits, invoke Wails bindings, show state and actions
- `design.html`: static visual draft matching the intended React implementation

## Verification
- Unit tests for config read/write and backup paths
- Basic frontend render test for toggle list and footer actions when feasible
- Manual validation of frameless 300x600 window and successful write to `managed_config.toml`
