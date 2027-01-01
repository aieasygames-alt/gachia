# 洛克王国国际服第七批：Sparka、Cerulla 基础资料

2026-12-02，Asia/Shanghai。国际服game10在Payload新增并发布两条独立精灵资料，完成正式回读、限定导出、构建、候选验收及同UUID正式推广。网站提供中英日三语，首页、版本页和精灵目录同步入口。

| Payload ID | 精灵与官网标签 | 身高 / 体重 | 正式中文页面 |
| --- | --- | --- | --- |
| 2986 | Sparka / スパーカ，Fire / 炎 | 0.53-0.71m / 7.6-8.5kg | [Sparka](https://gachia.com/zh/roco/characters/sparka) |
| 2987 | Cerulla / ポワワ，Water / 水 | 0.45-0.65m / 2.85-4.205kg | [Cerulla](https://gachia.com/zh/roco/characters/cerulla) |

[精灵资料目录](https://gachia.com/zh/roco/characters)展示两条官网资料和四个历史条目的核验入口。保留官方英日名称；中文简介为编辑转述。官网体型范围与形象描述不推出战斗面板、技能、护盾、进化、稀有度、获取方式或强度排名。国际服测试已结束，正式版可获得性与规则待公告。

## 来源与事实范围

新取[英文官网](https://rocokingdom.com/#page3)、[日文官网](https://rocokingdom.com/ja/#page3)，按两站相同的page3精灵key核对名称、标签、身高体重和简介。官网选择器的名称与图片索引分别关联Sparka的sprite-2.png、Cerulla的sprite-3.png；实际GET确认PNG有效，来源文件与SHA256存档。[来源清单](source-evidence.json)、[逐只来源](profile-source-evidence.json)、[复核决策](review-decision.md)、[编辑诊断](content-refresh-plan.md)。本次新闻复核未取得新增正式发售日。

网站只提供官网原图链接，没有将报告中的取证图片放入public，也未恢复旧画像。来源关联核实不代表素材使用许可。原六条角色数据及身份审核状态保持；Meevy不可自动映射为历史meewee。没有客户端、账号、性能或奖励领取实测，也没有GSC、流量与排名数据。

## Payload独立更新链路

- 使用现有统一导入器的单源限定计划，新增`inline-rocoJinieProfiles`记录2986/2987；没有改CMS应用代码、schema或数据库表结构。held草稿先隔离于批准投影，再发布为published/hold=false并正式回读。[CMS验收](cms-acceptance.json)、[最终回读](cms-final-readback.json)。前者记录CMS完成时网站尚未切流；整批最终状态见[发布回执](release.json)。
- CMS总计2,987条，原2,985条的草稿和正式视图、17Games保持。冷备份`20261202T063424Z-e253c6`完成实际隔离PostgreSQL恢复与媒体提取：[备份](backup-local.log)、[恢复](restore-check.log)。凭据、全库快照和单次写入intent留私有Application Support目录。
- `packages/data/games/roco/profiles.ts`是导入身份模板，网站不直接读取。网页仅消费正式回读生成的`packages/data/cms/roco-profiles.snapshot.json`，本批SHA256为`1e8c89a2848ab1d5c38ff2f76c964fb73f1b7995ac1461a819717961024323b3`。
- 运行解析器限定这两种官方key、国际服区域、published/hold=false、完整三语和固定官方源/各自图片路径；拒绝额外字段、重复身份、错误日期或来源，异常时不渲染未批准资料。
- 专用导出器`scripts/export-roco-profiles.mts`检查显式ID、game/kind/source/locator、正式状态和二次读取漂移，原子更新本地快照。[本批再次导出](export-readback.log)确认无变化。导出不修改CMS、不切网站流量。

后续维护已存在的这两只精灵，可在Payload编辑现有JSON叶子并正式发布，再从唯一发布源运行以下命令；核对日期应改为实际复核日：

```sh
pnpm --filter @gachia/data exec tsx ../../scripts/export-roco-profiles.mts --ids 2986,2987 --checked-at 2026-12-02
```

随后仍需测试、构建、候选验收、同UUID推广和公网对账。Payload发布不会自动使网站更新。新增精灵成员或扩展技能等字段需新来源、受控导入计划及消费合同更新，当前没有通用新增精灵后台流程。

## 数据与页面保全

91份raw逐字节保持、镜像一致，30篇攻略（13篇已来源更新、17篇设想归档）、原六条角色记录、图片归档及上批国际服事件2985快照保持。国服三语精灵目录和事件正文与切流前基线相同。[数据保全](data-preservation.json)、[国服页面基线](cn-pages-baseline/receipt.json)。

国际服精灵目录保留已有index、自canonical、HTML/HTTP三语alternates与sitemap合同；两详情保持noindex、自canonical且无HTML/HTTP hreflang，并设置no-store。本批没有批准完整图鉴或恢复搜索索引。其他四个历史详情仍显示核验说明，国服及其他游戏不改。

## 发布与检查

唯一构建源`/Volumes/Work/Projects/gachia-discovery-homepage-20261130`。发布前逐一核对第六批3,596文件；本批7个既有文件变化、8个新增（7个实现/测试文件和1份决策），冻结3,604文件。原目录旧代码未用于覆盖线上。

Main基线`2982c115-716c-4809-bfa5-4627c2f0743e`；候选和正式同UUID`e26e4394-9d4e-4c97-b3e4-d57d8b62447a`，模块SHA256`3d55358956be89dd94058dd7f4287eeeb8e821d997e511895822aa854e3f2c26`，13,281,764字节，封存`release-private/roco-v7`。上传不切流，候选通过后100%推广；bindings/runtime/assets规则和其他七服务保持。[制品](main-prepared.json)、[上传身份](main-upload.json)、[运行规则](runtime-preservation.json)、[最终控制面](control-plane-final.json)、[最终发布回执](release.json)。

第一次上传流程在只读认证检查处停止，尚未写上传intent；经现有Wrangler会话刷新并确认八服务及基线未变后只上传一次，没有扩大权限。[认证停点对账](upload-auth-reconciliation.json)。

上版实际2,037个static全保留，其中1,912个补拷，所有碰撞hash一致；三条历史攻略真实script公网hash通过。[历史静态检查](old-static-public-check.json)。未执行生产回滚；CMS恢复与Worker回切是两种不同操作。

| 检查 | 实际覆盖与结果 | 证据 |
| --- | --- | --- |
| 相关回归 | web58 + data55 = 113通过；类型、raw release-ready与OpenNext构建通过，既有auth-dialog effect清理警告保留 | tests-recheck.log、data-tests.log、typecheck-final.log、release-ready.log、build.log |
| 额外全data测试 | 180通过、1失败（ZZZ rank断言），另7测试文件因其他游戏历史报告缺失无法加载；合计8失败文件/17通过文件。全套未通过。上一批已记录全web37失败，本批未重跑全web | data-tests-full.log、content-refresh-plan.md |
| 候选HTTP | 21路径×三语×HTML/RSC/prefetch=189，另34控制请求，共223；91raw通过 | [候选检查](candidate-check.json) |
| 候选浏览器 | 首页、目录、Sparka中文、Cerulla三语，共6不同页面状态及6次客户端导航；Sparka中文实际截图排版检查；所取error/warn为空 | [候选浏览器](candidate-browser.json) |
| 正式HTTP | 同223请求及91raw；比较Main/原神/异环实际owner；包含source-only预期404及国服/历史条目控制 | [正式检查](production-check.json) |
| 正式浏览器 | Cerulla三语、3次语言切换；字段、来源与范围说明可见，所取error/warn为空；Sparka三语由HTTP及候选浏览器覆盖 | [正式浏览器](production-browser.json) |
| 最终对账 | CMS2,987条双视图/17Games、8服务部署与资源、3,604冻结文件 | [CMS](cms-final-readback.json)、[控制面](control-plane-final.json) |

下一批可继续Dimo、Meevy，每批1–2只。应按官网key新增独立URL与静态参数，Meevy不复用meewee身份；技能、进化、捕捉和强度等待独立资料。维护手册与队列已追加本批交接信息。[维护手册](../../docs/roco-payload-updates.md)。本报告中的导入、CMS发布、上传、推广脚本绑定一次性intent与固定基线，不可重跑作为下批。

## 2026-12-02第八批已交付：Dimo、Meevy独立资料

第八批已完成Dimo、Meevy独立Payload资料和三语上线，当前Main `926db6bf-79fb-423b-8b62-78587d9c79c7`，CMS总计2,989条，冻结3,606文件；本批Sparka、Cerulla记录与导入源保持。[第八批记录与下批交接](/Volumes/Work/Projects/gachia-discovery-homepage-20261130/reports/roco-update-v8-2026-12-02/README.md)。后续不可从第七批固定基线重跑发布脚本。
