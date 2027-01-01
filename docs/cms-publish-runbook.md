# Gachia CMS 统一发布运维手册

本手册说明如何通过常驻 `3100` Payload CMS（PostgreSQL）与统一 CLI `pnpm cms:publish` 安全地查看状态、生成发布计划、推送线上 D1 副本以及执行冷备份校验。

> CLI 入口：[cms-publish.mjs](../scripts/cms-publish.mjs)
> 单元测试：[cms-publish.test.mjs](../scripts/cms-publish.test.mjs)
> 星铁历史迁移说明：[starrail-cms-main-site.md](./starrail-cms-main-site.md)

## 1. 17 款游戏发布架构矩阵

| 层级 | 发布机制 | 适用范围 | 生效方式 |
| --- | --- | --- | --- |
| **T1 — D1 即时推送（已接入 `cms:publish`）** | 常驻 `3100` PG → `pnpm cms:publish` → Cloudflare D1 `/api/cms/*` | `starrail`（`starrail-updates`，79 条）、`petit-planet`（game ID 17，12 条）、`homepage`（`homepage-settings` 全局摘要） | 秒级生效，无需重新部署 Worker |
| **T1.5 — 阶段 2 通用 D1 动态更新（代码已就绪，待部署切换）** | 常驻 `3100` PG（`game-live-updates`）→ `pnpm cms:publish` → `/api/cms/live/[gameId]` | `zzz`、`wuwa`（首批试点），可扩展 `endfield`、`hi3`（版本 / 卡池 / 活动 / 兑换码） | 部署主站 + 执行 D1 迁移后秒级生效 |
| **T2 — 仓库导出 + Worker 部署** | CMS 导出 / 审查 → `packages/data` 或独立游戏包 → GitHub Actions / Worker 发布 | `genshin`、`nte`、`azur-promilia`、`lvmeng` 及主站托管的高频游戏（如 `ananta`、`roco` 等） | 需走 CI 构建与 Worker 发布 |
| **T3 — 静态 / 按需维护** | 按版本公告或核验批次更新源码数据 | 其余低频、预热或仅维护基础档案的游戏 | 随批次合入与发布 |

> 当前 `plan --target all` 仅覆盖已上线投产的 3 个 T1 目标（`starrail`、`homepage`、`petit-planet`）；`zzz` / `wuwa` / `endfield` / `hi3` 可显式通过 `--target <gameId>` 调用。公众请求永远不会访问本机 `127.0.0.1:3100`。

## 1.1 阶段 2（`game-live-updates`）上线切换清单

在正式启用 `zzz` / `wuwa` / `endfield` / `hi3` 的 D1 免部署直推前，需按顺序完成以下操作：
1. 在 Cloudflare D1 执行增量迁移 [0008_game_live_updates.sql](../packages/db/src/migrations/0008_game_live_updates.sql)（仅新建 `cms_game_live_publication` 表，无破坏性操作）。
2. 为目标游戏配置发布密钥（Worker Secret 与本机 `0600` 配置文件）：`ZZZ_PUBLISH_TOKEN` / `WUWA_PUBLISH_TOKEN` / `ENDFIELD_PUBLISH_TOKEN` / `HI3_PUBLISH_TOKEN`（或通用 `LIVE_UPDATES_PUBLISH_TOKEN`）。
3. 部署包含 `/api/cms/live/[gameId]` 与 `GameLiveUpdates` 的主站 Worker（未配置 D1 数据时自动降级为不渲染，不影响现有静态快照）。
4. 将常驻 `3100` CMS 升级至包含 `game-live-updates` 增量迁移的新 release。
5. 使用 `pnpm cms:publish plan --target zzz` 与 `pnpm cms:publish apply --target zzz --pin <sha256>` 完成首条真实推送与回读校验。

## 2. 常驻 3100 CMS 生命周期

- **安装根目录**：`~/Library/Application Support/GachiaCMS/`
- **当前生效版本**：`releases/20270101-starrail-merge-06927a54/services/content-cms`（回滚版本：`releases/20261130-homepage-27a65c6faef5`）
- **监听地址**：PostgreSQL `127.0.0.1:54329`，Payload HTTP `http://127.0.0.1:3100/admin`
- **LaunchAgents**：`~/Library/LaunchAgents/com.gachia.cms.postgres.plist`、`~/Library/LaunchAgents/com.gachia.cms.payload.plist`

常用命令：

```bash
# 查看健康状态、私钥文件权限（不读取密钥内容）与 release-manifest 摘要
pnpm cms:publish status

# 启动 / 停止常驻 CMS
python3 ~/Library/Application\ Support/GachiaCMS/desktop.py start
python3 ~/Library/Application\ Support/GachiaCMS/desktop.py stop

# 创建本地冷备份（会自动停启 payload），并可选执行隔离 PG 恢复演练
pnpm cms:publish backup
pnpm cms:publish backup --verify true

# 查看日志
tail -n 100 ~/Library/Application\ Support/GachiaCMS/logs/payload.log
```

