# 鸣潮受控新增角色（B步）

这套入口用于建立独立角色身份与可审核基础资料。第八批已提供C1独立数据候选导出，见`wuwa-character-export.md`；实际网站接入仍需C2图像、页面与发布验收。B步入口本身不会生成公开页面或部署网站。

## 运行位置

常驻 `http://127.0.0.1:3100` 已在第七批受控升级，支持以下入口。安装源以原常驻版本为基线，仅叠加第六批11个鸣潮文件，保留其他游戏较新的模块；精确源码为本机封装提交 `e74f42b4c4efa85066ee54857963ea7cbade3379`，构建ID为 `H1rCSYdRSaMwuwEI6Wkg4`。该提交保存在本机release ref，工作区HEAD和暂存区未切换，未推送。

真实莉莉已创建为记录 `2972`（`wuwa:new-character:lili`），状态为draft、hold=true，尚未审核或发布。可打开 `http://127.0.0.1:3100/admin/collections/content-records/2972` 查看。受控创建的重复请求返回409。安装、备份恢复、原有内容保全和验证回执见仓库 `reports/wuwa-cms-resident-v7-2026-11-28/README.md`。

常驻应用仍是桌面releases目录内封存的独立安装包，修改工作区不自动升级。第六批及第七批构建后验收的 `3116` 都是一次性隔离实例，完成即停止并删除数据库。后续安装继续使用精确源码、应用清单与恢复合同；不要直接修改封存应用。

## 一条角色的操作步骤

1. 准备仅含 `foundation`、`evidence` 的UTF-8 JSON。真实莉莉样例为仓库 `reports/wuwa-new-character-draft-v6-2026-11-28/lili-draft-input.json`。先计算文件SHA-256，再执行本服务下的 `pnpm wuwa:character plan --input <绝对路径> --pin <文件SHA256>`。plan不访问数据库。
2. 在运行了本批代码的CMS登录，把当前会话JWT放入临时环境变量 `CMS_WUWA_JWT`。执行 `pnpm wuwa:character create --input <同一文件> --pin <同一SHA256> --origin http://127.0.0.1:3100`。不要在命令参数、报告或Git中保存JWT。入口返回记录ID、来源/内容指纹，状态固定为draft、hold=true。编辑者可在Payload的Structured Content中修订中文description；其他基础事实和来源在B步固定。
3. 审阅者核对官方公告、已保存原始JSON的SHA-256、字段与摘录。读取当前草稿后，准备只含 `sourceSHA256`、`valueSHA256`、`note` 的审核JSON，再执行 `pnpm wuwa:character review --id <记录ID> --input <审核JSON绝对路径> --pin <审核JSON文件SHA256> --origin http://127.0.0.1:3100`。服务写入操作人和时间，并在CMS发布、清除hold。之后的草稿修改重新挂起，保留已发布版本。CMS发布仍不等于网站发布。

以上命令在第七批常驻安装包中已可用。已创建的莉莉不要重复create；本批保留待审核状态，C步网站接入完成前不执行review。`3116`仅用于本服务自带的一次性验收脚本，不是第二个长期编辑库。

## 合同和限制

- `stableKey = wuwa:new-character:<id>`；kind为characters，game关系必须指向key=wuwa，路径为`/wuwa/characters/<id>`，bodyFormat=plain。来源是`wuwaNewCharacter:1`，不编造已导入文件的SHA或locator。
- foundation固定为id、中文name、rarity、element、weaponType、releaseVersion、description、acquisition。星级只允许4/5；属性和武器使用鸣潮内部枚举。id是本站独立路由身份，不声称为官方英文名。B步拒绝面板、技能、图片、材料、排名及未核多语言名等额外字段。
- 每个事实字段需要官方国服公告URL、标题、有效核验日期、保存快照的SHA-256、纯文本摘录和字段覆盖。服务校验结构、域名/路径、摘要格式与覆盖；**不会联网证明快照真实性或自动判定摘录支持事实**，这部分由审阅者完成。格式合法的草稿不能替代事实审核。
- 保留现有52个公开ID；创建时还检查CMS角色实际id、导入定位器和原始id，兼容导入记录legacyId为JSON的情况。同一新增身份由唯一stableKey约束；受控旧导入器也不能覆盖已有新增身份。未来改变公开身份清单或跨进程导入新源时应在C步复核保留ID与冲突合同。
- 新增来源和身份不可变。只有专用内部能力可创建；普通REST、客户端JSON标志和统一import上下文均不能代替。只有admin/reviewer能审核；审核证据绑定来源和内容指纹，由服务签入操作人/时间，不能经普通JSON字段伪造。
- 普通草稿编辑会清除审核、恢复hold；Payload已发布版本保持。现有两个通用导出渠道对该合同均失败关闭，包括预览与已审核记录。C1专用CLI可生成独立角色/路由/搜索数据候选包，两种模式均不是网站发布授权；C2继续接媒体、实际页面与发布验收。

## 回退为草稿

原生Payload restoreVersion对这类新增角色被拦截，避免其恢复行为修改已发布记录。审阅者从版本历史选取本角色的快照，准备 `versionID`、当前 `sourceSHA256`、当前 `valueSHA256`、`note`，执行 `pnpm wuwa:character restore --id <角色记录ID> --input <回退JSON绝对路径> --pin <回退JSON文件SHA256> --origin http://127.0.0.1:3100`。

服务检查当前指纹、快照所属角色和不可变来源，使用draft更新保存快照内容，强制hold=true，记录快照ID、操作人、时间、说明与回退前指纹。它不会恢复旧审核资格，已发布版本保持；需要再次审核后才能改变CMS发布内容。其他编辑者的文档锁仍生效。直接删除没有开放，后续撤回须有明确的网站发布合同。

## 验证命令

在本服务目录运行：

```sh
pnpm exec tsx --test tests/wuwa-new-character.test.ts tests/wuwa-character-payload.test.ts tests/desktop-new-guides.test.ts tests/payload.test.ts tests/editorial-lifecycle.test.ts
pnpm typecheck
# 先以一次性CMS_LOCAL_ONLY环境构建，再运行：
pnpm test:wuwa-http
pnpm test:wuwa-postgres <已存在的报告绝对目录>
```

HTTP脚本只使用3116和随机SQLite目录；PostgreSQL脚本自行创建临时集群和非超级用户数据库，使用既有迁移、关闭schema push，完成后清理。均不访问常驻CMS内容库。

## 莉莉记录的当前状态（第十批，2026-11-28）

2972已通过专用指纹审核，published、hold=false，并通过独立reviewed导出、网站构建、候选及正式验收上线。审核前冷备份及隔离恢复通过；其他2,971条记录与16个game保持。审核说明记录本批Codex对官方5779原文的逐字段核对，只覆盖中文基础资料，不能据此批准技能数值、材料、译名或强度。

旧保留ID仍为52个；不能把lili加入保留ID拒绝清单，使已经创建的记录失效。当前公共53条的回归分别检查52旧身份和受控新增身份。详细回执见reports/wuwa-character-release-v10-2026-11-28/README.md。
