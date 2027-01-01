# 洛克王国国际服第十一批：Sparka、Cerulla新版资料

2026-12-02，Asia/Shanghai。通过Payload新增新版来源身份记录，已完成草稿隔离、正式发布/回读、限定快照导出、构建、候选与正式验收、同UUID切流和最终对账。[发布回执](release.json)为passed。

| Payload | 对象 | 本批内容 | 线上页面 |
| --- | --- | --- | --- |
| 2994 | Sparka / 火花 | 新版原始来源、熔炼之火首领化、第一章果实奖励记载、复核4个关键技能、强化技与特性触发区别 | [Sparka](https://gachia.com/zh/roco/characters/sparka) |
| 2995 | Cerulla / 水蓝蓝 | 新版原始来源、命运钥匙首领化、第一章果实奖励记载、复核4个关键技能、水泡盾条件与魔法增效说明 | [Cerulla](https://gachia.com/zh/roco/characters/cerulla) |

## 来源与适用范围

原始出处升级为新版[BiliWiki火花 revision8132](https://wiki.biligame.com/nrc/火花?oldid=8132)、[水蓝蓝 revision8092](https://wiki.biligame.com/nrc/水蓝蓝?oldid=8092)。完整HTML、正文与hash见[source-evidence.json](source-evidence.json)。旧rocom S3页曾提示新版，当前两页包含后续赛季的获取记录；公开标记“CN BiliWiki · 2026-12-02 snapshot”，日期是取证日，并非客户端版号。

本批保持国服社区参考范围，国际服逐项数值、道具来源与完整使用前提仍未实测核对。火花→焰火16级→火神36级；水蓝蓝→波波拉16级→水灵36级。熔炼之火→烈火战神、命运钥匙→圣水守护来自新版进化栏，不写成到级自动获得首领形态。

两只果实的来源均为新版记载的“完成风眠省魔法手册第一章必修课程”；限时回流活动蛋仅作来源记载。英文数据库的“初始选择”与新版国服获取说明分别归属，不合成当前国际服领取承诺，不虚构野外坐标。英文术语仍引社区英文图鉴，日文效果为编辑翻译。仅使用少量事实、自行概述，不转载文章或图片。

8个关键技能的等级、威力、能耗复核后保持数值，吹火补明火系物理攻击。培养段说明力量增效、魔法增效为普通系状态技，不会自身触发火/水技能特性；水泡盾的应对强化有条件。自动种族值D档方法及局限保持，未发布国际服PvP实战名次。[审核决定](review-decision.md)。

## CMS来源保护与维护

首次尝试更新旧2990/2991来源字段，被CMS既有保护规则以HTTP400拒绝。随即全库双视图对账确认2,993条均未变，再用现有统一导入器新增不可变`community-v11.ts`来源身份。没有修改CMS保护规则、schema或数据库。旧2990/2991完整保留，网站四成员快照选择2992/2993（Meevy/Dimo）与新版2994/2995；不重复展示同一精灵。[保护与对账记录](cms-source-policy.json)。

日常编辑2994/2995的可编辑JSON叶子并发布；来源/revision受CMS保护，未来更新出处须沿已有受控来源新增流程。旧模板community-v9.ts、v10.ts与新v11.ts不可改写重导。导出全部当前四成员：

```sh
pnpm --filter @gachia/data exec tsx ../../scripts/export-roco-community.mts --ids 2992,2993,2994,2995 --checked-at 2026-12-02
```

后续使用实际复核日期。导出检查显式ID、game/kind、固定模板路径与locator、published/hold=false、精确来源、scope、三语、日期、数值及二次读取漂移，原子写本地快照，不写CMS、不自动上线。网页消费正式回读快照，SHA256 `ea818949b8581fd391c261b5117da2c2cdae2b4e100943eeeea6cd6d38df86fd`。

CMS现2,995条，其他2,993条双视图和17Games保持。冷备份`20261202T091944Z-4d4c23`完成实际隔离恢复。凭据、全库快照、失败尝试及一次性intent在私有Application Support目录。[CMS验收](cms-acceptance.json)、[最终回读](cms-final-readback.json)、[备份](backup-local.log)、[恢复](restore-check.log)。

## 发布与验证

唯一构建源`/Volumes/Work/Projects/gachia-discovery-homepage-20261130`。第十批3,616文件逐一对账后，本批修改5个既有文件、新增2文件，冻结3,618文件。91对raw、30篇攻略、四官方基础资料、Meevy/Dimo社区内容、事件、旧身份/图片和国服页面保持。详情noindex、自canonical、无hreflang、no-store及目录/sitemap规则保持。[数据保全](data-preservation.json)、[源清单](source-files.json)。

Main `34a61c6e-c6a1-449a-b4fb-7ea8de6bced9` → 已验收同UUID`495f1ef6-8449-4692-b9f4-4ce8343fbce9`，模块SHA256`160d544a71ea0a1506929c61d89e28ebe2c8eaa8c0cd8adb99b975c84d9e6f11`，13,337,069字节，封存release-private/roco-v11。旧版全部2,046个static保留，补拷1,921个，碰撞hash一致。其他七服务与bindings/runtime/assets规则保持，未执行生产回滚。[制品](main-prepared.json)、[上传](main-upload.json)、[最终部署对账](control-plane-final.json)。

| 检查 | 结果与证据 |
| --- | --- |
| 相关测试 | web54+data67=121通过；类型、raw release-ready、OpenNext构建通过，见对应log |
| 测试边界 | 未重跑无关全套；前批已记录的全web/全data失败仍为独立待办，不宣称全库绿 |
| 候选HTTP | 241页面/RSC/prefetch/控制请求+91raw通过，candidate-check.json |
| 候选浏览器 | 两详情三语6状态、6次header切换，中文技能表及进化说明截图检查，candidate-browser.json |
| 正式HTTP | 同241请求+91raw，按实际owner对照其他游戏数据，production-check.json |
| 正式浏览器 | 两详情三语6状态、6次header切换，production-browser.json |
| 最终对账 | CMS双视图/17Games、8服务资源、3,618冻结文件；历史真实script公网hash3/3通过 |

## 下批接续

四只基础资料与社区参考已建立。下一批优先Vargyr、Duckiji官方身份与独立URL，每批1—2只，再对照第三方机制；不能套用旧blazehound/catapawn/dustler身份。国际服实战评价仍需注明作者、测试版本、玩法与配队条件，可采用第三方观点，不必等待官方排名；不要将自动种族值档位当实战评价。

以本批2,995条CMS、Main UUID及3,618文件作为基线，不重跑本批一次性写入/上传/推广脚本。原`/Users/robert/Documents/gachia`仅同步维护说明和报告索引，不能用旧源码构建覆盖线上。
