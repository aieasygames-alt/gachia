# 无限大 Payload 第六批上线

2026年11月30日18:48（Asia/Shanghai），CMS101基础探索、107进阶探索完成真实Payload草稿保存、隔离验证、发布和正式回读，再导出交付网站。已验收候选UUID切为Main的100%流量，正式域名验收通过。累计17/19篇攻略完成，剩104/113两篇养成与刷取。

| CMS ID | 正式页面 | 更新内容 |
| --- | --- | --- |
| 101 | [城市探索前瞻](https://gachia.com/zh/ananta/guides/nova-city-exploration-guide) | 按官网与Steam整理新启、重霄及场景、汽车/单车/航行/摆荡；撤无依据的固定四区、滑翔翼、传送优先与涌流探测；提供可玩后的短路线方法 |
| 107 | [探索收集核查](https://gachia.com/zh/ananta/guides/nova-city-advanced-guide) | 撤第三章/三把钥匙等固定解锁、120+/50+/20+数量、永久属性与每周刷新承诺；提供入口、条件、收集、奖励与复访记录方法 |

两篇中英标题、摘要、正文、标签与6组FAQ同步。保留原URL、分类、CMS身份/来源字段、全部字段和数组形状：标签5/6，FAQ3/3。两篇均无日文字段，日文路由仍英文回退并保持noindex。本批没有新增日译；第五批109/115既有日文及索引资格保持。

## 依据与内容边界

[source-evidence.json](source-evidence.json)记录本批重新抓取的6份官方/Steam页面，均200；HTML、响应头、解析文字和SHA256已保存。改前两篇公网快照见[public-before.json](public-before.json)，完整提案见[guide-proposal.json](guide-proposal.json)，审阅见[content-review.json](content-review.json)。

中文官网介绍“新启、重霄的凌云”，英文Steam介绍Nova City与Chongxiao；城市与环境描述不等于完整地图清单、正式分区、面积或解锁顺序。Steam明确列出汽车、单车、航行与楼宇间摆荡，但不能据此推导蛛丝装置、滑翔、传送系统、任意攀墙或具体性能。

旧稿的隐藏区域、章节与钥匙门槛、具体收集品数量/用途、重置周期和100%奖励缺少本轮足够依据，撤下确定性路线。未取得依据不证明相关系统未来不会存在。短路线、入口笔记与奖励记录明确以可玩版本实际系统为前提，没有把通用方法包装成游戏已有功能。

官网宣布2027年1月15日全球上线，Steam尚未开放游玩。商店日期栏1月14日和正文1月15日分别记录，未编造时区解释。本批没有客户端探索、视频逐帧分析、完整收集实测或流量/排名数据。

## CMS与范围保留

- [cms-acceptance.json](cms-acceptance.json)：两篇保存为held草稿，验证正式视图仍旧文，再发布为published/hold=false并回读；其中websitePublished=false是CMS阶段检查点，最终见[final-acceptance.json](final-acceptance.json)。
- 写前联合备份`20261130T104022Z-b60cfc`通过隔离数据库与媒体恢复检查。全量快照、备份、intent和回读保留本机私有目录；本批无失败写入重试。Cloudflare初次只读检查因会话过期401，使用项目固定版本刷新已有会话后重新完整核对，未改变权限或升级工具。
- [cms-final-readback.json](cms-final-readback.json)：完整2,984条库存与发布后快照一致；其他2,982条和17个Games不变，前15篇保留。
- [data-preservation.json](data-preservation.json)：91份raw仅无限大攻略中的2对象变化；其余17篇与排序保持，另外90份raw逐字节不变，两镜像一致。
- 比第五批仅改4个应用文件：两镜像、middleware、既有缓存测试。负向缓存对照移到仍未更新的养成页。累计9个跟踪文件改动保留，本轮无Git提交或推送，旧工作目录只更新文档。

## 网站验收

| 项目 | 结果 |
| --- | --- |
| 类型/回归 | 类型检查通过，2文件12测试通过，见[typecheck.log](typecheck.log)、[tests.log](tests.log) |
| 数据合同 | 91/91镜像一致，见[inventory.log](inventory.log)；不等于未审内容的事实认证 |
| 构建 | Next/OpenNext完成，见[build.log](build.log)，既有auth-dialog useEffect警告保留 |
| 候选网络 | 63 HTML、102 RSC/预取与其他页面/API/sitemap，共172项主检查和91份raw，见[candidate-check.json](candidate-check.json) |
| 正式网络 | 173项主检查及71份Main raw，见[production-check.json](production-check.json)；另验证总sitemap与HI3旧路径301 |
| 浏览器 | 候选与正式页面展开探索FAQ、点击两篇内链并确认新正文和中文路径，见[candidate-browser.json](candidate-browser.json)、[production-browser.json](production-browser.json) |
| 静态兼容 | 上版1987静态文件保留，补入1862个，重名hash一致；公网旧JS抽验3/3，见[main-prepared.json](main-prepared.json)、[old-static-public-check.json](old-static-public-check.json) |
| 配置/其他服务 | bindings、完整runtime、assets策略不变，其他7服务活动版本不变，见[runtime-preservation.json](runtime-preservation.json)、[cloud-final-check.json](cloud-final-check.json) |
| 最终摘要 | 3,570源码和6份官方取证hash通过，见[source-final-check.json](source-final-check.json) |

三语首页、版本、下载、列表和累计17篇攻略均200、单H1、正式canonical；HTML、RSC、预取及攻略raw为no-store。缺译日文保持noindex，109/115日文仍满足现有本地化规则。预取验证路由响应，不要求完整文章。Main sitemap仍4,418条，其中无限大196条；71份正式raw排除四个Router委派服务的20份文件。

同时回归当日首页、星布谷地、鸣潮莉莉、终末地版本、崩坏3与首页/星铁CMS接口。

| 发布项 | 值 |
| --- | --- |
| 前版Main | `86daa612-dc78-48e8-a3da-354093451a41` |
| 本批Main | `c2f744f8-328b-4c1f-a24b-27188d361922`，100% |
| 模块SHA256 | `261dd97a5161882bf3a942c53afc795200ae66f00fb86746daadd56f3591eb20` |
| 模块体积 | 12955140 bytes，低于64MiB |

[main-upload.json](main-upload.json)记录实际上传模块证明；[promote-main.py](promote-main.py)核对源码、工具、模块、配置、候选验收、CMS和八服务基线后推广同一UUID，切流时没有重建。产物封存`release-private/ananta-v6`；一次性intent脚本不能当作下批重复按钮。

无限大仍通过共享Main打包内容交付，CMS Publish本身不自动刷新网站。回退CMS与网站分别处理：先确认后续编辑/发布，再按选中快照或上一正式UUID操作，不能整库恢复覆盖后续工作。

下一批104角色养成、113刷取效率，核对阶段/材料、等级路线、固定体力比例和Boss上限。独立tier与44条角色、武器、材料实体及映射仍待核验，17/19仅是攻略进度。

接续：[逐篇队列](/Users/robert/Documents/gachia/reports/ananta-audit-2026-11-30/guide-queue.md)、[初轮核查](/Users/robert/Documents/gachia/reports/ananta-audit-2026-11-30/README.md)、[操作手册](/Users/robert/Documents/gachia/docs/ananta-payload-updates.md)。
