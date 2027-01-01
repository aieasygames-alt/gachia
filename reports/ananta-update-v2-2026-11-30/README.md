# 无限大Payload第二批上线

2026年11月30日15:03（Asia/Shanghai），CMS 98、100、108三篇已通过真实Payload完成草稿保存、隔离检查、发布和正式回读，再导出交付网站。Main已切为本批候选100%流量，正式域名的页面、数据与浏览器交互验收通过。

| CMS ID | 正式页面 | 更新结果 |
| --- | --- | --- |
| 98 | [上线前新手指南](https://gachia.com/zh/ananta/guides/beginner-guide) | 修正“上线待定”，按官网介绍队长、新启/凌云与角色展示；补平台和准备清单，撤固定职业表、唯一角色来源及仅外观收费承诺 |
| 100 | [战斗前瞻](https://gachia.com/zh/ananta/guides/combat-system-guide) | 按官方文字介绍动作战斗，补官方视频入口和通用学习顺序；撤无证四人无冷却、固定入场/闪避收益、六属性公式和最强连招 |
| 108 | [多人联机与PVP核查](https://gachia.com/zh/ananta/guides/pvp-arena-guide) | 区分Steam的合作/多人功能标识和竞技规则；撤4周赛季、Ban2、4v4、段位奖励及回合制PVP阵容等确定性攻略 |

三篇的中英标题、摘要、正文、标签及共7组双语FAQ同步。保持原URL、记录身份、来源字段、类型、字段集合和FAQ形状；日文仍为既有英文回退并保持noindex，没有伪装成完整日译。没有新增角色/武器/材料事实或改写历史发表日期。

“本轮未取得具体规则”只限定本次来源，不能推论游戏永远没有PVP或某个系统。通用操作学习建议明确区分于实装机制；本轮没有客户端实测或逐帧测量视频。

## 来源与内容审阅

[source-evidence.json](source-evidence.json)保存本批重新读取的6个官网/商店页面及摘要，全部200；原HTML、响应头与正文存于`sources/`。包括中英文官网、Steam、两条官方玩法入口和定档预告。

官网明确2027年1月15日全球上线。Steam当前介绍支持城市探索、汽车/自行车/航行/楼宇摆荡及武术动作战斗；功能区列有Single-player、MMO、Online Co-op、Cross-Platform Multiplayer。商店功能标识不等于排位规则、统一账号或跨平台存档。角色获取与付费细则没有用商店免费/内购标签代替。

具体提案见[guide-proposal.json](guide-proposal.json)，取证与撤除旧承诺的审阅记录见[content-review.json](content-review.json)。审阅由Codex依据存档页面文字完成，不是独立人工审核或游戏实测认证。

## CMS与数据保留

- [cms-acceptance.json](cms-acceptance.json)：三条实际保存held草稿、核对正式视图仍为旧内容，再发布为published/hold=false并回读导出。该回执里的`websitePublished:false`是当时CMS操作完成的检查点，网站最终结果见本报告和正式验收。
- [cms-final-readback.json](cms-final-readback.json)：全部2,984条内容与本批发布后快照相符；其余2,981条及17个Games对象不变。上一批99、110、114仍为原样published，累计6篇。
- 新备份`20261130T065103Z-9aa920`在写入前完成隔离数据库/媒体恢复验证。备份、凭据和完整CMS快照只保存在本机私有GachiaCMS目录，未迁移/重装CMS或重置数据库。
- [data-preservation.json](data-preservation.json)：91份raw中只改无限大攻略文件；其中仅本批3个对象变化，其余16篇（包括上一批3篇）、排序和ID完全保留，另外90份raw逐字节不变，packages/public两个镜像一致。
- 与上一批源码相比只改4个文件：两份攻略镜像、middleware和原有缓存回归测试。应用累计9个已跟踪文件差异包含上一批成果，没有覆盖原旧工作目录的用户修改；本轮未提交或推送Git。

## 验证结果

| 检查 | 实际结果 |
| --- | --- |
| 类型检查 | 通过，见[typecheck.log](typecheck.log) |
| 定向回归 | 两文件12项通过，见[tests.log](tests.log)；原缓存测试扩为六篇，并保留未审装备稿的原缓存政策检查 |
| 数据库存合同 | 91/91镜像一致，见[inventory.log](inventory.log)；工程一致不代表其余内容事实合格 |
| 应用构建 | Next/OpenNext成功，见[build.log](build.log)；已有auth-dialog useEffect依赖警告仍在 |
| 候选网络 | 30个HTML、36个RSC/预取、其他页面/API与sitemap共73条主检查，另91份raw逐字节通过，见[candidate-check.json](candidate-check.json) |
| 正式网络 | 共74条主检查，含上述30个HTML、36个RSC/预取、其他页面/API与sitemap；另71份Main正式raw逐字节通过，见[production-check.json](production-check.json) |
| 浏览器交互 | 候选PVP FAQ展开并跳到同批新手稿；公网PVP FAQ展开，点击战斗前瞻并展开切换FAQ，均显示新答案且保留中文路径，见[candidate-browser.json](candidate-browser.json)、[production-browser.json](production-browser.json) |
| 旧静态兼容 | 上一版1,979个文件全部保留，补入1,854个，所有重名摘要一致；公网旧JS抽验3/3通过，见[main-prepared.json](main-prepared.json)、[old-static-public-check.json](old-static-public-check.json) |
| 配置与其他服务 | 绑定、runtime及assets策略不变；另外七个服务的活动版本不变，见[runtime-preservation.json](runtime-preservation.json)、[cloud-before.json](cloud-before.json)、[cloud-after.json](cloud-after.json) |
| 源码与来源摘要 | 3,570份冻结源码及6份取证文件摘要核对，见[source-final-check.json](source-final-check.json) |

六篇攻略的三语正文、首页/版本/下载/列表均正常200、单H1、正式canonical；已更新页面HTML、完整RSC和预取为no-store，日文缺译保留noindex。预取按Next的路由响应验证，不要求它携带完整文章。

正式回归还检查当天首页、星布谷地、鸣潮莉莉、终末地版本、崩坏3、首页/星铁CMS接口、总sitemap和HI3旧路径301。Main sitemap仍4,418 URL，其中无限大196。71份正式raw排除Router交由原神、异环、蓝色星原、绿梦owner提供的20份文件，没有用Main候选的冗余文件冒充这些游戏的正式发布。

## 精确交付与回退

| 项目 | 值 |
| --- | --- |
| 源码目录 | `/Volumes/Work/Projects/gachia-discovery-homepage-20261130` |
| 上一Main | `5faef3de-5331-4e13-b18a-be185fae7a22` |
| 本批Main | `a284efb0-0368-4d8f-a821-e557861360f1`，100% |
| 模块SHA256 | `94f6c8b222fe2754e33a9a41e5860cd1cad6629093fdf87c8c445f1941a3d772` |
| 模块体积 | 12,954,844 bytes，低于64 MiB |

[main-upload.json](main-upload.json)记录精确上传与模块证明。[promote-main.py](promote-main.py)核对冻结来源、工具/配置/模块摘要、候选及浏览器结果和八服务活动基线后，将同一个UUID切流，没有在推广时重新构建。产物保存在本机`release-private/ananta-v2`。一次性写入脚本带intent防重，不应直接当成下一批可重复点击的发布按钮。

无限大仍由共享Main承载；本批是通过Payload选中记录发布后导出网站，不是新增D1正文同步或后台自动秒级上线。代码回退与CMS内容回退分别处理，先检查后续部署/编辑，再基于本批之前的UUID或选中记录快照操作，不能整库恢复覆盖后续内容。

## 下一批

两批已完成19篇中的6篇，剩余13篇攻略及角色/武器/材料等仍按[逐篇队列](/Users/robert/Documents/gachia/reports/ananta-audit-2026-11-30/guide-queue.md)推进。下一批固定为105属性、112进阶战斗、106装备：优先清除剩余矛盾反应、无敌帧/叠层公式、套装收益、强化阈值和回合制术语等无证承诺。

项目与全站问题背景见[初轮核查](/Users/robert/Documents/gachia/reports/ananta-audit-2026-11-30/README.md)，日常操作见[小批更新手册](/Users/robert/Documents/gachia/docs/ananta-payload-updates.md)。
