# 洛克王国国际服：Payload小批内容维护

2026-12-03更新，Asia/Shanghai。范围为国际服`roco`，国服`roco-cn`独立。[线上审计](../reports/roco-audit-2026-12-01/README.md)、[30篇队列](../reports/roco-audit-2026-12-01/guide-queue.md)、[首批执行与验收](../reports/roco-update-v1-2026-12-01/README.md)。

## 项目与后台

Gachia是pnpm/Turbo多包站点。`apps/web`为Next.js/OpenNext共享Main，`apps/router`按路径分到Main或游戏专属Worker，`packages/core`管理游戏/地区身份与归属，`packages/data`保存公开数据，`apps/web/public/data`是浏览器读取的镜像。国际服当前走Main `gachia`，不能因只编辑一个游戏就部署其他游戏Worker或Router。

日常后台为[本机Payload](http://127.0.0.1:3100/admin)，PostgreSQL与媒体位于本机Application Support/GachiaCMS，公众网站不访问这台Mac。`tools/payload-cms`的4320星铁工具与旧`apps/admin`不是本轮入口。

Payload：Games中`roco` ID=10。当前该游戏54条：30攻略、6历史角色、3空集合记录、1事件、6官网基础资料、8社区历史记录（网页选择其中6条）。全库2,999条、17Games。日常社区导出选2992/2993/2994/2995/2998/2999，最新基线见本文末尾第二十二批。

## 一篇文章到公网的实际链路

```text
明确game=10和CMS记录
  → 标明区服和版本的官方/第三方来源与变更提案
  → 冷备份及隔离恢复验证
  → Payload草稿保存、回读与正式视图隔离检查
  → 有权限的审核身份发布 published / hold=false
  → 正式视图回读，只导出所选对象
  → roco raw-guides及公开镜像
  → 同步必要的首页/版本/下载/目录投影
  → 最新线上源码构建Main并保留旧静态资源
  → 上传不可变候选、验收同一UUID
  → 同UUID切正式流量
  → 公网、CMS、其他服务及原始数据对账
```

Payload的Publish批准编辑内容，网站仍需导出、构建和切流。当前不是后台点发布就自动推送所有页面，也没有为roco实现免构建实时读取。维护者可以按业务目标让代理完成整条链路，不必手工复制正文到仓库。

## 每批操作约束

1. 从当前线上精确版本与完整源清单接续；重读8服务、CMS双视图及raw。`draft=false`可能读到未发布导入记录，必须同时检查`_status=published`、`hold=false`。39条初始held不等于这些网站页面从未存在。
2. 锁定2–3个既有记录，保留`stableKey/game/kind/legacyId/legacyPath/sourceRecord`。`legacyId`对攻略是JSON字符串（如`{"id":"cbt-registration-guide"}`），不能用plain slug误查记录。改前全库快照、冷备份和实际隔离恢复；凭据、token和快照只放私有目录。
3. 编辑`structuredValue`中现有本地化title、summary、body、FAQ、quickFacts及SERP文案；遵守既有字段、类型和数组长度约束。不要修改受保护`contentReview`、原始`updatedAt`或凭证来绕过状态门禁。新增条目/数组形状/媒体/事件等须另建受控合同，不能套用本批脚本。
4. 单写者串行：写前重读比对、保存draft/hold、回读草稿，再确认正式视图没有提前变化。维护锁只能互斥脚本，不能替代服务端CAS或覆盖后台文档锁；遇漂移停止并对账。
5. 对本批实际来源逐句核对地区、测试/正式版本、时间与条件。以真实Codex审核执行身份记账，不伪称官方或人工背书。只批准选中记录，再正式回读；其余2,981条和17Games逐项一致。
6. 两份`roco/raw-guides.json`只替换已发布回读的三个对象。其余27篇、6角色、空集合、国服及其他游戏不变。首批90份其他raw逐字节保持，91对镜像一致。
7. 首页/版本/下载/目录是reader投影，不是自动CMS订阅。目前用显式十二篇名单及逐篇日期映射`apps/web/lib/roco-source-updates.ts`显示来源核对日；原始日期保持。后续扩大名单须逐篇有来源和验收，不全局把needs_verification变为approved。
8. 本批详情、首页与下载继续noindex，自canonical，HTML和HTTP均不提供hreflang；version/guides保持原索引合同。更新raw语义hash时保留前hash与复核决策，不改旧归档证据或弱化校验器。
9. Main构建必须保留原线上其他游戏与旧静态chunks。上传不切流候选，检查HTML、普通RSC、prefetch、raw及其他游戏对照。Next预取可能仅返回合法route shell，因此预取验状态/type/cache/路由，正文验HTML与普通RSC。
公网`/data/genshin/*`与`/data/nte/*`由Router交给独立owner，Main的旧镜像不再是它们的公开权威。候选Main验全部91份镜像；公网验71份Main数据、19份独立owner公开JSON及1个仅源文件的预期404；后19份与发布前已存在的精确owner UUID读取结果比对。`nte/raw-image-sources.json`列于sourceOnlyFiles，不要求其在公网返回200，绝不把旧Main镜像写回独立游戏。

10. 对同一候选UUID切流，切流前重查8服务基线、bindings/runtime、模块/配置/工具hash及来源冻结。切流后重做公网检查、CMS全库对账和其他七服务只读核验。失败保留一次性intent与日志，先对账，不盲重试写操作。

## 首批与后续顺序

| 批次 | CMS记录 | 玩家收益 |
| --- | --- | --- |
| 首批 | [1519报名](http://127.0.0.1:3100/admin/collections/content-records/1519)、[1522平台](http://127.0.0.1:3100/admin/collections/content-records/1522)、[1528日期](http://127.0.0.1:3100/admin/collections/content-records/1528) | 明确11/16测试结束、正式发售待定与正确商店入口 |
| 第二批 | 1521游戏介绍、1526奖励、1530跨平台 | 官方玩法定位、奖励条件及账号/进度边界 |
| 第三批 | 1527商业模式、1525社交、1523精灵总览 | 用确认事实替代笼统清单，测试与正式规则分开 |
| 第四批 | 1520新手、1524战斗、1518国服对照 | 有依据的入门知识，避免国际服照搬国服数值 |
| 独立页面批次 | events日历、characters导航及6身份 | 日历先补结束测试档案；精灵每批1–2只核身份，不造属性/排名 |

17篇产品运营设想继续归档，和玩家指南分开。武器、克制、蛋、商人、地图、强度与兑换码有独立证据再恢复。每批通过即形成公开可读结果，不必先完成全游戏数据库。

## 源码、恢复与接续

首批正式构建源为`/Volumes/Work/Projects/gachia-discovery-homepage-20261130`，从无限大第22批线上源码3,578文件起步，冻结3,584文件；包括新增reader名单、来源决策及四份恢复的历史测试证据。原`/Users/robert/Documents/gachia`有其他未提交内容，不用其旧HEAD构建覆盖当前站。本批证据以执行报告里的精确路径和hash为准，后续不能把目录名称当成永久最新基线。

CMS字段保护曾拒绝首个提案，两个视图2,984条及17Games重读确认未变后，保留失败intent、使用修订提案发布。云端旧OAuth访问令牌过期在上传前检查处中止，通过现有Wrangler会话刷新、确认正式部署未变后才上传；没有扩大权限。

CMS恢复与网站恢复分别进行。Worker切回不恢复CMS；CMS须按选中记录快照重新走草稿/发布，不能整库覆盖后续编辑。旧Worker可能缺新页面用过的chunks，恢复网站要基于上一公开runtime与新旧静态并集做兼容候选，再验收后切流。首批未执行生产回滚，不声称该路径已实地回滚演练。

本批`publish-cms-revised.py`、`upload-main.mjs`、`promote-main.py`都是绑定身份/基线/提案的一次性执行文件，不是日常可重跑命令。下一批建立新报告、私有快照、来源决策和intent，延续本批已上线基线。

## 2026-12-02第二批已交付

1521游戏介绍、1526预约名片与测试奖励、1530跨平台已完成中英日CMS发布、正式回读、限定导出、候选验收与同UUID上线。[执行与证据](/Volumes/Work/Projects/gachia-discovery-homepage-20261130/reports/roco-update-v2-2026-12-02/README.md)。累计6篇，剩7篇核验清单及17篇归档。下批接1527商业模式、1525社交、1523精灵总览。

当前Main为`7958362d-9ef1-4af0-aa63-f9a380799b43`，模块SHA256 `4c3964b64b6d40f5ce9545088b1d6ab67b453c2c5bdc3978b01e1ae002e97c60`；封存`release-private/roco-v2`，源文件清单`reports/roco-update-v2-2026-12-02/source-files.json`共3,585文件。其他七服务保持，CMS全库2,984条/17Games，本批仅3条变化。备份`20261202T022810Z-ccee6a`实际隔离恢复通过。

本批100项测试、类型/构建、每环境109项页面请求及91个raw检查通过。首批文章来源日12月1日、新批12月2日，原updatedAt与受保护contentReview不改；新增文章应在reader逐篇登记核对日期，不能全局刷旧日期。七篇剩余清单与17篇归档仍不因累计更新而获得批准。所有本批脚本含固定基线和一次性intent，不能重跑来做下一批。

## 2026-12-02第三批已交付

1527商业模式、1525联机社交、1523官网精灵总览已完成中英日Payload发布、正式回读、限定导出、候选验收和同UUID正式上线。[完整记录](/Volumes/Work/Projects/gachia-discovery-homepage-20261130/reports/roco-update-v3-2026-12-02/README.md)。累计9篇来源更新，首批3篇核对日仍12月1日，其余6篇12月2日。官网6只精灵英日名称与属性标签按公开展示引用，不等于全图鉴，也未恢复历史角色图片、数值或身份映射。测试无内购与免费Season Roco Pass仅适用已结束测试；社交人数、资源权限等未公布细则不作推断。

当前Main为`25cb0e2b-f6bc-4e9a-aba7-09816096532c`，模块SHA256 `15c3882177cebed64578e788ace27988cde4f8000b1c9876f5836267d8879ce2`，封存`release-private/roco-v3`；源清单`reports/roco-update-v3-2026-12-02/source-files.json`共3,586文件。100项测试、类型/构建、每环境136项页面请求与91项raw检查通过；候选6页面状态/5链接转换、季票FAQ实际展开及中文6行表格视觉检查通过，正式精灵FAQ复验通过。其他2,981条CMS双视图、17Games、90份其他raw、本批其余27篇及其他七服务保持；冷备份`20261202T024949Z-9df49e`实际隔离恢复通过。

剩4篇核验清单：1518国服对照、1520新手、1524战斗、1529宝可梦对比。下一批先1518/1520/1524，1529后置；17篇非官方设想继续归档。角色、数值、完整机制和搜索索引需独立审查。本批脚本绑定一次性intent和固定基线，不能重跑作为下一批。

## 2026-12-02第四批已交付

1518国服与国际服对照、1520新手开服前准备、1524战斗系统介绍已完成中英日Payload草稿/发布、正式回读、限定导出、候选及正式上线。[第四批完整记录](/Volumes/Work/Projects/gachia-discovery-homepage-20261130/reports/roco-update-v4-2026-12-02/README.md)。累计12篇来源更新，首批3篇核对日仍12月1日，后9篇12月2日；剩1529宝可梦对比核验清单1篇和17篇非官方归档。

新取英日新闻正文与前批相同；另核国服官网域名、标题及赛季文案，不替国际服安排同名赛季。新手四步资料准备区分官网展示、测试季票选择和正式初始选择；战斗页说明官方策略回合制PvP及相性/编成概念，具体技能、数值、人数、行动顺序和最优配队仍待资料。11月16日测试已结束，12月2日未见新增正式发售日；数据30天后删除不写成已执行。

当前Main为`5adbcacd-ee97-45e6-a19a-8df570f8d5ff`，模块SHA256 `fee9195a58e253cc1f16ad415654779db79bb6d5e12e2de511cf13218e4d2b74`，封存`release-private/roco-v4`；冻结3,587源文件。100项测试、类型/构建、每环境163项页面请求及91项raw检查通过；候选6页面/5链接、新手FAQ展开、两中文对照表视觉检查和正式新手FAQ复验通过。2,031旧static全保留并抽查3条公网script。其他2,981条CMS双视图、17Games、90份其他raw、本批其余27篇及其他七服务保持。备份`20261202T041533Z-73e5f1`实际隔离恢复通过。

下一批可处理1529对比页，或另建活动日历受控消费合同，先归档结束测试。角色仍每批1–2只核身份，初始推荐、数值工具、完整机制和索引恢复需独立依据。本批脚本带固定基线和一次性intent，不能重跑来做下批。


## 2026-12-02第五批已交付

1529与《宝可梦 朱／紫》本篇比较已完成中英日Payload草稿隔离、发布、正式回读、限定导出、候选及正式验收。[第五批记录](/Volumes/Work/Projects/gachia-discovery-homepage-20261130/reports/roco-update-v5-2026-12-02/README.md)。累计13篇来源更新，首批3篇12月1日，后10篇12月2日；17篇非官方设想继续归档。

本批增加探索、平台、收费定位、朋友玩法、战斗和账号进度六项对照及FAQ。Roco英日新闻与上批相同，宝可梦引用日本官网10页，英文站403不作为依据。比较限定SV本篇，国际服测试已结束、正式日期待公布；未实测客户端、性能或全地区服务。

当前Main为`6ef68d2e-68e4-4090-ae24-dd5f173f6e96`，模块SHA256 `d50bc765ccc2826dd5f643d1c4b2a5ac8c6a69b4d6c954a906c8d40368525afe`，封存`release-private/roco-v5`；冻结3,588源文件。100项测试、类型/构建、每环境171项页面请求及91项raw通过；候选4页面/3链接、中文FAQ与六行表格检查、正式FAQ复验通过。其余2,983条CMS双视图、17Games、29篇攻略、90份其他raw及七其他服务保持。2,033旧static全保留、3条实际script公网抽查通过。备份`20261202T045248Z-4050c9`实际隔离恢复通过。

下批优先活动日历：当前没有Payload事件消费合同，先建立合同与准确UTC边界，再归档已结束测试。本批未以硬编码补事件或声称CMS化。国服合同、角色/数值、完整机制与索引恢复需独立处理。本批脚本带固定基线和一次性intent，不可重跑用于下批。唯一构建源仍为Volumes目录。


## 2026-12-02第六批已交付：测试日历与历史档案

国际服game10新增Payload事件2985（`inline-rocoTestArchives`），已完成受控导入、held草稿隔离、正式发布/回读和专用快照导出，再完成候选与正式上线。[第六批完整记录](/Volumes/Work/Projects/gachia-discovery-homepage-20261130/reports/roco-update-v6-2026-12-02/README.md)。[线上日历](https://gachia.com/zh/roco/events)提供中英日三语，核对日2026-12-02：0进行中、0即将开始、1已结束。准确UTC起止为2026-10-27T04:30:00Z至2026-11-16T02:30:00Z，分别显示北京/UTC/东京；关闭瞬间即ended。明确历史资格、5/10天奖励、正式上线原账号领取与进度不继承，30天后删除为公告计划，不宣称已完成。

当前Main `2982c115-716c-4809-bfa5-4627c2f0743e`，模块SHA256 `1dda7a7c2f982fb3444dab0cf6b34792ac19e791a5fa737c3a6f8b827973e11f`，13,257,789字节，封存`release-private/roco-v6`，冻结3,596文件。专项web56+data51=107通过，类型、raw release-ready与构建通过；候选/正式每环境182页面请求+91raw通过，候选4页面/3导航、正式三语3页面/3切换通过。额外全站web套件829通过、37失败（12文件），涉及其他游戏旧期望/mock/请求上下文/缺失证据，完整日志保留，不宣称全绿。

CMS现2,985条，原2,984条双视图与17Games保持；全部30篇攻略、91raw和国服旧日历合同保持。其他七服务、bindings/runtime/assets规则不变。前版2,035个static完整保留，3条历史实际script公网hash通过。冷备份`20261202T053012Z-00c221`实际隔离恢复通过，未执行生产回滚。

事件内容维护：在Payload编辑2985现有JSON叶子并正式发布；从唯一发布源运行`pnpm --filter @gachia/data exec tsx ../../scripts/export-roco-events.mts --ids 2985 --checked-at 2026-12-02`（后续使用实际复核日期），生成`packages/data/cms/roco-events.snapshot.json`。导出检查显式ID、game/kind/source/locator、正式状态及读取漂移，不修改CMS正文、不切网站流量；仍需构建、候选验收、同UUID推广和公网对账。`packages/data/games/roco/events.ts`是导入身份模板，不是网页直接内容源。新增事件成员需受控导入计划，不存在通用后台新增活动界面，也不是Publish自动上线。

下一批优先按1–2只精灵核官方身份、英日名称与图片来源，逐条Payload更新；未知技能数值和配队排名继续等待依据。新测试公告可沿本批精确UTC和独立国际服快照合同更新。勿重跑本批一次性发布脚本，下一批以本批实际CMS/云端/3,596文件清单建立新基线。唯一代码发布源仍为`/Volumes/Work/Projects/gachia-discovery-homepage-20261130`；原目录旧代码未同步覆盖。

## 2026-12-02第七批已交付：两只官网精灵基础资料

国际服game10新增Payload 2986 Sparka / スパーカ、2987 Cerulla / ポワワ（`inline-rocoJinieProfiles`），完成held草稿隔离、发布、正式回读、限定导出及候选与正式上线。[第七批完整记录](/Volumes/Work/Projects/gachia-discovery-homepage-20261130/reports/roco-update-v7-2026-12-02/README.md)。[线上目录](https://gachia.com/zh/roco/characters)、[Sparka](https://gachia.com/zh/roco/characters/sparka)、[Cerulla](https://gachia.com/zh/roco/characters/cerulla)均支持中英日。内容限官方英日名称、Fire/炎与Water/水标签、身高体重范围、简介及来源；中文为编辑转述。官网原图只提供源链接，旧画像与原六条角色raw不改。四个其他历史条目继续核验，技能、进化、获取和排名没有取得独立依据。

当前Main `e26e4394-9d4e-4c97-b3e4-d57d8b62447a`，模块SHA256 `3d55358956be89dd94058dd7f4287eeeb8e821d997e511895822aa854e3f2c26`，13,281,764字节，封存`release-private/roco-v7`，冻结3,604文件。专项web58+data55=113通过，类型、raw release-ready与构建通过；候选/正式每环境223页面请求+91raw通过，候选6状态/6导航、正式Cerulla三语3状态/3切换通过。额外全data 180通过、1断言失败（ZZZ rank），另7个测试文件因其他游戏历史报告缺失无法加载，合计8失败文件；本批未重跑上批已记录37失败的全web套件，不宣称全套通过。

CMS现2,987条，原2,985条双视图、17Games、30篇攻略、91raw、事件2985正式快照、国服页面及其他七服务保持。目录既有index/alternates/sitemap保持，两详情继续noindex、自canonical、无hreflang及no-store。上版2,037个真实static全保留，碰撞hash一致，3条历史实际script公网hash通过。冷备份`20261202T063424Z-e253c6`完成实际隔离恢复；未执行生产回滚。

维护这两条现有资料：在Payload编辑现有JSON叶子并正式发布，从唯一发布源运行`pnpm --filter @gachia/data exec tsx ../../scripts/export-roco-profiles.mts --ids 2986,2987 --checked-at 2026-12-02`（后续改实际复核日）。网站只读`packages/data/cms/roco-profiles.snapshot.json`正式快照；`packages/data/games/roco/profiles.ts`是导入身份模板。导出检查显式ID、game/kind/source/locator、正式状态、固定官方源与读取漂移，不写CMS、不切流；仍需构建和候选/正式验收，Payload Publish不会自动上线。新增成员与字段扩展需新受控计划。

下一批可接Dimo、Meevy，每批1–2只，按官网key建立独立URL与静态参数；Meevy不能复用meewee身份。唯一构建源仍为`/Volumes/Work/Projects/gachia-discovery-homepage-20261130`，原目录仅同步交接文档。以本批CMS/部署/3,604文件建立下批基线；本批一次性导入、CMS发布、上传、推广脚本不可重跑。

## 2026-12-02第八批已交付：Dimo、Meevy独立资料

国际服game10新增Payload 2988 Dimo / ディーモ、2989 Meevy / ニャーブ，完成held草稿隔离、发布、正式回读、限定导出、构建、候选和正式上线。[第八批完整记录](/Volumes/Work/Projects/gachia-discovery-homepage-20261130/reports/roco-update-v8-2026-12-02/README.md)。[Dimo](https://gachia.com/zh/roco/characters/dimo)、[Meevy](https://gachia.com/zh/roco/characters/meevy)均为独立官网key地址，已加入三语静态参数。[精灵目录](https://gachia.com/zh/roco/characters)累计Dimo、Meevy、Sparka、Cerulla四只，另四个历史入口继续核验。Meevy不复用、不重定向历史meewee。

本批内容仅名称、Light/光与Flora/草标签、体型、简介和官方源；官网形象采用原图链接，不恢复旧画像。Dimo勇气梦想文案与Meevy习性不推出战斗数值、逃跑机制、技能或排名。英文与日文分别引用官方原文，中文为编辑转述。英日新闻各10篇与上批相同，未取得新正式发售日。

当前Main `926db6bf-79fb-423b-8b62-78587d9c79c7`，模块SHA256 `c6dfd22bd102ba36ac673a1fc57304455ec04db5645fd14d358561f3f5d7621a`，13,287,840字节，封存`release-private/roco-v8`，冻结3,606文件。专项web58+data55=113通过，类型、raw release-ready和构建通过；候选/正式每环境241页面请求+91raw通过，候选6状态/6导航、正式Meevy三语3状态/3切换通过。本批未重跑无关全套；上批data与前批web已记录的断言/缺失证据等失败仍需独立处理，不宣称全库通过。

CMS总计2,989条，原2,987条双视图、17Games、全部30篇攻略、91raw、国际服事件2985快照、国服页面和其他七服务保持。原2986/2987正式资料及导入身份保持。上版2,039个实际static全保留，碰撞hash一致，3条历史真实script公网hash通过。冷备份`20261202T070605Z-29b2fd`完成实际隔离恢复，未执行生产回滚。目录既有索引/alternates/sitemap保持，四详情继续noindex、自canonical、无hreflang与no-store。

维护现有四只资料：在Payload编辑对应记录的现有JSON叶子并正式发布，从唯一发布源运行`pnpm --filter @gachia/data exec tsx ../../scripts/export-roco-profiles.mts --ids 2986,2987,2988,2989 --checked-at 2026-12-02`（后续改实际复核日）。网站只读四成员正式快照`packages/data/cms/roco-profiles.snapshot.json`；两导入源`profiles.ts`与`profiles-v8.ts`为不可变身份模板，不直接供网页读取。导出器检查各key精确来源路径/身份/状态及读取漂移，不修改CMS、不切流；仍需构建验收后发布，Payload Publish不会自动上线。

下一批可继续Vargyr、Duckiji，每批1–2只，按官网key建立独立导入身份、URL、来源和静态参数；不能映射成形似的旧blazehound、catapawn或dustler。完整技能、进化、捕捉与强度继续等待独立依据。以本批CMS/部署/3,606文件作为下批基线，勿重跑本批一次性导入、CMS发布、上传或推广脚本。唯一代码构建源仍为`/Volumes/Work/Projects/gachia-discovery-homepage-20261130`，原目录仅同步交接文档。



## 2026-12-02第九批已交付：第三方机制资料进入Payload

用户已明确允许技能、进化、获取和强度采用第三方资料。当前维护口径为：有出处的Wiki、社区数据库、注明测试版本的实测和作者评价均可采用；标注区服、版本、来源日期与核对日，区分数据事实与编辑/作者观点。无需等待官方提供技能表或排名。旧批次“等待依据”不应解释为只能采用官方来源；国服数据以参考范围展示，不能直接声明国际服规则。

国际服game10新增Payload 2990 Sparka、2991 Cerulla，家族`inline-rocoCommunityProfiles`。中英日线上详情在官网资料之后新增独立社区参考区，各4个关键技能、特性、16/36级进化、来源记载的初始选择、培养方向和排名方法解释：[Sparka](https://gachia.com/zh/roco/characters/sparka)、[Cerulla](https://gachia.com/zh/roco/characters/cerulla)。[第九批完整记录](../reports/roco-update-v9-2026-12-02/README.md)。

原始BiliWiki两页标记国服S3 铅字幻梦2026/08/18（revision39096/39064），国际服数值尚未实测交叉核验；社区英文图鉴的获取说明未标客户端版号，页面注明适用范围。Tier List按基础种族值总和自动分档，不能当国际服PvP实战榜，因此本批提供机制分析，没有编实战名次。Fandom403与需登录的视频字幕均未采用未读到的结论。

日常维护在Payload编辑2990/2991现有JSON叶子并正式发布，从唯一构建源导出：

```sh
pnpm --filter @gachia/data exec tsx ../../scripts/export-roco-community.mts --ids 2990,2991 --checked-at 2026-12-02
```

后续填写实际复核日。网站唯一消费`packages/data/cms/roco-community.snapshot.json`正式回读；`packages/data/games/roco/community-v9.ts`为不可变导入身份模板。导出拒绝非正式、held、错误game/kind/locator、错误来源、地区范围漂移、缺译、日期或数值错误，并二次回读防漂移、原子写本地；不写CMS、不自动上线，仍需构建、候选验收、同UUID推广与公网对账。新增精灵或字段形状需受控扩展。

当前Main `e8e5675c-46cf-450d-873a-5e30f8a229b9`，模块SHA256 `7a9c0d840732c8b7d42e22984360ae11b16c8eb8b87693affba97af0315d2a6b`，13,312,159字节，封存`release-private/roco-v9`，冻结3,614文件。web54+data65=119项相关测试、类型、release-ready和构建通过；候选/正式各241页面请求+91raw通过；候选两只三语6状态/6切换、正式Cerulla三语3状态/3切换通过。未重跑无关全套，既有全套失败见原报告，不宣称全库绿。

CMS现2,991条，原2,989条双视图、17Games、91raw、30篇攻略、四只官方基础资料、事件与旧身份/图片保持，其他七服务不变。保留上版全部2,041个static，碰撞hash一致、三条历史script公网hash通过。冷备份`20261202T075710Z-8264b0`实际隔离恢复通过，未执行生产回滚。详情索引/cache合同保持。

下一批优先Meevy、Dimo社区资料，每批1—2只；已有正文与来源矩阵，核原始revision、版本及获取/首领化条件后扩展。国际服实战榜寻找带测试日期、玩法、配队条件的作者评价，可明确署名引用；不能把自动种族值榜包装成实战排名。唯一构建源仍为`/Volumes/Work/Projects/gachia-discovery-homepage-20261130`，原目录仅维护交接索引。第九批一次性导入/发布/上传/推广脚本不可重跑作为下批。


## 2026-12-02第十批已交付：Meevy、Dimo社区玩法参考

Payload新增2992 Meevy、2993 Dimo，社区正式快照扩为四成员。三语页面已补Meevy6个、Dimo7个关键技能，以及特性、进化分支/道具、来源记载的获取方式、培养方向与排名方法解释：[Meevy](https://gachia.com/zh/roco/characters/meevy)、[Dimo](https://gachia.com/zh/roco/characters/dimo)。[第十批完整记录](/Volumes/Work/Projects/gachia-discovery-homepage-20261130/reports/roco-update-v10-2026-12-02/README.md)。

本批发现旧rocom页通知有新版，故引用nrc/喵喵revision7721与nrc/迪莫revision8186当前正文；公开标注2026-12-02取证快照、国服社区范围，不把日期当客户端版号。喵喵16/32级进化、阳光/月光罐头、迪莫四首领化道具均有原文依据；国际服操作前提未核。喵喵果实奖励与英文库初始选择分别归属，迪莫图鉴课题不当解锁条件。自动种族值D/A档不当实战PvP名次。

日常在Payload编辑2990—2993现有JSON叶子并发布，从唯一构建源导出：`pnpm --filter @gachia/data exec tsx ../../scripts/export-roco-community.mts --ids 2990,2991,2992,2993 --checked-at 2026-12-02`（后续改实际复核日）。网页只消费正式回读，原2990/2991逐字段保持，新增来源模板community-v10.ts不可变；导出不自动上线。

当前Main `34a61c6e-c6a1-449a-b4fb-7ea8de6bced9`，模块SHA256 `9c41a94db1f022ca92b5e2aa3091cd030f6b9fea68fce40fcd238c8a03d88542`，13,333,183字节，封存release-private/roco-v10，冻结3,616文件。相关web54+data67=121通过、类型/release-ready/构建通过；候选与正式各241请求+91raw，两环境浏览器均两只三语6状态/6切换通过。未重跑无关全套，不宣称全库绿。

CMS共2,993条，原2,991条双视图、17Games、91raw、30攻略、官网资料/事件/旧身份/图片及其他七服务保持；上版全部2,044个static保留，历史script公网hash3/3通过。冷备份20261202T083906Z-428f4d完成实际隔离恢复；未执行生产回滚。下一批优先复核Sparka/Cerulla新版nrc资料，再延伸Vargyr/Duckiji；第三方实战评价须注明版本/作者/玩法。以本批为新基线，一次性脚本不可重跑。唯一构建源仍为`/Volumes/Work/Projects/gachia-discovery-homepage-20261130`，原目录仅维护交接索引。


## 2026-12-02第十一批已交付：Sparka、Cerulla新版资料

[第十一批报告](/Volumes/Work/Projects/gachia-discovery-homepage-20261130/reports/roco-update-v11-2026-12-02/README.md)。[Sparka](https://gachia.com/zh/roco/characters/sparka)、[Cerulla](https://gachia.com/zh/roco/characters/cerulla)中英日已上线新版BiliWiki参考，补熔炼之火/命运钥匙首领化、第一章精灵果实奖励与普通系强化技不触发火/水特性的说明。原8招等级、威力、能耗经新版复核保持。取证日期不是客户端版号，国服参考不直接当国际服事实；自动种族值榜仍不当PvP实战排名。

CMS来源/revision为受保护字段，首个旧记录修改请求400后全库确认未变，改用现有统一导入器新增2994/2995新版来源身份；旧2990/2991完整保留。网页当前四成员为2992、2993、2994、2995。以后编辑新记录的可编辑JSON叶子；改变出处须建立受控新来源身份。新不可变模板community-v11.ts，CMS/schema/保护规则不改。

导出：`pnpm --filter @gachia/data exec tsx ../../scripts/export-roco-community.mts --ids 2992,2993,2994,2995 --checked-at 2026-12-02`（后续实际复核日）。导出不写CMS、不自动上线，仍需候选/正式验收。当前快照SHA256 ea818949b8581fd391c261b5117da2c2cdae2b4e100943eeeea6cd6d38df86fd。

当前Main `495f1ef6-8449-4692-b9f4-4ce8343fbce9`，模块SHA256 `160d544a71ea0a1506929c61d89e28ebe2c8eaa8c0cd8adb99b975c84d9e6f11`，13,337,069字节，封存release-private/roco-v11，冻结3,618文件。相关web54+data67=121通过，类型/release-ready/构建通过；候选与正式各241请求+91raw、两详情三语6状态/6切换通过。未重跑无关全套，不宣称全库绿。

CMS现2,995条，原2,993条双视图和17Games保持，91raw/30攻略/官网基础资料/Meevy与Dimo社区资料/事件/旧身份/国服页面及其他七服务保持。上版全部2,046个static保留，历史真实script公网hash3/3通过；冷备份20261202T091944Z-4d4c23实际隔离恢复通过，未生产回滚。线上只消费正式快照，不重跑本批一次性写入/上传/推广脚本。

下一批优先Vargyr、Duckiji官网身份与独立URL，再补第三方机制；国际服实战评价可引用注明版本/作者/玩法的第三方观点。唯一构建源`/Volumes/Work/Projects/gachia-discovery-homepage-20261130`，原目录仅维护交接索引。


## 2026-12-02第十二批已交付：Vargyr、Duckiji独立官网资料

[完整报告](/Volumes/Work/Projects/gachia-discovery-homepage-20261130/reports/roco-update-v12-2026-12-02/README.md)。[Vargyr](https://gachia.com/zh/roco/characters/vargyr)、[Duckiji](https://gachia.com/zh/roco/characters/duckiji)三语基础资料已上线，官网目录累计6只。按官方同key核英日名称、属性标签、体型与简介；图片只原图来源链接，未按外形映射旧身份。机制待下批第三方独立取证。

CMS新增2996/2997，现2,997条，原2,995条双视图/17Games保持。新不可变模板profiles-v12.ts。基础资料快照选2986、2987、2988、2989、2996、2997；导出命令：`pnpm --filter @gachia/data exec tsx ../../scripts/export-roco-profiles.mts --ids 2986,2987,2988,2989,2996,2997 --checked-at 2026-12-02`（以后实际核对日期）。快照SHA256 516dc25450066bf1785a16eb2e144b752dc78fd1450984987fb695f326b9cd91，导出不写CMS、不自动上线。四只社区快照仍为2992—2995。

Main `7f3fae9d-13bb-4a82-b4b5-9f19b7a5867b`，模块SHA256 `2d3d1ed3f92b459cef14111df6b27ee59f3e2f80e92c99fa373c1dd635edbedf`，13,344,169字节，封存release-private/roco-v12，冻结3,620文件。相关99测试、类型/release-ready/构建通过；候选与正式各259请求+91raw，两只三语6状态/6切换通过。未重跑无关全套。上版全部2,048个static保留；历史script3/3通过。备份20261202T094433Z-e4786f隔离恢复通过，未生产回滚。91raw/30攻略/原四只官网和社区资料/事件/旧身份及其他七服务保持。

下批研究Vargyr/Duckiji第三方技能、进化、获取、强度，注明适用区服/版本/作者与方法。原视频文件名只检索线索，不自动认定国服或旧ID对应。唯一构建源`/Volumes/Work/Projects/gachia-discovery-homepage-20261130`；不重跑本批单次脚本，原目录只文档索引。


## 2026-12-02第十三批已交付：Vargyr与Duckiji蓬松形态社区参考

[完整报告](/Volumes/Work/Projects/gachia-discovery-homepage-20261130/reports/roco-update-v13-2026-12-02/README.md)。[Vargyr](https://gachia.com/zh/roco/characters/vargyr)、[Duckiji](https://gachia.com/zh/roco/characters/duckiji)中英日已上线，各8个关键技能、特性、国服获取记录、道具首领化、培养分析与自动种族值分档方法。Duckiji采用与官网体型和简介对应的蓬松形态，排除默认社区页面的燃了鸭数据。国服取证快照不是国际服实测；Vargyr B档/Duckiji C档只代表能力总和规则，不是PvP名次。Wiki修订号不冻结嵌入模板，完整抓取hash另存，网页同时提供当前页和修订页入口。

CMS新增2998/2999，现2,999条、roco54条、17Games。原2,997条双视图保持；旧2990/2991保留但未选入。社区正式快照选2992、2993、2994、2995、2998、2999，SHA256 `d40071bbcb3f5265cc5c13923b76c4667c3b1f69cbf8df80209f97f2a208c2fe`。新来源community-v13.ts不可变，日常编辑当前六条可编辑叶子并发布，再导出：`pnpm --filter @gachia/data exec tsx ../../scripts/export-roco-community.mts --ids 2992,2993,2994,2995,2998,2999 --checked-at 2026-12-02`（以后实际复核日）。导出不写CMS、不自动上线。

Main `1c2f52c9-d9f3-442f-8a05-6d6a1e346d82`，模块SHA256 `923844f23ef069f5f3d149cfdf406860ab828cdfadc63910c5438c7848ff516b`，13,370,107字节，封存release-private/roco-v13，冻结3,622文件。相关100测试、类型/release-ready/构建通过；候选与正式各259请求+91raw，两只三语6状态/6切换通过。未重跑无关全套，不宣称全库绿。上版全部2,050个static保留，历史script3/3通过，备份20261202T100029Z-a1be0f隔离恢复通过。原六只官网/四社区资料、91raw/30攻略/事件/旧身份/国服页面和其他七服务保持，详情索引政策不变。

下一批整理六只培养与进化条件对照导航，或用带版本来源补国际服获取。唯一构建源`/Volumes/Work/Projects/gachia-discovery-homepage-20261130`；一次性脚本不可重跑，原目录只文档索引。


## 2026-12-02第十四批已交付：六只进化与培养对照指南

既有Payload 1523 `jinies-guide`已完成三语草稿隔离、正式发布/回读、限定raw导出和网站上线，没有新增记录。[完整报告](/Volumes/Work/Projects/gachia-discovery-homepage-20261130/reports/roco-update-v14-2026-12-02/README.md)。[六只对照指南](https://gachia.com/zh/roco/guides/jinies-guide)新增三张各六行表：官网身份与详情入口、等级进化与独立首领道具、培养方向与触发限制。附六个本语言详情链接、国服来源、获取摘要与FAQ。Sparka/Cerulla16/36级、Meevy16/32级；Duckiji仅蓬松形态。内容基于已有六只社区机制与官网身份，培养为编辑分析，没有新增客户端实测或国际服PvP名次。

专用顶部提示已改为“官网身份与国服社区参考”，区分官方身份、国服机制和编辑分析；三语回归已补。首次候选未切流，修正后重新构建，最终Main `0e842cfd-2163-4dd5-9804-c481539b2c00`，模块SHA256 `67f1a59c185496984fe5dc0c34ec8ca12570743725be86f9d81f98cd4d1b4a97`，13,378,541字节，封存`release-private/roco-v14-reviewed`，冻结3,623文件。相关web60+data68=128通过，类型/release-ready/构建通过；候选与正式各259请求+91raw，三语3状态/3切换/FAQ通过，候选实际点击六详情并核技能表。未重跑无关全套，不宣称全库绿。

CMS仍2,999条、roco54条、17Games，其他2,998条双视图保持。两份raw只换1523对应对象，其余29攻略、90对raw、六只官网/社区快照、事件、旧身份/图片、国服页面和其他七服务保持。raw字节SHA256 `017ee066a9919ed67c8c597bc0f4daaf11b38517633f381ead33fb6ffddf3bfa`；ledger active `4f0239f545ca9c44a088ec108c7797f16247c64661aa8c20baec27032c07ac51`，历史记录保持。保留上版全部2,052个static，历史实际script公网3/3通过；备份`20261202T121857Z-3c2808`实际隔离恢复通过，未执行生产回滚。指南noindex/自canonical/无hreflang/no-store及目录/sitemap政策保持。

以后编辑Payload1523的现有可编辑叶子并发布，只从正式回读替换对应raw对象，再更新必要投影/ledger、构建和候选/正式验收。Publish不会自动上线，不重跑本批一次性写入/上传/推广脚本。六只社区快照选2992/2993/2994/2995/2998/2999，SHA仍`d40071bbcb3f5265cc5c13923b76c4667c3b1f69cbf8df80209f97f2a208c2fe`。

下一批优先1–2只技能选择实例，结合等级/能量/物理魔法/触发条件解释取舍；采用第三方国际服实战观点须标作者、日期、版本与玩法。新基线为本批CMS、Main和3,623文件。唯一构建源`/Volumes/Work/Projects/gachia-discovery-homepage-20261130`，原目录仅同步文档和索引。


## 2026-12-02第十五批已交付：Sparka与Cerulla选招实例

既有Payload2994/2995只更新assessment中英日三语，按适用范围与三个情境分为四段。[Sparka](https://gachia.com/zh/roco/characters/sparka)说明火苗回能、力量增效不触发助燃、火焰切割/吹火的基础威力与能耗取舍；[Cerulla](https://gachia.com/zh/roco/characters/cerulla)说明甩水/气泡资源取舍、魔法增效不触发浸润、水泡盾攻击应对条件。国服机制下的编辑分析不当国际服实测循环、最优配招或PvP名次，基础威力与实际伤害、基础能耗与减耗后支出分开。[完整报告](/Volumes/Work/Projects/gachia-discovery-homepage-20261130/reports/roco-update-v15-2026-12-02/README.md)。

重新取得两只中英社区4页，核两特性和八技能；官网英日/cms-service/各10新闻与上批相同，无新发售日期。冷备份`20261202T131350Z-cb9f9a`实际隔离恢复通过。字段/类型/数组长度/保护身份和来源、全部技能数值、进化/获取/排名保持。首次候选校对后修正中文“下表”为“表中”，原候选未切流，最终重新导出构建并验收。CMS仍2,999条、roco54条、17Games，其余2,997条双视图保持。

网页新增assessment空行分段和首页两只实例入口，版本说明同步。社区快照仍选2992/2993/2994/2995/2998/2999，最终SHA256 `4afbb23653629a0bad6ef05d5bfd013ed478d074569aeb40dfd5cc19e131b2ea`。日常在Payload编辑可编辑叶子、发布，再从唯一构建源导出：`pnpm --filter @gachia/data exec tsx ../../scripts/export-roco-community.mts --ids 2992,2993,2994,2995,2998,2999 --checked-at 2026-12-02`（以后使用实际核对日）。导出不写CMS、不自动上线；不改不可变来源模板，不重跑本批一次性publish/amend/upload/promote脚本。

Main `2afcf46e-aa63-4546-a945-4f7018d16f09`，模块SHA256 `4fca6845e30efccfdcc01d0623d5f15f8c8e831ebaf5198d01118c158ccc5d7a`，13,392,853字节，封存`release-private/roco-v15-reviewed`，冻结3,624文件。相关web63+data68=131通过，文字修正后定向web7+data13通过；类型/release-ready/最终构建通过。候选与正式各259请求+91raw，两只三语6状态/6切换通过，首页入口已实际点击。未重跑无关全套，不宣称全库绿。

91对raw、30攻略（含六只对照指南）、六只官网/其他四只社区资料、事件、旧身份/图片、国服页面、其他七服务及索引/cache政策保持。上版全部2,054个static保留、历史script公网3/3通过；未生产回滚。上传前只读检查会话失效，经既有Wrangler会话刷新后继续，权限未扩大。

下一批优先Meevy/Dimo技能选择实例，每批1–2只，解释续航/回能/克制触发和物理魔法取舍。采用国际服实战第三方观点须注明作者/日期/版本/玩法。新基线为本批CMS、Main和3,624文件。唯一构建源仍为`/Volumes/Work/Projects/gachia-discovery-homepage-20261130`；原目录仅同步文档和索引。


## 2026-12-02第十六批已交付：Meevy与Dimo选招实例

既有Payload2992/2993只更新assessment中英日三语，各四段。[Meevy](https://gachia.com/zh/roco/characters/meevy)解释抓挠/藤绞/徒长的施放成本与回能、普通系休息回复与草系棘突、酶浓度调整的条件防守；[Dimo](https://gachia.com/zh/roco/characters/dimo)解释实际克制伤害触发、魔法强化与物理技能区分、漫反射同属性至多一招。国服机制下的编辑分析不作为国际服实测最优配招，不预支回能、不直接相加条件恢复为保证值、不补写同系选择、叠层或结算顺序。[完整报告](/Volumes/Work/Projects/gachia-discovery-homepage-20261130/reports/roco-update-v16-2026-12-02/README.md)。

重新取得两只中英社区4页，核2特性和13技能，数值与上批一致；官网英日/cms-service/各10新闻hash与列表相同，无新发售日期。冷备份`20261202T134121Z-6161b5`实际隔离恢复通过。初次导出因Dimo英文2,056字符超现有2,000限制而拒绝，独立受控草稿/发布精简英文后重导出通过；不扩展字段限制，不重跑一次性写入脚本。CMS仍2,999条、roco54条、17Games，其余2,997条双视图保持，身份/来源/技能/进化/获取/排名保持。

网页新增两只首页入口，版本最新变化同步。快照仍选2992/2993/2994/2995/2998/2999，SHA256 `a8d31eeb63c885c2d3b1f4b396768a977278145a7eefc65868f8423d216f855f`。可编辑JSON叶子应先检查文本长度≤2,000字符，发布后从唯一构建源导出：`pnpm --filter @gachia/data exec tsx ../../scripts/export-roco-community.mts --ids 2992,2993,2994,2995,2998,2999 --checked-at 2026-12-02`（以后填实际核对日）。导出不写CMS、不自动上线；不修改不可变来源模板，不重跑本批publish/amend/upload/promote脚本。

Main `d6e7d5e5-fdca-4f4e-8011-613fba027066`，模块SHA256 `ca1c74e4bfedbd7ef59b06aa969e036a6a66b340165b2dc97f1338ea1ae5f90a`，13,411,214字节，封存`release-private/roco-v16-reviewed`。冻结3,625文件：5既有变更+1本批review-decision。相关web63+data68=131测试、类型/release-ready/OpenNext构建通过；候选与正式各259请求+91raw，两只三语6状态/6次语言导航及首页两入口通过。候选即时读URL曾早于导航完成，键盘导航与完成后的指针复查通过，上一版亦观察到延迟；未修改header代码。未重跑无关全套，不宣称全库绿。

91对raw、全部30攻略、六只官网/其他四只社区资料、事件、旧身份/图片、国服页面、其他七服务及索引/cache规则保持。前版全部2,056个static保留、历史script公网3/3通过；未生产回滚。既有Wrangler账户与Workers Write权限经代理核对，无权限扩展，账户明细仅私有。

下一批优先Vargyr/Duckiji条件技能选择实例，每批1–2只，按形态逐项取证。采用国际服实战观点须注明作者/日期/版本/玩法，继续区分基础能力自动榜与PvP评价。新基线为本批CMS、Main和3,625文件。唯一构建源仍为`/Volumes/Work/Projects/gachia-discovery-homepage-20261130`；原目录只同步文档和索引。


## 2026-12-02第十七批已交付：一次补充10个自学技能

[完整报告](/Volumes/Work/Projects/gachia-discovery-homepage-20261130/reports/roco-update-v17-2026-12-02/README.md)。[Vargyr](https://gachia.com/zh/roco/characters/vargyr)新增贪婪、防御、力量吞噬、恶意逃离、撕裂；[Duckiji蓬松形态](https://gachia.com/zh/roco/characters/duckiji)新增扫尾、旋转突击、热身运动、吨位压制、快速移动。各5招、合计10招，中英日三语补等级、基础能耗、效果和条件。每只保留8行关键技能表，在assessment新增5段独立说明，连同适用范围和3段情境共9段，覆盖13个自学候选。26招中文原文和英文名已核对，资料为国服社区参考，非国际服客户端实测或最优配招，Duckiji不混用燃了鸭形态。

既有Payload2998改assessment/evolution、2999只改assessment、1523对照攻略三语正文各一处“恶魔狼的信物”→“恶魔狼王的信物”（2998日文用悪魔狼王の信物）。道具名依当前国服原文更正。先正式解析器预检≤2000字符，再冷备份20261202T141749Z-616ed7并真实隔离恢复，草稿hold隔离、发布和回读通过。CMS仍2999条、roco54条、17Games，其他2996条双视图保持；字段、数组长度、来源身份和保护字段保持。其他获取/进化/排名不变。

快照六条2992/2993/2994/2995/2998/2999，SHA256 `bbbc093d2ab62e4d49d195c65edfeede2f54ca955a24bd3b4f0841ab4c4986f0`。日常Payload可编辑叶子发布后，在唯一构建源执行`pnpm --filter @gachia/data exec tsx ../../scripts/export-roco-community.mts --ids 2992,2993,2994,2995,2998,2999 --checked-at 2026-12-02`（以后用实际核对日）。单条发布/导出不会自动上线。raw两镜像只替换正式1523对象，其他29攻略、90对raw保持；审阅ledger仅更新当前hash和本批编辑决定，历史撤回档案保持。

首页新增两只入口、版本变化同步。Main `a044ce9d-5d65-4aa6-95aa-e385d0ac08fa`，模块SHA256 `70e991a5165202a26a9eb57dfca4fcc987f927374598e24aeeb182fdf9460d07`，13,235,822字节，封存`release-private/roco-v17-reviewed`。冻结3626文件：8既有变更+1本批编辑决定。相关web63+data68=131测试、类型/release-ready/OpenNext构建通过；候选与正式各259请求+91raw、两只三语6状态/6次语言导航和首页两入口通过。历史script公网3/3、8服务控制面对账和全冻结源核对通过；其他七服务保持。未重跑无关全套，不宣称全库绿；未执行生产回滚。

官网英日/cms-service/各10新闻hash与列表无变。既有Wrangler会话刷新后上传一次；回执只读对账补齐，目录保护阻止重复上传，没有权限扩展。保留上版全部2,058个static，碰撞hash一致。所有凭据、账户详情、意图与完整CMS库存留私有目录。

下一批可按当前取证方式补齐Sparka/Cerulla/Meevy/Dimo剩余自学技能；技能石/血脉技能另核学习前提。国际服实战观点须标作者、日期、版本、玩法。新基线为本批CMS/Main/3626文件。唯一构建源`/Volumes/Work/Projects/gachia-discovery-homepage-20261130`，原目录只同步文档和索引。不得重跑本批单次publish/upload/promote脚本。


## 2026-12-03第十八批已交付：一次补充20个自学技能

[完整报告](/Volumes/Work/Projects/gachia-discovery-homepage-20261130/reports/roco-update-v18-2026-12-03/README.md)。[Sparka](https://gachia.com/zh/roco/characters/sparka)补猛烈撞击、防御、晒太阳、怒火、持续高温；[Cerulla](https://gachia.com/zh/roco/characters/cerulla)补防御、拍击、水炮、洗礼、泡沫幻影；[Meevy](https://gachia.com/zh/roco/characters/meevy)补扫尾、防御、叶绿光束、筛管奔流、盛开；[Dimo](https://gachia.com/zh/roco/characters/dimo)补猛烈撞击、防御、力量增效、超导、闪光冲击。每只5条、共20条，中英日三语补等级、基础能耗、效果及条件；连同原表分别覆盖9/13、9/13、11/16、12/19个自学候选，尚非完整技能表。

本批仅编辑既有Payload2992/2993/2994/2995的assessment.zh/en/ja，保留技能数组长度4/4/6/7，在正文各加5段，与范围及3段情境共9段。国服社区8页重新抓取，新增20条对照自学摘要与详情卡、英文名对应社区；原21条精选技能的等级/威力/能耗复核一致。怒火双防代价、持续高温下次攻击、拍击魔法类别、泡沫幻影应对攻击才退场、筛管奔流严格大于80%血线、盛开数值非百分比和超导条件减耗均明确。资料为国服机制参考与编辑分析，非国际服实测最优配置。原版本/来源核对元数据保持12月2日，新增正文注明12月3日核对；日文效果为编辑翻译。

正式解析器与2000字符限制预检、冷备份20261203T020449Z-08772a及真实隔离恢复、草稿hold隔离、发布/回读均通过。CMS仍2999条、roco54条、17Games，其他2995条双视图保持；四条身份/字段/数组/其他内容保持。全部进化/获取/排名、Vargyr/Duckiji、六只官网资料、事件、91对raw及30攻略保持。官网英日/cms-service/英日各10新闻hash和文章列表与上批一致。

六社区快照SHA256 `7c0a580d8ffa129a61bde74e522ef6b891066d8d1abd0088b8b06482aa25b382`。后续在唯一构建源执行`pnpm --filter @gachia/data exec tsx ../../scripts/export-roco-community.mts --ids 2992,2993,2994,2995,2998,2999 --checked-at 2026-12-03`（以后改实际核对日）；Payload发布和导出不会自动上线，仍需构建、候选验收和同UUID切流。本批首页四入口文字与版本变化同步。

正式Main `682a977a-f548-4137-83b8-531fc27eb62a`，模块SHA256 `e9b9952329134eaabd2a90fcca333d101e7f1f244fcb8a49ff197f95b583cf46`，13,247,937字节，封存`release-private/roco-v18-reviewed`。冻结3627文件：5既有源修改+1本批编辑决定。保留上版全部2060个static，碰撞hash一致。相关web63+data68=131测试、类型/release-ready/OpenNext构建通过；候选与正式各259请求+91raw，四只三语各12状态/12次实际语言导航及首页4入口通过；候选四张中文完整截图目视通过，均无横向溢出。历史script公网3/3、8服务控制面及所有冻结源对账通过，其他七服务保持。本批无重复上传或推广；未执行生产回滚，不宣称无关全库测试绿。凭据、完整库存及私有操作资料保留私有目录。

下一批可继续核对剩余20条自学技能：Sparka4、Cerulla4、Meevy5、Dimo7。技能石/血脉另核学习前提；国际服实战排名需作者、时间、版本及玩法证据。新基线为本批CMS/Main/3627文件。唯一构建源`/Volumes/Work/Projects/gachia-discovery-homepage-20261130`，原目录仅同步文档和报告索引。不得重跑本批单次publish/upload/promote脚本。


## 2026-12-03第十九批已交付：补齐四只当前来源自学清单

[完整报告](/Volumes/Work/Projects/gachia-discovery-homepage-20261130/reports/roco-update-v19-2026-12-03/README.md)。[Sparka](https://gachia.com/zh/roco/characters/sparka)新增火云车、热身、闪燃、山火4招；[Cerulla](https://gachia.com/zh/roco/characters/cerulla)新增涌泉、落雨、潮汐、天洪4招；[Meevy](https://gachia.com/zh/roco/characters/meevy)新增孢子、仙人掌刺击、丰饶、光合作用、光能聚集5招；[Dimo](https://gachia.com/zh/roco/characters/dimo)新增冰爪、热砂、念力膨胀、放晴、过曝、光刃、折射7招，共20条，中英日三语同步。四只当前国服来源自学清单覆盖13/13、13/13、16/16、19/19；不是技能石/血脉全技能，也不保证基础形态或国际服可学、当前可获得及最优配招。

只编辑既有Payload2992/2993/2994/2995的assessment.zh/en/ja。原21条表格与前批20条补充的事实保留，三语重整为范围+3情境+9/9/10/12个独立技能段落，合13/13/14/16段；精选表4/4/6/7行及其他字段/数组/身份保持。8个中英社区页重新抓取，全部61条自学技能对照CN摘要/独立详情卡与英文名称，等级/属性/类别/基础威力/能耗复核一致。正文先通过正式解析器与每文本2000字符限制，再冷备份20261203T025559Z-b4812d及真实隔离恢复、草稿hold隔离、正式发布与回读。

重点边界：热身下次攻击与闪燃本次攻击；山火/光能聚集由其他同系使用触发；涌泉按自身减耗，天洪减耗需应对状态；落雨8回合，潮汐/光合作用只列印记获得；放晴为光技威力增益，不推成天气；过曝为实际使用，折射为携带条件。未知计数/附加效果表/减耗下限/叠加/顺序不推算。“永久”不解释为跨局。国服机制与编辑分析范围、英文社区术语和日文编辑翻译明确。原版本/checkedAt/来源修订保持12月2日，正文及根快照本批核对日12月3日。

CMS仍2999条、roco54条、17Games，其他2995条双视图保持；全部获取/进化/排名、六官网基础资料、Vargyr/Duckiji、事件、91对raw、30攻略、旧身份和国服页面保持。官网英日/cms-service/英日各10新闻hash及文章列表无变。六社区快照SHA256 `5a7e31a7f528ce03cea6d3687fb3bd3548dd2725500b06e09f44df5643d46997`。后续可执行`pnpm --filter @gachia/data exec tsx ../../scripts/export-roco-community.mts --ids 2992,2993,2994,2995,2998,2999 --checked-at 2026-12-03`（改实际核对日），仍需构建、候选验收和同UUID切流才能上线。

正式Main `ab967e29-b45a-48f6-b7b0-ea7eeec71b04`，模块SHA256 `898e0677c6eda6d3a841e2a6cdf21690e1c6a40dc1acb2441399648f367a715d`，13,245,504字节，封存`release-private/roco-v19-reviewed`，保留上版全部2062个static，碰撞hash一致。冻结3628文件：5既有源修改+1编辑决定。相关web63+data68=131测试、类型/release-ready/OpenNext构建通过；候选与正式各259请求+91raw、四只三语各12状态/12次语言导航及首页4入口通过；候选四张中文整页截图目视通过，均无横向溢出。历史script公网3/3、8服务控制面及3628源对账通过，其他七服务保持。上传前只读会话校验失败时尚无upload intent，刷新既有会话并核实Main未变后仅实际上传一次；无重复推广。未执行生产回滚，不宣称无关全库测试绿。凭据/库存/私有操作资料留私有目录。

下一批优先核技能石/血脉学习条件，或雨天、寄生/湿润/光合印记及折射效果表；国际服实战排名需版本/作者/时间/玩法证据。新基线为本批CMS/Main/3628源。唯一构建源`/Volumes/Work/Projects/gachia-discovery-homepage-20261130`；原目录只同步文档和索引，不得重跑本批单次publish/upload/promote脚本。


## 2026-12-03第二十批已交付：技能石与血脉学习路径

[完整报告](/Volumes/Work/Projects/gachia-discovery-homepage-20261130/reports/roco-update-v20-2026-12-03/README.md)。四只各5条技能石学习记载+1条血脉例，共20+4条，中英日同步：[Sparka](https://gachia.com/zh/roco/characters/sparka)补风矢、扇风、龙卷风、乘风、诋毁及火焰箭（火血脉Lv.15）；[Cerulla](https://gachia.com/zh/roco/characters/cerulla)补寒风吹、冷风、速冻、冰天雪地、冰墙及蜡质膜（草血脉Lv.15）；[Meevy](https://gachia.com/zh/roco/characters/meevy)补毒沼、腐蚀酸液、瘴气喷射、毒孢子、腐化及蓄水（水血脉Lv.15）；[Dimo](https://gachia.com/zh/roco/characters/dimo)补气泡、天洪、润泽、炎打、闪燃及折线冲击（光血脉Lv.15）。

只更新既有Payload2992/2993/2994/2995的acquisition.zh/en/ja，保留原精灵获取说明第一段，再附范围+5条技能石+1条血脉例，共8段；原61条自学技能、21条精选表、全部其他字段与元数据保持。renderer同步三语标题及按空行分段，其他两只获取说明仍1段；首页4入口和版本变化同步。8个中英社区页面重新存证，20条技能石逐项对CN详情卡属性/类别/威力/基础能耗/效果/来源精灵/使用次数与EN名称；血脉仅CN来源，保留中文名，英日说明为编辑翻译。英文Meevy技能石表17条，中文18条，本批前5条一致，不宣称全表相同。中文技能石共62条、本批20、余42；四只血脉共72条，本批仅4例。

“来源精灵→使用N次”是来源记载，不要求受学精灵先会本招，也不是完整制作或领取步骤；材料消耗、掉落概率、地点及国际服实装待核。血脉Lv.15绑定指定血脉，不是所有精灵到15自动学；取得/遗传另待核。乘风固定速度+120，天洪需应对状态才减耗，炎打是魔法并降自身物防，闪燃应对状态本次4倍；冰天雪地作用于被应对技能能耗，冰墙条件冻结；腐化不推上限、蓄水只减下次消耗。迅捷/印记不扩写未核规则，“永久”不解释跨局。

正式解析器与每文本2000字符上限通过，冷备份20261203T031946Z-446471及真实隔离恢复、草稿hold隔离、正式发布回读和六条快照导出完成。CMS仍2999条、roco54条、17Games，其他2995条双视图保持；六官网基础资料、Vargyr/Duckiji、事件、91对raw、30攻略、旧身份/图片与国服页面保持。原版本/checkedAt/修订12月2日保持，新增学习说明与根快照核对日12月3日。官网英日、cms-service及各10新闻hash/列表无变。六社区快照SHA256 `9aab6ecdf9bb8dd5b58173a5aa9e727413bf4f3d1fe69230d8c6b8881ef154fa`。更新后仍需正式导出、构建、候选验收和同UUID切流，CMS保存本身不会自动更新线上构建。

正式Main `24aca52c-fa65-4d37-bce4-12e010749aea`，模块SHA256 `48089dc18b2ec57c3019bd9f3c50638962de6b514008b29b8dcf6b67a7e3c9a0`，13,272,474字节，封存`release-private/roco-v20-reviewed`。冻结3629文件，6既有源改动+1编辑决定；保留上版全部2064个static，碰撞hash一致。相关web63+data68=131项、类型、release-ready/OpenNext构建通过；候选/正式各259请求+91raw、四只三语各12状态/12次语言切换与4首页入口通过；候选四张中文整页截图已目视，无横向溢出。历史script公网3/3、8服务控制面/最终CMS/3629源对账通过，其他七服务保持。唯一实际上传和同UUID推广，无生产回滚，不宣称无关全库测试绿。凭据、库存和intent保留私有目录。

下一批优先剩余42条技能石（Sparka9、Cerulla9、Meevy13、Dimo11），或补血脉取得/遗传证据；新增正文仍受每文本2000字符约束，不盲目追加。雨天、印记、折射效果表与实战排名另取证。新基线为本批CMS/Main/3629源。唯一构建源`/Volumes/Work/Projects/gachia-discovery-homepage-20261130`，原目录只同步文档与索引；勿重跑本批单次publish/upload/promote。


## 2026-12-03第二十一批已交付：技能石累计40条

[完整报告](/Volumes/Work/Projects/gachia-discovery-homepage-20261130/reports/roco-update-v21-2026-12-03/README.md)。四只各再补5条技能石学习记载，共20条新增，中英日同步：[Sparka](https://gachia.com/zh/roco/characters/sparka)暗突袭、力量吞噬、龙之利爪、压扁、阻断；[Cerulla](https://gachia.com/zh/roco/characters/cerulla)多维击打、魔能爆、突袭、借用、有效预防；[Meevy](https://gachia.com/zh/roco/characters/meevy)剧毒、透射、天光、晒太阳、重击；[Dimo](https://gachia.com/zh/roco/characters/dimo)怒火、藤绞、抽枝、氧输送、电弧。技能石累计10/14、10/14、10/18、10/16，共40/62，原4个血脉例及61条自学技能保持。

只更新Payload2992/2993/2994/2995的acquisition.zh/en/ja，原精灵获取首段和血脉末段逐字保持，每只首段+范围+10技能石+血脉例，共13段。中文和日文前5条技能石不改；英文去重复来源措辞，事实、供给精灵/使用次数/基础数值/条件保持，所有文本≤2000字符，最长英文1954。renderer沿用上批分段；首页4入口与版本最新变化同步。8页中英新抓，20新条CN属性/类别/威力/能耗对EN一致，效果/来源次数人工复核；前20条CN卡片/EN名称与4血脉例重核。英文Meevy17条、CN18条的差异在本批所选前10条外，不宣称全表相同。官网英日/cms-service/各10新闻hash与列表无变。

重点条件：力量吞噬±20为固定值，龙之利爪有蓄力；多维击打按敌星陨层数加连击，不换算总伤；魔能爆基础0耗但耗尽所有当前能量，不称免费；借用随机其他队友技能，有效预防是下次行动先手；剧毒防御应对8层替代3层不叠加，天光只确认天气系别变化，重击每次能耗永久+1；怒火有双防下降、藤绞回能不预支、抽枝回复需应对状态、电弧完整迸发规则待核。来源精灵→使用次数只是来源记载，不等于受学精灵先会本招、完整制作领取或国际服实装。原血脉Lv.15仍指定血脉条件，取得/遗传未核；永久不解释跨局。

正式解析器与字数校验、冷备份20261203T035022Z-d888ac及真实隔离恢复、草稿hold隔离、正式发布/回读、6条社区快照导出完成。CMS仍2999条、roco54条、17Games，其他2995条双视图保持；进化/排名/assessment/skills、六官网资料、Vargyr/Duckiji、事件、91raw/30攻略、旧身份/图片和国服页面保持。原元数据/checkedAt/修订12月2日保持，学习说明及根快照核对12月3日。六社区快照SHA256 `d0ae106a366aeddc279dbcbec807479c83f06266a90195bdfe487bdf3179f19d`。CMS保存后仍需正式导出、构建和网站发布。

正式Main `55685e05-00a8-4146-be3c-02560fa46a9d`，模块SHA256 `1469e373dea1a98990fc5e129e29fc8681954e326c25ec9769f63cd8c8c00943`，13,288,588字节；封存`release-private/roco-v21-reviewed`。冻结3630源，5既有源修改+1编辑决定；保留全部2066个上版static、碰撞hash一致。相关web63+data68=131项、类型/release-ready/OpenNext构建通过，候选/正式各259请求+91raw、四只三语各12状态/12次语言切换与4首页入口通过；候选四张中文整页截图目视，无横向溢出。历史script3/3、8服务/最终CMS/3630源对账通过，其他七服务保持。首次上传命令因令牌过期被拒且未生成版本，读回核实后刷新会话并单独恢复上传成功；同UUID推广，无生产回滚，不宣称无关全库测试绿。凭据、库存、intent私有。

下一批余22条技能石：Sparka4、Cerulla4、Meevy8、Dimo6。acquisition英文已1784/1954/1866/1868字符，不能盲目追加，须先调整承载或拆分内容并保留所有已发布事实；血脉取得/遗传、天气/印记/折射或国际服实战评价另取证。上传前须确认会话至少剩余10分钟，不能只凭whoami成功；本批recovery上传脚本已有此校验。以本批CMS/Main/3630源为新基线。唯一构建源`/Volumes/Work/Projects/gachia-discovery-homepage-20261130`；原目录只同步文档索引，不重跑本批单次publish/upload/promote。


## 2026-12-03第二十二批已交付：技能石中文来源62/62

[完整报告](/Volumes/Work/Projects/gachia-discovery-homepage-20261130/reports/roco-update-v22-2026-12-03/README.md)。四记录acquisition中英日新增22条：Sparka锐利眼神/复写/精神扰乱/伪造账单（14/14）；Cerulla水波术/嗜痛/吓退/润泽（14/14）；Meevy移花接木/借用/应激反应/摇篮曲/精神扰乱/纤维化/斩断/维管束重构（18/18）；Dimo跺地/坍缩/寒风吹/借用/有效预防/恐吓（16/16）。覆盖当前所核中文页面技能石62/62，另保留4血脉例、61自学技能及全部原获取首段和旧40条技能石正文。原元数据checkedAt/版本/revision12月2日不改，正文和根快照核对12月3日。

CMS统一合同只允许既有叶子编辑，本批保留结构，不改CMS源、不新增记录。获取与学习acquisition单独采用16000字符/语言、最多64段、每段非空且≤2000字符；其他文本仍2000字符。兼容旧单段，新增7项解析器测试覆盖合法长分段/旧内容及段长/总长/段数/空段/缺语言/其他字段预算拒绝。当前四只17/17/21/19段，最长英文3225字符；renderer沿用空行分段。首页4入口改为14/14/18/16路径，三语版本变化同步。提案校验明确assert正式解析结果非null，修正过去仅调用解析器但不assert的不足。

八页第三方重新抓取，21条新增中英数值/属性/类别一致，维管束重构仅CN表，三语保留中文名并明确差异，不冒充英文社区命名。其累计回复至少40%后每次可回3能量，累计窗口/重置未核。复写不保证选技/负耗，精神扰乱+1或改+3不叠加，伪造账单含溢出回复且先手+1，嗜痛按攻击伤害次数、吓退为敌脱离、移花接木为自身回复后脱离、应激反应25%或改50%不叠加、摇篮曲应对防御额外打断和下回合眩晕、坍缩需击败，恐吓台词不当机制。旧40条CN卡片/EN名重核；官网英日/cms-service/各10新闻hash和列表保持。

来源精灵→使用次数仍仅来源记载，不是完整制作领取，不要求受学精灵先会该招。材料、概率、地点、国际服实装和血脉取得/遗传未核。62/62是四只所核中文页面技能石覆盖，不是国际服实装清单或全游戏技能表。下一批优先获取完整制作领取与血脉取得/遗传、天气/印记/折射、国际服实际版本及实战评价的证据。

冷备份20261203T042940Z-f2da6c及真实隔离恢复通过，草稿hold隔离、正式回读、六记录快照导出完成。六社区快照SHA256 `3cb6f2e317117f3d32b97fea3af9296c50c7ae88135468c5b151b136973adfc0`；CMS2999条、roco54条、17Games，其他2995条双视图保持。精选技能/assessment/进化/排名/六官网资料/Vargyr/Duckiji/事件/91raw/30攻略及国服页面保持。CMS保存之后仍需正式导出、构建、候选与正式站发布。

正式Main `074356f1-2a78-4022-99ca-9598f1269509`，模块SHA256 `bf41abd7d288e66427fcfb7ea095830a8e06ad2dbe24fead68f9e1e4de5ec45c`，13,311,553字节，artifact `release-private/roco-v22-reviewed`。冻结3631源，7既有修改+1编辑决定新增；保留上版全部2068个static且碰撞hash一致。相关web63+data75=138项、类型、release-ready、OpenNext构建通过；候选与正式各259请求+91raw、12状态/12语言切换/4入口通过，四张候选中文整页截图目视。历史script3/3、8服务/最终CMS/冻结源全部对账，其他七服务不变。会话上传前≥10分钟检查通过，一次成功上传及同UUID推广，无生产回滚，不宣称无关全库测试通过。凭据/库存/intent私有，不重跑单次脚本。

唯一构建源`/Volumes/Work/Projects/gachia-discovery-homepage-20261130`，原`/Users/robert/Documents/gachia`只同步文档索引。下一批以本批CMS/Main/3631源为基线。
