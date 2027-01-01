# B04：知更鸟／挽昼基础档案及燎源／锋御显示（2026-12-03）

状态：**Payload已发布，Main已上线并通过公网验收**。Main版本`0275d686-296c-4a39-9946-464caaf8aa64`承接100%流量，部署`d3dcc6f8-687c-41ad-a827-abda09cc10d7`；上一正式版本B03为`69b6f8f0-8cab-44ab-9c07-1103049a62a4`。构建源为`/Volumes/Work/Projects/gachia-discovery-homepage-20261130`。

## 本批交付

| 记录 | CMS ID | 已发布范围 |
|---|---:|---|
| 知更鸟 / Robin / ロビン | 3004（新增） | S级以太·防护、未明界域／Unknown Realm、官方立绘与CV、3.4实装状态、免费特别访客与璨光清音两种获取途径、三语摘要与正式来源 |
| 挽昼 / Sunbringer / サンブリンガー | 3005（新增） | S级燎源·锋御、罗斯凯利法／Roscaelifer、官方立绘与CV、3.4实装状态、燃夜为昼当前频道及截止、三语摘要与正式来源 |
| 克拉蕾·弗林特 | 2970（既有） | 只修正specialtyEn、descriptionEn、descriptionJa三处叶值：正式名称Armorer／鋭御，撤去英文专精未核实的旧说明 |

[知更鸟正式页](https://gachia.com/zh/zzz/characters/robin) · [挽昼正式页](https://gachia.com/zh/zzz/characters/sunbringer) · [角色图鉴](https://gachia.com/zh/zzz/characters)

知更鸟免费领取截至2027年2月24日05:59 UTC+8（日文06:59 JST），条件为绳网等级≥5、完成序章「兔与绳」并解锁活动；其限定频道截至2027年1月12日14:59服务器时间（日文15:59 JST）。挽昼当期频道同至1月12日14:59服务器时间。免费活动与限定调频分开记录，未将领取期限改成版本结束日。

官方英文属性为Genesis Flare，专精为Armorer；日文为燎源／鋭御。新增稳定键`genesis-flare`，保留旧`lumen`流明、`fire`火的既有含义，并兼容旧`锋御 (CN)`专精别名。详情、列表元数据、配装筛选／标签、比较、配队、抽卡手选和头像颜色使用共享显示映射。原配装专精大小写查找问题一起修复。

新档案只发布已核基础资料，技能正文与倍率、推荐音擎／驱动盘、词条、强度及配队保持空值。详情显示核验范围和来源，配装显示“尚未核验”，比较显示Not reviewed对应翻译。既有材料计算器路由仍不可访问；代码中两位新角色不会套用旧通用数量或物理属性兜底来生成估算，本批没有启用该路由。

## 来源与核验

保存国服／国际服／日服官方角色接口、12月2日更新说明、当前频道及版本现已开放公告于`sources/`。主要公告：国服167568／167524／167570，国际服与日服167559／167503／167562；角色ID国服166521／166978、国际服166651／167019。S级来自更新说明与国际服S图标，未把国服角色接口空的level-icon当作独立等级。阵营分类曾在官方角色页实看；证据摘要见`profile-evidence.json`。日文序章按公告复核为「兎と縄」。官方立绘转换为WebP，来源、原始尺寸和导出哈希保留。

## CMS与数据保持

- 先捕获3003条完整草稿／正式基线及17游戏，通过已安装Payload受控intake创建两条hold草稿，逐条审查后发布；正式读回与三条proposal一致。新增身份无重复，既有Claret身份／sourceRecord保持。
- 最终3005条记录，ZZZ212→214，角色62→64，基础资料已核列表36→38；33篇攻略未改动。其他3002条既有记录及17游戏正式／草稿全量逐对象保持，切流前再次复核一致。
- 定向导出正式值至两份raw镜像；61位其他既有角色逐对象保持，Claret只有以上三处叶值差异。三语搜索与games索引仅追加两位，既有62位索引名称、其他游戏及ZZZ其他类别保持。
- 193份data／manifest JSON中只改变两份角色raw及四份相关索引，其余187份逐字保持。全局generate:manifests未执行。
- 基线3633份源码，最终冻结3637份，共22份允许变更。原绝区零worktree定向同步；共享角色列表、metadata与索引只修改ZZZ部分，保留原目录其他游戏差异。原worktree仍不作整包生产构建源。

## 验证与发布

- 4文件32测试通过：新档案多语言metadata／列表／静态路由、属性／专精别名、获取期限、61位对象保持、Claret三处叶编辑、已核缓存与B03存储回归；类型检查及OpenNext构建通过。未声称全仓测试通过。
- 预览与公网各187项内容资源检查通过：133页、40项JS/CSS资源，以及raw、四份索引、站点地图、两张立绘、星铁动态API。新详情三语均可索引，canonical正确，站点地图均收录。
- 预览与公网各336项缓存检查通过，含新详情HTML／RSC no-store。搜索加载沿用fetch no-store；真实浏览器检查了三语名称、搜索按游戏区分、角色列表点击、立绘、Genesis Flare／燎源筛选、比较待核验状态、手选规划器与旧阵容说明。
- 公网已有角色列表标签重载显示64位，点击可进入新详情；知更鸟三语切换及日本语燎源筛选实看通过。浏览器回执为`browser-preview.json`、`browser-verification.json`。未在生产种入合成localStorage，未操作真实游戏账号。
- 候选一次上传，上传模块与云端下载字节证明一致。预览通过后只Main切100%，其他7服务部署及全部8服务路由／绑定／设置／子域保持；12份洛克最新档案正文、星铁79条动态记录及revision保持。
- 保留2083条上一版静态路径，碰撞内容逐字相同；模块SHA256 `df955ad416fe35b6c7ebb3b4560662551ff27942747ceedd9c2bab669690274c`。无Git提交、推送或自动化任务。

初次页面校验有四项因断言没有匹配“仍待补充／remain unreviewed”实际措辞而失败，浏览器已确认范围提示存在。修正校验脚本后重跑187项全部通过，未改候选内容、未重新上传。初次失败回执另存`preview-acceptance-initial.json`、`preview-pages-initial.log`。首次只读Cloudflare快照遇401，刷新既有Wrangler会话后成功读取，失败请求未做云端写入。外部Wrangler文档请求被403阻断，命令以项目本地4.148.0帮助和已验证发布合同为准。

## 限制与下一批

两位角色的完整技能、配装、材料数量和当前推荐配队仍待逐项核验；旧阵容与预算模型数值未在本批重审。材料计算器的新角色保护仅做类型检查，受既有路由限制未声称公网UI验收。未做本批移动视口覆盖或真实账号领取实测。

下一批B05：蜃炎梦火、星韵流彩两把当前频道音擎，逐条核60级面板与1星被动的完整条件、持续／叠层／触发规则及获取期，再通过Payload小批发布。本批未提前执行B05。

证据：`release.json`、`cms-verification.json`、`cms-prepromotion.json`、`proposal-verification.json`、`intake-plan.json`、`intake-result.json`、`cms-published.json`、`export-verification.json`、`index-verification.json`、`data-preservation.json`、`source-mirrors.json`、`runtime-*.json`、预览／生产acceptance与cache回执。CMS全量保留在本机GachiaCMS operations私有目录。
