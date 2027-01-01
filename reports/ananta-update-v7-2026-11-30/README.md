# 无限大 Payload 第七批上线

2026年11月30日19:08（Asia/Shanghai），CMS104角色养成、113资源刷取完成真实Payload草稿隔离、发布和正式回读，并交付正式网站。已验收候选UUID切为Main的100%流量。本轮19/19篇攻略完成当前来源核验更新。

| CMS ID | 正式页面 | 更新内容 |
| --- | --- | --- |
| 104 | [角色养成前瞻](https://gachia.com/zh/ananta/guides/esper-progression-guide) | 撤三阶段觉醒、指定材料来源、固定升级顺序与单主C覆盖全部内容承诺；补可用条件、成长效果、成本和撤回/转移核对方法 |
| 113 | [资源获取与刷取规划](https://gachia.com/zh/ananta/guides/farming-efficiency-guide) | 撤40/30/20/10比例、30/50级刷装路线、每日Boss上限与固定20%储备；补目标、库存、来源、完整消耗、领奖及时间记录方法 |

两篇中英标题、摘要、正文、标签及6组FAQ同步。保留URL、分类、CMS身份/来源、全部字段类型和数组长度：每篇6个标签、3组FAQ。无新日文字段，日文路由继续英文回退/noindex；109/115既有日文保留。

## 依据和边界

本批重新抓取6份官网、Steam和官方介绍页，均200，保留HTML、响应头、文字及hash，见[source-evidence.json](source-evidence.json)。旧文快照见[public-before.json](public-before.json)，完整中英稿及审阅见[guide-proposal.json](guide-proposal.json)、[content-review.json](content-review.json)。

官方介绍人物、组建团队、都市探索与动作玩法，但本轮页面未提供足以确立完整等级、觉醒、材料、掉落、体力与刷新路线的规则。撤旧稿的确定性数值，不把缺少依据解释为未来不存在。新记录方法以实际版本提供相应功能为条件，不借其他游戏补全系统，不从一次随机结果推导稳定掉落率。

官网宣布2027年1月15日全球上线，Steam尚未开放游玩。日期栏1月14日与正文1月15日差异沿用已核FAQ，不推测时区。本批没有客户端养成/刷取测试、掉落样本、收益测量或排名流量数据。19/19仅是本轮攻略核验进度，独立节奏榜、角色/武器/材料图鉴和映射仍待核验，亦不代表完整养成规则已公布。

## CMS和数据保留

- [cms-acceptance.json](cms-acceptance.json)：held草稿不影响正式视图；发布为published/hold=false并回读。websitePublished=false为CMS阶段检查点，网站最终结果见[final-acceptance.json](final-acceptance.json)。
- 联合备份`20261130T110217Z-3f170b`通过隔离数据库和媒体恢复检查。完整库存、intent、备份与回读存私有目录。本批无失败写入重试。
- [cms-final-readback.json](cms-final-readback.json)：2,984条库存与发布后快照一致，其他2,982条、17个Games及前17篇保留。
- [data-preservation.json](data-preservation.json)：91份raw仅两篇攻略变化；另外17篇与顺序不变，90份raw逐字节不变，两镜像一致。
- 相比第六批仅4个应用文件变化：两份raw、middleware与既有缓存测试。缓存负向对照移至尚未核验的独立tier-list。累计9个跟踪文件改动保留，本轮无Git提交或推送，旧工作目录只更新文档。

## 网站验收

| 项目 | 结果 |
| --- | --- |
| 类型和回归 | 类型检查及2文件12测试通过，见[typecheck.log](typecheck.log)、[tests.log](tests.log) |
| 数据合同 | 91/91镜像一致，见[inventory.log](inventory.log)；不等于其他内容事实认证 |
| 构建 | Next/OpenNext完成，见[build.log](build.log)，既有auth-dialog useEffect警告保留 |
| 候选网络 | 69 HTML、114 RSC/预取及其他页面/API/sitemap，共190项主检查、91份raw，见[candidate-check.json](candidate-check.json) |
| 正式网络 | 191项主检查、71份Main raw，另验证总sitemap和HI3旧路径301，见[production-check.json](production-check.json) |
| 浏览器 | 候选和正式正文、FAQ展开、两篇互链和中文路径通过，见[candidate-browser.json](candidate-browser.json)、[production-browser.json](production-browser.json) |
| 静态兼容 | 上版1989静态文件保留，补入1864个，同名hash一致；旧JS公网抽验3/3，见[main-prepared.json](main-prepared.json)、[old-static-public-check.json](old-static-public-check.json) |
| 配置与服务 | bindings、完整runtime与assets策略保留，其他7服务活动版本不变，见[runtime-preservation.json](runtime-preservation.json)、[cloud-final-check.json](cloud-final-check.json) |
| hash复核 | 3,570源码及6份来源hash通过，见[source-final-check.json](source-final-check.json) |

三语首页、版本、下载、列表与19篇攻略均200、单H1、正式canonical。HTML、RSC、预取及攻略raw保持no-store。缺译日文noindex，109/115日文维持现有索引资格。预取验证路由响应，不要求完整文章。Main sitemap仍4,418条，无限大196条；正式71份raw排除四个Router委派服务的20文件。回归当日首页、星布谷地、鸣潮莉莉、终末地版本、崩坏3和首页/星铁CMS接口。

| 发布项 | 值 |
| --- | --- |
| 前版Main | `c2f744f8-328b-4c1f-a24b-27188d361922` |
| 本批Main | `ad858183-7698-462f-8fc5-1cced36a9e99`，100% |
| 模块SHA256 | `5ba90e9cd530af879d6e90ccd508ddfeeaaa33dbbb3f5a732dbffea3f3f37fc0` |
| 模块体积 | 12955193 bytes，低于64MiB |

[main-upload.json](main-upload.json)保存上传模块证明；[promote-main.py](promote-main.py)核对源码、工具、模块、配置、候选、CMS和八服务基线后推广同一UUID，切流没有重建。封存`release-private/ananta-v7`。一次性intent脚本不可当作下批重复按钮。

CMS Publish仍不自动交付共享Main，网站需单独构建、验收和推广。回退CMS和网站分别处理，先检查后续编辑发布，避免整库恢复覆盖后续工作。

下一批核验CMS150独立tier（10条旧SS/S/A/B分级），再按小批处理10角色、14武器、20材料及CMS86映射。只读盘点见[next-batch-inventory.json](next-batch-inventory.json)，本批未修改这些记录；本轮19篇攻略完成不代表无限大全站核验完毕。接续见[逐篇队列](/Users/robert/Documents/gachia/reports/ananta-audit-2026-11-30/guide-queue.md)、[初轮核查](/Users/robert/Documents/gachia/reports/ananta-audit-2026-11-30/README.md)、[操作手册](/Users/robert/Documents/gachia/docs/ananta-payload-updates.md)。
