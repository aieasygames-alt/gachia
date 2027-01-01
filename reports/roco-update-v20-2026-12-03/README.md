# 洛克王国国际服第二十批：技能石与血脉学习路径

2026-12-03，Asia/Shanghai。通过Payload既有2992/2993/2994/2995更新三语acquisition正文，新增20条技能石学习记载与4条血脉示例。最终网站上线状态以[发布回执](release.json)为准。

| 精灵 | 新增技能石学习条目 | 血脉示例 |
| --- | --- | --- |
| [Sparka](https://gachia.com/zh/roco/characters/sparka) | 风矢、扇风、龙卷风、乘风、诋毁 | 火焰箭：火血脉·Lv.15 |
| [Cerulla](https://gachia.com/zh/roco/characters/cerulla) | 寒风吹、冷风、速冻、冰天雪地、冰墙 | 蜡质膜：草血脉·Lv.15 |
| [Meevy](https://gachia.com/zh/roco/characters/meevy) | 毒沼、腐蚀酸液、瘴气喷射、毒孢子、腐化 | 蓄水：水血脉·Lv.15 |
| [Dimo](https://gachia.com/zh/roco/characters/dimo) | 气泡、天洪、润泽、炎打、闪燃 | 折线冲击：光血脉·Lv.15 |

每条技能石标明基础属性/类别/威力/能耗与效果、来源精灵和使用次数。保留原精灵获取说明第一段，再加范围、5条技能石和1条血脉例，共8段；renderer分段显示，首页4入口与版本变化同步。此前61条自学说明、精选表4/4/6/7行、进化/排名及元数据保持。

## 来源与内容边界

[24条技能证据](skill-evidence.json)、[8页第三方存证](third-party-source-evidence.json)、[官网与新闻复核](source-comparison.json)、[编辑决定](review-decision.md)、[内容质量复核](content-review.md)。中文详情卡是学习条件主来源，英文页面仅作技能名称与效果对照，日文为编辑翻译。血脉在英文页没有对应表，故保留中文名并翻译说明，不编造社区英文名。

技能石的“来源精灵→使用N次”按来源卡记载，不要求受学精灵先会本招，也不等同完整制作或领取步骤。材料消耗、掉落概率、地点、国际服实装未核。血脉Lv.15属于指定血脉，不是所有精灵到15自动学；血脉取得/遗传另待核。乘风速度+120为固定值；天洪减耗需应对状态，闪燃为本次4倍，腐化不推叠加上限，蓄水只影响下次技能；迅捷与印记不扩写未核规则。“永久”不解释跨局。

四只中文来源技能石14/14/18/16共62条，本批选20条，其余42条可逐批补充。英文Meevy仅17条，与中文全表差1条，本批所选五条一致，不宣称全表中英一致。四只各18条血脉来源共72，本批仅4个例，非全表覆盖。官网英日、cms-service及英日各10条新闻重新取证，比较见source-comparison.json。

## CMS与发布验收

[提案校验](proposal-validation.json)、[CMS回执](cms-acceptance.json)、[数据保持](data-preservation.json)。正式解析器与每文本2000字符上限通过。冷备份20261203T031946Z-446471并真实隔离恢复，再草稿hold隔离、正式发布、回读、六条社区快照导出。只改四条acquisition.zh/en/ja，CMS仍2999条、17Games，其他2995条双视图保持。

唯一构建源为`/Volumes/Work/Projects/gachia-discovery-homepage-20261130`，原目录只同步文档和索引。冻结3629文件，6既有源改动+1编辑决定；六官网基础资料、Vargyr/Duckiji、事件、91对raw、30攻略、旧身份/图片与国服页面保持。原版本/checkedAt/来源修订保持12月2日，学习说明及根快照核对日12月3日。

相关web12文件63项+data9文件68项共131测试、类型检查、release-ready与OpenNext构建记录在本目录。候选与正式各259项HTML/RSC/prefetch/对照+91raw，四只三语各12状态、12次实际语言切换、首页4入口分别验收，回执以对应check/browser JSON为准。候选通过后推广同一UUID，其他七服务保持；最终CMS全库、8服务、历史script和3629源对账另有回执。不将相关测试结果表述为全库测试通过。

## 后续批次

优先补剩余42条技能石学习路径，并补充血脉取得与遗传的可验证条件；单独复核雨天、印记、折射完整附加效果和叠加/结算顺序。国际服实战排名需作者、日期、版本和玩法证据。每次以最新正式CMS/Main/冻结源清单为基线重新取证，不重跑本批单次publish/upload/promote脚本。凭据、全库库存及操作intent在私有目录。未执行生产回滚。

## 最终交付回执

Payload与网站均已发布，[release.json](release.json)为passed。正式Main `24aca52c-fa65-4d37-bce4-12e010749aea`，六社区快照SHA256 `9aab6ecdf9bb8dd5b58173a5aa9e727413bf4f3d1fe69230d8c6b8881ef154fa`。模块SHA256 `48089dc18b2ec57c3019bd9f3c50638962de6b514008b29b8dcf6b67a7e3c9a0`，13,272,474字节，封存`release-private/roco-v20-reviewed`。保留上版全部2064个static，碰撞hash一致。候选与正式各259请求+91raw、四只三语各12状态/12次实际语言切换及首页4入口通过；候选四张中文整页截图已目视，分段正常，无横向溢出。CMS2999条、17Games，其他2995条双视图保持。历史script公网3/3、8服务控制面和3629冻结源对账通过。上传前检查既有Wrangler会话并核Main基线，唯一一次上传和同UUID推广成功，无重试上传或生产回滚。
