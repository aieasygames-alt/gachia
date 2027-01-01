# 洛克王国国际服第十三批：Vargyr与Duckiji蓬松形态机制参考

2026-12-02，Asia/Shanghai。已完成Payload新增、正式回读、六成员快照导出、构建、候选验收、同UUID切流和公网复验。[最终回执](release.json)为passed。

| Payload | 精灵与形态 | 本批内容 | 线上地址 |
| --- | --- | --- | --- |
| 2998 | Vargyr / 恶魔狼 | 悲悯、8招、获取记载、信物首领化、培养与分档方法 | [Vargyr](https://gachia.com/zh/roco/characters/vargyr) |
| 2999 | Duckiji / 鸭吉吉（蓬松的样子） | 挺起胸脯、8招、获取记载、金色传说首领化、培养与形态说明 | [Duckiji](https://gachia.com/zh/roco/characters/duckiji) |

## 资料与编辑决定

[来源HTML、headers与hash](third-party-source-evidence.json)、[身份与技能交叉核对](identity-and-skill-evidence.json)、[编辑决定](review-decision.md)、[接续计划](content-refresh-plan.md)。国际服官网英日页面、cms-service与两语各10条新闻和第十二批hash相同，[比对结果](source-comparison.json)。没有取得新正式发售日期。

Vargyr由国服Wiki直接English Vargyr及社区英日中名、同体型简介交叉确认。采用当前国服Wiki的撕咬20、趁火打劫40与特性、道具首领化记录，发现英文Obtain与其进化链矛盾后采用有明确道具的国服记录。培养解释收尾定位、吸血、应对条件与击败后才累计连击；没有将主动牺牲队友当通用最优策略。

Duckiji默认社区yajiji页实际是“燃了鸭”，其体型与官网不同，本批没有使用它。蓬松形态0.65–0.94m/14.6–17.6kg与简介对应官网；用nrc蓬松页面和社区同形态资料。英文该页的进化图仍串燃了鸭，故首领化采用国服明确记录，其他形态切换条件待核。1能耗状态/防御技不当成伤害技，见招拆招的上一回合状态技条件与防御类别区分，不推断能耗变化后的特性重算。

两只各8招，是节选，不是完整技能表。中英日都注明CN参考、2026-12-02为取证日而非客户端版号；国际服当前机制、道具完整前提、活动入口、概率与坐标没有实测确认。来源修订号7942/8476不冻结Wiki嵌入模板，已归档完整当前抓取；页面同时提供当前资料入口和修订页入口。仅引用事实/数值和少量术语，培养为编辑原创，无新图像转载。

Vargyr548→B（490–549）、Duckiji蓬松471→C（430–489）是第三方按种族值总和自动分类，忽略特性、能量、配招和胜率，不当国际服PvP排名。没有客户端、账号、奖励实测或GSC/流量数据。

## Payload独立更新

通过既有已安装统一导入器导入新不可变来源`packages/data/games/roco/community-v13.ts`的两条`inline-rocoCommunityProfiles`。先held草稿、检查未发布隔离，再published/hold=false并正式回读。CMS代码、schema、hooks、数据库表结构未改。[CMS验收](cms-acceptance.json)、[最终对账](cms-final-readback.json)。全库现2,999条，原2,997条双视图与17Games完整保留；roco当前54条，包括8条社区历史记录，网页只选择其中6条。

冷备份`20261202T100029Z-a1be0f`已实际隔离PostgreSQL恢复并核对媒体，[备份](backup-local.log)、[恢复](restore-check.log)。凭据、全库快照、settings和一次性intent只留私有Application Support目录。

网页只消费`packages/data/cms/roco-community.snapshot.json`正式快照，当前选择2992 Meevy、2993 Dimo、2994 Sparka、2995 Cerulla、2998 Vargyr、2999 Duckiji。旧2990/2991完整保留但不选入。快照SHA256 `d40071bbcb3f5265cc5c13923b76c4667c3b1f69cbf8df80209f97f2a208c2fe`。日常编辑Payload上述六条记录的可编辑叶子并发布，再从唯一构建源导出：

```sh
pnpm --filter @gachia/data exec tsx ../../scripts/export-roco-community.mts --ids 2992,2993,2994,2995,2998,2999 --checked-at 2026-12-02
```

后续用实际复核日期。导出器固定每只来源/locator/sourcePath，检查game10、kind、published/hold=false、三语字段与技能合同，二次回读后原子写入。导出不写CMS、不自动上线；仍需构建候选验收与同UUID切流。改变保护来源须新建受控来源身份，不能修改旧模板重导。

## 构建、发布与保全

唯一构建源`/Volumes/Work/Projects/gachia-discovery-homepage-20261130`。逐一核对第十二批3,620文件基线，改8个既有文件、新增来源模板与review-decision两个文件，冻结3,622文件。[数据保全](data-preservation.json)、[冻结清单](source-files.json)。原六条官网基础资料、四只已有社区内容、全部30攻略、91对raw、国际服事件、旧身份与图片均保持，国服6个三语目录/事件控制正文比对保持。详情继续noindex、自canonical、无HTML/HTTP hreflang、no-store，目录与sitemap政策保持。

Main `7f3fae9d-13bb-4a82-b4b5-9f19b7a5867b` → `1c2f52c9-d9f3-442f-8a05-6d6a1e346d82`，模块SHA256 `923844f23ef069f5f3d149cfdf406860ab828cdfadc63910c5438c7848ff516b`，13,370,107字节，封存`release-private/roco-v13`。上传不切流，经候选验收后同UUID100%切流。bindings/runtime/assets规则和其他七服务保持；未生产回滚。[制品](main-prepared.json)、[上传身份](main-upload.json)、[运行保全](runtime-preservation.json)、[最终控制面](control-plane-final.json)。

上一版全部2,050个static保留，补拷1,925个，碰撞hash一致；三条历史实际script公网hash通过。[静态兼容](old-static-public-check.json)。

| 验证 | 结果 |
| --- | --- |
| 相关回归 | web57 + data43 = 100通过；类型、raw release-ready、OpenNext构建通过 |
| 范围 | 未重跑无关全套；历史全web/data独立失败仍为待办，不宣称全库绿 |
| 候选HTTP | 259页面/RSC/prefetch/控制请求 + 91raw通过，含六成员社区正文检查 |
| 候选浏览器 | 新两只三语6状态、6次header切换；目录6卡/4历史入口与两详情客户端入口；两张中文完整页视觉检查 |
| 正式HTTP | 同259请求 + 91raw通过；Main/原神/异环按实际owner比对 |
| 正式浏览器 | 新两只三语6状态、6次header切换、每页8招和对应来源通过 |
| 最终对账 | CMS2,999条双视图、17Games、8服务资源与3,622源文件通过 |

## 下批接续

官网六只现在都具有单独标注范围的技能、进化、获取和培养参考。下一批优先把六只的前期培养与进化条件整理成便于比较的导航，或用新公告/有版本客户端证据补国际服获取条件。第三方资料仍可继续采用，但每项要有形态/版本/作者或方法范围，不能从自动能力榜推出PvP胜率。

下批基线为CMS2,999、Main `1c2f52c9-d9f3-442f-8a05-6d6a1e346d82`、3,622文件。勿重跑本批一次性导入、发布、上传和推广脚本。原`/Users/robert/Documents/gachia`仅同步维护文档与报告索引，不从旧代码构建覆盖线上。
