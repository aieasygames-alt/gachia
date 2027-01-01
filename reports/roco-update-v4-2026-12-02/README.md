# 洛克王国国际服第四批：地区资料边界、新手准备与战斗概念

2026-12-02，Asia/Shanghai。三篇既有攻略中英日已通过Payload逐条held草稿、发布、正式回读与限定导出。网站以同一验收候选UUID发布，最终状态见[发布回执](release.json)、[公网检查](production-check.json)、[CMS最终回读](cms-final-readback.json)及[控制面与源文件核对](control-plane-final.json)。累计12篇来源更新，首批3篇12月1日、后9篇12月2日。

| CMS记录 | 文章 | 本批具体收益 |
| --- | --- | --- |
| 1518 | [国服与国际服怎么区分？官网、账号、语言与版本资料](https://gachia.com/zh/roco/guides/global-cn-content-roadmap) | 两官网与国际测试条件对照表，区分账号、语言、平台、进度与机制；国服赛季不当国际服排期 |
| 1520 | [国际服新手先做什么？开服前准备与初始精灵选择边界](https://gachia.com/zh/roco/guides/starter-guide) | 四步资料准备，区分官网展示、测试季票选择和正式初始名单；整理原账号与测试进度/奖励边界 |
| 1524 | [国际服战斗怎么玩？回合制PvP、属性相性与组队概念](https://gachia.com/zh/roco/guides/battle-system-guide) | 明确官方策略回合制PvP及相性/编成/战术描述，概念表列出已知和仍需规则的部分 |

## 来源与编辑判断

重新取得英日官网首页、服务脚本及英日生产新闻各10篇，正文与上一批一致，未见新增正式发售日期。另取[国服官网](https://rocom.qq.com/)核域名、标题和「圣龙宝藏」赛季文案，国际官网亦直链该域名；未认证国服全赛季、个人账号、隐藏成功弹窗或领取状态。[来源索引与SHA256](source-evidence.json)、[原件](sources/)、[复核决策](review-decision.md)、[编辑诊断与修订计划](content-refresh-plan.md)。快速质量分为编辑估计，未取得GSC/流量/排名数据，不推算排名收益。

FAQ只对该轮国际测试确认获选Level Infinite账号、英日语言、PC/mobile及进度共享，不外推正式版语言、主机测试、两地区账号迁移或购买迁移。Season Roco Pass选择不可变不能代替正式初始精灵选择规则，六官网展示也不等于初始六选一。英文明确strategic turn-based PvP，日文强调相性/编成/战术，不能由此补行动顺序、技能、队伍人数、倍率、伤害或最优配队，也不推广为全部PvE/未来模式。测试11月16日已结束，30天后删除为计划，不声称12月2日删库完成。未运行客户端、登录、领取、支付或跨区账号测试。

## CMS及数据保全

- 常驻本机Payload `127.0.0.1:3100`，国际服game=10，选中1518/1520/1524；未新增媒体、身份、表或类型。
- 冷备份`20261202T041533Z-73e5f1`及实际隔离数据库恢复/媒体提取通过，见[备份日志](backup-local.log)、[恢复验证](restore-check.log)。
- 逐条held草稿保存并核对正式视图隔离后published/hold=false，正式回读与提案一致。最终全库2,984条双视图、17Games对账，其他2,981条不变。[CMS验收](cms-acceptance.json)、[最终回读](cms-final-readback.json)。
- 保持原身份、来源、updatedAt、完整contentReview以及字段集合、类型、数组长度。needs_verification/withdrawn_not_verified不因发布变成全面机制批准。
- 两侧roco/raw-guides仅替换三个正式回读对象；其余27篇含前9篇保持，90份其他raw逐字节保持，91对镜像一致；国服、角色及其他游戏原始数据不改。[数据保全](data-preservation.json)。私有快照/凭据留在本机Application Support。

## 网站与发布

首页、版本和攻略目录增加三个入口，reader显式名单累计12篇并逐篇保留核对日；本批3篇no-store，下载页仍12月1日。详情继续noindex、自canonical，无HTML link/HTTP Link hreflang，语言切换链接保留；version/guides的既有索引合同不变。剩1篇对比核验清单1529及17篇历史设想归档，角色与完整数值工具仍需独立资料。

- 构建源`/Volumes/Work/Projects/gachia-discovery-homepage-20261130`。先验证上批3,586文件全部匹配，本批10既有文件变化、新增1份复核决策，最终冻结3,587文件无漂移。原目录旧代码没有用于覆盖线上。
- web54 + data46 = 100项测试通过，TypeScript、raw release-ready与OpenNext构建通过；构建仅有既有auth-dialog effect cleanup警告。
- Main原基线`25cb0e2b-f6bc-4e9a-aba7-09816096532c`；本批候选/正式UUID`5adbcacd-ee97-45e6-a19a-8df570f8d5ff`。
- 模块SHA256 `fee9195a58e253cc1f16ad415654779db79bb6d5e12e2de511cf13218e4d2b74`，13,236,277字节，封存`release-private/roco-v4`。
- 候选上传不切流，完成验收后同UUID100%推广；bindings/runtime/asset规则与基线完全相同，Router及其他七服务不变。
- 上批2,031个static文件全部保留，补入1,906个，碰撞hash相同；历史文章三条实际script公网hash抽查通过。

## 验收范围

| 项目 | 实际覆盖 | 证据 |
| --- | --- | --- |
| 候选HTTP | 16路径×三语×HTML/RSC/prefetch=144，另19项其他游戏/国服/边界/sitemap，共163；91份Main raw | [candidate-check.json](candidate-check.json) |
| 候选浏览器 | 首页、地区对照、新手、战斗中文及战斗英日共6页面状态；5链接转换；新手FAQ展开；两中文表格视觉检查 | [candidate-browser.json](candidate-browser.json) |
| 公网HTTP | 同163请求；91项raw包括71Main、8原神owner、11异环owner JSON及1异环source-only预期404 | [production-check.json](production-check.json) |
| 公网浏览器 | 正式中文新手文章、来源日与初始选择FAQ实际展开 | [production-browser.json](production-browser.json) |
| 静态兼容 | 2,031个本地static全保留与3条公网真实script抽查 | [main-prepared.json](main-prepared.json)、[old-static-public-check.json](old-static-public-check.json) |
| 最终CMS/云/源 | 3条published、其余2,981及17Games不变；8服务对账、7其他保持、3,587源hash匹配 | [cms-final-readback.json](cms-final-readback.json)、[control-plane-final.json](control-plane-final.json) |

Markdown正文链接沿用现有renderer的target=_blank，地区→新手→战斗在新标签成功读取；首页与语言切换同标签。预取允许合法route shell，正文严格验HTML及普通RSC。公网raw按Router实际owner比对，不覆盖独立游戏。未进行完整移动端矩阵、客户端数值、所有地区商店、生产回滚或索引恢复。

下一批优先补1529对比页的官方依据，或单独建立活动日历受控消费合同、归档结束测试；角色每批1–2只核身份，不能因本文发布恢复全数据库。接续方法见[维护手册](../../docs/roco-payload-updates.md)。本目录写入/上传/推广脚本含固定基线和一次性intent，不可重跑用于下一批。


2026-12-02第五批接续：1529与SV本篇比较中英日上线，累计13篇来源更新、17篇设想归档。当前Main `6ef68d2e-68e4-4090-ae24-dd5f173f6e96`，下批优先活动日历Payload合同。[第五批基线与证据](/Volumes/Work/Projects/gachia-discovery-homepage-20261130/reports/roco-update-v5-2026-12-02/README.md)。旧一次性脚本不可重跑作为新批次。
