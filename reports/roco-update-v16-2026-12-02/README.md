# 洛克王国国际服第十六批：Meevy与Dimo技能选择实例

2026-12-02，Asia/Shanghai。本批通过Payload更新既有2992/2993的三语培养分析。已完成Payload发布、候选验收、同UUID切流与公网复验，[发布回执](release.json)为passed。

| 记录 | 页面 | 新增内容 |
| --- | --- | --- |
| 2992 | [Meevy](https://gachia.com/zh/roco/characters/meevy) | 抓挠/藤绞/徒长回能、休息回复与棘突取舍、酶浓度调整的条件防守 |
| 2993 | [Dimo](https://gachia.com/zh/roco/characters/dimo) | 克制伤害触发、物理/魔法路线与魔攻强化、漫反射同属性最多一招 |

两只中英日各四段：适用范围与三个情境。首页增加两只实例入口，版本说明同步。技能值、学习等级、来源、进化、获取、榜单方法保持，没有新增精灵或CMS记录。

## 来源与编辑范围

使用[content-refresher](</Users/robert/.agents/skills/content-refresher/SKILL.md>)整理[刷新计划](content-refresh-plan.md)与[编辑决定](review-decision.md)。人工评分仅定位选招解释和组织缺口，没有GSC/流量数据，不声称排名提升。

重新取得两只国服BiliWiki、英文社区4页，保存正文、headers与hash：[第三方证据](third-party-source-evidence.json)。[原文核对](skill-evidence.json)逐条验证2条特性与13个技能，并核英文招式名。官网英日HTML、cms-service、各10条新闻与上批hash/列表相同：[官网证据](source-evidence.json)、[比对](source-comparison.json)。没有取得新的正式发售日期。

新增实例属于国服机制下的编辑分析，不是国际服客户端实测配招。Meevy不能预支回能，普通系技不触发草系特性，不直接相加条件回血与特性为保证恢复值；Dimo要求实际克制伤害，魔攻强化不作用于物理招式，漫反射同系最多一招且不补写选定规则。不推断恢复上限、结算顺序、叠层、伤害公式或固定循环，不保证存活、胜率或国际服最优配招。

## Payload与维护

先对账第十五批3,624冻结源、CMS2,999双视图/17Games与8服务，再执行冷备份和真实隔离恢复：[备份](backup-local.log)、[恢复](restore-check.log)。全库快照、凭据和一次性intent留私有Application Support目录。

仅更新2992/2993的assessment.zh/en/ja，采用held草稿→核对正式视图隔离→published/hold=false→回读：[CMS发布](cms-acceptance.json)。初次导出发现Dimo英文超过现有2,000字符限制，导出器拒绝写快照；经独立草稿/发布精简英文后导出通过，[精简回执](copyedit-check.json)。未修改解析器限制、CMS schema、hooks或来源模板，也未上传失败快照。

网站通过既有导出器读取正式记录，仍选2992/2993/2994/2995/2998/2999。日常维护：编辑可编辑叶子并发布后，从唯一构建源运行：

```sh
pnpm --filter @gachia/data exec tsx ../../scripts/export-roco-community.mts --ids 2992,2993,2994,2995,2998,2999 --checked-at 2026-12-02
```

以后填实际核对日期。导出不写CMS、不自动上线，之后需构建与候选验收。不可重跑本批一次性publish/amend/upload/promote脚本。

## 验证与发布

唯一构建源为`/Volumes/Work/Projects/gachia-discovery-homepage-20261130`。本批变更5个既有文件，新增本批review-decision，冻结3,625文件：[源清单](source-files.json)、[保全检查](data-preservation.json)。91对raw、全部30攻略、六只官网基础资料、其他四只社区内容、事件、旧身份与图片保持。详情沿用noindex、自canonical、无HTML/HTTP hreflang与no-store，目录/sitemap规则保持。

- 相关回归：网页12文件63项、数据9文件68项，共131项通过。类型、raw release-ready和最终OpenNext构建通过。未重跑无关全套，不宣称全库绿。
- 候选：[HTTP验收](candidate-check.json)、[浏览器验收](candidate-browser.json)。
- 正式：[HTTP验收](production-check.json)、[浏览器验收](production-browser.json)、[历史script检查](old-static-public-check.json)。
- 最终：[CMS回读](cms-final-readback.json)、[控制面对账](control-plane-final.json)、[发布回执](release.json)、[交接](handoff-check.json)。

使用项目现有Wrangler 4.148.0与受控制品流程，核对[当前命令文档](https://developers.cloudflare.com/workers/wrangler/commands/workers/)。既有账户与Workers Write权限已检查，无权限扩展：[会话检查](wrangler-session-check.json)。首次未带代理的只读whoami失败，随后沿既有本地代理成功；账户详情只留私有。候选上传只创建版本，验收后同UUID切100%流量，不执行生产回滚。

## 接续

下批优先Vargyr、Duckiji的条件技能选择实例，按形态逐项取证后解释，不把社区基础能力榜当国际服PvP排名。原`/Users/robert/Documents/gachia`仅同步文档和报告索引，不从旧代码构建覆盖线上。

## 最终交付记录

Main `2afcf46e-aa63-4546-a945-4f7018d16f09` → `d6e7d5e5-fdca-4f4e-8011-613fba027066`，模块13,411,214字节，SHA256 `ca1c74e4bfedbd7ef59b06aa969e036a6a66b340165b2dc97f1338ea1ae5f90a`，制品`release-private/roco-v16-reviewed`。快照SHA256 `a8d31eeb63c885c2d3b1f4b396768a977278145a7eefc65868f8423d216f855f`。保留前版全部2,056个static，补拷1,931个，碰撞hash一致。候选与正式各259请求+91raw；各两只三语6状态/6次语言导航通过，Meevy6行/Dimo7行技能表和四段实例确认，首页两入口已实际激活，中文完整页已目视。候选即时点击读数曾早于导航完成，完成后的指针复查与键盘导航通过，上一版也有延迟观察；详见浏览器回执。CMS2,999条/17Games，其余2,997条双视图保持；其他七服务和3,625冻结源保持。历史实际script3/3通过。
