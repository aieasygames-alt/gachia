# 无限大第十批：三条历史人物身份待核与旧推荐撤除

2026年11月30日22:01（Asia/Shanghai）已通过真实 Payload CMS 发布 CMS88 aileen、90 ringo、92 bansy，并上线 Main。正式版本 `e93b0e5e-d58c-4b1e-8bd7-03645f3b4981`，100%流量；上一版 `e9eb382f-015f-4130-93c2-92dcf6188996`。

本批不是新确认三个人物。六个本轮刷新官方文字来源，尚不足以把这三个旧条目与当前官方人物建立可靠对应。未将旧ID擅自改名为时夜、里希或璎珑，也未声称官方从未介绍、已删除或未来不会出现这些人物。没有客户端测试、视频逐帧核验或流量提升证据。

## 可见变更

- [人物目录](https://gachia.com/zh/ananta/characters)：3条身份与介绍已核、3条身份待核且旧推荐已撤、4条历史导航尚待逐项处理。
- [aileen](https://gachia.com/zh/ananta/characters/aileen)、[ringo](https://gachia.com/zh/ananta/characters/ringo)、[bansy](https://gachia.com/zh/ananta/characters/bansy)：保留旧姓名作为历史标签与原网址，正文说明证据边界，FAQ解释为何暂不能确认身份；撤旧星级、属性、职业、技能、评级、配装与固定队伍。
- 新状态 `identity-unconfirmed` 与身份已核的 `showcased` 区分。两类保留详情访问，旧图片不显示，通用可玩角色工具数据排除两类。`availableAtLaunch=false` 撤旧保证，`rarity=0` 仅存储占位，页面不显示零星。
- 三条待核详情全部语言 noindex/follow，保留canonical，不输出索引语言alternate。中英文正文；日文界面明确正文与FAQ英文回退。既有三条已核人物索引规则保留。
- 三新增详情的HTML/RSC/预取使用no-store。既有目录、详情与raw缓存规则保持，未修改静态_headers规则。

## CMS与数据保护

更新前联合备份及恢复检查通过。完整库存基线与写前一致，逐条经draft=true/hold=true草稿隔离、draft=false/hold=false正式发布、正式回读后才投影两份raw镜像。3条保留字段集合/类型、全部数组长度、数组成员ID、引用、原URL、source/identity/受保护media字段。未选中2,981条CMS记录与17 Games保持一致。Ananta published/hold=false累计26条，但不代表完整人物机制已获确认。

91份raw镜像相等；90份raw字节保持，仅raw-characters中的3个对象变化，另外7人物保持。19篇攻略、独立榜数据均未改变。本批10份既有应用文件变化，无新增应用文件；冻结3,574份源文件。累计20份tracked应用修改与4份新应用文件，无commit/push；旧工作区只追加文档。

## 验证与发布

TypeScript通过；5文件29项测试通过；content:release-ready 91对通过。OpenNext构建完成（既有auth-dialog effect warning保留）。候选262主检查及91raw、正式263主检查及71raw均通过，含三语HTML、RSC、预取、canonical/noindex、FAQ、旧值撤除、既有攻略、其他游戏抽查与sitemap。Main sitemap4,418 URL、Ananta196 URL保留。

候选与正式均经真实浏览器检查目录分组、待核详情FAQ、保留的已核人物与攻略内链落地。绑定与运行时含全部asset规则严格保持，其余七服务活动版本未变。上一版1,997份static文件保留，其中1,872份补入本版，相同路径hash一致；正式旧JS抽样3/3一致。

冻结模块SHA256 `29e7d878bee71027cfdb20d9498e9b3252170a0a7a2ffa9c4932ea61e433468b`，12975383 bytes。上传后核对module proof，验收同一UUID后切100%流量，没有重新构建替换。上传前首次只读身份检查因会话失效停止，未建立upload intent；刷新现有OAuth后继续。首候选`4a03b1db-d26c-4938-98bc-289faef0b00e`在浏览器发现标题重复后停止验收，未切流；封存在superseded-candidate与ananta-v10。修订标题及中文范围句后重新测试构建，以ananta-v10-r2独立封存最终候选；最终候选验收后推广同一UUID。

验收记录：[最终验收](final-acceptance.json)、[CMS](cms-acceptance.json)、[数据保护](data-preservation.json)、[候选](candidate-check.json)、[正式](production-check.json)、[官方来源](source-evidence.json)、[内容判断](content-review.json)。

## 接续

继续核对lykaia、dila、mechanika、alan四个历史人物条目，再推进14武器、20材料及1映射。3条已核人物的完整机制、获取、成长、配装与图片对应，3条本批待核人物的可靠身份对应，以及相关工具仍需明确依据。19篇攻略已完成刷新，不代表无限大全站内容均已确认。
