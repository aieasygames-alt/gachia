# 无限大 Payload 第八批：独立节奏榜核验

2026年11月30日19:46（Asia/Shanghai），CMS150独立节奏榜完成真实Payload草稿隔离、发布和正式回读，再交付三语正式页面。已验收候选UUID推广为Main的100%流量。19/19篇攻略保留，本批只处理独立榜的10条旧评级和展示。

| 正式页面 | 变更 |
| --- | --- |
| [中文节奏榜](https://gachia.com/zh/ananta/tier-list) | 撤旧SS/S/A/B和输出/辅助/增益等定位，展示评级待验证、证据条件及培养判断入口 |
| [English](https://gachia.com/en/ananta/tier-list) | 同步更正标题、摘要、正文、3组FAQ和内链 |
| [日本語](https://gachia.com/ja/ananta/tier-list) | 完整对应的日文说明、3组FAQ和来源入口；所链接旧攻略依然遵守各自回退/noindex规则 |

## 内容依据

六份官方/Steam页面重新抓取并保留HTML、响应头、文字及SHA256，均200，见[source-evidence.json](source-evidence.json)。三语改前公网页见[public-before.json](public-before.json)，CMS提案见[tier-proposal.json](tier-proposal.json)，审阅见[content-review.json](content-review.json)。

旧独立榜将队长等10个ID分为SS/S/A/B，正文还宣称综合终局表现、队伍协同、养成成本与操作门槛，却没有相应版本、技能、成本和可复现测试依据。官网人物介绍与组建团队不等于战斗职业、完整名单或排名。本批不以19篇已更新攻略或未审图鉴互相证明强度，也不把缺少证据解释为角色弱或未来无法评级。

CMS150保持10条记录、原顺序和characterId，所有字段名、类型、数组长度及sourceRecord等来源身份保留。tier改为unrated，role改为unconfirmed。10是保留记录数，不是官方角色总数。公开页不显示旧角色卡、未经核验的角色名/属性/职业或“最佳角色”结论。

三语页面提供官方入口、比较需要的版本/场景/技能/队伍/投入/操作/样本条件、培养与配队攻略链接以及每语3组FAQ。核验日为2026-11-30；没有客户端强度测试、数值统计或流量排名数据。官网全球上线日期为2027-01-15，Steam尚未开放游玩；日期栏与正文差异交给已有FAQ，不自行推测时区。

## CMS与实现

- 联合备份`20261130T113640Z-7bbc8c`通过隔离数据库及媒体恢复检查；完整库存、intent与回读保留私有目录。
- [cms-acceptance.json](cms-acceptance.json)：先保存held草稿并核对正式视图未变化，再发布published/hold=false。websitePublished=false为CMS阶段检查点，最终网站结果见[final-acceptance.json](final-acceptance.json)。本批无失败写入重试。候选上传前身份检查遇到会话过期，尚未建立上传intent；使用项目固定Wrangler刷新现有会话并重新检查基线后继续，未升级工具或变更权限。
- [project-tier.mjs](project-tier.mjs)将正式回读精确投影到既有tierEntries字面量；通过TypeScript解析、投影前旧值校验与投影后round-trip确认，保留三语共享reader。updatedAt改为本次核验日，不是实测评级日。
- 共享TierRank类型和Zod合同新增明确的unrated状态，避免用错误低档位或类型断言表达未知。既有SS至D仍有效，其他游戏分级数据未修改。
- 独立榜使用专属证据说明页面及元数据，避免通用榜模板继续输出排名、抽取和配队承诺。三语HTML、RSC及预取统一no-store；缓存负向对照移至未核验items页。
- [cms-final-readback.json](cms-final-readback.json)：2,984条全库存与本批after快照一致，其他2,983条和17Games不变；19篇攻略及44条实体和映射保持。
- [data-preservation.json](data-preservation.json)：91份raw逐字节不变，19攻略及镜像一致。相比第七批，6个既有源文件变化、2个新增；冻结源码共3,572份。累计13个已跟踪应用文件变化，加本批2个新文件；本轮无Git提交/推送，旧目录只更新报告文档。

## 验收

| 项目 | 结果 |
| --- | --- |
| 类型与回归 | 类型检查、4文件19测试通过，见[typecheck.log](typecheck.log)、[tests.log](tests.log)；覆盖unrated合同、身份保留、三语正文、无排名卡、旧rank合法性与其他榜路由 |
| raw合同 | 91/91镜像一致，见[inventory.log](inventory.log)；工程一致性不代表未审内容的事实认证 |
| 构建 | Next/OpenNext成功，见[build.log](build.log)；既有auth-dialog useEffect警告保留 |
| 候选网络 | 72 HTML、120 RSC/预取及既有页面/API/sitemap，共199项主检查、91份raw，见[candidate-check.json](candidate-check.json) |
| 正式网络 | 200项主检查、71份Main raw；另核总sitemap及HI3旧路径301，见[production-check.json](production-check.json) |
| 浏览器 | 候选和正式三语说明、FAQ展开、培养攻略内链及中文路径通过，见[candidate-browser.json](candidate-browser.json)、[production-browser.json](production-browser.json) |
| 静态保留 | 上版1991个静态文件保留，补入1867个，同名hash一致；旧JS公网抽验3/3，见[main-prepared.json](main-prepared.json)、[old-static-public-check.json](old-static-public-check.json) |
| 配置与范围 | bindings、完整runtime及assets策略不变，其他7服务活动版本不变，见[runtime-preservation.json](runtime-preservation.json)、[cloud-final-check.json](cloud-final-check.json) |
| 最终hash | 3,572源码和6份来源hash通过，见[source-final-check.json](source-final-check.json) |

三语独立榜、首页、版本、下载、列表与19攻略均200、单H1、正式canonical。独立榜完整三语说明保持索引资格；缺译日文攻略仍noindex，109/115既有日文规则保留。Main sitemap仍4,418条，其中无限大196条。正式71份raw排除Router委派的20文件。回归当日首页、星布谷地、鸣潮莉莉、终末地版本、崩坏3和首页/星铁CMS接口。

| 发布项 | 值 |
| --- | --- |
| 前版Main | `ad858183-7698-462f-8fc5-1cced36a9e99` |
| 本批Main | `41bf43ee-6078-40ab-bb26-84957a3a482e`，100% |
| 模块SHA256 | `d9261dcc989ac50ff6f8342ef4f19fc2b3f1b8e8b9921cd38edd4e6b20e1c08f` |
| 模块体积 | 12973580 bytes，低于64MiB |

[main-upload.json](main-upload.json)保存实际上传模块证明；[promote-main.py](promote-main.py)核对候选验收和八服务基线后推广同一UUID，切流无重建。封存`release-private/ananta-v8`。CMS Publish仍需独立网站交付；一次性intent脚本不得当作下批重复按钮。

下一批盘点见[next-batch-inventory.json](next-batch-inventory.json)。下一批处理角色身份及人物介绍，再按小批核验技能、武器、材料与映射；同时局部同步旧攻略中的核验范围描述（如仍写“独立节奏榜待核验”的历史句子），本批保持19攻略原样。独立榜撤旧评级和19篇攻略更新，不等于44条实体、配装、对比、配队工具或无限大全站均已核验。回退CMS与网站分别处理，先核后续编辑发布，避免整库恢复覆盖新工作。

接续：[逐篇队列](/Users/robert/Documents/gachia/reports/ananta-audit-2026-11-30/guide-queue.md)、[初轮核查](/Users/robert/Documents/gachia/reports/ananta-audit-2026-11-30/README.md)、[操作手册](/Users/robert/Documents/gachia/docs/ananta-payload-updates.md)。
