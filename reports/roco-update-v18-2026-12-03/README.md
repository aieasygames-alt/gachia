# 洛克王国国际服第十八批：一次补充20个自学技能

2026-12-03，Asia/Shanghai。通过既有Payload记录2992/2993/2994/2995更新四只精灵，中英日三语同步。最终上线状态和验收以[发布回执](release.json)为准。

## 本批内容

| 精灵 | 新增自学技能 | 本批后覆盖 |
| --- | --- | --- |
| [Sparka](https://gachia.com/zh/roco/characters/sparka) | 猛烈撞击、防御、晒太阳、怒火、持续高温 | 9/13 |
| [Cerulla](https://gachia.com/zh/roco/characters/cerulla) | 防御、拍击、水炮、洗礼、泡沫幻影 | 9/13 |
| [Meevy](https://gachia.com/zh/roco/characters/meevy) | 扫尾、防御、叶绿光束、筛管奔流、盛开 | 11/16 |
| [Dimo](https://gachia.com/zh/roco/characters/dimo) | 猛烈撞击、防御、力量增效、超导、闪光冲击 | 12/19 |

四只各5条，共20条；同名技能按各精灵学习等级分别核对。既有精选技能表保持4/4/6/7行，在培养正文增加5个独立技能段落，与范围和3个选招情境共9段。每招补等级、属性、物理/魔法/状态/防御类别、基础威力与能耗（适用时）、效果及条件。当前覆盖不是完整自学技能表，也不是同时携带配置。

关键条件逐项保留：怒火有双防降低代价；持续高温应对状态后影响下次攻击；拍击为普通系魔法；水炮使用后降低本技能能耗；洗礼清除自身减益；泡沫幻影应对攻击才自身脱离；筛管奔流要求自身生命严格大于80%；盛开增加威力数值；超导迸发条件减耗，未写成常驻1耗。

## 来源与适用范围

[技能逐条证据](skill-evidence.json)、[第三方来源存证](third-party-source-evidence.json)、[官网复核对照](source-comparison.json)、[编辑决定](review-decision.md)。四只中英社区8页重新抓取；新增20条对照国服自学摘要和独立详情卡，英文名对照英文社区。既有21条精选技能的等级、基础威力/能耗复核一致。日文效果为编辑翻译。

这是国服社区机制参考和编辑分析，尚未与国际服客户端逐项实测，不承诺国际服最优配招、技能石/血脉学习资格、未核实减耗下限、叠层或结算顺序。原记录版本/核对日/来源修订元数据保持12月2日，追加正文明确本次技能于12月3日核对；导出快照根核对日为12月3日。

官网英日、cms-service及英日各10条新闻重新抓取，hash和文章列表与上批一致。全部获取、进化和强度说明、Vargyr/Duckiji、六只官网基础资料、事件、30篇攻略及91对raw保持。

## Payload与发布链路

仅修改四记录assessment.zh/en/ja。先用正式出版解析器及每文本2000字符限制预检，再冷备份20261203T020449Z-08772a并真实隔离恢复，草稿hold隔离、正式发布和回读后导出六社区快照。CMS仍2999条、17Games；其他2995条双视图保持。相关记录身份、字段类型、数组长度及其他字段保持。[CMS验收](cms-acceptance.json)、[数据保持检查](data-preservation.json)。

唯一构建源为`/Volumes/Work/Projects/gachia-discovery-homepage-20261130`，原目录只同步文档和索引。快照导出后同步首页四入口与版本变化，冻结3627文件，准备不可变候选制品，验收后用同一UUID切正式100%。保留全部2060个上版static，冲突文件hash一致；模块13247937字节，封存于`release-private/roco-v18-reviewed`。

## 验证与接续

相关web12文件63项和data9文件68项，共131项测试通过；类型检查、release-ready和OpenNext构建通过。不将相关测试结果扩展为全库测试结论。

候选及正式各259项HTML/RSC/prefetch/对照检查、91项raw检查；四只三语各12状态、12次实际语言导航及首页4入口。候选四张中文整页截图已目视检查，各页9段正文、原技能表和来源区无横向溢出。正式页面使用相同不可变版本验收。[候选HTTP](candidate-check.json)、[候选浏览器](candidate-browser.json)、[正式HTTP](production-check.json)、[正式浏览器](production-browser.json)。

历史文章3个实际script引用公网复核；最终CMS全库、8服务控制面及3627冻结源逐项对账见[最终回执](release.json)。本批未执行生产回滚。凭据、完整CMS库存和私有操作资料不写入公开报告。

下一批可继续核对这四只尚余的20个自学技能条目：Sparka4、Cerulla4、Meevy5、Dimo7。技能石与血脉技能需另核学习前提。不得重跑本批单次publish/upload/promote脚本；后续以本批最终CMS和正式Main为基线重新取证。

## 最终交付回执

Payload与网站均已发布，[release.json](release.json)为passed。正式Main `682a977a-f548-4137-83b8-531fc27eb62a`，社区快照SHA256 `7c0a580d8ffa129a61bde74e522ef6b891066d8d1abd0088b8b06482aa25b382`。候选与正式各259请求+91raw、四只三语各12状态/12次实际语言切换及首页4入口通过；CMS2999条与17Games、其他2995条双视图保持。历史script公网3/3、8服务控制面和3627冻结源对账通过。
