# 洛克王国国际服线上内容审计

核查日：2026-12-01，Asia/Shanghai。对象为 `https://gachia.com/*/roco/*`，国服 `roco-cn`只作区服隔离对照。本文区分本次更新前的全量页面基线、首批更新和仍需处理的队列。发布状态见[首批执行报告](../roco-update-v1-2026-12-01/README.md)。

## 结论

国际服站点已有旧资料撤回边界，但实用信息大多停在10月的审核说明。官方11月测试结束、正确商店入口等信息已经可以回答；继续只说“全部待核验”会让玩家找不到答案。更新应优先回答报名、下载、发售、奖励和账号问题，再按证据恢复玩法资料。

30篇指南中13篇为事实核验清单、17篇为非官方编辑设想归档。后17篇不是玩家攻略，也不是官方内容规划，不建议优先投入。六个精灵历史ID及十个武器旧URL均不足以直接恢复图鉴、排名和养成推荐。

本轮先通过真实Payload生命周期更新1519、1522、1528三条的中英日内容，首页、版本页、下载页和攻略目录同步其入口。其余27篇、六条历史精灵、国服数据均保持；这次更新不等于国际服全资料事实审核完成，也未解除三篇的noindex。

## 核查范围与数据

- 发布前206个地址，201个最终200、5个404，0网络错误。curl跟随重定向，不能把最终200当作所有原路径有效。
- 包括全部30篇攻略三语90页、六个精灵历史详情三语18页、十个武器旧详情三语30页，以及首页/版本/下载/目录/活动/工具等矩阵、公开raw、sitemap、全局与国服对照。
- 5个404是国际服items三语及两个不存在的data-client探测地址，未发现这批请求中的5xx。calculator、compare、teams三语共9个地址最终回到国际服首页，不能宣传这些工具已支持。
- sitemap中国际服仅12个URL：version、characters、guides、events各三语；国服899条仅为对照计数。首批未扩大国际服索引范围。
- Payload全库2,984条/17Games；国际服game=10，39条=30攻略+6历史角色+3空集合记录。初始均draft/hold不表示公开站无内容，站点仍读既有构建数据。
- 官方证据：官网、官网直接引用的英日生产新闻JSON（各10条）、正式开始/结束公告、历史FAQ与当前商店页。没有登录申请、运行客户端或验证所有地区。

原始响应、headers、文字在[pages](pages/)与[sources](sources/)；地址、状态、canonical、meta、重定向与哈希见[page-inventory.json](page-inventory.json)，官方索引见[source-inventory.json](source-inventory.json)及[首批来源哈希](../roco-update-v1-2026-12-01/source-evidence.json)。

## 已能确认的官方事实

