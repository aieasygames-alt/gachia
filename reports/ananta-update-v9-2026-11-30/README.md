# 无限大 Payload 第九批：三个人物身份与攻略状态同步

2026年11月30日20:53（Asia/Shanghai），队长、赛默和塔菲三个条目及六篇攻略的核验范围说明完成真实 Payload 发布和正式网站交付。候选验收后，同一UUID推广为Main的100%流量。

| 页面 | 本批更新 |
| --- | --- |
| [人物目录](https://gachia.com/zh/ananta/characters) | 区分3条已核身份与人物介绍、7条待核验历史导航；不再用SSR/SR分类表示完整可玩名单 |
| [队长](https://gachia.com/zh/ananta/characters/captain) | 根据中文官网和全球玩法预告，说明特遣队队长身份及玩家组建团队的介绍 |
| [赛默](https://gachia.com/zh/ananta/characters/seymour) | 按官网SEYMOUR／赛默更正旧名“西摩”，更新信号、房车与面具相关人物介绍及姓名FAQ |
| [塔菲](https://gachia.com/zh/ananta/characters/taffy) | 按官网TAFFY／塔菲更正旧名“泰菲”，更新对策局与“踹飞小队”相关介绍及姓名FAQ |

本批只确认人物对应与官方介绍，不是战斗能力或可用性认证。三人的旧五星、属性、职业、技能名/效果/冷却/消耗、SS/S评级、最佳武器、主副属性及固定配队推荐撤下。身份展示不能证明完整名单、获取或上线可用条件，也不能证明系统未来永远不会出现。没有客户端测试、实测数值或搜索流量/排名数据。

中英文同步。日文页面明确标注人物正文和FAQ使用英文回退，nameJa保留拉丁名，不伪造官方日文译名；人物目录与本批3个详情的日文页面noindex，zh/en保持索引资格。其他日文攻略原有回退规则保留。

## 依据与范围

六份官方/Steam来源刷新，保留HTML、响应头、正文与SHA256，均200，见[source-evidence.json](source-evidence.json)。姓名匹配来自中文官网明确并列的CAPTAIN／队长、SEYMOUR／赛默、TAFFY／塔菲；队长玩家身份另有全球官网玩法预告。赛默、塔菲英文简介是对中文官方文字的本站概括，塔菲所属队名保持中文，不编造官方英文译名。

[public-before.json](public-before.json)保存三语目录及3个详情共12份改前公网页；[proposal.json](proposal.json)是最终CMS提案，[content-review.json](content-review.json)保存优先级、编辑估分与证据边界。编辑估分不是排名或流量测量。

CMS102/103/104/105/111/113只调整正文结尾的核验范围：独立节奏榜已撤旧评级；本批3个人物身份与介绍已核，其他实体和工具仍待审。六篇分别为角色强度信息、配队、养成、异能属性、投入优先级与刷取效率。标题、摘要、FAQ、分类、URL及其他正文保持；13篇其他攻略不变。19/19攻略的既有核验成果保留。

## CMS与页面

- 本批CMS IDs为87、89、91、102、103、104、105、111、113。联合备份`20261130T123017Z-7c16b9`通过隔离数据库和媒体恢复检查。
- 独占writer lock、完整库存一致性、一次性intent、held草稿、正式视图隔离、published/hold=false、正式回读均有记录，见[cms-acceptance.json](cms-acceptance.json)和[cms-final-readback.json](cms-final-readback.json)。CMS阶段websitePublished=false是发布流水线检查点，实际网站交付见[final-acceptance.json](final-acceptance.json)。
- 第一条草稿PATCH曾因改动受保护image字段被CMS拒绝，完整库存回读与before一致。保留原提案、intent和失败记录，修订后使用新intent继续；详见[cms-reconciliation.json](cms-reconciliation.json)。保护规则、CMS服务及来源身份未修改。
- `status=showcased`表示人物展示，保持原网址可达；`availableAtLaunch=false`撤除旧的上线可用保证，不作未来不可用结论。`rarity=0`仅为未知的存储占位，页面与元数据不输出零星、SSR、属性或评级卡；showcased条目不进入通用可玩角色工具数据。
- 字段集、类型、所有数组长度、原顺序、ID、来源和媒体路径保留。技能/配装文本清空；relatedCharacters与teamComps成员ID仅保留历史引用，已核详情不将它们显示为推荐。旧图片人物对应尚未核实，本批文字页不展示图片；图片存储字段保持。
- 专用人物目录和详情避免旧模板继续生成配装标题、星级、技能、队伍及JSON-LD承诺。三语HTML、RSC和预取no-store；两份Ananta raw也no-store。原有其他游戏行为保留。
- 其余2,975条CMS记录、17个Games未改。Ananta published/hold=false累计23条：19攻略、1独立榜、3人物。3个人物只完成身份和介绍，不等于完整角色事实均已认证。

## 验收与交付

| 检查 | 结果 |
| --- | --- |
| 类型与测试 | TypeScript与5文件26项测试通过，见[typecheck.log](typecheck.log)、[tests.log](tests.log)；覆盖保留10网址、3身份纠名、评级/星级/图像撤出、工具数据与日文回退 |
| 数据 | 91/91镜像合同通过；89份raw逐字节不变，剩余2份仅3人物和6攻略对象变化；其余7人物、13攻略不变，见[data-preservation.json](data-preservation.json) |
| 构建 | Next/OpenNext成功，见[build.log](build.log)；原有auth-dialog useEffect警告保留 |
| 候选网络 | 84 HTML、144 RSC/预取及其他回归，共235项主检查、91份raw，见[candidate-check.json](candidate-check.json) |
| 正式网络 | 236项主检查、71份Main raw，通过三语正文、单H1、canonical、no-store、FAQ和索引规则，见[production-check.json](production-check.json) |
| 浏览器 | 三个人物分中英日抽验，姓名FAQ展开、日文回退、中文攻略内链落地与状态句通过，见[candidate-browser.json](candidate-browser.json)、[production-browser.json](production-browser.json) |
| 静态保留 | 保留上版1994个静态文件，补入1870个，同名hash一致；公网旧JS抽验3/3，见[main-prepared.json](main-prepared.json)、[old-static-public-check.json](old-static-public-check.json) |
| 运行配置与范围 | bindings与非assets运行设置不变；原assets规则保留，仅为raw-characters增加已验收no-store规则；其余七服务活动版本保持，见[runtime-preservation.json](runtime-preservation.json)、[cloud-final-check.json](cloud-final-check.json) |
| 最终hash | 3,574源文件与6份来源hash通过，见[source-final-check.json](source-final-check.json) |

候选检查先修正React数字间注释导致的原始HTML分组断言，再发现详情缓存条件写入错误分支。失败候选未切流，保留模块与proof；修复Ananta缓存范围并补三语路由/RSC测试后，重新构建、上传与验收，见[validation-notes.json](validation-notes.json)。第二候选上传前的只读身份检查也曾失败，尚未建立上传intent；固定Wrangler检查并刷新现有会话后继续同一模块，身份输出保留私有目录。推广前严格配置相等检查发现本批预期的raw-characters no-store新增规则；读取差异确认只有这一条规则及其raw_headers文本后，将门禁调整为仅允许这项与冻结源码完全相同的变化，其余配置仍严格比较，未重建候选。所有新候选检查通过后才切流。

Main sitemap保持4,418条，其中Ananta196条；未增删角色网址。正式71份raw不包括Router委派4游戏的20文件。回归当日首页、星布谷地、鸣潮莉莉、终末地版本、崩坏3及首页/星铁CMS接口；总sitemap和HI3旧路径跳转正常。

| 发布项 | 值 |
| --- | --- |
| 前版Main | `41bf43ee-6078-40ab-bb26-84957a3a482e` |
| 本批Main | `e9eb382f-015f-4130-93c2-92dcf6188996`，100% |
| 模块SHA256 | `40be0d65512e33574c9be50b5c8723f025979de7c8a37ee960c022a25af3f4f6` |
| 模块体积 | 12974576 bytes，低于64MiB |

相比第八批，本批12个既有源文件变化、2个新增，冻结源码3,574份；累计20个tracked应用文件变化、4个新增应用文件。无Git提交/推送。正式候选封存`release-private/ananta-v9-r2`，失败候选保留在`release-private/ananta-v9`，上传模块有独立proof，推广不重建。

下一批盘点见[next-batch-inventory.json](next-batch-inventory.json)。优先核对其余7个人物的身份与当前展示是否对应，再推进14武器、20材料及映射。尚有41条实体未逐项核验；已审3人物的完整技能/成长/获取/配装、相关工具与旧图片对应仍待证据。不把19攻略、独立榜和3人物介绍的更新称为全站认证。CMS发布和网站交付分别回退，回退前核对后续修改，避免整库覆盖。

接续：[逐篇队列](/Users/robert/Documents/gachia/reports/ananta-audit-2026-11-30/guide-queue.md)、[初轮报告](/Users/robert/Documents/gachia/reports/ananta-audit-2026-11-30/README.md)、[操作手册](/Users/robert/Documents/gachia/docs/ananta-payload-updates.md)。
