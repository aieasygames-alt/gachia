# 洛克王国国际服第三批：商业模式、社交与官网精灵展示

2026-12-02，Asia/Shanghai。三篇既有攻略的中英日内容已通过Payload逐条草稿、发布、正式回读与限定导出，并将验收过的同一候选UUID推广到正式站。累计9篇官方来源更新；首批3篇核对日12月1日，第二、三批6篇12月2日。最终结果以[发布回执](release.json)、[公网检查](production-check.json)、[CMS最终回读](cms-final-readback.json)与[控制面/源文件核对](control-plane-final.json)为准。

| CMS记录 | 已上线文章 | 本批玩家收益 |
| --- | --- | --- |
| 1527 | [国际服免费吗？基本免费、测试季票与付费范围](https://gachia.com/zh/roco/guides/is-roco-kingdom-free-to-play) | 官方基本免费及非P2W表述，与已结束测试无内购、免费Season Roco Pass分开；不承诺正式版全部免费 |
| 1525 | [国际服能和朋友做什么？组队、共骑与家园玩法](https://gachia.com/zh/roco/guides/co-op-and-social-guide) | 整理共同探索、共骑、家园种植、互访与友好对战；人数、资源归属及任务同步等待具体规则 |
| 1523 | [国际服精灵总览：官网展示的6只Jinies与英日名称](https://gachia.com/zh/roco/guides/jinies-guide) | 以同一官网展示key对照六组英日名称与属性原文；说明展示样本、全图鉴与历史角色记录的边界 |

## 来源与事实范围

重新取得官网英日首页、服务脚本及生产英日新闻各10篇，新闻正文与上批一致，未见新正式发售日期。[来源索引与SHA256](source-evidence.json)、[留存原件](sources/)、[复核决策](review-decision.md)。官网公开展示名称为Dimo/ディーモ、Meevy/ニャーブ、Sparka/スパーカ、Cerulla/ポワワ、Vargyr/デモルガ、Duckiji/ダッキージ；属性保留官网英文/日文标签，不推出克制倍率、稀有度或强度。六组展示不等于全图鉴，也不恢复本站六条历史角色身份、图片或数值。Meevy不凭相似名称映射历史meewee。

日文全球介绍明确基本游玩免费，英日宣传不依赖Pay-to-Win的PvP设计；这是官方介绍而非本站平衡性实测。FAQ15/23/24仅确认该轮测试无内购、免费Season Roco Pass及选定Jini不可更换，不外推正式商品、售价、概率或季票规则。社交仅写官方公开功能，不补队伍上限、任务同步和访客权限。11月16日测试已结束，当前不能按旧流程加入或领取测试季票；公告安排结束30天后删数据，不写成12月2日已完成删除。

## Payload与数据保全

- 本机常驻Payload `127.0.0.1:3100`，国际服game=10；仅更新1527/1525/1523，未新增身份、媒体或内容类型。
- 新冷备份`20261202T024949Z-9df49e`及实际隔离恢复通过，见[备份日志](backup-local.log)、[恢复验证](restore-check.log)。
- 三条先保存held草稿并确认正式视图隔离，再逐条published/hold=false并正式回读。[CMS验收](cms-acceptance.json)与[最终全库回读](cms-final-readback.json)覆盖2,984条两个视图及17Games；其余2,981条不变。
- 身份、来源、原updatedAt、完整contentReview及字段集合/类型/数组长度保持；原needs_verification与withdrawn_not_verified没有被整体批准或绕过。
- 两侧raw-guides仅导出选中三个正式对象，其余27篇（含前6篇）保持；90份其他raw逐字节不变，91对镜像一致。角色、国服和其他游戏原始数据未变，见[data-preservation.json](data-preservation.json)。凭据及私有快照保留在本机Application Support目录。

## 网站发布与兼容

首页、版本页和攻略目录增加本批入口及累计9篇说明；reader逐篇保留12/1或12/2核对日期，下载页仍首批12/1。本批三篇纳入HTML/RSC/prefetch no-store，原raw规则保持。详情继续noindex/self-canonical，不发HTML link或HTTP Link hreflang；语言切换链接保留，version/guides既有索引合同保持。

- 构建源：`/Volumes/Work/Projects/gachia-discovery-homepage-20261130`，先确认上批3,585源文件全部匹配；本批10既有文件改变，新增1份复核决策，冻结3,586文件最终全部匹配。
- web54 + data46 = **100项测试通过**；TypeScript、91份raw release-ready及OpenNext构建通过。构建仅有既有auth-dialog effect cleanup警告。
- Main原正式基线：`7958362d-9ef1-4af0-aa63-f9a380799b43`。本批正式UUID：`25cb0e2b-f6bc-4e9a-aba7-09816096532c`。
- 模块SHA256：`15c3882177cebed64578e788ace27988cde4f8000b1c9876f5836267d8879ce2`，13,232,546字节。不可变制品封存`release-private/roco-v3`。
- 上传候选不切流，完成HTTP和浏览器验收后对同UUID100%推广。bindings/runtime/asset规则与基线完全相同，Router及其他七服务不变。
- 上批2,029个static文件全部保留，补入1,904个，碰撞hash相同；3条历史文章实际script公网hash抽查通过。

## 验收范围

| 检查 | 实际覆盖 | 证据 |
| --- | --- | --- |
| 候选HTTP | 13路径×三语×HTML/RSC/prefetch=117，另19项其他游戏/国服/边界/sitemap；91份Main raw | [candidate-check.json](candidate-check.json) |
| 候选浏览器 | 首页、商业模式、社交、精灵中文及精灵英日，共6页面状态；5次不同链接转换；商业FAQ展开；六行表格视觉检查 | [candidate-browser.json](candidate-browser.json) |
| 公网HTTP | 相同136项页面请求；91项raw中71份Main、8份原神owner、11份异环owner及1项异环source-only预期404 | [production-check.json](production-check.json) |
| 公网浏览器 | 中文精灵新正文、来源日期、表格语义和FAQ实际展开；无error/warn | [production-browser.json](production-browser.json) |
| 静态兼容 | 2,029文件本地全保留与3条公网script抽查 | [main-prepared.json](main-prepared.json)、[old-static-public-check.json](old-static-public-check.json) |
| 最终CMS/云/源 | 3条发布、其余2,981及17Games不变；8服务对账、7其他服务保持、3,586源hash匹配 | [cms-final-readback.json](cms-final-readback.json)、[control-plane-final.json](control-plane-final.json) |

首页与语言切换使用同标签链接；社交正文交叉链接沿用renderer的target=_blank，已在新标签读取精灵页。浏览器Back回首页一次，未计入五次不同链接转换。预取允许合法route shell，正文严格检查HTML与普通RSC。公网raw按真实owner比对，不将Main旧副本覆盖独立游戏。

未进行登录、领取、支付、客户端玩法/数值、全地区商店、完整移动端矩阵或生产回滚。详情不因这次内容更新自动恢复索引。剩4篇核验清单：1518国服对照、1520新手、1524战斗、1529宝可梦对比；下一批先前三篇，1529后置。17篇非官方设想继续归档。维护方法见[维护手册](../../docs/roco-payload-updates.md)；本目录写入/上传/推广脚本包含固定基线及一次性intent，不可重复运行。

## 2026-12-02第四批已交付

1518国服与国际服对照、1520新手开服前准备、1524战斗系统介绍已完成中英日Payload草稿/发布、正式回读、限定导出、候选及正式上线。[第四批完整记录](/Volumes/Work/Projects/gachia-discovery-homepage-20261130/reports/roco-update-v4-2026-12-02/README.md)。累计12篇来源更新，首批3篇核对日仍12月1日，后9篇12月2日；剩1529宝可梦对比核验清单1篇和17篇非官方归档。

新取英日新闻正文与前批相同；另核国服官网域名、标题及赛季文案，不替国际服安排同名赛季。新手四步资料准备区分官网展示、测试季票选择和正式初始选择；战斗页说明官方策略回合制PvP及相性/编成概念，具体技能、数值、人数、行动顺序和最优配队仍待资料。11月16日测试已结束，12月2日未见新增正式发售日；数据30天后删除不写成已执行。

当前Main为`5adbcacd-ee97-45e6-a19a-8df570f8d5ff`，模块SHA256 `fee9195a58e253cc1f16ad415654779db79bb6d5e12e2de511cf13218e4d2b74`，封存`release-private/roco-v4`；冻结3,587源文件。100项测试、类型/构建、每环境163项页面请求及91项raw检查通过；候选6页面/5链接、新手FAQ展开、两中文对照表视觉检查和正式新手FAQ复验通过。2,031旧static全保留并抽查3条公网script。其他2,981条CMS双视图、17Games、90份其他raw、本批其余27篇及其他七服务保持。备份`20261202T041533Z-73e5f1`实际隔离恢复通过。

下一批可处理1529对比页，或另建活动日历受控消费合同，先归档结束测试。角色仍每批1–2只核身份，初始推荐、数值工具、完整机制和索引恢复需独立依据。本批脚本带固定基线和一次性intent，不能重跑来做下批。


2026-12-02第五批接续：1529与SV本篇比较中英日上线，累计13篇来源更新、17篇设想归档。当前Main `6ef68d2e-68e4-4090-ae24-dd5f173f6e96`，下批优先活动日历Payload合同。[第五批基线与证据](/Volumes/Work/Projects/gachia-discovery-homepage-20261130/reports/roco-update-v5-2026-12-02/README.md)。旧一次性脚本不可重跑作为新批次。
