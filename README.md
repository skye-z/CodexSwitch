# CodexSwitch

[![LDO](https://ldo.betax.dev/badge/community)](https://linux.do/)

CodexSwitch 是一个基于 **Go + Wails + Viper + React + Vite** 的桌面工具，用来编辑：

`C:\Users\<UserName>\.codex\managed_config.toml`

应用通过 `[features]` 段统一管理 Codex 的实验功能开关，并在写入前自动创建备份文件。

## 碎碎念

苦 Codex 久矣啊，前天一打开发现 Guardian Approval 选项没了

A/B 测又给我关了，我真的服了，一气之下叫 GPT 5.4 正义执行逆向了 Codex 客户端

发现它有会从一个叫 managed_config.toml 的文件里面读取功能配置，并且优先级高于服务器下发的 A/B 配置

和 GPT 5.4 串通一气整出了本项目

注意，本项目并非完整体，一个人无法完善此项目的！！

因为我们根本不知道 managed_config.toml 里面到底应该有哪些配置项，对应的功能又是些什么

特别是有些功能通过 A/B 测试开启之前你都不知道居然还有这个？自然无法猜出

所以在此希望有能力的佬、A/B 测拿到别人没有的特殊功能的佬能一起完善本项目

目前项目的壳子已经搭建好了，只需要修改`internal/features/manifest.go`即可添加或修改配置项

打败奥特曼指日可待！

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
