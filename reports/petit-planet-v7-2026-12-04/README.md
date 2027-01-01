# 星布谷地 V7：第三方资料补充首日任务攻略已上线

日期：2026-12-04，Asia/Shanghai。按用户“通过第三方站点获取数据来补充”指令，使用公测当天公开玩家资料，新增一篇有明确范围的首日任务推进攻略。已完成Payload草稿、逐篇审核、批准及D1完整集合CAS同步；revision 9→10，共12篇，原11篇逐字不变。

- 正式页面：[首日任务推进攻略](https://gachia.com/zh/petit-planet/guides/beginner-first-day)
- Payload记录：3019，游戏ID17。
- 正式Worker：`479832b3-8b25-4df5-87f0-cfe3e32e141b`，100%。
- 首页自动出现“新手第一天”入口，游戏内搜索“首日”返回新文；独立sitemap为14条URL。

## 内容与证据

读取予樂Ler4ü于12月4日发布的视频原页面公开说明、章节与问答，以及巴哈姆特Goku（abdc0303）分享阿翊视频的开服新手帖正文，未将搜索结果署名误当论坛作者。独立整理故事备忘、露卡树、云果种植课堂、生态屋、创想卡、星球站点、友邻入住、新房屋和活动中心的节点检查，并补充地面采集、空手摇树、捕虫网、沙滩拾取和斧镐木料采集。

每条第三方来源均标明原作者及精确链接；活动中心的「奇迹花车广播」前置继续引用已核对的对应官方公告。正文区分第三方记录和本站排查建议；章节时间用于定位原资料，不用来推算完成任务耗时或证明严格前置关系。

YouTube播放与字幕导出要求登录，本批没有登录、取得完整字幕或宣称看过视频画面。玩家区服未标注，未采用其3级/40株、07:00换日、第二天旅行或旧测试固定升级费用作为通用规则；不保证兑换码当前有效性。Google AI概览及三测/前瞻稿仅用于发现候选，不作正式步骤证据。NPC坐标、每步精确前置、材料表、完成提示原文和统一首日终点仍待补，因此本篇定位为推进检查表与基础操作，未冒充本站亲测的完整逐任务路线。

依据与采纳/排除记录见`third-party-review.json`；实际输入见`beginner-first-day.input.json`。未复制第三方完整文章或视频字幕。

## 发布与保全

1. 刷新8服务基线及revision 9、11篇公开集合；全库两视图与17个游戏快照留于私有operations。CMS批准导出与公开全文一致。
2. 备份数据库与媒体`20261204T083613Z-861ff8`，隔离恢复通过（1位用户、3,018条内容、6份媒体）；未替换在线库。
3. 仅在星布谷地来源合同中加入两条精确第三方URL，保留14条官方公告/面板及官网主页规则，不放开整个YouTube或巴哈域名。增加来源变体拒绝测试及首日入口自动出现测试，错误文案改为已审核来源。
4. 类型检查、10项测试和dry-run构建通过。候选不可变模块与上传逐字节一致，bindings/runtime保持不变，预览noindex、canonical指向正式域名且旧11篇正常；只部署星布谷地Worker。上传50.05 KiB、gzip 12.26 KiB、启动7ms。
5. 新建hold草稿3019，批准导出不含草稿；review全文与输入完全一致后，按当前revision哈希批准。使用日常`publish:content`同步12篇并回读全文，此同步没有部署Worker。
6. 原3,018条内容在草稿及发布视图、17个游戏全部保留；最终3,019条内容。14个页面200、正式canonical且可索引，sitemap精确覆盖；原11篇、CSS/JS/图片保持不变。Main、Router、原神、异环、蓝色星原、绿梦和staging的部署及不可变版本资源均不变。
7. 浏览器核对新稿、五条来源、边界署名、首页入口、首日搜索结果及既有深色排版。未提交或推送Git。

## 日常更新与回退

后续补充已支持来源的正文，继续编辑3019并走Payload审核和`publish:content`，无需部署。新来源应先核实具体文章，再精确适配来源合同。不要用官网首页替代第三方事实的原链接。

优先修复当前版本。若回退到V6 `ca043e18-c396-44fd-91e8-3c4f788864d3`或更早，必须先核对后续编辑、审核并按当前CAS revision同步兼容其来源合同的完整集合，回读后再回退代码。V6拒绝本轮第三方URL，只回退代码会使旧读取器拒绝整个当前集合；不能直接覆盖历史快照。

维护入口：`apps/game-petit-planet/README.md`、`docs/petit-planet-payload-onboarding.md`及`docs/petit-planet-launch-day-plan-2026-12-04.md`。原完整流程采集提纲继续保留供后续补全，不因发布本篇而宣称所有步骤已核实。

## 验收文件

- 依据与输入：`third-party-review.json`、`reviewed-new-source-urls.json`、`content-plan.md`、`beginner-first-day.input.json`、`beginner-first-day.cms-review.json`。
- CMS与同步：`cms-baseline.json`、`cms-draft-A-isolation.json`、`cms-approval-A.json`、`cms-preservation.json`、`content-receipt.json`、`publication-before.json`、`publication-after.json`。
- 工程与正式验收：`engineering-scope.json`、`type-check.log`、`tests.log`、`build.log`、`candidate-verification.json`、`production-verification.json`、`deployment-preservation.json`、`static-assets-verification.json`、`browser-verification.json`。
- 最终清单：`release.json`、`source-files.json`、`delivery-checks.json`。全库原始快照、凭证和Worker上传/下载原模块仅留在私有operations目录。
