# 无限大Payload第一批上线

2026年11月30日14:42（Asia/Shanghai）已将核验过的候选切为Main 100%流量，正式域名复验通过。真实Payload的99、110、114三条先保存草稿、验证隔离、发布回读，再导出到网站；CMS published与公网交付均已完成。

| CMS ID | 正式页面 | 本批结果 |
| --- | --- | --- |
| 99 | [下载与Steam预约](https://gachia.com/zh/ananta/guides/download-install-guide) | 官网/Steam/PS入口、愿望单与下载区别、Windows字段及TBD、DLSS、App Store落地异常 |
| 110 | [上线前节点](https://gachia.com/zh/ananta/guides/version-roadmap-guide) | 已公布日期与待确认节点；删除无依据的固定版本周期、每版角色数和扩图承诺 |
| 114 | [上线日期与平台FAQ](https://gachia.com/zh/ananta/guides/release-date-beta-pc-faq) | 官网2027年1月15日、Steam已确认、商店日期差异与预约/测试边界；正文和FAQ一致 |

同步无限大首页简介、版本入口和下载页，更新核验日期及推荐文章。中英正文同步；日文仍采用既有英文正文回退并保持noindex，未宣称完整日译。历史发表日期字段没有伪装成新发表时间。

## 证据与范围

- [全站审计](/Users/robert/Documents/gachia/reports/ananta-audit-2026-11-30/README.md)：196个sitemap URL、32个实际额外链接及3个gacha探针，共231个不同成功URL；65条CMS内容盘点、19篇逐篇审阅和实体/模板问题归类。页面200不等于内容事实已核实或所有交互已实测。
- [逐篇更新队列](/Users/robert/Documents/gachia/reports/ananta-audit-2026-11-30/guide-queue.md)与[日常更新手册](/Users/robert/Documents/gachia/docs/ananta-payload-updates.md)。下一批为98新手、108PVP、100战斗；剩余16篇及角色、武器、材料尚待逐批核验。
- [一手来源清单](/Users/robert/Documents/gachia/reports/ananta-audit-2026-11-30/sources/verified-manifest.json)：官网全球发行口径为2027年1月15日，Steam头部本次为Jan14、介绍为Jan15，不擅自解释为时区差异或设置统一开服倒计时。配置没有补造CPU/GPU、容量和帧率。
- [CMS操作验收](/Users/robert/Documents/gachia/reports/ananta-audit-2026-11-30/cms-acceptance.json)记录CMS发布时状态；其中`websitePublished:false`是当时的真实检查点，网站最终状态以本报告及正式验收为准。
- [末次CMS回读](/Users/robert/Documents/gachia/reports/ananta-audit-2026-11-30/cms-final-readback.json)：三条均published/hold=false，其余2,981条内容及17个Games对象与操作前相同。身份、来源、字段集合、FAQ形状和19篇顺序均保留。
- 备份`20261130T062034Z-512f79`已在隔离数据库/媒体目录恢复验证通过。完整快照和凭证只在本机私有GachiaCMS目录，未迁移/重装CMS或重置数据库。

## 实际交付与验证

| 检查 | 结果 |
| --- | --- |
| 类型检查 | `tsc --noEmit`通过，见[typecheck-final.log](typecheck-final.log) |
| 定向回归 | Ananta与version-snapshots两文件，12项通过，见[tests-final.log](tests-final.log) |
| 完整应用构建 | Next/OpenNext完成，见[build.log](build.log)；已有auth-dialog useEffect依赖警告仍在 |
| 原始数据保留 | 91份中只改`ananta/raw-guides.json`；其中只改三条、其余16篇不变；另90份完全一致，见[data-preservation.json](data-preservation.json) |
| 候选网络验收 | 21个HTML、18个RSC/预取、其他页面/API及sitemap，共46条主检查，另91份raw逐字节通过，见[candidate-check.json](candidate-check.json) |
| 正式域名验收 | 21个HTML、18个RSC/预取、其他页面/API及sitemap，共47条主检查，另71份Main实际承载raw逐字节通过；另检查总sitemap和HI3旧路径301，见[production-check.json](production-check.json) |
| 缓存与SEO | 本批三篇及首页/版本/下载/列表均no-store；HTML、完整RSC和预取分别核对。canonical保持正式域名；日文缺译noindex保留 |
| 浏览器交互 | 候选与公网均实际展开Steam FAQ，点击下载准备并在新标签验证落地正文，见[candidate-browser.json](candidate-browser.json)、[production-browser.json](production-browser.json) |
| 旧静态资源 | 旧1,976个不可变文件全部保留，复制1,852个，重名逐字节相同；见[main-prepared.json](main-prepared.json)。公网额外抽验旧JS见[old-static-public-check.json](old-static-public-check.json) |
| 配置与其他服务 | 绑定保留；runtime及资产策略只增加无限大raw攻略no-store，见[runtime-preservation.json](runtime-preservation.json)；其他七服务活动版本均不变，见[cloud-before.json](cloud-before.json)、[cloud-after.json](cloud-after.json) |

正式验收还包含当天首页鸣潮3.8/星布谷地、星铁CMS API、鸣潮莉莉、终末地版本、崩坏3及其旧路由，Main sitemap仍为4,418 URL，其中无限大196。71份公网raw排除了Router交由其他owner的原神、异环、蓝色星原、绿梦数据；没有把候选Main上的这些冗余文件当作它们的正式发布。

首次预览直连超时后使用本机已有代理，未调整WAF。预取首轮断言误要求完整文章，而Next实际返回路由骨架；保留[candidate-prefetch-first.log](candidate-prefetch-first.log)及[prefetch-boundary.txt](prefetch-boundary.txt)，改为分别验证完整RSC正文与预取MIME/缓存后通过，未修改应用或重传候选。初次测试Header类型推断报错已修正，最终类型检查及12项测试通过；未把被测试器忽略的不存在文件计入测试数。

## 精确版本与源码

| 项目 | 值 |
| --- | --- |
| 源码目录 | `/Volumes/Work/Projects/gachia-discovery-homepage-20261130` |
| 分支 / 起点 | `codex/discovery-homepage-cms` / `f57159d20899acde2d26d4b30bfbee0d8dabe5cf` |
| 上一Main | `7e2192ee-9dd3-453d-9e10-37b2a7baec20` |
| 本批Main | `5faef3de-5331-4e13-b18a-be185fae7a22`，100% |
| 模块SHA256 | `914bec101b00b4fc9e07ac5d68e50021b9fe8d0ddefccd8a6b35eb4d7ea84e3d` |
| 模块体积 | 12,954,785 bytes，低于64 MiB限制 |

9个已跟踪应用/测试文件是本批唯一应用差异，未提交或推送Git；报告另存。3,570个冻结来源文件摘要见[source-files.json](source-files.json)，上传前、推广前及最终均核对。封存产物位于本机`release-private/ananta-v1`，精确上传回执见[main-upload.json](main-upload.json)。[promote-main.py](promote-main.py)先核对八服务基线、模块/工具/配置摘要、浏览器验收与候选，再推广同一个UUID，切流没有重新构建。

无限大属于共享Main，因此此次只编辑和导出单游戏三条内容，网站交付仍发布Main。CMS状态本身不触发正文云同步。星铁/星布谷地已有D1发布副本机制，无限大未接入相同的正文快更新合同；后续可以另用一小批接通已审核攻略，不能把本轮交付称为任意游戏字段自动即时发布。

## 回退与后续

网站上一UUID及其原始产物仍在本机。本批已保留旧资源；若需回退，应先读取当前活动版本与后续变更，再推广兼容版本。CMS三条内容回退是另一项操作：基于本机发布前快照只恢复选中记录，重新草稿/复核/发布/导出。不能用整库备份覆盖后续编辑，也不能只回滚Worker就认为CMS已回退。

下一批优先修98的错误日期/商业化承诺、108的无依据PVP赛制、100的属性反应矛盾。再逐步处理属性/装备、双榜/配队、角色身份、武器与材料。所有“未获得一手依据”的结论仅限本轮来源，不代表证明游戏永远不存在该机制。
