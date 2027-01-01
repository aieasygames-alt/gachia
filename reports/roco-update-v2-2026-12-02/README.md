# 洛克王国国际服第二批：介绍、奖励与跨平台

2026-12-02，Asia/Shanghai。三篇既有攻略的中英日内容通过Payload逐条草稿、发布、正式回读与限定导出，已随同一验收候选上线。累计完成6篇官方来源更新；首批核对日仍12月1日，本批12月2日。最终状态见[发布回执](release.json)、[公网检查](production-check.json)、[CMS最终回读](cms-final-readback.json)与[最终控制面/源文件核对](control-plane-final.json)。

| CMS记录 | 已上线文章 | 本批具体收益 |
| --- | --- | --- |
| 1521 | [Roco Kingdom是什么游戏？](https://gachia.com/zh/roco/guides/what-is-roco-kingdom) | Carosia、Jinies、策略回合制PvP与社交功能；400多种为官方宣传范围，不能当本站已核实图鉴 |
| 1526 | [预约名片、测试资格与5／10天条件](https://gachia.com/zh/roco/guides/pre-registration-rewards-faq) | 官网Drowsiquack名片与历史测试任务奖励分开；累计5/10天、原账号及正式上线后领取；现在不能补做 |
| 1530 | [联机、进度互通与账号边界](https://gachia.com/zh/roco/guides/roco-kingdom-crossplay-guide) | 跨平台联机宣传与已结束测试PC/mobile进度共享分开；未来账号绑定、地区、购买迁移不作未经证实的承诺 |

## 来源与内容边界

重新取得官网HTML、官网CMS服务脚本、生产新闻源英日各10篇正文，全部与首批官方公告一致，未见新增正式上线日期。[来源索引与SHA256](source-evidence.json)、原件[sources](sources/)、[复核决策](review-decision.md)。奖励名片来自公开按钮所关联的通用popReward说明；隐藏账号成功弹窗不是个人成功或资格证据。内置浏览器访问官网超时，未完成官网弹窗视觉验证；已留存HTTP原文与按钮处理函数。没有登录、报名、领取、运行客户端或验证全地区。

仍明确11月16日测试已结束、正式发售日期待后续公告。数据结束30天后删除是公告安排，不写成12月2日已经删库；同账号领测试奖励不表示角色、等级或背包继承。基本免费、非P2W与跨平台为官方介绍口径，不替代完整商业规则或实测。

## Payload与数据保全

- 常驻Payload `127.0.0.1:3100`，国际服game=10；只更新1521/1526/1530，无SQL改表、迁移、全库重导或新建媒体。
- 新冷备份`20261202T022810Z-ccee6a`及实际隔离数据库恢复/媒体提取通过，见[恢复回执](restore-check.log)。
- 每条先写held草稿并确认正式视图未变，再批准published/hold=false，正式回读与提案完全一致。[CMS验收](cms-acceptance.json)与最终回读覆盖全库2,984条的两个视图及17Games；其他2,981条不变。
- 身份、来源、原updatedAt、完整contentReview、字段集合/类型/数组长度均保持。原needs_verification和withdrawn_not_verified未被绕过。
- 两侧raw-guides只导出选中三条正式对象；本批其余27篇（含首批3篇）不变。90份其他raw逐字节保持，91对镜像一致，国服和所有其他游戏原始数据不变，见[data-preservation.json](data-preservation.json)。私有快照与凭据留在本机Application Support/GachiaCMS中。

## 网站交付与发布

首页、版本页和攻略目录增加本批入口及累计6篇说明。reader按文章映射来源日期：首批12月1日，本批12月2日；首页本批12月2日，下载页仍首批12月1日。新三篇补入HTML/RSC/prefetch的no-store；raw规则保持。详情仍noindex/self-canonical，不发HTML link或HTTP Link hreflang，语言切换链接保留；version/guides既有索引合同不变。7篇其余核验清单与17篇非官方归档待后续处理。

- 正式构建源：`/Volumes/Work/Projects/gachia-discovery-homepage-20261130`；首批3,584冻结文件匹配后接续。第二批13个既有文件改变，新增1份复核决策，冻结3,585文件全部无漂移。
- web54 + data46 = **100项测试通过**，TypeScript、raw release-ready和OpenNext构建通过。构建仅有既有auth-dialog effect cleanup警告。
- Main基线：`364981e6-03a2-44d5-aa1c-34d27743abb3`。本次正式UUID：`7958362d-9ef1-4af0-aa63-f9a380799b43`。
- 模块SHA256：`4c3964b64b6d40f5ce9545088b1d6ab67b453c2c5bdc3978b01e1ae002e97c60`，13,228,147字节。制品封存`release-private/roco-v2`。
- 上传不切流、候选验收后同UUID100%推广，无重新构建另一版本。bindings/runtime/asset规则与基线完全相同，Router及其他七服务部署不变。
- 上一制品2,027个static全保留（补入1,902，碰撞hash相同）；历史正式文章三条真实script公网hash抽查通过。

## 验收证据

| 检查 | 实际范围 | 证据 |
| --- | --- | --- |
| 候选HTTP | 10类路径×三语×HTML/RSC/prefetch=90，另19项其他游戏/国服/边界/sitemap，91份Main原始JSON | [candidate-check.json](candidate-check.json) |
| 候选浏览器 | 首页、介绍、奖励、跨平台中文及跨平台英日共6个页面状态；5个链接转换；奖励FAQ实际展开 | [candidate-browser.json](candidate-browser.json) |
| 公网HTTP | 相同109项；91个raw检查中71份Main、8份原神owner、11份异环owner JSON及1项异环源文件404 | [production-check.json](production-check.json) |
| 公网浏览器 | 中文奖励文章新正文、12/2日期、FAQ实际展开；无error/warn | [production-browser.json](production-browser.json) |
| 静态兼容 | 2,027文件本地全保留及3条公网script抽查 | [main-prepared.json](main-prepared.json)、[old-static-public-check.json](old-static-public-check.json) |
| CMS与最终云/源 | 3条published、2,981条不变；17Games不变；8服务版本核对及3,585源hash无漂移 | cms-final-readback.json、control-plane-final.json |

Markdown正文交叉链接沿用现有renderer的target=_blank，实际在新标签成功打开；首页入口与语言切换为同标签导航。预取可返回route shell，正文严格验HTML与普通RSC。初次验收脚本误把语言切换a标签的hrefLang也当SEO link hreflang，已改为只检查link标签；没有为此重建或重新部署应用。最后对账曾在HTTP任务结束前启动而缺回执，未触发写操作；HTTP完成后重新执行通过，原日志保留。

不声称已完成全部页面视觉/移动端、客户端玩法/数值、正式版付费和账号转移实测、生产回滚或全游戏搜索索引恢复。下一批建议1527商业模式、1525社交、1523精灵总览；仅用官方可核对事实推进，每批2–3篇。维护方法见[维护手册](../../docs/roco-payload-updates.md)，所有一次性写入/上传/推广脚本不可重复运行。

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