## 3. 日常发布 4 步 SOP

> **硬性规则**：每次推送线上前必须先 `plan` 获取 64 位 SHA-256 `pin`，人工核对 diff/条目数量后再单独对**一个**目标执行 `apply`（CLI 拒绝 `apply --target all`）。

### 第 1 步：保存草稿（`draft=true`）
在 `http://127.0.0.1:3100/admin` 编辑目标集合或全局配置，先以草稿保存。草稿不会出现在匿名或已发布导出结果中。

### 第 2 步：审校并正式发布到 PG
由审校者核对来源链接、数值口径与三语完整性后，在后台点击 **Publish**。

### 第 3 步：生成发布计划（只读，不改动线上）
```bash
# 一次检查全部 3 个 D1 发布目标
pnpm cms:publish plan --target all

# 或单独检查某个目标
pnpm cms:publish plan --target starrail
pnpm cms:publish plan --target homepage
pnpm cms:publish plan --target petit-planet
```

输出为统一 JSON，包含：
- `pin`：64 位小写 SHA-256 内容摘要（`petit-planet` 自动由 `publicationSHA256` 归一化为 `pin`）
- `details`：原始脚本返回的差异计数、字节数与远端版本
- `nextApplyCommand`：可直接复制执行的下一步 `apply` 命令

### 第 4 步：带 Pin 推送并自动回读校验
```bash
pnpm cms:publish apply --target starrail --pin <64-hex-sha256>
pnpm cms:publish apply --target homepage --pin <64-hex-sha256>
pnpm cms:publish apply --target petit-planet --pin <64-hex-sha256>
```

说明：
- 若未传 `--receipt`，CLI 会自动在 `~/Library/Application Support/GachiaCMS/publish/<target>-<UTC时间戳>-<pin前8位>.json` 生成独立回执（目录权限 `0700`，回执文件 `0600`，拒绝覆盖已有回执）。
- `starrail` 与 `homepage` 会把 `--apply true --pin <pin> --receipt <abs-path>` 原样透传给底层脚本。
- `petit-planet` 底层 `publish.mjs` 不接收 `--pin` 参数，因此统一 CLI 会**先强制重新执行 `plan`**，严格断言 `publicationSHA256 === pin`；不一致时立即中止，绝不触发远端写入。

## 4. 权限与凭据保管

以下私有文件必须存放在 `~/Library/Application Support/GachiaCMS/` 且权限保持 `0600`，**严禁提交到 Git 或打印内容**：

- `starrail-publish.json`
- `homepage-publish.json`
- `petit-planet-publish.json`
- `initial-admin.txt`
- `settings.json`

运行 `pnpm cms:publish status` 可在不读取文件内容的前提下检查上述文件是否存在且权限为 `0600`。

## 5. 排障与回滚

| 现象 | 原因 | 处理方式 |
| --- | --- | --- |
| `Resident CMS health check failed` | 本地 `3100` CMS 未启动或异常 | 执行 `python3 ~/Library/Application\ Support/GachiaCMS/desktop.py start`，再查看 `logs/payload.log` |
| `Pin mismatch for petit-planet` | 生成 `plan` 到执行 `apply` 期间 CMS 内容或远端 revision 已变化 | 重新运行 `pnpm cms:publish plan --target petit-planet`，核对最新 diff 后使用新 `pin` |
| `Refusing to overwrite existing receipt path` | 指定了已存在的 `--receipt` | 省略 `--receipt` 让 CLI 自动生成唯一文件名，或指定新路径 |
| `plan` 报网络/代理错误 | 终端代理环境变量干扰回环或 HTTPS 请求 | 检查 `HTTPS_PROXY` / `NO_PROXY=127.0.0.1,localhost` 与对应 `*-publish.json` 配置 |
| 需要清空整个目标集合 | 误操作保护 | 必须显式附加 `--allow-empty true` 并经人工确认 |

内容回滚路径：
1. **单条内容回滚**：在 Payload 后台打开对应记录的 **Versions** 历史，恢复上一版并重新 `Publish` → `plan` → `apply`。
2. **版本/数据库级回滚**：先停止 payload，核对 `~/Library/Application Support/GachiaCMS/backups/` 下最新通过校验的备份（如 `restore-check.json`），再按需恢复 PostgreSQL 与切换 `settings.json` 的 `app` 路径。

## 6. CLI 可选参数速查

- `--origin <url>`：覆盖目标站源地址（默认读取各自私有配置或 `https://gachia.com`），仅允许 HTTPS 或 `http://127.0.0.1:<port>`。
- `--cms-origin <url>`：覆盖本地 CMS 地址（默认 `http://127.0.0.1:3100`），仅允许回环地址。
- `--receipt <abs-path>`：手动指定 `apply` 回执文件（必须是绝对路径且文件尚不存在）。
- `--allow-empty true`：允许发布空集合（默认禁止，防止误清空线上内容）。
- `--verify true`：仅用于 `backup`，在备份完成后自动运行 `desktop.py restore-check`。
