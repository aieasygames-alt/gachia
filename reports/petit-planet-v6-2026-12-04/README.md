# 星布谷地 V6：服饰与染色指南已上线

日期：2026-12-04，Asia/Shanghai。按“继续补充内容”指令完成资料核验、两篇新稿、Payload审核、来源规则适配和正式同步。公开集合由revision 8、9篇更新到revision 9、11篇；原9篇逐字不变。

| CMS ID | 新页面 | 本次内容 |
| --- | --- | --- |
| 3017 | [星海唤舟指南](https://gachia.com/zh/petit-planet/guides/star-sea-outfits) | 寻梦星辰/寻梦星河活动期限、10次保底对象、基础/综合概率、重复服饰转换、套装奇巧、独立回礼与共享礼包限购 |
| 3018 | [国服发型染色指南](https://gachia.com/zh/petit-planet/guides/hair-dye-guide) | 鲜花全染、魔发泡泡挑染、两种花签的用途和转换方向、妮妙兑换途径、璀璨焕色泡泡概率与发色兑换期限 |

## 依据与范围

已通过浏览器阅读全文核对国服服饰活动167610、HoYoverse服饰活动167618、国服星海唤舟概率面板`gacha=1`及国服染色公告167437。关键引文、核验结果与未提供的信息见`official-review.json`；精确地址见`reviewed-new-source-urls.json`。

两区服服饰活动分别引用。HoYoverse截止按服务器时间，国服活动公告该处未单列时区；国服概率页06:00页眉不被用来推断开服时间。7.0000%基础概率和13.5654%综合概率明确来自国服两个服饰面板。10次保底不写成集齐全套或必出指定未拥有部件；不从回礼独立或礼包共享推导保底继承。

染色指南明确仅核实国服，不外推HoYoverse。保留每种普通发色16.6667%、额外璀璨焕色泡泡基础0.01%/综合1.348%/最多102次的不同适用范围；兑换比例、周期刷新、具体发色截止和保底继承仍以待核实范围处理。没有登录游戏、染色、唤舟、兑换或购买。完整首日任务路线仍保留原采集提纲，没有创建占位文章。

## 实际发布

1. 刷新CMS及公开revision 8、9篇，确认完整批准集合一致，保存全库两个视图。
2. 备份数据库与媒体至私有目录`~/Library/Application Support/GachiaCMS/backups/20261204T074509Z-270a03`；隔离恢复验证通过，计数为1位用户、3,016条内容、6份媒体，无在线库替换。
3. 只在星布谷地来源允许集合中增加四个精确URL，补充拒绝重复/附加参数、跨区服、其他gacha值及参数变体的测试。类型检查、9项测试和dry-run构建通过。
4. 上传候选，下载对应不可变版本并逐字节比较模块，验证bindings/runtime不变、预览noindex及canonical为正式域名，预览仍正常读取旧9篇；再将候选发布到100%。
5. 两篇受控创建hold草稿，验证批准导出未泄漏草稿正文；逐篇review核对完整输入并批准，再执行日常`publish:content`。新ID从CMS结果取得，为3017和3018。
6. 完整公开全文与11篇批准导出一致；13个页面为200、正式canonical且可索引，独立sitemap精确覆盖首页、目录及11篇文章。

正式Worker：`ca043e18-c396-44fd-91e8-3c4f788864d3`；上一版：`f2f85f86-656f-46dd-a439-86fcf8b179a6`。上传49.83 KiB，gzip 12.15 KiB，启动8ms。工程仅改`src/content.ts`与`tests/content.test.mjs`；模板、导航、样式、配置、CSS/JS和封面不变。来源允许集合从10条精确公告增至14条公告/面板地址。

CMS从3,016条增至3,018条；原有3,016条记录在草稿及已发布视图完全保留，17个游戏记录不变。未迁移、重装或替换CMS。Main、Router、原神、异环、蓝色星原、绿梦和staging七个服务的部署及不可变资源保持原样。内容同步没有再次部署Worker，未提交或推送Git。

## 验收与维护

首页与攻略目录自动列出11篇；浏览器读取两篇正式正文及来源链接，游戏内搜索“染色”和“唤舟”各返回对应新文，页面沿用既有深色样式。Main原搜索与全站总sitemap聚合仍按既有边界处理。

- 输入及依据：两份`*.input.json`、`cms-plans.json`、`official-review.json`、`content-plan.md`。
- CMS及同步：`cms-baseline.json`、`cms-draft-A-isolation.json`、`cms-approval-A.json`、`cms-preservation.json`、`content-receipt.json`、`publication-after.json`。
- 工程验证：`type-check.log`、`tests.log`、`build.log`、`candidate-verification.json`、`candidate-version.json`。
- 正式验收：`production-verification.json`、`deployment-preservation.json`、`static-assets-verification.json`、`browser-verification.json`。
- 最终清单：`release.json`、`source-files.json`、`delivery-checks.json`。全库原始记录、凭证及上传/下载原模块仅保存在私有operations目录。

后续同模板改文或新增文章，继续在3100 Payload审核发布并运行`pnpm --filter @gachia/game-petit-planet run publish:content`。遇到新来源，先核实并适配精确来源合同。下一批首日攻略需要正式任务前置、地点、交互与完成提示；当前不把本批规则指南冒充本站实测流程。

优先修复当前版本。若回退V5或更早代码，必须先核对后续编辑，审核并按当前CAS revision同步兼容旧来源规则的完整集合，回读后再部署旧代码并验收。V5拒绝本轮四个新来源，只回退代码会导致旧读取器拒绝整个当前公开集合；不得用历史快照覆盖后续编辑。
