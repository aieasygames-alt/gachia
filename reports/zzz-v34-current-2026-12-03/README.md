# B01：绝区零3.4当前内容发布（2026-12-03）

状态：**已通过Payload发布并完成Main上线及公网验收**。Main版本 `965739b4-5493-4753-af46-a1a2a472a13a`，100%流量，部署 `4e3a6a7e-f884-4832-9f64-7aef329dd257`。

## 内容与入口

| CMS ID | slug | 结果 |
|---|---|---|
| 3002 | v3-4-version-guide | 受控intake新增，3.4总览、当前福利与活动日历、官方来源 |
| 2758 | v3-3-special-program-prep-guide | 保留URL，归档3.3旧频道、预约、节目码并链接当前总览 |
| 2778 | banner-schedule-guide | 更新当前代理人与音擎、知更鸟免费领取、区服与共享累计说明 |

[新3.4总览](https://gachia.com/zh/zzz/guides/v3-4-version-guide) · [当前卡池](https://gachia.com/zh/zzz/guides/banner-schedule-guide) · [3.3历史归档](https://gachia.com/zh/zzz/guides/v3-3-special-program-prep-guide)

首页、版本、事件、兑换码说明和工具中的当前状态入口已同步3.4；当前投影改用CMS3002，未推断下一版本日期。旧3.3显示历史参考／归档版本。卡池元数据与速览使用CMS内容，撤旧硬编码结论；三篇已核文章的相关链接限定为已核范围，避免带出旧980底片和错误角色定位稿。

当前频道至2027年1月12日14:59，版本结束1月13日06:00 UTC+8，免费知更鸟至2月24日05:59 UTC+8，三者分开。卡芙卡为1月1日后预告。240／1600菲林属后续七日累计签到；点映返礼有充值条件。国服简告与国际服完整调频规则分开引用，国服细则仍需客户端核验。旧失效节目码没有恢复有效。

## CMS与数据保持

3条草稿／正式视图精确读回；CMS3001→3002，ZZZ210→211，其他2999条全量对象在两种视图均保持，其中其他208条ZZZ及17个game记录保持。攻略31→32，其他29篇保持；两份raw镜像一致，其他90份raw与全部搜索manifest逐字保持。全局搜索不收攻略，本批不声称新增搜索实体。日语正文为英文回退，noindex且不进入日语sitemap；中文／英文新总览已收录。

## 构建与上线证据

实际构建源：`/Volumes/Work/Projects/gachia-discovery-homepage-20261130`。先核3631份源码与洛克王国第22批正式发布一致，才定向应用本轮内容；最终20个允许差异。原绝区零worktree已镜像本批定向修改，但不能作为覆盖当前Main的整包构建源。

- 初始候选13文件91测试通过；最终正文回退修正后6文件52测试通过（含新增空翻译回退回归用例）。最终类型检查、OpenNext构建通过；既有auth-dialog Hook清理警告保留。
- 预览：169项内容资源检查（118页、39项资源），306项缓存检查通过。
- 公网：169项内容资源检查（118页、39项资源），306项缓存检查通过。
- 浏览器实查正式首页→版本→新总览→当前卡池、总览FAQ、旧3.3归档；最终候选验证日语英文正文及390×844布局，表格无横向溢出，视口已恢复。
- 保留2070条旧静态路径，碰撞文件完全相同；12份洛克王国最新档案可见正文、星铁79条动态发布及revision均与正式基线一致。
- 仅Main切流；其他7服务部署与全部8服务路由、绑定、设置、子域配置保持。
- 模块SHA256：`54f5f6c4627409c4d611efff9349ba19d2d4d9143a6fc8d5ec6404185e9437a6`。上传字节、模块下载和版本绑定严格核对；前两候选没有接正式流量。未Git提交或推送。

## 候选修订与验收预期修正

第一候选因旧相关稿混入及归档标签不足被替换；其页面检查在错误的“日语英文回退应进sitemap”断言停止，验收预期已修正。第二候选发现新总览contentJa为空字符串阻止正文回退，修ZZZ内容访问器并新增回归用例后完整重建为最终第三候选。卡池图片分隔使英文正文正常分为两个prose块，历史摘要提及“预约已结束”及短归档正文也属正常，相关验收断言已校正，失败证据留档。缓存资源目录由错误的报告目录改为真实artifact路径，预览补核两项immutable JS/CSS，公网直接执行完整306项检查。

## 下一批

B02：免费知更鸟领取独立指南、Steam／回归指南及兑换码页相关说明。B03另修旧teamComps缺位自动传入抽卡候选与localStorage迁移；本批仅明确其未核边界。角色、装备、盘、材料实体依B04以后逐项核验，不将总览中的名称误当已完成入库。

证据入口：`release.json`、`cms-verification.json`、`cms-prepromotion.json`、`data-preservation.json`、`runtime-prepared.json`、`runtime-upload.json`、`runtime-before.json`／`runtime-prepromotion.json`／`runtime-after.json`、`preview-acceptance.json`／`production-acceptance.json`、`preview-cache.json`／`production-cache.json`、`browser-preview.json`／`browser-verification.json`及`next-priority.md`。私有CMS全量和凭据在本机GachiaCMS operations中，不复制到公开报告。
