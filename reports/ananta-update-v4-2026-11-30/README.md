# 无限大 Payload 第四批上线

2026年11月30日17:25（Asia/Shanghai），102基础榜、111进阶榜、103配队已通过真实Payload完成草稿保存、隔离验证、发布和正式回读，再导出交付网站。同一个已验收候选UUID已切为Main的100%正式流量，公网验收通过。

| CMS ID | 页面 | 更新结果 |
| --- | --- | --- |
| 102 | [角色强度信息核查](https://gachia.com/zh/ananta/guides/esper-tier-list-guide) | 撤SS/S/A、必练、最强职能与固定变榜周期；列官网当前展示名字，说明展示不等于完整可用名单或强度排序 |
| 111 | [培养优先级判断](https://gachia.com/zh/ananta/guides/esper-tier-advanced-guide) | 撤分职业榜、固定三人培养顺序、PVP与跨版本保值承诺；补目标、问题、成本和角色比较方法，与102分工 |
| 103 | [团队条件核对](https://gachia.com/zh/ananta/guides/team-building-guide) | 撤固定四人、必带治疗、最佳属性队与中期通关保证；补可用角色、技能衔接、团队与多人规则的区别 |

三篇中英标题、摘要、正文、标签及9组双语FAQ同步。保持原URL、分类、身份/来源字段、字段集合与全部数组形状（含标签数量5/6/5、FAQ数量3/3/3）。日文仍为英文回退并保持noindex，没有宣称完成日译或客户端测试。

## 依据与边界

[source-evidence.json](source-evidence.json)记录本批新抓取的6份官网、Steam与玩法页面，均200；HTML、响应头与解析文字保存在`sources/`。官网当前展示队长/CAPTAIN、时夜/SHIYE、塔菲/TAFFY、里希/RICHIE、璎珑/YINGLONG、赛默/SEYMOUR。展示顺序不是强度顺序，也不能推导完整可用角色池、星级、属性、技能或获取方式。

官方文字支持不同角色、组建团队与武术动作战斗方向，没有取得足以支持旧评级、必练顺序、固定四人或对应反应阵容的完整规则及同条件测试。Steam多人/合作标识也不证明战斗角色人数、联机玩家人数或存档互通。

官网宣布2027年1月15日全球上线，Steam尚未开放游玩；页头1月14日与正文/官网1月15日的差异没有编造成确定时区说明。缺少依据只限定本轮来源，不证明角色或系统不会出现。通用比较与资源决策方法明确以实际可玩规则为条件。

完整提案见[guide-proposal.json](guide-proposal.json)，审阅见[content-review.json](content-review.json)，改前线上三篇保存在`public-before/`。质量维度是Codex依据页面的编辑估计，不是独立人工认证、80项审计、流量数据或实测。未逐帧分析视频。

**独立节奏榜与图鉴仍待核验。** 导航中的独立tier页使用其他记录，本批保持不变；三篇正文都明确它和旧角色数值不构成本批评级依据。本次不宣称已纠正全站所有排名入口。

## 保存与范围保留

- [cms-acceptance.json](cms-acceptance.json)：实际保存held草稿，确认正式视图仍为旧稿，再发布为published/hold=false并正式回读。此回执的`websitePublished:false`是当时检查点，最终网站状态见[final-acceptance.json](final-acceptance.json)。
- [save-reconciliation.json](save-reconciliation.json)：首次102草稿保存因标签数组多一项被合同拒绝；完整库存回读确认草稿、正式视图和Games均未变化。原intent与提案私有归档后，修正标签数量并增加递归形状预检，再完成发布；未绕过CMS校验或修改服务代码。
- 写前新备份`20261130T091620Z-196d03`已完成隔离数据库/媒体恢复验证。凭据、备份及全量CMS快照保留本机私有GachiaCMS目录。
- [cms-final-readback.json](cms-final-readback.json)：2,984条内容与发布后快照一致；其他2,981条和17个Games对象不变，前9篇原样保留，累计12篇。
- [data-preservation.json](data-preservation.json)：91份raw只改无限大攻略文件中的本批3个对象；其余16篇、ID与排序保留，另外90份raw逐字节不变，packages/public两镜像一致。
- 比第三批只改4个应用文件：两份攻略镜像、middleware、既有缓存测试。累计9个跟踪文件差异保留前三批；本轮未提交或推送Git，未覆盖旧工作目录的其他应用修改。

## 验证与交付

| 检查 | 结果 |
| --- | --- |
| 类型/回归 | 类型检查通过，2文件12测试通过，见[typecheck.log](typecheck.log)、[tests.log](tests.log) |
| 数据合同 | 91/91镜像一致，见[inventory.log](inventory.log)；不代表未审内容事实合格 |
| 构建 | Next/OpenNext完成，见[build.log](build.log)，既有auth-dialog useEffect依赖警告仍在 |
| 候选网络 | 48 HTML、72 RSC/预取与其他页面/API/sitemap共127条主检查，另91份raw，见[candidate-check.json](candidate-check.json) |
| 公网网络 | 共128条主检查，另71份Main正式raw，见[production-check.json](production-check.json)；额外检查总sitemap与HI3旧路径301 |
| 浏览器 | 候选与正式域名展开新FAQ、点击站内链接并验证新正文和中文路径，见[candidate-browser.json](candidate-browser.json)、[production-browser.json](production-browser.json) |
| 静态兼容 | 上一版1983个静态文件保留，补入1858个，重名摘要全部一致；公网旧JS抽验3/3，见[main-prepared.json](main-prepared.json)、[old-static-public-check.json](old-static-public-check.json) |
| 配置/其他服务 | 绑定、完整runtime与assets策略不变，其他7服务活动版本不变，见[runtime-preservation.json](runtime-preservation.json)、[cloud-final-check.json](cloud-final-check.json) |
| 摘要保留 | 3,570源码和6份官方取证摘要通过，见[source-final-check.json](source-final-check.json) |

累计12篇更新攻略的中英日页面、首页/版本/下载/列表为200、单H1、正式canonical，HTML、完整RSC、预取及攻略raw为no-store；缺译日文保留noindex。预取按路由响应验证，不要求包含完整文章。三语只读页面检查按语言限制为3个并发，raw仍为4个并发，以缩短批次验收时间。

正式回归还涵盖当日首页、星布谷地、鸣潮莉莉、终末地版本、崩坏3及首页/星铁CMS接口。Main sitemap仍4,418 URL，其中无限大196。71份公网raw排除Router委派原神、异环、蓝色星原、绿梦owner提供的20份文件。

| 精确发布项 | 值 |
| --- | --- |
| 上一正式Main | `830c2baa-334d-4f20-8feb-10fbe642dce9` |
| 本批Main | `2f0b01cf-e742-426e-806d-92f4e4bdd9d5`，100% |
| 模块SHA256 | `6b2d9e7d3ec4def6c32e8efc9a1be808d3e860866d0a0bb04fef3862f9d11eab` |
| 模块体积 | 12954988 bytes，低于64MiB |

[main-upload.json](main-upload.json)记录实际上传模块证明。[promote-main.py](promote-main.py)核对源码、工具、配置、模块、候选与浏览器结果、CMS回执及8服务活动基线后推广同一UUID，没有切流时重建。封存产物在`release-private/ananta-v4`。执行脚本带一次性intent，不能直接当成下一批重复发布按钮。

无限大仍由共享Main读取打包内容，本批没有新增后台Publish自动上线或D1正文同步。网站与CMS内容回退分别处理：先检查后续发布/编辑，再按上一正式UUID或本批选中快照操作，不能整库恢复覆盖后续内容。

累计完成12/19篇攻略，剩7篇。下一批97预约、109商业化、115玩法FAQ，分别明确问题、补一手依据并删面向站长的编辑文案；101/107城市、104/113养成刷取与独立tier、角色、武器、材料仍待核验。

接续：[逐篇队列](/Users/robert/Documents/gachia/reports/ananta-audit-2026-11-30/guide-queue.md)、[初轮核查](/Users/robert/Documents/gachia/reports/ananta-audit-2026-11-30/README.md)、[操作手册](/Users/robert/Documents/gachia/docs/ananta-payload-updates.md)。
