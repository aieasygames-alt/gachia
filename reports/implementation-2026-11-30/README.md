# 2026-11-30 发现入口、索引资格与首页 CMS 实施验收

本轮已完成生产发布。公开入口：[首页](https://gachia.com/zh)、[游戏列表](https://gachia.com/zh/games)、[人工网站地图](https://gachia.com/zh/sitemap)、[首页正式摘要](https://gachia.com/api/cms/home-feed?locale=zh)。

代码与构建位于 `/Volumes/Work/Projects/gachia-discovery-homepage-20261130`，分支 `codex/discovery-homepage-cms`。原 `/Users/robert/Documents/gachia` 的现有业务改动未被覆盖。Main 使用经 3,513 项文件哈希验证的最近生产快照，并保留现驻留 CMS 最近的 31 项源码差异及其根目录依赖脚本。

## 已上线的行为

| 范围 | 结果 |
| --- | --- |
| 索引资格 | Main sitemap 由 4,518 降至 4,418 个 URL。移除的 100 项中，99 项页面当前为 noindex，1 项为已有 308 跳转的旧武器 URL。没有移除正常可索引页面。此前确认的 18 个冲突全部排除。 |
| 动态资格 | 星铁 CMS 内容按实际正式发布的 locale/kind/slug 判定；鸣潮未翻译的基础角色资料不进入外语 sitemap。草稿、撤回、过期、不可索引的摘要不进入推荐。 |
| HI3 | 补齐无语言前缀的历史路由匹配，保留查询参数。GSC 导出的 18 条历史地址均经候选版本和生产地址核验为 301 → 200。未知内容地址仍按实际内容存在与否响应。 |
| 星布谷地 | 根 sitemap 和 robots 加入第六个分片；首页、游戏列表、页脚、搜索和人工网站地图能发现中文正式内容。英文和日文不生成中文内容入口。 |
| 首页 CMS | 已显示正式版本摘要、最近核验内容、编辑精选，区分内容核验日期与发布时间。首批使用鸣潮 3.8 正式记录 2532，并精选星布谷地玩法前瞻。 |
| 其他聚合 | 游戏身份、语言、独立部署信息由共享注册表提供。游戏列表、页脚、搜索、sitemap/robots 和人工网站地图已接通；人工网站地图修正了将异环标为无限暖暖的旧数据，只展示已启用模块。日历和更新雷达共用正式摘要。 |
| API SEO | zh/en/ja API 说明页使用各自正确 canonical。 |

完整 URL 差异见 `sitemap-eligibility-diff.json`。资格修复已经在线生效，Google 的报告数字和收录变化仍需后续重新抓取；本报告不将站点修复等同于 Google 已重新收录，也没有声称已在 GSC 提交“验证修复”。

## CMS 的使用与发布边界

驻留地址仍为 `http://127.0.0.1:3100/admin`，新增 Global「首页推荐与摘要」。编辑可存草稿，审核员或管理员批准。已保存的草稿不会成为公开摘要。

- 星铁、星布谷地直接读取各自云端正式发布记录；原神、异环从对应内容 owner 取得可用摘要。
- Main 内容目前以鸣潮为首个 CMS 编排试点。在 Global 中选择已审核记录、设置语言、推荐理由和投放时段。
- 正文完成正式发布后，再执行 `homepage:publish`。工具会核对公开 raw JSON 与记录的完整语义哈希，并验证目标页面的 canonical 与索引资格。
- 先生成计划，再用确切 pin 执行；成功回执必须是 `public_projection_verified`。若只部分成功，回执为 `homepage_sync_pending`，应重新读取修订号并生成新计划。
- 摘要写入有 CAS 版本检查，重复执行不重复写入。完整来源撤回须显式使用 `--allow-empty true`。
- 摘要和编排写入后不需要重建 Main；页面请求不连接 Mac 上的 CMS。
- 服务器时间没有明确时区时，不据此生成跨时区倒计时或精确日历日程。

驻留应用目录：

```text
/Users/robert/Library/Application Support/GachiaCMS/releases/20261130-homepage-27a65c6faef5/services/content-cms
```

在该目录运行计划（本机网络使用已有代理）：

```sh
HTTPS_PROXY=http://127.0.0.1:1087 \
HTTP_PROXY=http://127.0.0.1:1087 \
NO_PROXY=127.0.0.1,localhost \
NODE_OPTIONS=--use-env-proxy \
pnpm homepage:publish
```

复核计划后使用同样环境执行 `pnpm homepage:publish --apply true --pin <本次计划的pin> --receipt <新的绝对路径>`。密钥由安装目录外的私有配置读取，不应放进命令行、聊天或 Git。

本次生产回执是 `homepage-production-publish.json`，公开读回是 `homepage-production-acceptance.json`。鸣潮投影 revision 1、首页设置 revision 1。之后从真正驻留应用再执行一次计划，返回 `writes: []`。

## 发布身份、容量与保留

Main 生产版本：`7e2192ee-9dd3-453d-9e10-37b2a7baec20`，100% 流量。

Main 源码提交：`75032e9558d3caff05ee0cab89ce0a282c7ead4f`。

CMS 源码提交：`27a65c6faef5c6bd9ce2a0a2771fdcdcb25a845c`。

Main 模块 SHA-256：`477a4b04330f96108b6575f31a9be69b218b7bb20fc17b82a8bdb0d305b8abdf`。

模块为 12,953,556 字节，约 12.353 MiB；按本次核验的 Cloudflare 官方 64 MiB 上限，剩余约 51.647 MiB。当前不需要因包体容量立即拆分 Worker。参见 [Workers limits](https://developers.cloudflare.com/workers/platform/limits/)。

保留原有全部绑定和密钥，仅新增星布谷地 service binding 与首页发布密钥。旧版 1,880 个静态文件全部保留，碰撞文件哈希一致；线上抽验旧 JS/CSS 通过。Router、五个独立游戏 Worker 和 staging 共 7 个服务的生产版本均保持原样，见 `cloud-before.json`、`cloud-after.json`。

## 数据与 CMS 安装验收

- 星铁正式记录保持 revision `1795744084773`、79 条，完整 docs 与实施前一致。
- 星布谷地保持 revision 4、6 条，完整 docs 与实施前一致。
- CMS 保留 1 个用户、2,984 条内容、6 个媒体文件；内容记录的完整行摘要与实施前恢复的克隆库一致。
- 新 Global 使用已在完整 PostgreSQL 克隆库中演练的增量迁移。安装过程对 52 张已有表的数据和字段做前后比对，媒体保持一致。
- 已演练新应用 → 旧应用 → 新应用；旧安装目录保留。
- 安装前组合备份：`/Users/robert/Library/Application Support/GachiaCMS/backups/20261130T033404Z-dc022e`，独立恢复检查通过。
- 应用清单校验了源码提交、BUILD_ID、953 个应用文件、363 个 release 文件和 43,788 个未变依赖条目。

首次复制的 webpack 产物未通过安装目录健康检查，已自动恢复旧应用。最终版本在真实候选安装目录内用原 Turbopack 构建方式重新生成，先在独立端口与克隆库验证，再成功安装。未升级 Next、Payload、Wrangler 或依赖版本。

## 验证范围

- Main 相关 17 个测试文件、97 项测试通过；Web 和 CMS 类型检查通过。
- Router 9 个文件、211 项测试通过。
- Main Next/OpenNext 生产构建通过；正式数据镜像 91/91 一致。
- 云端候选版本 20 组功能检查通过，91 份正式 raw 资产哈希一致。
- 生产站点 20 组功能检查通过，Main 负责的 71 份 raw 资产哈希一致；其他内容 owner 的部署未改变。
- 公开首页确认 CMS 精选可见，语言隔离正确；完整 owner 发布记录、旧静态资产保留核验通过。
- 从实际新驻留应用运行的 42 项 CMS 摘要校验、Global 权限/草稿、现有编辑审核生命周期和安装完整性测试全部通过；真实 PostgreSQL 迁移演练通过。
- 未声称全仓所有测试通过。扩展旧 CMS 测试中，生产源副本与历史导入清单/角色基线存在两项不匹配；在按驻留目录封装的候选包中，角色基线检查恢复通过，Azur 旧事务测试仍缺少其历史仓库 fixture。该旧测试所涉及源码已逐字保留，未用修改业务数据的方式消除基线差异。
- 未消耗 GitHub Actions 部署分钟；使用本地验证、固定模块上传、候选版本验收后再切换。

关键证据：`main-prepared.json`、`main-upload.json`、`main-candidate-check.json`、`production-check.json`、`hi3-gsc-production.json`、`homepage-production-publish.json`、`homepage-production-acceptance.json`、`cms-installed.json`、`cms-content-preservation-final.json`、`old-static-production-check.json`。

## 恢复与后续维护

Main 前一生产版本 `e83fc5d3-26d8-4075-937e-6cec03159ea2` 仍保留。若回滚代码，需同时注意首页摘要存储和新增表属于外部数据，不会随 Worker 版本回滚。旧代码会忽略新表；不应为代码回滚删除内容表或重置 CMS 数据库。

CMS 旧应用路径及恢复过的启动配置见 `cms-installed.json` 和受保护的 operations 目录。应用恢复只切换应用与启动目录，保留数据库和媒体。日常编辑继续在 3100；星铁现有独立 CMS 和发布流程不在本次迁移范围内。

本次构建、冻结模块、发布证据在 Work；原工作目录仅放置实施报告指针，后续源码操作应使用本报告标明的 Work 分支。
