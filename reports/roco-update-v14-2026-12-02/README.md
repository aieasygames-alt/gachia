# 洛克王国国际服第十四批：六只精灵进化与培养对照导航

2026-12-02，Asia/Shanghai。本批更新既有Payload 1523 `jinies-guide`，没有新增CMS记录。已完成Payload发布、候选验收、同UUID切流和公网复验，[最终回执](release.json)为passed。

线上：[中文](https://gachia.com/zh/roco/guides/jinies-guide)、[English](https://gachia.com/en/roco/guides/jinies-guide)、[日本語](https://gachia.com/ja/roco/guides/jinies-guide)。读者可以先比较六只，再进入各自详情查技能、等级、能耗、条件与原始来源。

## 内容与来源范围

三语各有三张六行表：官网英日身份/属性/详情入口、普通等级进化与独立道具首领化、培养方向与触发限制。覆盖Sparka、Cerulla、Meevy、Dimo、Vargyr和Duckiji蓬松形态，附六个当前语言详情入口、六个BiliWiki机制来源、获取记录摘要与FAQ。[提案](proposal.json)、[编辑决定](review-decision.md)、[本批计划](content-refresh-plan.md)。

Sparka与Cerulla采用16/36级进化，Meevy采用16/32级进化；首领道具独立列出，不推断使用阶段或国际服完整前提。Dimo需造成克制伤害才触发特性，物理招式不享受魔攻强化；Duckiji仅蓬松形态，状态技与防御类别分开。培养表根据已发布机制作编辑分析，六只资料不是全图鉴，也不是一套同时携带的技能或国际服实战排名。

本批汇总前批六只已取证的社区资料，没有新增客户端实测。第三方原文、身份交叉核对、完整抓取与hash见[第十三批来源证据](../roco-update-v13-2026-12-02/identity-and-skill-evidence.json)。Wiki修订号不冻结嵌入模板，取证日不是客户端版号。国际服官网英日HTML、cms-service及两语各10条新闻重新获取后与第十三批相同，[来源留存](source-evidence.json)、[比对](source-comparison.json)；没有取得新正式发售日期。没有新账号、客户端、领取、概率或PvP胜率验证。

候选验收发现旧通用提示“按官方来源更新”不足以描述混合来源，故只对roco `jinies-guide`增加三语“官网身份与国服社区参考”提示，并补回归检查。其他使用通用提示的页面合同保持。首次候选`fe25b50c-f97f-46d8-b8c8-4e5a8e0207bc`没有切流，旧制品和未通过检查归档于[修正前记录](pre-attribution-fix/)。最终重新构建、上传和验收的是下文`0e842cfd`版本。

## Payload单条更新与后续维护

1523按held草稿保存、确认正式视图隔离、正式发布、回读、仅替换选中对象的流程完成。三语title/summary/body/FAQ等只改现有可编辑叶子，字段类型、所有数组长度、原始updatedAt、contentReview和sourceRecord等受保护身份均保留。[CMS验收](cms-acceptance.json)、[最终回读](cms-final-readback.json)、[数据保全](data-preservation.json)。CMS仍2,999条、17Games、roco54条；其余2,998条双视图保持。

冷备份`20261202T121857Z-3c2808`已实际隔离恢复并核对媒体：[备份](backup-local.log)、[恢复检查](restore-check.log)。凭据、全库快照、settings与一次性intent仅留私有Application Support目录。

两份`roco/raw-guides.json`只替换正式回读的`jinies-guide`；字节SHA256 `017ee066a9919ed67c8c597bc0f4daaf11b38517633f381ead33fb6ffddf3bfa`。其余29篇攻略和90对raw保持。raw语义ledger追加本批决定，active为`4f0239f545ca9c44a088ec108c7797f16247c64661aa8c20baec27032c07ac51`，previousActive为`b86f5ac45ad118fc2c2257a7d1e7b387761e09326d426dccc55fc2510d26dd7a`；历史证据与校验器未改。

以后维护本指南时，编辑Payload 1523现有JSON叶子并发布，再从正式视图回读，校验身份/状态/形状并限定替换两个raw镜像中的这一对象；必要时更新ledger及首页/版本投影。Payload Publish不会自动刷新网站，仍需构建、候选验收、同UUID切流和公网复查。不要重跑本批`publish-cms.py`、上传或推广脚本作为下次更新。

六只官网与社区快照本批未改。社区仍选2992、2993、2994、2995、2998、2999，SHA256 `d40071bbcb3f5265cc5c13923b76c4667c3b1f69cbf8df80209f97f2a208c2fe`。后续维护各详情仍使用对应现有Payload记录及专用正式快照导出器。

## 构建和验收证据

唯一构建源`/Volumes/Work/Projects/gachia-discovery-homepage-20261130`。从第十三批3,622文件核对起步，本批改9个既有文件，新增review-decision，冻结3,623文件：[冻结源清单](source-files.json)。官网/社区六成员、事件、旧身份/图片、国服页面保持。指南继续noindex、自canonical、无HTML/HTTP hreflang、no-store，目录/sitemap政策保持。

Main `1c2f52c9-d9f3-442f-8a05-6d6a1e346d82` → `0e842cfd-2163-4dd5-9804-c481539b2c00`。最终制品`release-private/roco-v14-reviewed`，模块13,378,541字节，SHA256 `67f1a59c185496984fe5dc0c34ec8ca12570743725be86f9d81f98cd4d1b4a97`。[制品](main-prepared.json)、[候选身份](main-upload.json)、[运行保全](runtime-preservation.json)、[最终控制面](control-plane-final.json)。旧OAuth令牌在preflight返回401后，通过既有Wrangler会话刷新并重取基线，没有扩大权限。

前版全部2,052个static保留，补拷1,927个，碰撞hash一致；[历史实际script公网检查](old-static-public-check.json)3/3。未执行生产回滚。

| 检查 | 证据与结果 |
| --- | --- |
| 相关回归 | web60 + data68 = 128通过；包括三语来源提示与raw publication合同 |
| 工程检查 | 类型、raw release-ready、OpenNext最终构建通过 |
| 范围 | 未重跑无关全套；历史其他游戏断言/缺失报告失败仍为独立待办，不宣称全库绿 |
| 候选HTTP | [259项HTML/RSC/prefetch/控制请求与91raw](candidate-check.json) |
| 候选浏览器 | [三语3页面/3次header切换/FAQ及6个详情跳转](candidate-browser.json)；中文完整页截图已目视检查，3张表各6行 |
| 正式HTTP | [同259请求与91raw](production-check.json)；按Main/原神/异环实际owner比对 |
| 正式浏览器 | [三语3页面/3次header切换](production-browser.json)，3张六行表、各语言6个详情href、来源提示和FAQ展开 |
| 最终对账 | [CMS双视图与17Games](cms-final-readback.json)、[8服务与3,623源文件](control-plane-final.json) |

Markdown详情链接沿用渲染器的新标签方式；候选检查实际点击并检查各新标签，确认4/4/6/7/8/8行关键技能与社区来源区。初次按同标签等待超时后，观察到target=_blank并按实际行为完成验收，没有将超时记录作成功。

## 接续

下一批可选1–2只补“技能如何选择”的具体示例，按等级、能量、物理/魔法与触发条件解释取舍，明确为国服机制下的编辑分析。第三方国际服实战评价可采用，但必须有作者、日期、玩法和适用版本，不能把自动种族值分档转写为国际服PvP名次。

下批基线：CMS2,999、Main `0e842cfd-2163-4dd5-9804-c481539b2c00`、3,623冻结文件。原`/Users/robert/Documents/gachia`只同步维护文档与报告索引，不从其旧代码构建覆盖线上。[文档交接核对](handoff-check.json)。
