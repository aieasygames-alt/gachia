# 星布谷地 V5：公测日内容已上线

日期：2026-12-04，Asia/Shanghai。按已审阅的公测日规划完成两批 Payload 内容发布及一次星布谷地来源规则工程发布。最终公开 revision 8、9篇；本文记录实际执行，准备阶段历史仍保留于 `../petit-planet-launch-prep-2026-12-04/`。

## 线上内容

| 批次 | CMS ID | 页面 | 本次更新 |
| --- | --- | --- | --- |
| A | 2979 | [公测信息](https://gachia.com/zh/petit-planet/guides/launch-status) | 两区服官网已显示正式公测，保留区服时点及实时登录状态的适用范围 |
| A | 2980 | [下载与安装](https://gachia.com/zh/petit-planet/guides/reservation-download) | 更新公测日语境，按国服和HoYoverse整理渠道、正式客户端及旧测试包处理 |
| B | 2981 | [公测 FAQ](https://gachia.com/zh/petit-planet/guides/launch-faq) | 补齐「奇迹花车广播」、活动中心、一封信奖励及活动期限 |
| B | 3016，新建 | [公测福利](https://gachia.com/zh/petit-planet/guides/launch-rewards) | 整理预约奖励、累计七日登录及露卡树成长礼的条件、时间和领取建议 |

[游戏首页](https://gachia.com/zh/petit-planet)已自动显示“福利领取”快捷入口；攻略目录及游戏内搜索已包含新文。玩法前瞻2982、友邻2983、星球发射活动2984、配置3000、账号与选服3001的全文逐字不变。

一封信活动截止为2027年1月3日05:59:59（UTC+8）；累计七日登录共奇物海哨×10，按当地服务器时间6:00刷新；成长礼到30级累计小海哨×10。两种道具不合并宣传“20抽”，30级不作为首日必达目标。六份区服对应公告证据见 `official-review.json`，精确URL见 `reviewed-new-source-urls.json`。

本站未安装、登录或实际领奖；未确认的飞件补领失效期限、个人资格及旧兑换码当前有效性均保留明确边界。完整首日任务链尚缺正式版操作依据，`beginner-first-day`本轮没有创建或发布，采集提纲仍在准备目录。

## 发布与保全

1. 刷新公开 revision 6、8篇，并确认CMS八条完整记录哈希与准备包一致；全库以本次新鲜基线3,015条为准。
2. 数据库及媒体备份 `20261204T072709Z-a7e426` 通过隔离恢复，恢复计数为1位用户、3,015条内容、6份媒体；没有替换常驻库。
3. A两篇保存hold草稿、逐篇review/approve后，使用日常`publish:content`同步到revision 7、8篇。此时仍为V4代码，正文同步无需部署。
4. 工程仅追加六条已核实精确来源及对应测试，上传候选并检查云端模块逐字节相同、绑定和runtime保持一致、预览noindex且canonical指向正式域名，然后将星布谷地候选发布到100%。
5. B保存并审核FAQ和新福利稿，再同步到revision 8、9篇。新ID3016来自CMS实际创建结果，未预设编号。此次正文同步也没有部署Worker。

最终CMS为3,016条内容、17个游戏。除3条旧文更新和1条新建外，其余3,012条记录的草稿及已发布视图、游戏记录、已有文章身份和其他语言均保持不变。草稿导出检查未发现待审正文泄漏。Main、Router、原神、异环、蓝色星原、绿梦、staging七个服务的部署及不可变版本资源保持原样。

星布谷地正式版本：`f2f85f86-656f-46dd-a439-86fcf8b179a6`；上一版：`4e2cc291-cfcf-494b-ae1e-7194987c03f2`。工程只修改`src/content.ts`和`tests/content.test.mjs`，来源总数从4条精确公告增为10条；不接受任意公告参数或其他区服变体。模板、导航、配色、CSS/JS、封面及配置未变。上传49.63 KiB，gzip 12.13 KiB。未提交或推送Git。

## 验收证据

- `content-receipt-A.json`、`content-receipt-B.json`：两次完整批准集合同步回执，公开全文及revision回读通过。
- `cms-preservation.json`、`cms-preservation-A.json`、`cms-preservation-B.json`：全库两视图保全及实际ID；完整CMS记录只保存在私有operations目录。
- `cms-backup.log`、`cms-restore-check.log`：备份及隔离恢复结果。
- `type-check.log`、`tests.log`、`build.log`：类型检查、8项测试及dry-run构建通过。
- `candidate-verification.json`、`candidate-version.json`、`engineering-scope.json`：候选上传模块、来源合同及绑定/runtime核对。
- `production-verification.json`：9篇全文、标题和来源链接与CMS批准稿一致；11个正式页面为200、canonical正确、可索引；独立sitemap精确包含11条URL。
- `deployment-preservation.json`、`static-assets-verification.json`：七个其他服务和静态资源保全；内容同步没有再部署代码。
- `browser-verification.json`：浏览器观察首页9篇与福利入口、福利全文及六条来源、搜索“福利”得到FAQ和福利指南；390px文章标题与正文正常换行，临时视口已恢复。
- `release.json`、`source-files.json`、`delivery-checks.json`：实际发布清单、文件SHA及凭证/空白检查。

Cloudflare命令使用项目既有Wrangler 4.110.0；本轮读取[versions命令文档](https://developers.cloudflare.com/workers/wrangler/commands/workers/#versions-upload)及[权限文档](https://developers.cloudflare.com/workers/authorization/workers/)，核对本机认证具备Workers写权限。未升级依赖。

## 后续维护与回退

日常更新仍在3100 Payload修改中文title/body及reviewEvidence，审核发布、清除hold后，执行：

```sh
pnpm --filter @gachia/game-petit-planet run publish:content
```

现有模板新增文章同样按此流程自动进入游戏首页、目录、游戏内搜索和独立sitemap。未知来源需要先核实并适配精确合同。Main原搜索及全站总sitemap聚合继续沿用既有接入边界，本轮未扩展。

优先在当前来源合同上修复。V4不接受本轮六条活动来源，若D1仍保存它们，直接回退旧代码会导致旧读取器拒绝整个公开集合。确需回退时：先核对最新CMS及后续编辑，审核兼容V4来源规则的完整集合；按当前CAS revision同步并回读；再将上个星布谷地版本部署到100%并验收。不得直接覆盖历史快照，也不回退Main或Router。
