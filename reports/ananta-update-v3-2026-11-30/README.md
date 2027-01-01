# 无限大 Payload 第三批上线

2026年11月30日16:19（Asia/Shanghai），105属性、112进阶战斗、106装备已通过真实 Payload 完成草稿保存、隔离检查、发布和正式回读，再导出交付网站。Main 已将同一候选 UUID 切为100%流量，公网内容和浏览器交互验收通过。

| CMS ID | 正式页面 | 修改重点 |
| --- | --- | --- |
| 105 | [异能属性说明](https://gachia.com/zh/ananta/guides/anomaly-attribute-guide) | 撤未经支持的六属性分类、超载/虚蚀公式与最强排名；补技能触发、限制、版本和搭配核对方法 |
| 112 | [进阶战斗准备](https://gachia.com/zh/ananta/guides/advanced-combat-guide) | 撤切换无敌、取消后摇、反应叠层和固定Boss输出窗口；补短练习、条件记录与观察方法 |
| 106 | [装备信息核查](https://gachia.com/zh/ananta/guides/gear-system-guide) | 撤五部位、速度行动顺序、四件套强10–15%、两周成型与+6弃装；补获取、效果、成本和回收检查 |

三篇中英标题、摘要、正文、标签与8组双语FAQ同步。既有 URL、记录身份、来源字段、分类、字段集合与FAQ形状保留。日文仍为英文回退并保持noindex，不宣称完成日译。没有新增未经验证的角色、武器、材料数值。

## 来源与审阅

[source-evidence.json](source-evidence.json)保存本批新抓取的6个官网/商店页面，全部200；原HTML、响应头和解析文字在`sources/`。官网宣布2027年1月15日全球上线，Steam仍未开放游玩；商店页头1月14日与介绍/官网1月15日的差异没有编造成确定时区说明。

本轮官方文字支持动作战斗与组建团队方向，没有取得足以支持旧六属性公式、切换无敌、取消后摇或完整装备规则的具体说明。没有取得依据不等于证明游戏永远没有这些系统。练习、记录与成本比较明确为通用方法，条件取决于可玩版本实际提供的系统。

[guide-proposal.json](guide-proposal.json)为完整改写提案，[content-review.json](content-review.json)记录取证、修复优先级和估计质量维度。评分由Codex依据存档页面和旧稿估计，不是流量数据、独立人工认证或游戏实测。本轮没有客户端测试、逐帧视频测量或排名恢复承诺。三篇改前线上HTML保存在`public-before/`。

## CMS与范围保留

- [cms-acceptance.json](cms-acceptance.json)：先保存held草稿，确认正式视图仍为旧内容，再发布为published/hold=false并正式回读。回执的`websitePublished:false`是CMS完成时的检查点，网站最终结果见[final-acceptance.json](final-acceptance.json)。
- [cms-final-readback.json](cms-final-readback.json)：全部2,984条内容与本批发布后快照相符；其余2,981条和17个Games对象不变；前两批6篇继续保留，累计9篇。
- 新备份`20261130T081052Z-703215`在写入前完成隔离数据库/媒体恢复验证。完整快照、备份与凭据只在本机私有 GachiaCMS 目录，未重装或迁移常驻CMS。
- [data-preservation.json](data-preservation.json)：91份raw只改无限大攻略文件，其中仅本批3个对象变化；其余16篇、排序和ID保留，另90份raw逐字节不变，packages/public镜像一致。
- 相比第二批只改4个应用文件：两份raw镜像、middleware和原有缓存回归测试。累计9个已跟踪文件差异保留前两批成果。本轮未提交或推送Git，未拿原旧工作目录的用户修改覆盖生产。

## 验证

| 检查 | 结果 |
| --- | --- |
| 类型与定向回归 | 类型通过；2文件12项通过，见[typecheck.log](typecheck.log)、[tests.log](tests.log) |
| 数据库存合同 | 91/91镜像一致，见[inventory.log](inventory.log)；工程一致不等于剩余内容事实合格 |
| 构建 | Next/OpenNext成功，见[build.log](build.log)；已有auth-dialog useEffect依赖警告仍在 |
| 候选网络 | 39 HTML、54 RSC/预取及其他页面/API与sitemap共100条主检查，另91份raw，见[candidate-check.json](candidate-check.json) |
| 正式网络 | 共101条主检查，另71份Main正式raw，见[production-check.json](production-check.json)；额外核对总sitemap与HI3旧路径301 |
| 浏览器交互 | 候选与公网实际展开新FAQ、点击站内链接并检查中文路径和新正文，见[candidate-browser.json](candidate-browser.json)、[production-browser.json](production-browser.json) |
| 旧静态资源 | 上一正式版1981个静态文件全部保留，补入1856个，所有重名摘要一致；公网旧JS抽验3/3，见[main-prepared.json](main-prepared.json)、[old-static-public-check.json](old-static-public-check.json) |
| 配置和其他服务 | 绑定、完整runtime和assets策略不变；其余7个服务活动版本不变，见[runtime-preservation.json](runtime-preservation.json)、[cloud-after.json](cloud-after.json) |
| 源码与取证摘要 | 3,570份冻结源码及6份官方取证文件核对，见[source-final-check.json](source-final-check.json) |

九篇已更新攻略的三语页面、首页/版本/下载/列表均200、单H1、正式canonical；HTML、完整RSC、预取与无限大攻略raw采用no-store，日文缺译保留noindex。预取按Next路由响应验证，不要求包含完整文章。

正式回归包含当日首页、星布谷地、鸣潮莉莉、终末地版本、崩坏3、首页/星铁CMS接口、sitemap与旧路径301。Main sitemap仍4,418 URL，其中无限大196。71份正式raw排除Router委派给原神、异环、蓝色星原、绿梦owner的20份文件。

## 精确交付与回退

| 项目 | 值 |
| --- | --- |
| 源码 | `/Volumes/Work/Projects/gachia-discovery-homepage-20261130` |
| 上一Main | `a284efb0-0368-4d8f-a821-e557861360f1` |
| 本批Main | `830c2baa-334d-4f20-8feb-10fbe642dce9`，100% |
| 模块SHA256 | `6a0400505c888477ec556ae68d812f1acec23989e04ec3f345434aadcd509dfb` |
| 模块体积 | 12954890 bytes，低于64MiB |

[main-upload.json](main-upload.json)记录候选上传和实际模块证明。[promote-main.py](promote-main.py)核对冻结源码、工具/配置/模块摘要、候选与浏览器验收、CMS回执和8服务活动基线后，将同一UUID切流，没有在切流时重建。产物在本机`release-private/ananta-v3`；执行脚本有一次性intent防重，不可直接当作下一批重复发布按钮。

无限大仍由共享Main读取打包数据。本批通过Payload选中记录发布后导出网站，没有新增后台Publish自动秒级上线或D1正文同步链。

代码回退与CMS内容回退分别处理。回退前先确认后续发布/编辑；网站使用上一正式UUID并检查静态兼容，内容只还原选中记录快照后重新经过草稿、复核、发布、导出和网站交付。不能整库恢复覆盖后续编辑。

## 接续

三批累计完成19篇中的9篇，剩余10篇。下一批为102基础节奏榜、111进阶榜、103配队，优先撤无依据的SS/必练与最佳四人结论；独立tier页另列待处理。角色、武器、材料等继续逐项核验。

接续资料：[19篇队列](/Users/robert/Documents/gachia/reports/ananta-audit-2026-11-30/guide-queue.md)、[初轮核查](/Users/robert/Documents/gachia/reports/ananta-audit-2026-11-30/README.md)、[小批更新手册](/Users/robert/Documents/gachia/docs/ananta-payload-updates.md)。
