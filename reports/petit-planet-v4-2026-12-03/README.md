# 星布谷地：公测前内容更新回执

2026-12-03（Asia/Shanghai），按站长授权完成计划中的今天批次A、B：更新4篇、新增2篇，公开集合从revision 4、6篇依次更新到revision 5、6篇及revision 6、8篇。内容经3100 Payload挂起草稿、逐篇审阅、批准后，由日常命令同步独立D1。全文及线上页面验收通过。

## 已发布内容

| 处理 | Payload ID | 页面 | 内容变化 |
| --- | --- | --- | --- |
| 更新 | 2979 | [公测时间](https://gachia.com/zh/petit-planet/guides/launch-status) | 12月4日9点、预下载及准备顺序，国服与HoYoverse分别写明 |
| 更新 | 2980 | [下载与安装](https://gachia.com/zh/petit-planet/guides/reservation-download) | 各区服三平台官方路径、旧测试包处理及预留空间 |
| 更新 | 2981 | [公测FAQ](https://gachia.com/zh/petit-planet/guides/launch-faq) | 服务器、手柄、预约里程碑、领奖条件、过期活动及历史兑换码范围 |
| 更新 | 2984 | [星球发射活动](https://gachia.com/zh/petit-planet/guides/planet-launch-event) | 标题、摘要及首段明确网页参与已结束；保留符合资格者同账号建角条件 |
| 新增 | 3000 | [配置要求](https://gachia.com/zh/petit-planet/guides/system-requirements) | PC、iOS、安卓最低与推荐配置，预留空间及设备支持边界 |
| 新增 | 3001 | [账号与选服](https://gachia.com/zh/petit-planet/guides/account-server-guide) | 国服统一「露卡之心」与HoYoverse四服、账号/渠道、不可转服和网页活动账号 |

2982玩法前瞻和2983友邻介绍逐字未变。旧文URL、身份及其他语言保持不变。首页为[星布谷地](https://gachia.com/zh/petit-planet)，目录自动展示8篇，配置和选服快捷入口已经显示；尚未发布的首日与福利文章不显示入口。

## 官方依据与范围

`official-review.json`记录完整官方阅读结果及五张配置原图URL。已阅读全文核对国服FAQ167456、HoYoverse FAQ167464、设备清单167465三张原图，并重读星球发射167105原规则。国服公告写12月4日9:00，原文未单列时区；HoYoverse明确同日9:00 UTC+8。配置预留空间为PC 18GB、iOS 10GB、安卓12GB，不作为实测下载流量。

本轮官网已改版，未重新确认11月29日记录的兑换码当前有效性；FAQ将其明确标为历史资料，未承诺可用。没有安装客户端、登录游戏、建角、兑换、组队、领取奖励或进行性能实测。浏览研究时预约入口曾到登录框，未输入凭证；预下载按钮已查看，未完成安装。首日操作、福利实操及钓鱼种植仍等待正式版依据，不提前发布通用空文或编造流程。

## 工程发布边界

只部署`gachia-game-petit-planet`，从`20e100e6-4c1b-4509-a17c-9d620806760f`更新至`4e2cc291-cfcf-494b-ae1e-7194987c03f2`，流量100%。部署ID与时间见`release.json`。三个工程文件发生变化：

- `src/content.ts`：原公告167105继续允许，精确增加HoYoverse167464/167465，以及国服`https://planet.mihoyo.com/news?tab=0&detail=167456`；不开放任意新闻或附加参数。
- `src/render.ts`：首页标题改为“公测指南与新手攻略”，固定介绍及入口标签适配开服准备；快捷入口只展示已发布文章。
- `tests/content.test.mjs`：覆盖精确区服来源及公开集合快捷入口、撤回行为。

导航、配色、资源及绑定/runtime保持原样。上传49.29 KiB，gzip 12.10 KiB，云端启动13 ms。Main、Router、原神、异环、蓝色星原、绿梦、staging七个服务的部署及不可变版本资源均与本轮新鲜基线相同。两次正文同步没有再部署Worker。不得把当前较旧的根Main/Router源码整包覆盖生产。

## 验收与CMS保全

- 类型检查、7项测试和dry-run构建通过；候选下载ETag匹配不可变版本，云端模块与本地实际上传字节完全一致，预览只读原revision 4并带noindex。
- 两批挂起草稿期间，批准导出均保留旧公开版本，未泄露草稿。公开revision 5、6分别全文回读，与各批CMS批准导出一致。
- 8篇文章、首页及目录共10个正式页面返回200，canonical为正式URL且可索引；独立sitemap为同一10条URL，所有来源链接与CMS一致。
- 浏览器查看新配置、选服及过期活动首段；搜索“配置”返回新文，搜索“服务器”返回新选服及FAQ。390×844首页主视觉和两列快捷入口显示正常，临时viewport已恢复。
- 四个静态资源的公开SHA256与本轮前基线完全相同，保留站长提供的封面。
- CMS基线为2,999条，本轮更新4条、新增2条后共3,001条。其余2,995条在草稿和已发布视图完全保留，17个游戏记录不变；未重装、迁移或替换常驻数据库。
- 写入前备份`~/Library/Application Support/GachiaCMS/backups/20261203T054848Z-575900`已通过隔离PostgreSQL恢复及6个媒体文件解压检查。

核心证据：`release.json`、`cms-preservation.json`、`cms-draft-A-isolation.json`、`cms-draft-B-isolation.json`、`production-content-sync-A.json`、`production-content-sync-B.json`、`production-verification.json`、`deployment-preservation.json`、`browser-verification.json`、`static-assets-verification.json`、`source-files.json`及`delivery-checks.json`。备份和操作凭证保存在用户私有目录，未复制秘密到报告。没有Git提交或推送。

## 后续编辑与回退

继续在同一Payload后台筛选星布谷地；每批1—3篇，经核对来源、草稿、审核发布且hold=false后执行：

```sh
pnpm --filter @gachia/game-petit-planet run publish:content
```

修改现有文章保留ID；同模板新文章使用受控`cms draft`生成身份，具体步骤见`apps/game-petit-planet/README.md`。日常正文及支持的元数据更新只同步内容；新增来源、模板或固定首页文案才做对应工程发布。总sitemap聚合与Main原搜索的既有边界没有在本轮扩展，不承诺搜索引擎即时收录。本轮没有创建定时任务。

回退到V3必须先核查当前CMS及后续改动，审核一个符合V3来源规则的完整集合，使用当前CAS revision同步并回读，再将星布谷地代码回退到`20e100e6-4c1b-4509-a17c-9d620806760f`并验收。V3不接受本轮三个新公告来源，直接回退代码会让旧读取器拒绝整个当前集合并返回503。不要直接覆盖旧快照；优先在当前来源合同上修复。本轮未执行回退。
