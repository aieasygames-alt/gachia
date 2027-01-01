# 洛克王国国际服首批：测试、报名、平台内容更新

2026-12-01，Asia/Shanghai。三篇既有攻略经真实Payload草稿、批准、正式回读和限定导出后，已随Main同一候选UUID上线；中英日同步。完整状态以[release.json](release.json)、[公网验收](production-check.json)、[CMS最终回读](cms-final-readback.json)和[最终控制面](control-plane-final.json)为准。

| CMS ID | 原有slug / 正式链接 | 新增可用信息 |
| --- | --- | --- |
| 1519 | [cbt-registration-guide](https://gachia.com/zh/roco/guides/cbt-registration-guide) | 测试已结束、预约与资格区别、历史查询日期差异和后续通知 |
| 1522 | [platforms-and-download-guide](https://gachia.com/zh/roco/guides/platforms-and-download-guide) | 正确Steam App4821880、PS/Xbox入口；历史测试客户端和正式下载状态分开 |
| 1528 | [roco-kingdom-release-date-guide](https://gachia.com/zh/roco/guides/roco-kingdom-release-date-guide) | 10/27开始、11/16结束及中日时区；正式发售待定、删档与历史奖励条件 |

官网正式结束公告确认测试于2026-11-16 02:30 UTC（北京10:30/东京11:30）结束。12/1的Steam为Coming soon、PS发售日期待定。商店页面存在不等于已能游玩；测试PC/mobile进度互通不作为正式版全平台继承承诺。具体事实与来源见[全量审计](../roco-audit-2026-12-01/README.md)。

## CMS与来源保全

- 使用常驻`127.0.0.1:3100`的Payload，game=10，只改1519/1522/1528。冷备份`20261201T142427Z-9c1055`及实际隔离恢复通过。
- 分别保存草稿与核对正式视图隔离，再批准published/hold=false并回读正式对象。没有SQL改表、重装CMS或全库重新导入。
- 其余2,981条内容、17Games在两个视图逐项不变。保留身份/凭证、原始updatedAt、完整contentReview、字段集合/类型及数组长度。
- 首个尝试触及受保护contentReview被400拒绝；随后全库回读确认无写入，失败intent留存，使用修订提案完成发布。详情见[cms-reconciliation.json](cms-reconciliation.json)、[cms-acceptance.json](cms-acceptance.json)。
- 官方英日新闻源、完整正文与商店响应留存，并有[source-evidence.json](source-evidence.json)哈希。未登录申请、运行客户端或验证全地区，Epic直读403范围如实标注。
- 私有CMS快照/账号/token/锁/备份不在本报告目录，存放于本机Application Support/GachiaCMS下；公开报告只存必要状态与哈希。

## 网站交付范围

三篇title/summary/body/FAQ/quickFacts/SERP字段三语更新；原slug、分类与原始日期保持。两个raw-guides镜像仅替换正式回读的三对象。其他27篇、角色与90份其他raw字节保持，91对镜像一致，详见[data-preservation.json](data-preservation.json)。

同步首页/下载审核入口、攻略目录摘要和版本页的测试/平台结论。`roco-source-updates.ts`只列这三篇的来源核对日，不让全游戏自动变成已认证。三篇、首页与下载继续noindex/self-canonical，HTML及HTTP Link都不发布hreflang；version/guides保持既有索引规则。角色、工具、奖励总览及其他27篇未获得本批事实批准。

本批7类路径三语的HTML/RSC/prefetch及raw-guides使用no-store。没有重建国际服强度榜、武器/地图/克制/商人/蛋工具，没有修改国服、Router或其他游戏Worker。构建Main不等于游戏内容编辑失去隔离。

## 构建、候选与正式版本

- 来源：`/Volumes/Work/Projects/gachia-discovery-homepage-20261130`，以上一无限大第22批正式Main为基线；原旧checkout未用于构建。
- 起点3,578冻结文件全部匹配；本批20个既有文件变化，新增一份reader源文件、复核决策及四份原始历史测试fixture，冻结3,584文件。新维护说明和报告不作为运行时代码。
- [source-before.json](source-before.json) / [source-files.json](source-files.json)保存完整文件hash；旧fixture恢复有[来源记录](restored-test-evidence.json)，未改历史事实证据。
- 相关测试：web53 + data46 =99项通过；额外重跑middleware5项通过，未重复计入99。TypeScript通过，OpenNext构建成功，raw release-ready 91/91通过。技术通过不表示所有游戏事实批准。
- 初始候选`ff6c8d94-07e0-4656-ac94-b1daf28e5ca0`仅上传，发现HTTP语言头问题后修订，未切流。其封存包与initial回执保留。
- 正式候选/上线UUID：`364981e6-03a2-44d5-aa1c-34d27743abb3`，模块SHA256 `f63e37791703003f14355b34fa4f4815dcc8b8b1ba9943b7986a43b3fa72651c`，13,222,368字节；封存目录`release-private/roco-v1-r2`。
- 正式基线UUID：`8d493442-6bef-48c4-9ef9-0bd8e60ab641`。上传不切流，候选验收通过后将同UUID100%推广，没有重构建后再部署另一制品。
- 旧static共2,024文件全保留（补入1,900，重叠哈希相同），公网抽查旧日期文章三条真实script引用通过。
- bindings及既有runtime/asset规则保持，仅新增本批raw-guides的no-store。其他七服务部署保持；详见[runtime-preservation.json](runtime-preservation.json)、[cloud-before.json](cloud-before.json)、[cloud-after.json](cloud-after.json)。

## 验收证据

| 检查 | 实际范围 | 证据 |
| --- | --- | --- |
| 候选网络 | 三语home/version/download/guides/三篇共63次HTML/RSC/prefetch；19项其他游戏/国服/边界/sitemap对照；91份Main原始镜像 | [candidate-check.json](candidate-check.json) |
| 候选浏览器 | 5个渲染页面、4次实际目录/语言导航、1次FAQ展开；控制台无error/warn | [candidate-browser.json](candidate-browser.json) |
| 公网网络 | 相同82项页面/请求检查；71份Main JSON、19份独立owner JSON和1个源文件不公开404边界 | [production-check.json](production-check.json) |
| 公网浏览器 | 中文报名文章新正文、12/1来源日期及实际FAQ展开 | [production-browser.json](production-browser.json) |
| 其他owner数据 | 原神8、异环11份JSON对照发布前已存在的精确owner UUID；异环raw-image-sources依合同404 | production-check中的expectedOwner/expectedVersion/expectedURL |
| 静态兼容 | 前一正式制品的全部2,024 static本地保留/哈希，公网3条真实脚本抽查 | [main-prepared.json](main-prepared.json)、[old-static-public-check.json](old-static-public-check.json) |
| CMS最终 | 三记录仍published，双视图与批准后快照相同；其他2,981条、17Games不变 | [cms-final-readback.json](cms-final-readback.json) |
| 最终云/源 | 8服务精确部署与接受版本一致，7个非Main服务保持；3,584冻结源文件无漂移 | [control-plane-final.json](control-plane-final.json) |

预取有时仅返回Next路由shell，不要求其包含文章正文；HTML和普通RSC仍严格校验新标题/摘要。Router对原神/异环有独立数据路由，因此公网对照真实owner，不把Main旧副本当公开权威。异环sourceOnlyFiles不因Main里存在文件就应公开。相关验收修订、首轮边缘传播观察和保留日志见[revision-history.md](revision-history.md)。

本次未做所有页面视觉/移动端测试、客户端玩法/数值实测、所有地区下载、生产回滚或全游戏索引恢复。CMS备份恢复验证和生产Worker回滚是两种不同动作。

## 接下来按小批继续

第二批建议CMS1521游戏介绍、1526预约/测试奖励、1530跨平台；第三批1527商业模式、1525联机社交、1523精灵总览。活动日历另立受控页面批次，先归档结束测试、标清国际服与时区，再考虑新活动。精灵身份每批1–2只核对，不复制国服星级/倍率/排名。

全部30篇的明确处理动作见[guide-queue.md](../roco-audit-2026-12-01/guide-queue.md)，日常接续、CMS与网站的两段发布链及恢复说明见[维护手册](../../docs/roco-payload-updates.md)。本目录写入/上传/推广脚本含一次性intent和固定基线，不可作为可重复日常命令重跑。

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


2026-12-02第五批接续：1529与SV本篇比较中英日上线，累计13篇来源更新、17篇设想归档。当前Main `6ef68d2e-68e4-4090-ae24-dd5f173f6e96`，下批优先活动日历Payload合同。[第五批基线与证据](/Volumes/Work/Projects/gachia-discovery-homepage-20261130/reports/roco-update-v5-2026-12-02/README.md)。旧一次性脚本不可重跑作为新批次。
