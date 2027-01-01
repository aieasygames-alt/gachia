# B11首批：3.0—3.1旧版本指南归档（已上线）

2026-12-04，Asia/Shanghai。Main `d96e6cb3-1a4d-4bf4-a4eb-838ea7c525ec` 100%，部署 `43e389d0-8cf9-4ad0-8d6b-b6434c9966e1`。构建源 `/Volumes/Work/Projects/gachia-discovery-homepage-20261130`；原worktree仅定向镜像，无Git提交／推送。

[中文归档](https://gachia.com/zh/zzz/guides/v3-0-version-guide) · [English](https://gachia.com/en/zzz/guides/v3-0-version-guide) · [日本語入口，英文正文](https://gachia.com/ja/zzz/guides/v3-0-version-guide)

## 本批结果与依据

旧稿混用3.0／3.1／3.2且称当前版本，含980底片必领、未经核实的角色属性／定位、无条件抽取建议、旧卡池日期和驱动盘+20等系统断言。本次撤下这些表格和承诺，保留网址及CMS私有原稿，改为明确的历史归档、更正表与当前资料入口。同步中英标题、摘要、正文、搜索信息、速览、FAQ和标签；日文搜索／速览明确英文正文回退，继续noindex并排除日文sitemap。

fresh保存官方CN167568、EN／JA167559列表原文、获取时间及SHA256，仅用于当前3.4资料入口；没有将其作为已撤3.0历史说法的证据，也未宣称官方从未发布过对应说明。未重建完整3.0历史年表。当前入口含3.4总览／版本、卡池、免费知更鸟、Steam、材料、配队条件、潜能、拍卖、骑士和兑换码，各目的页保留自身审核范围。相关卡片使用既有已审核列表，避免重新露出未核旧稿摘要。

## CMS与数据保持

已安装桌面环境／应用守卫及unified-content合同验证通过；只修改既有叶值，没有新增键或新记录。既有held记录2772此前从未Publish，本次held审核后首次发布该记录并draft=false正式读回；记录身份、sourceRecord及原稿完全保持。无重复写入。

CMS正式／草稿均3015，ZZZ224，攻略37；其余3014记录与17games逐对象保持，切流前再次全量核对。角色64、音擎48、驱动盘26、材料37保持。193数据JSON仅两份raw-guides改变，其余191份及搜索／games索引逐字保持；其他36篇指南完整保持，无全局generate:manifests。

## 工程与验收

冻结3647源文件，6份改变：两份raw-guides、缓存middleware、缓存测试、材料历史保留测试、指南详情的ZZZ相关卡片白名单。历史保留测试仅接纳B10总览3002与B11归档2772精确正式回执，其余旧对象仍完整比较。原worktree定向镜像，共享文件保留其他游戏差异。

6套件45项相关测试、类型检查和最终OpenNext构建通过。候选235项内容资源（175页、42项JS/CSS）、414项缓存；公网235项内容资源（175页、42项JS/CSS）、414项缓存通过。覆盖B01—B10及本批中英／日文回退归档、六类raw、索引、图片、sitemap、星铁动态API和洛克12最新档案。实际浏览器观察见browser-preview／browser-verification。

模块SHA256 `9fec8e5335c057715dd122b83be2fb0332b36c9fc5211284aeae0e0c8c7b0434`，配置SHA256 `210668a8c471bf3803c4b663fa309ffca310126df03427cc901e7cb6f1546005`；候选云端不可变模块证明通过。保留前版2127静态路径，碰撞字节一致。只切Main；其他7服务部署和8服务配置／路由／绑定保持，星铁79动态及revision、洛克12档案保持。初始只读快照OAuth401后刷新既有会话，未在不明写状态下重试。首轮内容验收的CN／JA摘要断言漏算既有ensureMetaLength后缀，修正验收期望后重跑；未更改CMS或应用源。

## 下一批与开放项

B11仅首批归档完成，装备／养成旧稿清理仍待执行。下一批fresh基线，先检查`drive-disc-guide`与`w-engine-guide`两篇旧指南，每批1—2条：撤未核最优、必刷与收益保证，区分机制事实／编辑建议／历史适用范围，补已审核内链；不直接覆盖已修配队、属性、命破文章。

B07新角色阶段材料／计算禁用、calculator既有白名单回首页与两条旧职业标签测试债务仍保留；B08正式客户端潜能数值／成本、B09收益／离线／撤离细则、B10全试用／敌人／S门槛／热量／商店／重置细则仍未核。未宣称全库测试或完整历史重建通过。后续不重跑本批CMS写入。

完整证据位于本目录：release、sources、editorial-review、proposal、CMS、export、source／data保持、runtime、候选／公网验收、浏览器与测试／类型／构建日志。私有全量快照保存在GachiaCMS operations/zzz-v30-archive-20261204。
