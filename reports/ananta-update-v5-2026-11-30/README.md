# 无限大 Payload 第五批上线

2026年11月30日17:50（Asia/Shanghai），CMS97、109、115完成真实Payload草稿保存、正式视图隔离验证、发布与回读，再导出到网站并上线。已验收候选UUID切为Main的100%流量，正式域名验收通过。累计完成15/19篇攻略，剩4篇。

| CMS ID | 正式页面 | 更新内容 |
| --- | --- | --- |
| 97 | [预约与平台入口](https://gachia.com/zh/ananta/guides/preregistration-no-gacha-guide) | 补Steam愿望单、平台与地区边界；分清预约、测试资格、提前游玩和奖励 |
| 109 | [角色获取与付费FAQ](https://gachia.com/zh/ananta/guides/gacha-strategy-guide) | 修正Steam未确认旧表；区分免费游玩、应用内购买与尚未明确的角色获取/付费规则；撤无依据的免费角色、仅外观收费与预算承诺 |
| 115 | [城市探索与玩法FAQ](https://gachia.com/zh/ananta/guides/gameplay-city-no-gacha-comparison-faq) | 补新启与重霄背景，按官方介绍整理汽车、单车、航行、摆荡和武术动作；修正“尚未公布上线日期”的旧FAQ |

三篇中英标题、摘要、正文及8组FAQ同步；109和115已有日文标题、摘要、正文和FAQ同步重写。97没有新增日文字段，其日文路由仍为英文回退和noindex；其他缺译文章继续回退，不宣称全站日译完成。109/115日文正文满足现有本地化资格，保持可索引。日文内链目标如未翻译，仍使用该目标原有英文回退。

## 来源与内容边界

本轮重新抓取6份官方页面，保存HTML、响应头、解析文字及SHA256，见[source-evidence.json](source-evidence.json)。正文链接中文/全球官网、Steam和适用的玩法页面。完整提案见[guide-proposal.json](guide-proposal.json)，审阅见[content-review.json](content-review.json)，三篇改前公网快照见[public-before.json](public-before.json)。

官网宣布2027年1月15日全球上线，Steam仍未开放游玩；商店日期栏1月14日与正文1月15日分别记录，没有编造时区解释或具体解锁时刻。Steam的Free To Play和In-App Purchases标识不能推导所有角色免费、仅外观收费、角色来源、保底或没有任何随机付费内容。本轮未取得完整规则并不证明相应系统未来存在或永远不存在。

城市和移动方式以官网/Steam文字为依据，不推导全部地图、解锁、奖励数量、固定队伍人数、全部联机范围或性能。只核对公开页面，没有客户端、支付测试或逐帧视频分析，也没有排名与流量效果数据。旧城市专项攻略、独立tier和图鉴尚待核验，不用其旧数值反证本批结论。

## 保存与保留范围

- [cms-acceptance.json](cms-acceptance.json)：3篇先保存为held草稿，正式视图保持旧文，再发布为published/hold=false并回读。其websitePublished=false是保存时检查点，最终状态见[final-acceptance.json](final-acceptance.json)。
- 写前联合备份`20261130T093857Z-d85fed`已通过隔离数据库和媒体恢复检查。备份、全量库存、每篇intent及草稿/正式回读保存在本机私有GachiaCMS操作目录，凭据不进入报告。
- 所有字段集合、类型和数组长度递归预检，标签数8/7/9、FAQ数3/2/3保持，原URL、分类、历史date、CMS身份/来源字段保留。本批无失败写入重试。
- [cms-final-readback.json](cms-final-readback.json)：完整2,984条库存与发布后快照一致；其他2,981条和17个Games不变，前12篇保留。
- [data-preservation.json](data-preservation.json)：91份raw仅无限大攻略中3对象变化，其他16篇及排序保留，另90份raw不变，两镜像一致。
- 本批比第四批仅改4应用文件：两镜像、middleware、既有测试；累计9个跟踪文件改动保留。本轮没有Git提交或推送，旧工作目录只追加报告/手册，未覆盖应用修改。

## 网站验收

| 项目 | 结果 |
| --- | --- |
| 类型与测试 | 类型检查通过，2文件12测试通过，见[typecheck.log](typecheck.log)、[tests.log](tests.log) |
| 数据合同 | 91/91镜像一致，见[inventory.log](inventory.log)；镜像一致不等于未审条目的事实认证 |
| 构建 | Next/OpenNext完成，见[build.log](build.log)，既有auth-dialog useEffect警告保留 |
| 候选网络 | 57 HTML、90 RSC/预取与其他页面/API/sitemap，共154主检查及91份raw，见[candidate-check.json](candidate-check.json) |
| 正式网络 | 155主检查及71份Main raw，见[production-check.json](production-check.json)；另验证总sitemap与HI3旧路径301 |
| 浏览器交互 | 候选与正式页面展开本批FAQ、点击语言路径内链并确认新正文，见[candidate-browser.json](candidate-browser.json)、[production-browser.json](production-browser.json) |
| 静态兼容 | 前版1985静态文件保留，补入1860个，重名hash一致；公网旧JS抽样3/3，见[main-prepared.json](main-prepared.json)、[old-static-public-check.json](old-static-public-check.json) |
| 配置与其他服务 | bindings、完整runtime和assets策略不变，其他7服务活动版本不变，见[runtime-preservation.json](runtime-preservation.json)、[cloud-final-check.json](cloud-final-check.json) |
| 最终摘要 | 3,570源码和6份官方取证hash通过，见[source-final-check.json](source-final-check.json) |

三语首页、版本、下载、列表和累计15篇攻略均200、单H1、正式canonical；HTML、RSC、预取及攻略raw为no-store。新增两篇已有日文的索引资格也单独验收。预取按路由响应验证，不要求完整文章。Main sitemap仍4,418条，其中无限大196条；正式raw排除四个Router委派服务所有的20份文件。

同时回归当天首页、星布谷地、鸣潮莉莉、终末地版本、崩坏3与首页/星铁CMS接口。其他7个服务保持原活动版本。

| 发布项 | 值 |
| --- | --- |
| 前版Main | `2f0b01cf-e742-426e-806d-92f4e4bdd9d5` |
| 本批Main | `86daa612-dc78-48e8-a3da-354093451a41`，100% |
| 模块SHA256 | `3db458df3226b915394c657297621eeb825ec6d4bf5eebf4e31bcac4f315837f` |
| 模块体积 | 12955059 bytes，低于64MiB |

[main-upload.json](main-upload.json)保存上传模块证明。[promote-main.py](promote-main.py)核对候选、源码、配置、工具、CMS与八服务基线后推广同一个UUID，没有在切流时重建。产物封存`release-private/ananta-v5`；一次性intent脚本不能作为下批重复按钮。

无限大仍通过共享Main打包内容交付，Payload发布本身不自动刷新正式网站。回退CMS内容与网站要分别处理：先确认后续编辑/发布，再按选中记录快照或上一正式UUID操作，不能整库恢复覆盖后续内容。

下一批建议101/107城市探索两篇，再处理104/113养成刷取。独立tier和44条角色、武器、材料实体及映射仍待核验，当前15/19仅指攻略进度。

接续：[逐篇队列](/Users/robert/Documents/gachia/reports/ananta-audit-2026-11-30/guide-queue.md)、[初轮核查](/Users/robert/Documents/gachia/reports/ananta-audit-2026-11-30/README.md)、[操作手册](/Users/robert/Documents/gachia/docs/ananta-payload-updates.md)。