| 问题 | 核查结果 | 依据 |
| --- | --- | --- |
| 本轮测试何时开始 | 2026-10-27 04:30 UTC，北京12:30、东京13:30 | [开测公告](https://rocokingdom.com/news/detail/?id=snl4lsbqxsohduk3n4z8t170) |
| 本轮测试是否结束 | 2026-11-16 02:30 UTC，北京10:30、东京11:30关闭；12/1不能继续按旧流程参加 | [结束公告](https://rocokingdom.com/news/detail/?id=m0e191qz5ax1h3ipb12ahve1) |
| 是否正式上线 | 本次来源没有正式发售日。Steam为Coming soon，PS日期待定 | [Steam 4821880](https://store.steampowered.com/app/4821880/Roco_Kingdom/)、[PS](https://store.playstation.com/en-us/concept/10020216)、[全球介绍](https://rocokingdom.com/news/detail/?id=m9xwms2kbmm8lyn2gc4ytf63) |
| 什么平台参与过测试 | PC/iOS/Android，英文与日文；PC/mobile共享测试进度 | 开测公告；不能外推至正式版全平台账号/购买互通 |
| 测试是否继承 | 删档，进度不继承；公告称结束30天后删数据，12/1尚不能说已完成删除 | 结束公告 |
| 测试奖励条件 | 累计10/20天下调至5/10天；正式上线后同账号领取，具体方式待公告 | 结束公告；不是现在仍可补做任务 |
| 如何报名 | 历史Level Infinite预约+问卷，预约不保证获选；本轮已结束，未来招募待通知 | [历史FAQ](https://rocokingdom.com/news/detail/?id=znurhprswirr9pk38ca86uct) |
| 历史资格查询差异 | 英文FAQ为10/22，日文为10/23；保持各语言历史范围 | 官网英日生产新闻原文 |
| 配置与下载 | PC45GB/mobile30GB是历史测试预留空间；Launcher/Google Play测试版/TestFlight是历史渠道 | 历史FAQ；不当正式版安装大小或当前一般下载步骤 |

Steam正确身份为App4821880，开发/发行Morefun Studios。官网也直链PS、Xbox、Epic；Epic直读403，未单独认证其内容或地区可用性。官网HTML的“预约成功/获得资格”隐藏弹窗是模板，含开发测试占位；没有作为本账号预约成功或当前招募开放证据。

## 页面问题与优先级

| 区域 | 发布前主要问题 | 本轮处理 / 下一步 |
| --- | --- | --- |
| 报名、日期、平台三篇 | 内容只剩撤回与核验清单，旧Steam引用对应其他游戏，未提供可用现状 | P0首批：通过CMS补官方时间线、正确入口、已结束状态及三语FAQ |
| 首页、版本、下载、攻略聚合 | 与已可确认的新公告脱节，玩家从首页看不到当前结论 | 首批同步三篇入口与12/1核对范围；仍保留未核实玩法的边界 |
| 游戏介绍、奖励、跨平台 | 已有官方材料可回答，但页面仍笼统称待核验 | P1第二批：CMS1521、1526、1530，建议每批3条 |
| 商业模式、联机、精灵总览 | 旧结论撤回后没有有用解释；容易把测试无内购当正式版承诺 | 第三批已上线：1527、1525、1523；宣传、历史测试和正式版规则分开；官网6只展示独立引用 |
| 活动日历 | 空数组却有“活动/赛季/兑换码/商店”泛化描述，标题未清楚标国际服；仍index并在sitemap | P1独立页面批次：补结束测试历史条目、来源/时区/结束状态，改标题与空状态；目前不是CMS现成events记录，先建立受控消费合同 |
| 六条历史精灵 | meewee、sparka、cerulla、blazehound、catapawn、dustler仅保留历史身份与审核导航 | P2逐只与官网身份/图片对应；名称相似不够证据，不强行把Meevy映射meewee；先1–2只，不批量填属性和星级 |
| characters索引 | 历史导航仍index；名单缺可验证的实体信息 | P2与精灵核验同步评估索引/说明文案，不把历史条目数量当已实装阵容 |
| starter/battle/CN对照 | 初始选择、数值规则和培养推荐没有独立国际服依据 | 第四批已上线：1520新手准备、1524战斗概念、1518两地区对照；数值/配队仍待客户端或正式资料 |
| 武器与10旧详情 | raw为空，URL留撤回说明；旧国服法杖名称、星级与获取方式不能沿用 | P3保留纠错；有独立国际服身份/系统证据才恢复 |
| 属性、蛋、商人、榜、地图 | 主要是撤回说明，缺倍率、概率、坐标、库存及排名依据 | P3证据驱动，未知留未知；不造中性1倍或空价格来凑可用工具 |
| 兑换码 | 无核实代码；预约、测试奖励与兑换码容易混淆 | P2先更新奖励文章；若新增代码须代码原文、地区、有效期和领取条件，不能据空数组说官方没有 |
| 17篇非官方设想 | 面向开发方的产品/运营意见，占目录很大篇幅 | P3保留归档与noindex，降低玩家入口权重，不写成官方未来计划 |
| 不支持工具 | calculator/compare/teams回首页、items404 | 保持不支持边界；导航不能承诺实际可用，后续按游戏系统建立真实工具再开放 |
| SEO/展示一致性 | 旧详情HTML noindex但HTTP Link仍有hreflang；目录日期仍显示原文日期，Twitter文案多处继承全站描述 | 本批首页/下载/三篇同时移除HTTP alternate并保留canonical/noindex；其余旧页HTTP Link、卡片核对日、全站继承社交meta另批整理 |

完整30篇逐条队列见[guide-queue.md](guide-queue.md)。其中17篇归档是低优先保留项，不是17个必须新增的玩家攻略。

## 发布边界和继续维护

内容编辑独立与部署独立是两回事。国际服roco当前由共享Main Worker承载，因此一批只改它的CMS对象，但仍需从最新线上源构建Main。CMS published不是网站流量开关。本次未为国际服新增Worker、数据库、队列或公网CMS，没有迁移国服内容。下一批从本批实际线上版本和CMS双视图重新建基线，禁止重跑一次性发布脚本或用旧checkout覆盖线上。

验收计数证明内容交付和未选数据保全，不证明所有游戏机制已经核实。此审计未包括登录后账号行为、客户端运行、完整移动端视觉、全地区商店、GSC排名/流量或Core Web Vitals实测。

## 2026-12-02接续结果

第二批1521游戏介绍、1526预约/测试奖励、1530跨平台三语已通过Payload与网站发布，累计6篇。新3篇核对日12月2日，首批3篇仍12月1日；本批其他27篇及国服原始数据保持。当前Main为`7958362d-9ef1-4af0-aa63-f9a380799b43`，后续从第二批3,585文件冻结基线接续，勿重跑首批一次性脚本。[第二批完整记录](/Volumes/Work/Projects/gachia-discovery-homepage-20261130/reports/roco-update-v2-2026-12-02/README.md)。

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



2026-12-02第九批已完成：Sparka/Cerulla第三方技能、进化、获取记载与培养分析已通过Payload中英日上线，明确国服S3范围。用户允许第三方依据；不再以必须等待官方资料为开发门槛。[第九批](../roco-update-v9-2026-12-02/README.md)、[来源矩阵](../roco-third-party-research-2026-12-02/README.md)。当前CMS2991条，Main e8e5675c-46cf-450d-873a-5e30f8a229b9，冻结3614文件；下一批Meevy/Dimo社区资料及有明确版本的国际服实战评价。


2026-12-02第十批已完成：Meevy/Dimo的13个关键技能、进化道具和来源限定获取记载已通过Payload三语上线；引用新版nrc并明确国服参考。[完整记录](/Volumes/Work/Projects/gachia-discovery-homepage-20261130/reports/roco-update-v10-2026-12-02/README.md)。当前CMS2993，Main 34a61c6e-c6a1-449a-b4fb-7ea8de6bced9，冻结3616文件。下一批优先复核Sparka/Cerulla新版数据。


第十一批已完成：Sparka/Cerulla新版参考、首领化道具与果实奖励已通过Payload三语上线。[报告](/Volumes/Work/Projects/gachia-discovery-homepage-20261130/reports/roco-update-v11-2026-12-02/README.md)。当前CMS2995，Main 495f1ef6-8449-4692-b9f4-4ce8343fbce9，冻结3618。网页社区快照选2992—2995，旧来源记录保留。下一批Vargyr/Duckiji。


第十二批已完成Vargyr/Duckiji三语官网基础资料，[完整报告](/Volumes/Work/Projects/gachia-discovery-homepage-20261130/reports/roco-update-v12-2026-12-02/README.md)。当前CMS2997，Main 7f3fae9d-13bb-4a82-b4b5-9f19b7a5867b，冻结3620；下批两只第三方机制取证。
