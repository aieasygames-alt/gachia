# 洛克王国国际服第五批：与《宝可梦 朱／紫》本篇比较

2026-12-02，Asia/Shanghai。CMS1529中英日对比文章已通过Payload草稿隔离、发布、正式回读和限定导出，网站候选验收后以同一UUID正式发布。[发布回执](release.json)、[公网检查](production-check.json)、[CMS最终对账](cms-final-readback.json)、[控制面与源文件](control-plane-final.json)。累计13篇来源更新，首批3篇12月1日，后10篇12月2日。17篇非官方设想继续归档。

正式文章：[洛克王国国际服与宝可梦朱紫：平台、探索、联机和战斗对比](https://gachia.com/zh/roco/guides/roco-kingdom-vs-pokemon)，另有[英文](https://gachia.com/en/roco/guides/roco-kingdom-vs-pokemon)与[日文](https://gachia.com/ja/roco/guides/roco-kingdom-vs-pokemon)。原通用核验清单改成作品范围明确的六项比较：探索、平台、收费定位、朋友玩法、战斗模式、进度与账号边界，并补官方直链和FAQ。

## 来源与适用范围

重新取得Roco官网英日首页及生产新闻各10篇，正文与上批相同，没有新增正式发售日。宝可梦使用日本官网首页/商品信息、玩法及战斗目录、开放世界、多人、太晶团体战与互联网条件等10个页面；中文/英文是日文资料转述。英文站3次直读返回403，保留失败记录，不作为事实依据。[Roco来源](source-evidence.json)、[宝可梦及Wrangler来源](additional-source-evidence.json)、[复核决策](review-decision.md)、[编辑诊断](content-refresh-plan.md)。编辑分数为估计，未取得GSC、流量或排名数据。

比较只覆盖《朱／紫》本篇，不把系列、其他作品或付费追加内容合并。日本官网当前列Switch／Switch 2、2022年11月18日发售、实体/下载售价形态；明确最多4人探索、交换与对战，以及互联网交流需要付费会员。太晶团体战是限时4人协作，可不等待其他训练家行动选择攻击，不能与Roco官方策略回合制PvP一概而论。Roco平台为计划范围、PC/mobile共享为已结束测试范围，正式日期仍待公布。没有进行客户端、帧率、延迟、全图鉴或全地区服务测试，不给数值、质量或优劣排名。

## Payload和数据保全

- 本机Payload `127.0.0.1:3100`，国际服game10；本批只选1529，未新增类型、表或媒体。
- 冷备份`20261202T045248Z-4050c9`及实际隔离PostgreSQL恢复、媒体提取通过：[备份日志](backup-local.log)、[恢复验证](restore-check.log)。私有数据库快照与凭据只留Application Support。
- held草稿后检查正式视图隔离，再published/hold=false、正式回读；保留身份、来源、字段、类型、数组长度、原updatedAt与完整contentReview。[CMS验收](cms-acceptance.json)。全库2,984条双视图，其余2,983条和17Games一致。
- 两侧raw只替换1个正式回读对象，其他29篇保持；90份其他raw逐字节保持、91对镜像一致。[保全证据](data-preservation.json)。历史withdrawn_not_verified与needs_verification不改，语义hash及决策更新不构成全机制批准。

## 网站发布与验证

首页、版本、目录、全站入口同步本次资料进展；reader累计13篇且逐篇保留来源核对日。详情仍noindex、自canonical，无HTML link/HTTP Link hreflang，语言切换链接保留；本篇加no-store。version/guides既有索引合同和sitemap保持。活动日历仍为既有状态，本批没有建立CMS事件消费合同或补入硬编码历史事件。

- 唯一构建源`/Volumes/Work/Projects/gachia-discovery-homepage-20261130`；上批3,587文件hash全匹配后开始，本批10既有文件变化、新增1份决策，最终冻结3,588文件无漂移。原目录旧代码没有用于覆盖线上。
- web54 + data46 = 100项测试、TypeScript、raw release-ready、OpenNext构建通过；仅既有auth-dialog effect cleanup警告。
- Main基线`5adbcacd-ee97-45e6-a19a-8df570f8d5ff`；本批候选及正式UUID`6ef68d2e-68e4-4090-ae24-dd5f173f6e96`，模块SHA256 `d50bc765ccc2826dd5f643d1c4b2a5ac8c6a69b4d6c954a906c8d40368525afe`，13,239,517字节，封存`release-private/roco-v5`。
- 上传不切流，候选通过后同UUID100%推广；bindings/runtime/assets规则与基线一致，Router及另外七服务保持。未执行生产回滚。
- 上批2,033个static全保留，其中1,908个补拷进新制品，碰撞hash一致；历史文章3个真实script公网hash抽查通过。[制品](main-prepared.json)、[静态兼容](old-static-public-check.json)。

| 验收 | 实际覆盖 | 证据 |
| --- | --- | --- |
| 候选HTTP | 17路径×三语×HTML/RSC/prefetch=153，另18控制请求，共171；91raw | [候选](candidate-check.json) |
| 候选浏览器 | 首页与中英日文章4页面；3次链接转换；中文FAQ展开、六行表格截图检查；所取error/warn为空 | [浏览器](candidate-browser.json) |
| 公网HTTP | 同171请求；91raw按实际Main/原神/异环owner比较，含1个source-only预期404 | [公网](production-check.json) |
| 公网浏览器 | 正式中文标题、来源日期、表格、来源链接和FAQ展开 | [正式浏览器](production-browser.json) |
| 最终状态 | 1条CMS发布、其余2,983与17Games保持；8服务对账、七其他不变；3,588源文件hash一致 | [CMS](cms-final-readback.json)、[控制面](control-plane-final.json) |

下一批优先建立活动日历的Payload消费合同、准确UTC起止时间与结束测试档案，再独立发布。国服时间合同保持。角色可按1–2只核身份与图片来源；完整技能/数值工具和索引恢复需要独立依据。本批脚本带固定基线和一次性intent，不能重跑作为下一批；接续见[维护手册](../../docs/roco-payload-updates.md)。


## 2026-12-02第六批已交付：测试日历与历史档案

国际服game10新增Payload事件2985（`inline-rocoTestArchives`），已完成受控导入、held草稿隔离、正式发布/回读和专用快照导出，再完成候选与正式上线。[第六批完整记录](/Volumes/Work/Projects/gachia-discovery-homepage-20261130/reports/roco-update-v6-2026-12-02/README.md)。[线上日历](https://gachia.com/zh/roco/events)提供中英日三语，核对日2026-12-02：0进行中、0即将开始、1已结束。准确UTC起止为2026-10-27T04:30:00Z至2026-11-16T02:30:00Z，分别显示北京/UTC/东京；关闭瞬间即ended。明确历史资格、5/10天奖励、正式上线原账号领取与进度不继承，30天后删除为公告计划，不宣称已完成。

当前Main `2982c115-716c-4809-bfa5-4627c2f0743e`，模块SHA256 `1dda7a7c2f982fb3444dab0cf6b34792ac19e791a5fa737c3a6f8b827973e11f`，13,257,789字节，封存`release-private/roco-v6`，冻结3,596文件。专项web56+data51=107通过，类型、raw release-ready与构建通过；候选/正式每环境182页面请求+91raw通过，候选4页面/3导航、正式三语3页面/3切换通过。额外全站web套件829通过、37失败（12文件），涉及其他游戏旧期望/mock/请求上下文/缺失证据，完整日志保留，不宣称全绿。

CMS现2,985条，原2,984条双视图与17Games保持；全部30篇攻略、91raw和国服旧日历合同保持。其他七服务、bindings/runtime/assets规则不变。前版2,035个static完整保留，3条历史实际script公网hash通过。冷备份`20261202T053012Z-00c221`实际隔离恢复通过，未执行生产回滚。

事件内容维护：在Payload编辑2985现有JSON叶子并正式发布；从唯一发布源运行`pnpm --filter @gachia/data exec tsx ../../scripts/export-roco-events.mts --ids 2985 --checked-at 2026-12-02`（后续使用实际复核日期），生成`packages/data/cms/roco-events.snapshot.json`。导出检查显式ID、game/kind/source/locator、正式状态及读取漂移，不修改CMS正文、不切网站流量；仍需构建、候选验收、同UUID推广和公网对账。`packages/data/games/roco/events.ts`是导入身份模板，不是网页直接内容源。新增事件成员需受控导入计划，不存在通用后台新增活动界面，也不是Publish自动上线。

下一批优先按1–2只精灵核官方身份、英日名称与图片来源，逐条Payload更新；未知技能数值和配队排名继续等待依据。新测试公告可沿本批精确UTC和独立国际服快照合同更新。勿重跑本批一次性发布脚本，下一批以本批实际CMS/云端/3,596文件清单建立新基线。唯一代码发布源仍为`/Volumes/Work/Projects/gachia-discovery-homepage-20261130`；原目录旧代码未同步覆盖。
