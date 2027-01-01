# 洛克王国国际服第八批：Dimo、Meevy独立基础资料

2026-12-02，Asia/Shanghai。国际服game10在Payload新增并发布Dimo、Meevy两条资料，完成held草稿隔离、正式回读、限定导出、构建、候选验收及同UUID正式推广。中英日精灵目录累计四只官网基础资料，首页和版本页同步进度。

| Payload ID | 精灵 / 官网标签 | 官网身高 / 体重 | 正式中文页面 |
| --- | --- | --- | --- |
| 2988 | Dimo / ディーモ，Light / 光 | 0.54-0.78m / 5.5-7kg | [Dimo](https://gachia.com/zh/roco/characters/dimo) |
| 2989 | Meevy / ニャーブ，Flora / 草 | 0.53-0.75m / 3.62-4.6kg | [Meevy](https://gachia.com/zh/roco/characters/meevy) |

[精灵资料目录](https://gachia.com/zh/roco/characters)保留Sparka、Cerulla两条资料和四个其他历史条目核验入口。Meevy使用官网key形成独立URL，未替换、重命名或重定向历史meewee条目。所有四只详情均支持中英日。

## 内容与来源

新取[英文官网](https://rocokingdom.com/#page3)、[日文官网](https://rocokingdom.com/ja/#page3)，按page3相同key核对名称、属性标签、身高体重及简介。英文和日文分别引用官方原文，中文为编辑转述，保留官方英日名。官网选择器的名称及data-sprite索引关联Dimo的sprite-0.png、Meevy的sprite-1.png，两源实际GET为有效PNG并留SHA256。[来源](source-evidence.json)、[逐只核对](profile-source-evidence.json)、[复核决策](review-decision.md)。

网站仅提供官网原图链接，未将取证图放入public，也未恢复旧画像；来源核实不等于素材使用许可。Dimo的勇气、梦想文案与Meevy的性格、习性不推导技能、战斗强度、速度数值、逃跑机制、进化、稀有度或获取规则。测试已结束，正式版可获得性仍待公告。新取英日新闻各10篇，文章行与上一批相同，未取得新的正式发售日。[新闻比对](source-comparison.json)、[编辑诊断与接续](content-refresh-plan.md)。没有客户端、账号或奖励实测，也没有GSC、流量、排名数据。

## Payload与独立维护

- 新增`inline-rocoJinieProfiles`记录2988/2989，使用独立不可变导入源`packages/data/games/roco/profiles-v8.ts`，不修改上一批两条记录的sourceRecord。通过已安装统一导入器的单源限定计划完成，无CMS应用代码、schema或数据库表结构变更。
- 先验证held草稿不进入批准投影，再发布为published/hold=false、正式回读。[CMS验收](cms-acceptance.json)、[最终对账](cms-final-readback.json)。CMS总计2,989条，原2,987条的草稿和正式视图、17Games保持。CMS验收回执中的websitePublished=false是切流前状态，整批最终状态见[发布回执](release.json)。
- 冷备份`20261202T070605Z-29b2fd`完成实际隔离PostgreSQL恢复及媒体提取：[备份](backup-local.log)、[恢复](restore-check.log)。凭据、全库快照和单次写入intent留私有Application Support目录。
- 网站只消费正式回读生成的`packages/data/cms/roco-profiles.snapshot.json`。本批合并原2986/2987与新增2988/2989，原两成员逐字段保持，快照SHA256为`3435620b234edb04d9ef85c3a98d9d79a3f117cb1c358c5ec6405c31c5e02a62`。两个导入模板均不作为网页直接内容源。
- 解析器只扩展Dimo、Meevy两个key及各自固定官方图片路径，最多四条正式国际服记录，仍拒绝额外字段、错域、重复、无效日期、缺少翻译、草稿与hold。导出器按精灵key检查精确的导入来源路径和身份，二次读取防漂移，原子更新本地快照。[再次导出](export-readback.log)确认内容无变化。

维护现有四只资料时，在Payload编辑所需记录的现有JSON叶子并正式发布，再从唯一构建源导出四条正式记录；核对日期应使用实际复核日：

```sh
pnpm --filter @gachia/data exec tsx ../../scripts/export-roco-profiles.mts --ids 2986,2987,2988,2989 --checked-at 2026-12-02
```

导出不会修改CMS或切换网站流量，随后仍需测试、构建、候选验收、同UUID推广和公网复验。Payload Publish不会自动更新网站。新增成员或机制字段需新来源、受控导入计划和消费合同扩展。

## 页面与数据保全

新Dimo、Meevy地址显式加入三语静态参数，避免dynamicParams=false时新增CMS内容有记录却无页面；加入前排除已有角色ID，旧路由不重复生成。目录四资料卡与历史四链接分开。目录保留已有index、自canonical、HTML/HTTP三语alternates与sitemap；四详情保持noindex、自canonical、无HTML/HTTP hreflang及no-store。基础资料完善不视为完整图鉴或索引恢复批准。

全部91raw逐字节保持、镜像一致，30篇攻略（13篇来源更新、17篇设想归档）、原六条角色记录、图片归档和国际服事件2985快照保持。国服三语精灵目录及事件正文与切流前六页基线一致。[数据保全](data-preservation.json)、[国服基线](cn-pages-baseline/receipt.json)。

## 发布与验收

唯一构建源`/Volumes/Work/Projects/gachia-discovery-homepage-20261130`。发布前逐一核对上一批3,604文件；本批10个既有文件变化、2个新增（独立导入模板和复核决策），冻结3,606文件。原目录仅同步接续文档，未拿旧代码覆盖线上。

Main基线`e26e4394-9d4e-4c97-b3e4-d57d8b62447a`；候选与正式同UUID`926db6bf-79fb-423b-8b62-78587d9c79c7`，模块SHA256`c6dfd22bd102ba36ac673a1fc57304455ec04db5645fd14d358561f3f5d7621a`，13,287,840字节，封存`release-private/roco-v8`。上传不切流，候选通过后100%推广。bindings/runtime/assets规则及其他七服务保持。[制品](main-prepared.json)、[上传与模块身份](main-upload.json)、[运行规则](runtime-preservation.json)、[最终控制面](control-plane-final.json)、[最终发布回执](release.json)。

上版实际2,039个static全保留，补拷1,914个，碰撞hash一致；三条历史攻略实际script公网hash检查通过。[静态兼容检查](old-static-public-check.json)。未执行生产回滚，CMS隔离恢复与Worker回切是不同操作。

| 检查 | 实际覆盖与结果 | 证据 |
| --- | --- | --- |
| 本批相关回归 | web58 + data55 = 113通过；类型、raw release-ready与OpenNext构建通过；既有auth-dialog effect清理警告保留 | tests-recheck.log、data-tests.log、typecheck-final.log、release-ready.log、build.log |
| 全套范围说明 | 本批未重跑无关全套；上一批全data有180通过、1断言失败及7文件缺失历史证据，前批全web有已记录37失败，不宣称全库通过 | [上批全data日志](../roco-update-v7-2026-12-02/data-tests-full.log)、[前批全web日志](../roco-update-v6-2026-12-02/tests-full.log) |
| 候选HTTP | 23路径×三语×HTML/RSC/prefetch=207，另34控制请求，共241；91raw通过 | [候选检查](candidate-check.json) |
| 候选浏览器 | 首页、目录、Dimo中文、Meevy三语，共6状态及6次客户端导航；Dimo中文实际截图排版检查；所取error/warn为空 | [候选浏览器](candidate-browser.json) |
| 正式HTTP | 同241页面请求及91raw；按Main/原神/异环实际owner比较，含source-only预期404及旧条目/国服控制 | [正式检查](production-check.json) |
| 正式浏览器 | Meevy三语3状态及3次语言切换；Dimo由三语HTTP和候选浏览器覆盖 | [正式浏览器](production-browser.json) |
| 最终对账 | CMS2,989条双视图/17Games、8服务部署和资源、3,606冻结文件 | [CMS](cms-final-readback.json)、[控制面](control-plane-final.json) |

下一批可继续Vargyr、Duckiji，每批1–2只，按官网key建立独立身份、URL、来源及静态参数合同，不映射到外形相似的旧条目。完整技能、进化、获取和强度继续等待独立依据。[维护手册](../../docs/roco-payload-updates.md)。本报告中的导入、CMS发布、上传与推广脚本带一次性intent和固定基线，不能重跑作为下批。
