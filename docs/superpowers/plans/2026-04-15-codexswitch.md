# CodexSwitch Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build a frameless Wails desktop app that edits Codex `managed_config.toml` feature toggles through a compact single-page UI.

**Architecture:** A Go Wails backend owns filesystem access, TOML parsing, backup creation, feature manifest delivery, and browser launch. A React frontend renders a single-screen toggle manager from a built-in manifest and submits explicit apply/reset actions through Wails bindings.

**Tech Stack:** Go, Wails v2, Viper, React, Vite, TypeScript, shadcn/ui, Tailwind CSS

---

### Task 1: Project scaffold and runtime shell

**Files:**
- Create: `D:\Project\Go\CodexSwitch\go.mod`
- Create: `D:\Project\Go\CodexSwitch\main.go`
- Create: `D:\Project\Go\CodexSwitch\app.go`
- Create: `D:\Project\Go\CodexSwitch\wails.json`
- Create: `D:\Project\Go\CodexSwitch\frontend\package.json`
- Create: `D:\Project\Go\CodexSwitch\frontend\vite.config.ts`
- Create: `D:\Project\Go\CodexSwitch\frontend\src\main.tsx`
- Create: `D:\Project\Go\CodexSwitch\frontend\src\App.tsx`

- [ ] Step 1: Create the minimal Wails + React + Vite file layout.
- [ ] Step 2: Configure a 300x600 frameless Wails window.
- [ ] Step 3: Wire frontend build output into Wails.
- [ ] Step 4: Verify local toolchain versions and project structure.

### Task 2: Feature manifest and config service

**Files:**
- Create: `D:\Project\Go\CodexSwitch\internal\features\manifest.go`
- Create: `D:\Project\Go\CodexSwitch\internal\config\service.go`
- Create: `D:\Project\Go\CodexSwitch\internal\config\models.go`
- Create: `D:\Project\Go\CodexSwitch\internal\config\service_test.go`

- [ ] Step 1: Write failing tests for missing-file load, feature merge, backup, and save behavior.
- [ ] Step 2: Implement manifest definitions for confirmed and inferred feature keys.
- [ ] Step 3: Implement Viper-backed load/save services for `managed_config.toml`.
- [ ] Step 4: Run focused Go tests and fix failures.

### Task 3: Wails bindings and browser action

**Files:**
- Modify: `D:\Project\Go\CodexSwitch\app.go`
- Create: `D:\Project\Go\CodexSwitch\internal\app\dto.go`

- [ ] Step 1: Expose backend methods for `LoadState`, `ApplyFeatures`, `ResetDefaults`, and `OpenProjectURL`.
- [ ] Step 2: Return typed DTOs the frontend can consume directly.
- [ ] Step 3: Verify the browser-open path and error propagation.

### Task 4: Visual draft and production UI

**Files:**
- Create: `D:\Project\Go\CodexSwitch\design.html`
- Create: `D:\Project\Go\CodexSwitch\frontend\src\components\feature-item.tsx`
- Create: `D:\Project\Go\CodexSwitch\frontend\src\components\footer-actions.tsx`
- Create: `D:\Project\Go\CodexSwitch\frontend\src\lib\types.ts`
- Modify: `D:\Project\Go\CodexSwitch\frontend\src\App.tsx`
- Create: `D:\Project\Go\CodexSwitch\frontend\src\index.css`

- [ ] Step 1: Build `design.html` as the static visual reference.
- [ ] Step 2: Implement the same layout in React.
- [ ] Step 3: Render the feature list with badges, descriptions, and switches.
- [ ] Step 4: Keep footer actions fixed while list scrolls.

### Task 5: Integration polish and validation

**Files:**
- Modify: `D:\Project\Go\CodexSwitch\README.md`
- Modify: files above as needed

- [ ] Step 1: Add a concise README for running and building the app.
- [ ] Step 2: Run Go tests.
- [ ] Step 3: Run frontend build/type checks if dependencies are available.
- [ ] Step 4: Run a Wails build/dev validation pass if dependencies are available.
- [ ] Step 5: Summarize remaining gaps clearly if external installs are blocked.
