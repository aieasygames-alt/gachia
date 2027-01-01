# 洛克王国国际服第六批：测试日历与历史档案

2026-12-02，Asia/Shanghai。本批在Payload game10新增事件2985，完成held草稿隔离、发布、正式回读与专用快照导出，新增国际服独立消费链路。正式页：[中文](https://gachia.com/zh/roco/events)、[English](https://gachia.com/en/roco/events)、[日本語](https://gachia.com/ja/roco/events)。首页和版本入口同步。

## 内容与来源

依据官网英日开测及结束公告，历史测试开始于2026-10-27 04:30 UTC，结束于2026-11-16 02:30 UTC。中英日显示北京/UTC/东京，关闭瞬间即ended。以12月2日资料快照显示0进行中、0即将开始、1已结束，明确不覆盖全部活动或兑换码。

包含获选Level Infinite账号、PC/iOS/Android、英日支持的历史参加条件；登录任务由10/20天调整为5/10天；已获得奖励等待正式上线原账号领取，不能补做任务。测试进度不继承，计划结束30天后删除不等于12月2日已删除。没有新增发售日或下一轮测试日期。

重新取得官方EN/JA新闻各10篇，正文与上批一致：[来源清单](source-evidence.json)、[正文比对](source-comparison.json)、[复核决策](review-decision.md)、[编辑诊断与后续](content-refresh-plan.md)。没有客户端、账号或奖励领取实测，也没有GSC、流量、排名数据。

## Payload与维护链路

- 使用已安装的unified importer、单源限定计划新增2985，未改CMS应用或数据库表结构。held草稿不进入批准投影，随后published/hold=false及正式回读。[CMS验收](cms-acceptance.json)、[最终对账](cms-final-readback.json)。全库2,985条双视图，其余2,984和17Games保持。
- 冷备份`20261202T053012Z-00c221`及实际隔离PostgreSQL恢复/媒体提取通过：[备份日志](backup-local.log)、[恢复日志](restore-check.log)。凭据与私有快照留Application Support。
- 导入模板`packages/data/games/roco/events.ts`只作为不可变身份来源；网站仅消费正式回读生成的`packages/data/cms/roco-events.snapshot.json`。
- 专用导出器`scripts/export-roco-events.mts`接受显式record IDs，检查game/kind/source/locator和正式状态，拒绝非法时刻、重复身份、错误官方来源或二次读取漂移。原子写本地快照，不切网站流量。本批正式导出无变化：[回读](export-readback.log)。
- 后续可在Payload编辑2985的现有JSON叶子，经正式回读导出、构建与验收更新；新增成员仍需受控导入计划，不是通用活动新增界面。CMS发布仍不等于网站自动更新。

## 数据与页面保全

91份raw逐字节保持、91对镜像一致，全部30篇Roco攻略保持，已来源更新13篇与17篇归档保持。国服3个事件及旧日界状态函数保持，三语国服页面正文与切流前一致。[数据保全](data-preservation.json)、[国服基线](cn-events-baseline/receipt.json)。

国际服日历保留已有index、自canonical、HTML与HTTP三语alternates及sitemap，新增no-store；攻略详情及其他受审核页面原索引限制保持。没有恢复旧撤回事件、添加未来推算或扩大机制事实批准。

## 网站发布与验收

唯一构建源`/Volumes/Work/Projects/gachia-discovery-homepage-20261130`，前版3,588文件hash基线；本批5个既有文件变化、8个新增（7个实现/测试与1份决策），最终冻结3,596文件。原目录代码未用于覆盖线上。

Main基线`6ef68d2e-68e4-4090-ae24-dd5f173f6e96`；候选及正式同UUID`2982c115-716c-4809-bfa5-4627c2f0743e`，模块SHA256`1dda7a7c2f982fb3444dab0cf6b34792ac19e791a5fa737c3a6f8b827973e11f`，13,257,789字节，封存`release-private/roco-v6`。上传不切流，候选通过后100%推广。bindings/runtime/assets规则保持，其他七服务保持，未执行生产回滚。[制品](main-prepared.json)、[模块身份](main-upload.json)、[运行规则](runtime-preservation.json)、[最终状态](control-plane-final.json)、[发布回执](release.json)。

上版真实2,035个static全部保留，其中1,910个补拷，碰撞hash一致；历史攻略3条真实script公网hash检查通过：[静态兼容](old-static-public-check.json)。

| 检查 | 覆盖与结果 | 证据 |
| --- | --- | --- |
| 专项测试 | web56+data51=107通过，类型、raw release-ready与OpenNext构建通过；既有auth-dialog清理警告 | tests-recheck.log、data-tests.log、typecheck-final.log、release-ready.log、build.log |
| 全站额外测试 | 829通过、37失败，12文件；其他游戏旧期望、Next请求上下文、Ananta mock、Wuwa缺失证据等，未宣称全绿 | tests-full.log、content-refresh-plan.md |
| 候选HTTP | 18路径×三语×HTML/RSC/prefetch=162，另20控制请求=182；91raw通过 | [候选](candidate-check.json) |
| 候选浏览器 | 首页+三语日历4状态、3次路径导航、结束锚点、中文截图排版，所取error/warn为空 | [候选浏览器](candidate-browser.json) |
| 正式HTTP | 同182请求、91raw，按Main/原神/异环真实owner比较，含source-only预期404 | [正式](production-check.json) |
| 正式浏览器 | 三语日历、3次语言切换，所取error/warn为空 | [正式浏览器](production-browser.json) |
| 最终对账 | CMS双视图、8服务、3,596冻结源文件 | [CMS](cms-final-readback.json)、[控制面](control-plane-final.json) |

下一批建议以1–2只精灵为单位核官方身份、英日名称和图片来源，再补独立Payload内容；无来源的技能数值和配队排名继续留空。活动新公告可复用本批受控链路。[维护手册](../../docs/roco-payload-updates.md)。本目录发布脚本绑定固定基线和一次性intent，不可直接重跑作为下批。

## 2026-12-02第七批已交付：两只官网精灵基础资料

第七批已完成两只独立Payload精灵资料和三语正式上线，当前Main为`e26e4394-9d4e-4c97-b3e4-d57d8b62447a`，CMS总计2,987条，冻结3,604源文件。第六批事件2985快照保持。[继续阅读第七批与下批交接](/Volumes/Work/Projects/gachia-discovery-homepage-20261130/reports/roco-update-v7-2026-12-02/README.md)。勿从第六批固定基线重跑发布脚本。
