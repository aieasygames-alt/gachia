# B11第三批：驱动盘进阶与代理人养成（已上线）

2026-12-04，Asia/Shanghai。Main `ab942cd9-d0ae-447b-93d5-628385d0dfdf` 100%，部署 `1a186488-a317-4abb-b1f0-5f4ef881c23f`。累计构建源 `/Volumes/Work/Projects/gachia-discovery-homepage-20261130`；原worktree定向镜像，无Git提交／推送。

- [驱动盘进阶](https://gachia.com/zh/zzz/guides/drive-disc-advanced-guide)：主属性／副词条／套装条件分开核，保留基线→选单件候选→设强化预算→记录替换结果。
- [代理人养成](https://gachia.com/zh/zzz/guides/agent-progression-guide)：当前关卡与队伍瓶颈→阶段／技能／音擎／盘／材料投入表→一次明确动作→复核。

## 本批纠错与适用范围

驱动盘旧稿混淆属性类别，将冲击力、能量自动回复和属性伤害写进通用副词条排序；并有超过50%面板、4件套固定多10—15%、统一1:2暴击比、+9淘汰线和最省体力副本等未核断言。现撤下这些操作建议与旧简化套装表，改为有具体记录项、比较条件和预算停止条件的替换流程。

养成旧稿把等级→音擎→核心→技能→盘当通用顺序，主C必先拉满，并统一规定技能优先级。本批按实际解锁、触发与队伍瓶颈重写，区分异常精通／异常掌控，体力称谓改为电量／Battery Charge；撤下每10级统一突破、活动装备普遍足够、未经逐件核对的锻造与完整材料估算。

中英标题、摘要、正文、FAQ2与tags6同步，现有键集合不增减。两页没有搜索／速览／日期结构字段，因此沿用已存在的标题／摘要metadata回退，复核日期写在正文。日文保持英文正文／noindex，页面增加明确日文回退提示，日文sitemap排除。下一步卡片按两篇具体目标配置，相关卡片限定已审核范围。

沿用B05／B06装备与B07材料、B11b指南的已有审核范围并提供内链，来源回执哈希见evidence.json。未新增机制数值、完整材料总量、客户端配装／技能对照或掉落效率实测；不是全库毕业配方。星之碑／赤翼夜曲详情数值与来源说明不变。

## Payload与数据保持

安装桌面／应用守卫、unified-content固定哈希及unified-plan／record-mapping一致性通过。2769（drive-disc-advanced-guide）与2771（agent-progression-guide）是既有held记录，本次合同验证当前值与sourceRecord.original→held→审阅读回→首次Publish→draft=false精确读回；无新记录和重复导入，身份与sourceRecord保持。

全量正式／草稿各3015记录，ZZZ224，17games保持；仅2769／2771变化，其他3013条逐对象相等。切流前再次复核CMS。37篇攻略中其他35篇不变，含B11a归档与B11b两篇。角色64、音擎48、驱动盘26、材料37保持。193数据JSON仅两份raw-guides变化，其余191和搜索／games索引保持。

## 验收与发布

冻结3647源文件，本批6份变化：两份raw-guides、middleware、缓存测试、材料历史保留测试、指南详情页。原worktree定向镜像，不覆盖其他游戏。历史测试仅接纳本批两条精确正式回执，其他历史对象继续完整比较。

6套件45项相关测试、类型检查与最终OpenNext构建通过。候选247项内容资源（187页、42项JS/CSS）、438项缓存；公网247项内容资源（187页、42项JS/CSS）、438项缓存通过。三语言路径、正文／FAQ／metadata、列表、sitemap、六类raw、索引及既有内容回归都已覆盖；实际浏览器语言切换、FAQ与移动布局检查见browser-preview／browser-verification。

首个零流量候选在浏览器检查时发现日文提示缺失，已归档为superseded-preview；仅修复这两页提示后重新构建、测试和上传最终候选，未重复CMS写入，首个候选未切流。最终模块SHA256 `c1fa1216e1a1bc700bbe7618d20de539cba7a3115818b3d1c42e219e92122a62`，配置SHA256 `bccbf48ecacfe4cb0cd82ce64eedbc678a064fae4a756bbe69ee60c121599434`。云端不可变模块身份通过，保留前版2132静态路径且碰撞字节一致。仅Main切100%，其他7服务部署、8服务配置／路由／绑定保持；星铁79动态记录与revision、洛克12档案保持。

## 后续

B11前三小批完成，整体仍待后续。下一批优先resource-farming-guide与farming-route-guide，核对来源、刷新、体力称谓与效率断言，每批1—2篇。只读预审见next-batch-audit.json：重点是丁尼购买体力、专业调查／模拟作战等来源混用、核心技能8级与固定主C满级前置。fresh建立CMS／源码／云端基线，不重跑本批写入。

B07新角色阶段材料／计算禁用、calculator旧路由回首页与两条旧职业标签测试债务，B08潜能数值／成本，B09产率／离线／撤离损失，B10完整玩法数值仍开放。私有全量快照位于GachiaCMS operations/zzz-progression-guides-20261204。
