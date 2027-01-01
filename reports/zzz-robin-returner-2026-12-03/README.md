# B02：免费知更鸟领取与Steam／回归指南（2026-12-03）

状态：**Payload已正式发布，Main上线及公网验收完成**。Main版本 `05a29d47-a6ad-4d19-b924-55c0eb32867e` 承接100%流量，部署 `8d053f47-95ef-4f45-8043-df8cbae95d5e`。

## 内容交付

| CMS ID | slug | 本批结果 |
|---|---|---|
| 3003 | robin-free-claim-guide | 受控intake新增，领取条件、40级补给、赠盘默认锁定、三种期限与FAQ |
| 2759 | steam-3-0-start-guide | 保持身份更新，Steam已有账号／原服务器、国服回归与邀请条件 |
| 3002 | v3-4-version-guide | 总览新增领取指南内链，既有事实结构保持 |

[免费领取指南](https://gachia.com/zh/zzz/guides/robin-free-claim-guide) · [Steam与回归指南](https://gachia.com/zh/zzz/guides/steam-3-0-start-guide) · [兑换码页](https://gachia.com/zh/zzz/redeem-codes)

国服免费知更鸟需等级≥5、完成序章「兔与绳」并解锁活动，领取至2027年2月24日05:59 UTC+8；附升至40级补给及云岿如我2件＋雪兔梦游仙境4件，赠盘默认锁定。与新手绑定邀请码需10级、回归网页至1月13日05:59:59 UTC+8的条件分开。邀请最高340、绑定60、概率奖及库存奖分别说明。

当前卡池、版本结束、免费领取期限分别展示；预约阶段已结束。12月23日240与1月1日1600菲林仍为未来七日累计签到，充值返礼另计。兑换码页新增领取／回归／总览入口，保持0条确认有效及原11月27日代码核验日期，旧节目码未复活。

中文／英文完整正文，日语摘要明确英文正文回退，noindex并排除日语sitemap；中文／英文新指南进入sitemap。新指南加入HTML／RSC no-store，相关攻略链接限制到已核范围，避免旧错误奖励稿。

## 来源与边界

官方国服167550特别访客、167568更新说明、167574回归网页、167524频道等原始响应保留在`sources/`。Steam FAQ164753在真实浏览器重新阅读，列Europe／America／Asia／TW-HK-MO和账号绑定规则；其下载规则注明为2026年6月上线FAQ，未冒充当前客户端实测或最新空间要求。

没有使用真实游戏账号领取、绑定／解绑或测试重复获取转换；未声称最优配装、伤害比较或完整材料总量。国服日期不直接套给国际服。未接入本轮流量或Search Console数据；编辑估分见`content-review.md`。旧teamComps→缺位→抽卡候选链仍待B03修复。

## CMS与数据

CMS总记录3002→3003，ZZZ211→212。三条正式／草稿精确读回，其他3000条记录（含209条ZZZ）在两种视图均保持，17个game记录保持。攻略32→33，另外30篇及顺序保持。两份raw一致，其他90份raw、所有manifest、兑换码对象与状态保持。新增记录通过受控intake，不覆盖旧记录身份。

## 发布验证

实际共享Main构建源：`/Volumes/Work/Projects/gachia-discovery-homepage-20261130`。基线为B01 `965739b4-5493-4753-af46-a1a2a472a13a`；3631份源码先核对，最终7个允许差异；原绝区零worktree仅接收定向镜像，不能整包重建覆盖当前生产。

- 8文件42测试、类型检查、OpenNext构建通过；既有auth-dialog Hook清理警告保留。
- 预览：175项内容资源检查（124页、39资源），315项缓存检查通过。
- 公网：175项内容资源检查（124页、39资源），315项缓存检查通过。
- 浏览器候选检查领取正文、展开赠盘FAQ、Steam正文、兑换码入口点击跳转、英文语言切换及日语英文回退。390×844时页面scrollWidth382、clientWidth382，两张表各300宽，父容器300宽，无横向溢出，视口已恢复。正式浏览器观察见`browser-verification.json`。
- 保留2074条旧静态路径，碰撞字节一致；12份洛克王国最新档案正文和星铁79条动态发布及revision保持。
- 仅Main切流，其他7服务部署与全部8服务路由／绑定／设置／子域保持。上传模块严格校验SHA256 `757f92c5174aaac2ba072c6569fd5fe2398b278cad8325826c47037b4237c8cb`。
- 初次页面检查因解析器移除nav后再查导航链接而失败；保留`preview-acceptance-initial.json`，修正检查器后完整重跑。初次测试旧日期断言及类型检查错误导入已修，最终源码重新测试和构建。
- 无Git提交或推送，无定时任务。

证据入口：`release.json`、`cms-verification.json`、`cms-prepromotion.json`、`export-verification.json`、`data-preservation.json`、`runtime-*.json`、预览／公网acceptance和cache回执、浏览器回执及`next-priority.md`。私有CMS全量证据留在本机GachiaCMS operations，不复制到公开报告。
