# 洛克王国国际服第十二批：Vargyr、Duckiji官网基础资料

2026-12-02，Asia/Shanghai。两条资料已通过Payload发布、正式回读与限定导出，网站已完成候选和正式验收，同UUID切流。[最终回执](release.json)为passed。

| Payload | 官网英日身份 | 官网属性标签 | 身高 / 体重 | 线上地址 |
| --- | --- | --- | --- | --- |
| 2996 | Vargyr / デモルガ | Havoc / 悪 | 1.23-1.76m / 74-92kg | [Vargyr](https://gachia.com/zh/roco/characters/vargyr) |
| 2997 | Duckiji / ダッキージ | Common / ノーマル | 0.65-0.94m / 14.6-17.6kg | [Duckiji](https://gachia.com/zh/roco/characters/duckiji) |

## 内容与范围

新取[英文官网](https://rocokingdom.com/#page3)、[日文官网](https://rocokingdom.com/ja/#page3)，用相同key核对名称、属性标签、身高、体重和简介。官网选择器分别对应sprite-4.png、sprite-5.png，有效PNG已取证但只提供原图来源链接，没有在public发布图像副本。[完整来源](source-evidence.json)、[逐只字段与图片hash](profile-source-evidence.json)、[编辑决定](review-decision.md)。中文为编辑转述，英日保留短篇官方原文。

Vargyr胸毛保护、敏捷前爪文案不确定防御、速度、伤害或技能；Duckiji聪明、触摸偏好、对发光物的兴趣不确定寻宝、好感度、掉落或捕捉机制。本批是两只基础资料，机制留待下批独立研究。原四只国服社区技能参考保留其区服范围，不套给新身份。两语新闻各10篇与上次官方取证一致，没有取得新的正式发售日期；未做客户端、账号或奖励实测，没有GSC/流量/排名数据。[新闻比对](source-comparison.json)、[本批诊断与接续](content-refresh-plan.md)。

## Payload独立更新

通过既有已安装统一导入器，仅导入新不可变来源`packages/data/games/roco/profiles-v12.ts`的两条`inline-rocoJinieProfiles`记录，先held草稿隔离，再published/hold=false、正式回读。CMS代码、schema和数据库表结构未改。CMS现2,997条，原2,995条双视图与17Games完整保持。[CMS验收](cms-acceptance.json)、[最终对账](cms-final-readback.json)。

冷备份`20261202T094433Z-e4786f`完成实际隔离PostgreSQL恢复与媒体提取，未替换在线数据库。[备份](backup-local.log)、[恢复](restore-check.log)。凭据、settings、全库快照和一次性intent保存在私有Application Support目录。

网站消费正式快照`packages/data/cms/roco-profiles.snapshot.json`，现选择2986/2987/2988/2989/2996/2997，SHA256 `516dc25450066bf1785a16eb2e144b752dc78fd1450984987fb695f326b9cd91`。原四成员逐字段保持；模板仅作不可变导入身份，不直接作为网页内容源。日常在Payload编辑相应正式记录的可编辑叶子并发布，再导出全部六成员：

```sh
pnpm --filter @gachia/data exec tsx ../../scripts/export-roco-profiles.mts --ids 2986,2987,2988,2989,2996,2997 --checked-at 2026-12-02
```

后续核对日期用实际日期。导出校验game/kind、按key固定来源路径/locator、published/hold=false、三语和官方域、固定图片映射，二次回读防漂移，原子写快照；不写CMS、不自动上线。来源身份不可改写重导。

## 页面与保全

[精灵目录](https://gachia.com/zh/roco/characters)累计六只官网展示基础资料，中英日独立URL、首页/版本进度同步。动态参数从正式快照生成，新地址构建和公网均通过。解析器上限扩到6个固定key；middleware同步新增地址的no-store与无HTTP hreflang规则。六详情继续noindex、自canonical、无HTML/HTTP hreflang；目录既有index、alternates和sitemap策略保持。没有据基础资料完成宣称完整图鉴或恢复详情索引。

四个旧未核身份URL完整保留，未按外形映射、重命名或重定向；91对raw、30篇攻略、已有四只官网与社区资料、事件及旧图片保持，国服六个三语目录/事件控制页与正式基线正文一致。[数据保全](data-preservation.json)、[国服基线](cn-pages-baseline/receipt.json)。

## 发布与验证

唯一构建源`/Volumes/Work/Projects/gachia-discovery-homepage-20261130`。逐一核对第十一批3,618文件后，修改10个既有文件、新增2文件，冻结3,620文件。Main `495f1ef6-8449-4692-b9f4-4ce8343fbce9` → `7f3fae9d-13bb-4a82-b4b5-9f19b7a5867b`，模块SHA256 `2d3d1ed3f92b459cef14111df6b27ee59f3e2f80e92c99fa373c1dd635edbedf`，13,344,169字节；封存release-private/roco-v12。候选上传不切流，通过验收后同UUID100%切流。bindings/runtime/assets规则及其他七服务保持，未执行生产回滚。

上一版全部2,048个static保留，补拷1,923个，碰撞hash一致；三条历史实际script公网hash通过。[制品](main-prepared.json)、[上传](main-upload.json)、[运行规则](runtime-preservation.json)、[静态兼容](old-static-public-check.json)、[最终控制面](control-plane-final.json)。

| 检查 | 结果 |
| --- | --- |
| 相关回归 | web57+data42=99通过，类型、raw release-ready、OpenNext构建通过 |
| 范围 | 未重跑无关全套；既有全web/全data失败仍为独立待办，不宣称全库绿 |
| 候选HTTP | 259页面/RSC/prefetch/控制请求+91raw通过，含新两只三语路由 |
| 候选浏览器 | 两只三语6状态、6次header切换；目录六卡与新详情客户端导航另核 |
| 正式HTTP | 同259请求+91raw，按Main/原神/异环实际owner比较 |
| 正式浏览器 | 两只三语6状态、6次header切换 |
| 最终对账 | CMS2,997条双视图/17Games、8服务资源、3,620冻结源文件通过 |

## 下批接续

优先研究Vargyr、Duckiji的技能、进化、获取和强度观点，可使用第三方资料，注明区服、版本/取证时间和作者/方法。官网视频文件名只是检索线索，不能据此将国际身份、国服实体或旧URL自动视为相同；先建立可引用依据，再补机制。国际服实战排名仍需注明测试环境，不将自动种族值榜当PvP结论。

以CMS2,997、当前Main UUID、3,620文件作为下批基线。勿重跑本批一次性写入/上传/推广脚本。原`/Users/robert/Documents/gachia`只同步维护文档和报告索引，不从旧代码构建覆盖线上。
