# 洛克王国国际服第十七批：一次补充10个自学技能

2026-12-02，Asia/Shanghai。已完成Payload发布、候选验收、同UUID切流及公网复验；[最终发布回执](release.json)为passed。

本批更新既有Payload 2998（Vargyr）、2999（Duckiji蓬松形态）和1523（六只对照攻略），不增加CMS记录。

| 详情 | 新增的自学技能 | 内容组织 |
| --- | --- | --- |
| [Vargyr](https://gachia.com/zh/roco/characters/vargyr) | 贪婪Lv.1、防御Lv.6、力量吞噬Lv.25、恶意逃离Lv.33、撕裂Lv.34 | 原8招关键技能表加5段补充，共13候选 |
| [Duckiji蓬松形态](https://gachia.com/zh/roco/characters/duckiji) | 扫尾Lv.6、旋转突击Lv.12、热身运动Lv.35、吨位压制Lv.38、快速移动Lv.39 | 原8招关键技能表加5段补充，共13候选 |

每只中英日三语均为适用范围、3段选招情境和5段新增技能，共9段。补充学习等级、属性/类别、基础能耗、基础威力（有攻击数值时）、效果与条件；保留CMS原技能数组长度。26个自学技能的中文来源摘录及中英名称核对见[技能证据](skill-evidence.json)，当前4页中英社区资料抓取及hash见[来源证据](third-party-source-evidence.json)。英文为社区译名，日文效果为编辑翻译，来源是国服资料；不作为国际服客户端实测或最优配招。Duckiji仅采用蓬松形态。

Vargyr首领化道具按当前国服原文“通过恶魔狼王的信物首领化”更正；其三语evolution和[六只对照指南](https://gachia.com/zh/roco/guides/jinies-guide)三语正文各改一处名称。其他获取、进化和强度排名不变。基础能力自动分档仍不等于PvP排名；未写入伤害公式、吸血叠加、能耗下限、强化上限、退场失败规则或固定循环。

官网英日、cms-service和各10条新闻已重新取得；[与上批比较](source-comparison.json)hash和列表一致，未取得新的正式发售日期。编辑依据见[review-decision.md](review-decision.md)，完整三条三语提案见[proposal.json](proposal.json)。

## CMS与导出

先经真实出版解析器[预检](proposal-validation.json)，三语assessment均不超过2000字符；再做冷备份`20261202T141749Z-616ed7`和隔离恢复，按草稿hold→正式视图未变→发布→正式回读流程更新三条。[CMS回执](cms-acceptance.json)。保持字段、类型、数组长度、来源身份和保护字段。CMS仍2999条、roco54条、17Games，其他2996条双视图保持。完整库存和凭据只留私有目录。

从正式视图导出六只社区快照（2992/2993/2994/2995/2998/2999）；正式1523只替换两份raw中对应攻略对象，其余29篇保持。raw91对镜像相等，90对完全不变；roco/raw-guides只更正3处道具名。审阅ledger更新当前语义hash和本批决定链接，历史撤回证据与事实认可边界保持。

首页新增两只技能入口，保留前四只入口；版本/首页最新变化同步。冻结3626源文件：8个既有文件变化，新增本批编辑决定，其余3625基线逐项对照，见[data-preservation.json](data-preservation.json)。

## 验证与发布

相关web12文件63项、data9文件68项共131测试通过；类型检查、content:release-ready、OpenNext构建通过。初次data/release-ready因raw审阅hash需同步而拦截，补齐本批审阅记录后通过，未放宽保护契约。没有重跑无关全套，不宣称全库测试绿。

Main基线`d6e7d5e5-fdca-4f4e-8011-613fba027066`，候选`a044ce9d-5d65-4aa6-95aa-e385d0ac08fa`，模块SHA256 `70e991a5165202a26a9eb57dfca4fcc987f927374598e24aeeb182fdf9460d07`，13,235,822字节；制品`release-private/roco-v17-reviewed`。保留前版全部2,058个static，碰撞hash一致。运行时/绑定保持，其他七服务不得变化。

上传前只读请求曾因OAuth到期停止；既有Wrangler whoami刷新会话，上传完成一次，回执通过只读对账补齐。第二个包装脚本被既有目录保护拦截，没有重复上传；详见[upload-reconciliation.json](upload-reconciliation.json)。候选的不可变模块、绑定与基线通过校验。

候选和正式均要求259页面/HTML/RSC/prefetch/控制请求+91静态JSON检查，以及两只中英日6状态、6次实际语言切换、首页2入口、中文整页排版与来源范围检查。最终结果见candidate-check.json、candidate-browser.json、production-check.json、production-browser.json；保留历史script公网检查和CMS/控制面最终对账。

## 后续维护

唯一代码/构建/发布源：`/Volumes/Work/Projects/gachia-discovery-homepage-20261130`。原目录`/Users/robert/Documents/gachia`只同步文档和报告索引。CMS单条发布后仍需导出、构建和网站验收，Publish不会自动更新网站。不得重跑本批单次写入、上传、推广脚本。

后续可用同样取证方式补齐Sparka、Cerulla、Meevy、Dimo的其余自学技能；技能石/血脉技能需另核学习前提。国际服实战观点须另标作者、日期、版本与玩法，继续区分国服机制、官方身份与编辑分析。

推广CLI输出100%成功后未在150秒内退出，单次推广脚本因此停止；未重跑推广。只读控制面核对确认同UUID已100%上线、绑定/运行时与其他七服务保持，见[promotion-reconciliation.json](promotion-reconciliation.json)。

## 最终交付回执

正式Main `a044ce9d-5d65-4aa6-95aa-e385d0ac08fa`，社区快照SHA256 `bbbc093d2ab62e4d49d195c65edfeede2f54ca955a24bd3b4f0841ab4c4986f0`。候选与正式各259请求+91raw检查通过；两只三语各6状态/6次语言切换和首页2入口通过。每只8行既有技能表+5个独立补充技能、共13自学候选，9段正文无横向溢出。历史script公网3/3通过；CMS2999条、17Games，其他2996条双视图保持；8服务控制面对账及3626冻结源核对通过。未执行生产回滚。
