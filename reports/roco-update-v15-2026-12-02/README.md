# 洛克王国国际服第十五批：Sparka与Cerulla技能选择实例

2026-12-02，Asia/Shanghai。本批更新既有Payload2994/2995的三语培养分析，已完成Payload发布、候选验收、同UUID切流和公网复验，[发布回执](release.json)为passed。

| 记录 | 页面 | 本批新增 |
| --- | --- | --- |
| 2994 | [Sparka](https://gachia.com/zh/roco/characters/sparka) | 火苗回能、力量增效条件、火焰切割与吹火的攻击成本比较 |
| 2995 | [Cerulla](https://gachia.com/zh/roco/characters/cerulla) | 甩水/气泡资源取舍、魔法增效、水泡盾条件防守 |

两只中英日各四段：适用范围及三个情境。读者能按等级、当前能量、是否需要强化或防守选择候选技能。首页新增两个实例入口，版本最新变化同步说明。原技能表、来源身份、进化、获取和排名方法未改；没有新增精灵或CMS记录。

## 来源与编辑决定

采用[content-refresher技能](</Users/robert/.agents/skills/content-refresher/SKILL.md>)整理[刷新计划](content-refresh-plan.md)与[编辑决定](review-decision.md)。人工评分只定位“组织/选招解释不足”，没有GSC、流量或排名数据，不宣称SEO增长。

重新抓取两只国服BiliWiki与英文社区图鉴共4页，保存正文、headers和hash：[来源证据](third-party-source-evidence.json)。[10条特性/技能原文核对](skill-evidence.json)确认两条特性、八个技能的等级、属性类别、基础威力、能耗和条件与已发布快照一致。来源修订号不冻结嵌入模板；完整当前抓取留存，页面提供当前来源及原revision入口。

官网英日HTML、cms-service和各10条新闻与第十四批内容hash及列表相同：[官网来源](source-evidence.json)、[比对结果](source-comparison.json)。没有取得新正式发售日期。

本批培养实例是国服机制下的编辑分析。普通系强化动作不直接触发火/水特性；水泡盾额外魔攻强化要求应对攻击；基础能耗与减耗后实际显示分开。候选并非必须同时携带的配招，没有推断减耗下限、强化叠层、伤害公式或固定循环，不提供击杀/存活/国际服PvP名次保证。没有新客户端、账号或国际服实战测试。

## Payload与独立维护

先核对第十四批3,623冻结源文件、CMS双视图2,999条/17Games及8服务，再做冷备份`20261202T131350Z-cb9f9a`和真实隔离恢复：[备份](backup-local.log)、[恢复](restore-check.log)。凭据、全库快照、settings与一次性intent留私有Application Support目录。

仅编辑2994/2995的assessment.zh/en/ja，字段/类型/数组长度、来源身份、sourceRecord、checkedAt及其他机制内容保持。完成held草稿、正式视图隔离、published/hold=false、回读：[CMS验收](cms-acceptance.json)、[最终对账](cms-final-readback.json)。全库仍2,999条、roco54条、17Games，其余2,997条双视图保持。CMS代码、schema、hooks、保护规则与不可变导入模板未改。

候选校对发现Sparka中文“下表4招”与技能表位于上方的位置不符，另走一次2994受控草稿/发布改为“表中4招”，其他2,998条保持：[修正回执](copyedit-check.json)。原候选`6716171a-581a-4629-8763-05a30a78837e`未切流，检查与制品信息存[修正前归档](pre-copyedit/)。最终重新导出、构建、上传和验收下文`2afcf46e`版本。

网页只消费正式快照`packages/data/cms/roco-community.snapshot.json`，本批最后导出SHA256 `4afbb23653629a0bad6ef05d5bfd013ed478d074569aeb40dfd5cc19e131b2ea`。六成员仍为2992 Meevy、2993 Dimo、2994 Sparka、2995 Cerulla、2998 Vargyr、2999 Duckiji。后续维护现有可编辑JSON叶子并发布，再从唯一构建源运行：

```sh
pnpm --filter @gachia/data exec tsx ../../scripts/export-roco-community.mts --ids 2992,2993,2994,2995,2998,2999 --checked-at 2026-12-02
```

以后填写实际核对日期。导出校验显式身份/来源/状态/三语字段、二次回读与原子写入，不写CMS、不自动上线；网站仍需构建、候选验收、同UUID推广和公网对账。本批一次性publish/amend/upload/promote脚本不可作为后续批次重跑。

## 构建、上线与保全

唯一发布源`/Volumes/Work/Projects/gachia-discovery-homepage-20261130`。改6个既有文件、新增review-decision，冻结3,624文件：[源清单](source-files.json)、[数据保全](data-preservation.json)。91对raw逐字节、30攻略（含上批六只对照）、六只官网基础资料、其他四只社区内容、事件、旧身份/图片、国服页面保持。详情仍noindex、自canonical、无HTML/HTTP hreflang、no-store，目录/sitemap政策保持。仅assessment支持空行分段，不增加CMS字段，也不把正文当HTML执行。

Main `0e842cfd-2163-4dd5-9804-c481539b2c00` → `2afcf46e-aa63-4546-a945-4f7018d16f09`；最终制品`release-private/roco-v15-reviewed`，模块13,392,853字节，SHA256 `4fca6845e30efccfdcc01d0623d5f15f8c8e831ebaf5198d01118c158ccc5d7a`。[制品](main-prepared.json)、[上传身份](main-upload.json)、[运行保全](runtime-preservation.json)、[最终控制面](control-plane-final.json)。

上传前部署读取失败，停止于上传intent之前；通过既有Wrangler会话刷新后重核基线继续，没有扩大权限：[失败记录](upload-preflight-failed.log)、[会话检查](wrangler-session-check.log)。账户明细只留私有。保留前版全部2,054个static，补拷1,929个、碰撞hash一致；[历史实际script公网检查](old-static-public-check.json)3/3。未执行生产回滚。

| 验证 | 结果与证据 |
| --- | --- |
| 相关回归 | web63 + data68 = 131通过；文字修正后网页7 + 数据13项定向复查通过 |
| 工程检查 | 类型、raw release-ready、最终OpenNext构建通过 |
| 范围 | 未重跑无关全套；历史其他游戏断言/缺失报告失败仍独立待办，不宣称全库绿 |
| 候选HTTP | [259项HTML/RSC/prefetch/控制请求和91raw](candidate-check.json)，含四段实例与六成员原技能数据 |
| 候选浏览器 | [两只三语6状态/6次header切换](candidate-browser.json)，四段实例/4行技能表/来源范围，首页Cerulla入口；两张中文完整页已目视检查 |
| 正式HTTP | [同259请求和91raw](production-check.json)，按实际Main/原神/异环owner对账 |
| 正式浏览器 | [两只三语6状态/6次header切换](production-browser.json)，四段实例、技能表及来源范围 |
| 最终对账 | CMS2,999双视图/17Games、8服务资源和3,624冻结源文件保持；[最终回执](release.json) |

## 接续

下批优先Meevy、Dimo的技能选择实例，每批1–2只，解释续航/回能/克制触发和物理魔法取舍；仍可采用明确作者、日期、玩法与版本的第三方国际服实战观点，不把自动种族值榜写成PvP胜率。

下批以CMS2,999、Main `2afcf46e-aa63-4546-a945-4f7018d16f09`和3,624文件建立基线。原`/Users/robert/Documents/gachia`仅同步维护文档和报告索引，不从旧代码构建覆盖线上。[交接核对](handoff-check.json)。
