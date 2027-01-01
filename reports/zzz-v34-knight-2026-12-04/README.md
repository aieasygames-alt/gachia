# B10：骑士初临入门指南（已上线）

2026-12-04，Asia/Shanghai。Main `6c8405ab-8535-4d69-a1be-bcbd98ec83ea`100%，部署`d9710dc6-9508-4d9a-a42e-fb9968f36aff`。累计构建源`/Volumes/Work/Projects/gachia-discovery-homepage-20261130`；原worktree仅定向镜像，无Git提交／推送。

- [中文攻略](https://gachia.com/zh/zzz/guides/v3-4-enter-the-knight-guide)、[English](https://gachia.com/en/zzz/guides/v3-4-enter-the-knight-guide)、[日本語](https://gachia.com/ja/zzz/guides/v3-4-enter-the-knight-guide)：完整三语正文、四幕推进与占用重置两张表、初次参与清单及来源。
- [3.4总览](https://gachia.com/zh/zzz/guides/v3-4-version-guide)：中英正文新增骑士指南入口，保留B08潜能和B09拍卖段。

## 内容依据与边界

fresh获取官方中文167568、英文／日文167559，记录列表原文、时间和SHA256。三语文字对应确认：等级45、四幕首要／次要、初始4试用、每委托两队、骑士徽记兑换与累计营地、契约之印和契约之章、过热切队／超载负面、成功占用及重置规则。另存167548文本及图片URL，未核其GIF、不作B10玩法依据；本批无图片机制转写。

前幕全部首要完成解锁下一幕，次要不影响推进；首要S评价解锁活动代理人与推进规则分开，不把活动名簿解锁写成永久获得。次要有契约之印奖励；专属头像要求通关全部委托，不把第四幕解锁或只做首要当满足。排行榜称号随排名变化，不保证固定档位。

同一代理人自有／试用不可同场，但跨不同委托占用独立。成功后同幕占用；失败退出不更新，也不解释成清空先前占用；重置更新占用并清评价，跨幕独立。CN“评价记录”、EN“completion records”、JA“クリア記録”的措辞差异明确，未推断一键释放全幕、记录恢复和补领细则。

契约指定位置相关羁绊计数额外+1，日文原文为2人分，未当成增加实际出战位或所有羁绊统一+1。过热与超载分别说明，无固定秒数轮换、无限接力或伤害保证。累计徽记与可用余额分开，不推断花费降营地。

国服／英文截止2027年1月13日05:59 UTC+8，日本语告知06:59 JST为同一时刻；未套拍卖单独的05:59:59秒精度。三语为本站编辑整理，用词与官方各语言文本核对，不把引用范围外的其他服时间自动视为已核。

没有正式客户端逐关实测；全试用名单、敌人、S门槛、热量阈值／速度／冷却、羁绊倍率、商店价格与盲盒概率、重置粒度／恢复、完整任务奖励及排行线仍未核。清单是编辑建议，不是强制链或最优／满奖励保证。

## Payload及数据保持

已安装桌面环境／应用守卫、unified-content合同哈希与unified-plan／record-mapping一致性通过。新增held指南3015，审核Publish后draft=false正式读回；总览3002只改content／contentEn，updatedAt原已为12月4日故保持。身份与sourceRecord不变；无重跑写入。

全量正式／草稿3014→3015、ZZZ223→224；除总览外原3013记录逐对象保持，17游戏完全一致，切流前再次全量验证。完整私有快照在GachiaCMS operations/zzz-v34-knight-20261204，报告只保留本批公开值。攻略36→37，其余35篇完全保持；角色64、音擎48、盘26、材料37不变。

193份数据JSON仅两份raw-guides改变，其余191份及所有搜索／games索引逐字保持，未全局generate:manifests。新指南三语可索引、canonical和sitemap通过；总览JA正文回退／noindex保持。

## 工程与验收

冻结3647份源文件，5份变化：两份raw-guides、middleware、缓存测试、材料历史保留测试。材料测试只接纳B10总览精确正式回执，其他旧对象仍比较；无放宽材料计算边界。原worktree定向镜像，共享middleware仅更新ZZZ分支，其余游戏差异保留。

6套件45项相关测试、类型检查和最终OpenNext构建通过；候选232项内容资源（172页、42项JS/CSS）、408项缓存，公网232项内容资源（172页、42项JS/CSS）、408项缓存全部通过。覆盖B01—B10、六类raw、搜索／games索引、图片、sitemap、星铁动态API及洛克12最新档案。

浏览器检查详见browser-preview.json／browser-verification.json，仅记录实际观察。模块SHA256`4c4fe01362013af812c3a323011a473b9000d3a6b5c05d178b6464da5cbe3ed3`，配置SHA256`54295d793c59810f679fd398394ed18ca0b5cb7aa6abe93be4f2ebd814b35304`；云端不可变模块证明通过。保留前版2125静态路径，碰撞字节一致。仅Main切100%；其他7服务部署与8服务配置／路由／绑定保持，星铁79动态及revision、洛克12档案保持。

Wrangler4.148.0的versions upload／deploy本地help已读；远程versions文档返回403，使用项目固定transport及安装版命令证据，未升级依赖或变更绑定。初始只读云快照遇旧OAuth401，whoami刷新既有会话后重新只读成功；未在不明写状态下重试。

## 下一批与开放项

按主计划B11先做`v3-0-version-guide`1条历史归档，撤错误奖励和角色定位，保持中英标题／摘要／正文及列表一致；再按每批1—2条处理装备／养成旧稿未核最优断言与内链。本批未提前执行。

B09交接曾将B11口头指向工具复核；本批按主计划表校正，计算器债务作为独立开放项保留，不挤掉B11旧稿清理顺序。B07新角色阶段材料／计算禁用、calculator既有白名单回首页、两条旧职业标签测试债务继续保留。B08潜能正式实测与数值成本、B09收益／离线／撤离细则及本批未核数值不冒称完成。无全库测试通过声明。

证据：release、sources/manifest与facts、editorial-review、CMS／prepromotion、proposal／export、source／data保持、runtime、preview／production acceptance与cache、browser回执及测试／类型／构建日志。后续fresh基线，不重跑本批CMS写入。
