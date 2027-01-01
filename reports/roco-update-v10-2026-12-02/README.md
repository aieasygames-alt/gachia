# 洛克王国国际服第十批：Meevy、Dimo社区玩法参考

2026-12-02，Asia/Shanghai。本批通过Payload新增两条社区参考记录，完成草稿隔离、正式发布/回读、四成员快照导出、候选与正式验收、同UUID切流和最终对账。[发布回执](release.json)为passed。

| Payload ID | 对象 | 本批内容 | 线上页面 |
| --- | --- | --- | --- |
| 2992 | Meevy / 喵喵 | 氧循环、6个关键技能、16/32级进化、两种首领化道具、果实获取记载、续航培养分析 | [Meevy](https://gachia.com/zh/roco/characters/meevy) |
| 2993 | Dimo / 迪莫 | 最好的伙伴、7个关键技能、四种首领化分支与道具、剧情获取来源限制、多系打击与物魔分析 | [Dimo](https://gachia.com/zh/roco/characters/dimo) |

## 原始资料与版本决定

旧BiliWiki rocom/喵喵与迪莫仍标S3（2026/08/18），但有新版通知。本批沿链接核对新版[nrc/喵喵 revision7721](https://wiki.biligame.com/nrc/喵喵?oldid=7721)、[nrc/迪莫 revision8186](https://wiki.biligame.com/nrc/迪莫?oldid=8186)，保存完整HTML、正文与hash。新版喵喵历史已列S5新增技能书，迪莫列S4超导调整，因此不把旧S3页冒充最新数据。

公开版本为“CN BiliWiki · 2026-12-02 snapshot”，日期是取证日期，并非客户端版号；内容保持**国服社区参考**范围，尚未与国际服测试逐项交叉核实。中文技能名据原始数据，英文术语据[社区Meevy图鉴](https://rocokingdomworld.org/pokedex/miaomiao/)与[Dimo图鉴](https://rocokingdomworld.org/pokedex/dimo/)，日文效果为编辑翻译。只用少量数据事实与自行撰写概述，不转载第三方文章、图片或背景文案。[来源证据](source-evidence.json)、[审核决定](review-decision.md)。

喵喵阳光/月光罐头、迪莫至尊光戒及原初之草/火/水，均来自新版进化栏。这里只确认道具名称；国际服道具来源与完整使用前提仍未核。新版喵喵果实的第一章必修课程奖励与英文库“初始选择”分别归属，不合成为当前国际服领取步骤。迪莫仅有剧情获取概述，亲密度与奖牌课题不当作完整领取/首领化条件。

[社区Tier List](https://rocokingdomworld.org/tier-list)按基础能力合计自动分档，Meevy370为D、Dimo582为A，混列进化阶段；公开解释其局限，未把它包装成国际服PvP实战名次。编辑培养分析明确普通系抓挠不触发草技特性，以及迪莫物理招式不享受魔攻强化。13招是关键技能候选，不是完整技能池或同一套同时携带配招。

## Payload维护

CMS新增2992/2993，家族`inline-rocoCommunityProfiles`，导入身份模板`packages/data/games/roco/community-v10.ts`不可变。原2990/2991内容逐字段保持。CMS应用、schema和数据库表未改，官网四条基础资料未改。

在Payload编辑现有JSON叶子并正式发布，然后从唯一构建源导出全部四成员：

```sh
pnpm --filter @gachia/data exec tsx ../../scripts/export-roco-community.mts --ids 2990,2991,2992,2993 --checked-at 2026-12-02
```

后续填写实际复核日。导出器检查精确game/kind/sourcePath/locator、正式状态、四成员上限、来源配对、scope、三语、日期、数值与二次回读漂移，原子写`packages/data/cms/roco-community.snapshot.json`。快照SHA256：`e5e22d29fbc06b0a8243a3688fa578e958ed40bdd774b1ba330be8ffb63dad6c`。网页仅消费正式快照；导出不写CMS、不自动上线，仍需构建、候选验收和网站推广。

CMS共2,993条，其他2,991条双视图与17Games保持。冷备份`20261202T083906Z-428f4d`已实际隔离恢复。[CMS验收](cms-acceptance.json)、[最终回读](cms-final-readback.json)、[备份](backup-local.log)、[恢复](restore-check.log)。凭据、全库快照和一次性intent均在私有Application Support目录。

## 发布与验证

唯一构建源`/Volumes/Work/Projects/gachia-discovery-homepage-20261130`。以第九批3,614文件逐一对账为基线，本批修改5个既有文件、新增2文件，冻结3,616文件。91对raw逐字节保持，30篇攻略、四官方基础资料、事件、旧身份/图片和国服页面保持。详情noindex、自canonical、无hreflang、no-store及目录/sitemap既有规则保持。[数据保全](data-preservation.json)、[源清单](source-files.json)。

Main由`e8e5675c-46cf-450d-873a-5e30f8a229b9`切至已验收同UUID`34a61c6e-c6a1-449a-b4fb-7ea8de6bced9`，模块SHA256`9c41a94db1f022ca92b5e2aa3091cd030f6b9fea68fce40fcd238c8a03d88542`，13,333,183字节，封存`release-private/roco-v10`。上版全部2,044个static保留，补拷1,919个，碰撞hash一致。其他七服务、bindings/runtime/assets规则保持，未执行生产回滚。[制品](main-prepared.json)、[上传](main-upload.json)、[静态检查](old-static-public-check.json)、[最终部署对账](control-plane-final.json)。

| 验证 | 结果 | 证据 |
| --- | --- | --- |
| 相关测试 | web54 + data67 = 121通过；类型、release-ready、OpenNext构建通过 | tests-recheck.log、data-tests.log、typecheck-final.log、release-ready.log、build.log |
| 测试范围 | 未重跑无关全套；前批已记录的全web/全data失败仍为独立待办，不宣称全库绿 | 第六/七批原报告 |
| 候选HTTP | 241页面/RSC/prefetch/控制请求 + 91raw通过；首次raw读取TLS中断，增加有限只读重试后整轮通过 | candidate-check.json、candidate-check-first-network-error.log |
| 候选浏览器 | 两详情三语6状态、6次header切换，中文技能表截图检查，最终error/warn为空 | candidate-browser.json |
| 正式HTTP | 同241请求及91raw通过，按实际owner验证其他游戏数据、国服与历史入口 | production-check.json |
| 正式浏览器 | 两详情三语6状态、6次切换，确认13技能行、scope、版本及来源 | production-browser.json |
| 最终对账 | CMS双视图/17Games、8服务资源、3,616冻结文件一致；历史script公网hash3/3通过 | cms-final-readback.json、control-plane-final.json、old-static-public-check.json |

## 下批接续

已发现新版nrc承载后续赛季数据，下一批优先复核Sparka、Cerulla的新版资料并补具体首领化/获取条件（每批1—2只）。随后可继续Vargyr、Duckiji独立基础资料与机制。国际服实战榜继续寻找注明测试版本、玩法与配队条件的作者评价；可署名采用第三方观点，不能用自动种族值榜替代实战评价。

以本批2,993条CMS、Main UUID及3,616文件作为新基线。不要重跑本批一次性导入/发布/上传/推广脚本；原`/Users/robert/Documents/gachia`仅同步维护文档和报告索引，不能用其旧源码构建覆盖线上。
