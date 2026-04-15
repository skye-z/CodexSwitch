# CodexSwitch

[![LDO](https://ldo.betax.dev/badge/community)](https://linux.do/)

CodexSwitch 是一个基于 **Go + Wails + Viper + React + Vite** 的桌面工具，用来编辑：

`C:\Users\<UserName>\.codex\managed_config.toml`

应用通过 `[features]` 段统一管理 Codex 的实验功能开关，并在写入前自动创建备份文件。

## 当前行为

- 固定窗口：`300 x 600`
- 无边框窗口
- 单页界面
- 点击标题会在浏览器打开项目 GitHub 页面（当前默认指向 `https://github.com/openai/codex`，可按需改）
- `恢复默认` 当前恢复的是 **CodexSwitch 内置建议值**（第一版默认全部关闭）

## 本地运行

### 1. 安装前端依赖

```powershell
cd D:\Project\Go\CodexSwitch\frontend
cmd /c npm.cmd install
```

### 2. 开发模式

```powershell
cd D:\Project\Go\CodexSwitch
wails dev
```

### 3. 运行后端测试

```powershell
cd D:\Project\Go\CodexSwitch
go test ./internal/config -v
```

## 关键目录

- `internal/config`：`managed_config.toml` 的读取、保存、备份
- `internal/features`：内置 feature manifest
- `frontend/src`：正式 Wails 前端
- `design.html`：静态 UI 设计稿
