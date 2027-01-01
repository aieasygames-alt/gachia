# B08：薇薇安／橘福福潜能（已上线）

2026-12-03，Asia/Shanghai。Main `4d171326-dd9c-4ce8-9cdc-de9af020b2c8` 100%，部署 `f2cebb1a-41cc-4954-a4f4-951ac7f1bcaf`。累计构建源 `/Volumes/Work/Projects/gachia-discovery-homepage-20261130`；原worktree仅定向镜像。未Git提交／推送。

- [潜能指南·中文](https://gachia.com/zh/zzz/guides/v3-4-vivian-ju-fufu-potential-guide)、[English](https://gachia.com/en/zzz/guides/v3-4-vivian-ju-fufu-potential-guide)、[日本語](https://gachia.com/ja/zzz/guides/v3-4-vivian-ju-fufu-potential-guide)：三语完整正文、条件表、逐图出处、解锁／开关／试玩限制。
- [薇薇安](https://gachia.com/zh/zzz/characters/vivian-banshee)、[橘福福](https://gachia.com/zh/zzz/characters/ju-fufu)：新增3.4潜能入口；两名角色的CMS基础档案及数值保持。
- [3.4总览](https://gachia.com/zh/zzz/guides/v3-4-version-guide)：更新原“具体机制需核官方图片”说明，并链接新指南。

## 已核内容和边界

官方机制介绍167561共五张图，逐张下载保存原图和哈希并通过view_image人工核读；两处局部阅读裁图用于核对薇薇安名称与资源条件。图1为日常业绩、潜能剪影、潜能影像及开关；图2—3为薇薇安新增强化特殊技、星月诗篇、飞羽·盈、队友极限支援／强化特殊技联动；图4—5为橘福福核心被动、侠肝义胆、八面威风与虎啸条件。每节均链接对应原图，没有使用社区推荐作为机制或强度证明。

五张图带“开发中版本，请以正式上线内容为准”水印。页面正文开头及角色入口均明确这一边界；未冒充正式客户端逐项复测。只有图片明确的条件和数量被抄录，例如初始攻击力≥2800、接战能量不足60补到60、命中失衡首领获得100威风。未填写攻击力转冲击力比例、潜能逐级倍率、持续时间、返还数量、冷却、库存刷新或完整培养消耗。

活动单独说明167558确认指定队伍、音擎／驱动盘不可改、前后关卡可重复、各潜能试玩关卡奖励仅一次；综合更新167568补充主线第一章解锁丽都周纪的参与前置，以及2027年1月13日05:59 UTC+8截止。潜能养成与限时试玩分开，国服时间不套其他服。官方示例队伍有卡芙卡，指南提醒12月3日非当前UP；示例不进入本站实测最优队或抽取建议。英日为本站对国服资料的编辑译文，中文专名保留用于比对。

现有角色结构没有潜能专用字段，完整旧技能亦为空。本批执行计划中的独立指南替代方案，避免把潜能并入未激发的基础技能。旧档案、影画、配装、材料计算与强度榜均未改。

## Payload和数据保持

已安装CMS环境／应用守卫、unified-content合同哈希、unified-plan及record-mapping一致性检查通过。新指南受控intake创建held草稿3013；总览3002只编辑content和contentEn两个叶字段，安装合同同时验证当前值和原始sourceRecord.original。核稿后Publish并draft=false正式读回；总览held草稿期间的正式值保持到Publish。身份、sourceRecord不变。

全量正式／草稿3012→3013、ZZZ221→222；除总览3002外，原3011记录逐对象保持；17游戏完全一致。切流前再次全量快照验证。私有完整快照在GachiaCMS operations/zzz-v34-potentials-20261203，报告仅保留本批已公开值。

攻略34→35；除总览之外的原33篇攻略完全保持。角色64、音擎48、驱动盘26、材料37保持。193份数据／manifest JSON仅两份raw-guides改变，其余191份逐字一致，包括全部搜索和games索引。没有全局generate:manifests。三语新指南均有canonical、可索引状态和站点地图入口；总览既有日文正文回退／noindex边界保持。

## 工程与验收

冻结3647份源文件，显式变更6份：两份raw-guides、角色详情入口、middleware、缓存回归测试及材料批次保留测试。材料批次测试只接纳B08已发布3002的精确新值，其余旧记录仍与原快照逐对象比较。原worktree定向镜像；共享middleware仅替换ZZZ分支，保留其他游戏差异。

6套件45项相关测试、类型检查和最终OpenNext构建通过。候选226项内容／资源检查（166页、42项JS/CSS）与396项缓存检查通过；公网226项内容／资源检查（166页、42项JS/CSS）与396项缓存检查通过。覆盖B01—B08、六类raw、搜索／games索引、图片、站点地图、星铁动态API及洛克12个最新档案页面。

浏览器验收三语完整正文、开发中／编辑译文提示、两名角色入口、攻略列表和总览内链；390×844日文指南document clientWidth382／scrollWidth382，两张表格容器宽300、overflow auto，无全页横向溢出，viewport已复原。公网页面也重新核验。本批不声称游戏内试玩或伤害实测。

模块SHA256 `109264a4680b091bedb999989988d9dbd952b5df8f792c3b38d1f3512e8d0282`；上传后云端不可变模块字节证明通过。保留上一版2121条静态路径，碰撞均字节相同。fresh CMS和八服务快照后只切Main100%；其他7服务部署及8服务设置／路由／绑定保持，星铁79条动态记录和revision不变。

## 下一批

B09「拍卖大亨」入门指南。先核等级40、线索与竞拍、存盘产出上限／耐久、黑水基地撤离规则，区分常驻系统和1月13日关闭的限时内容；无实测时不写最优路线或收益保证。本批不提前执行B09。

B07材料阶段消耗、计算器入口和历史两条职业文案断言债务继续按其报告保留，B08没有扩大开放范围。后续批次仍需fresh CMS及生产基线，不能重跑本批写操作。

证据：release.json、sources/facts.json与images.json、proposal-verification、cms-verification／prepromotion、export-verification、source-files／changes／mirrors、data-preservation、runtime-prepared／upload／after、preview／production acceptance与cache、browser回执、测试／类型／构建日志。
