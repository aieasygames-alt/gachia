# 星布谷地独立 Worker

2026-12-04 已补充首日任务推进攻略，共12篇、云端revision 10。使用原生 TypeScript Worker 服务端渲染，中文首页、攻略目录、详情、sitemap 和 CMS 发布接口属于本应用。正文在独立 D1 `gachia-petit-planet-content` 中，日常修改和使用现有模板新增文章均无需构建。本轮在用户要求下精确支持两条已核对的第三方玩家来源；脚本上传体积50.05 KiB，gzip 12.26 KiB；图片和 CSS/JS 使用 Static Assets。

- 网站：https://gachia.com/zh/petit-planet
- 首篇：https://gachia.com/zh/petit-planet/guides/launch-status
- 预约与下载：https://gachia.com/zh/petit-planet/guides/reservation-download
- 公测 FAQ：https://gachia.com/zh/petit-planet/guides/launch-faq
- 玩法前瞻：https://gachia.com/zh/petit-planet/guides/gameplay-overview
- 友邻介绍：https://gachia.com/zh/petit-planet/guides/neighbors-introduction
- 星球发射活动：https://gachia.com/zh/petit-planet/guides/planet-launch-event
- 配置要求：https://gachia.com/zh/petit-planet/guides/system-requirements
- 账号与选服：https://gachia.com/zh/petit-planet/guides/account-server-guide
- 公测福利：https://gachia.com/zh/petit-planet/guides/launch-rewards
- 星海唤舟：https://gachia.com/zh/petit-planet/guides/star-sea-outfits
- 国服发型染色：https://gachia.com/zh/petit-planet/guides/hair-dye-guide
- 首日任务：https://gachia.com/zh/petit-planet/guides/beginner-first-day
- Payload：http://127.0.0.1:3100/admin/collections/content-records/2979
- Sitemap：https://gachia.com/sitemaps/petit-planet/index.xml
- 最新发布验收与回退信息：`../../reports/petit-planet-v7-2026-12-04/README.md`（入口与样式证据保留于 v2，前批回执分别保留）

## 日常修改与同步

在3100 Payload筛选“星布谷地”，编辑对应文章的中文 title/body；正文格式保持 plain，空行分段，`## 小节标题` 渲染为二级标题。摘要、核验日期、区服、待补边界和来源保存在 reviewEvidence。核对来源后由 admin/reviewer 发布，并将 hold 设为 false，然后执行：

```sh
cd /Users/robert/Documents/gachia
pnpm --filter @gachia/game-petit-planet run publish:content
```

命令会读取私有发布配置、登录本机 CMS、完整分页导出本游戏的已发布且未挂起内容、检查库存稳定、同步并回读全文，输出 revision 和公开 URL。CMS Publish 与网站同步是两个步骤。失败时稿件仍在 CMS 中；并发旧批次返回409，需要从当前内容重新运行。

私有配置已安装在 `~/Library/Application Support/GachiaCMS/petit-planet-publish.json`，包括发布目标、专用令牌及本机代理。不要把它提交到仓库。登录优先使用 `CMS_PETIT_PLANET_JWT`，否则使用环境变量 `CMS_PETIT_PLANET_EMAIL` / `CMS_PETIT_PLANET_PASSWORD`，最后使用本机既有 initial-admin.txt。修改管理员密码后须提供当前凭证。CMS 必须运行，读者访问不依赖站长电脑在线。

只查看计划或保存新的同步回执：

```sh
pnpm --filter @gachia/game-petit-planet run publish:content --plan true
pnpm --filter @gachia/game-petit-planet run publish:content --receipt /absolute/new-receipt.json
```

回执路径必须尚不存在；同步前就会检查。默认拒绝空集合，主动撤回全部内容须显式传 `--allow-empty true`。撤回会移除详情与 sitemap 条目，不回退到内置旧文。

## 新增文章

游戏已登记为 ID 17，无需重复创建。现有文章 ID 为2979（公测信息）、2980（下载与安装）、2981（FAQ）、2982（玩法前瞻）、2983（友邻介绍）、2984（星球发射活动）、3000（配置要求）、3001（账号与选服）、3016（公测福利）、3017（星海唤舟）、3018（国服染色）、3019（首日任务推进）。复制 `../../reports/petit-planet-v4-2026-12-03/system-requirements.input.json` 作为新稿输入，使用新的固定 slug，填写核实后的正文和元数据。设置本机 `CMS_PETIT_PLANET_JWT` 后：

```sh
pnpm --filter @gachia/game-petit-planet run cms plan --input /absolute/article.json
pnpm --filter @gachia/game-petit-planet run cms draft --input /absolute/article.json --pin INPUT_SHA256
pnpm --filter @gachia/game-petit-planet run cms review --id RECORD_ID
pnpm --filter @gachia/game-petit-planet run cms approve --id RECORD_ID --pin CURRENT_REVISION_SHA256 --note '核对来源及范围'
pnpm --filter @gachia/game-petit-planet run publish:content
```

也可以在 Payload 审核发布已创建的草稿。受控新增命令填写固定关系及来源合同；更新已有稿件时 `cms draft` 必须带同一 `--id`。不要改动 game、kind、stableKey、legacyId、legacyPath、sourceRecord 或 bodyFormat。

公测日更新分为两批：A更新2979和2980后同步revision 7；B更新2981并新增3016后同步revision 8。CMS批准并不自动更新网站，仍需运行上述同步命令。首页福利快捷入口已按公开集合自动显示；首日攻略随后在用户授权使用第三方资料后，于V7补充并发布。随后V6新增3017星海唤舟和3018国服染色，9篇→11篇，revision 8→9；原有9篇逐字不变。V7新增3019首日任务推进攻略，11篇→12篇，revision 9→10，原11篇逐字不变；首页“新手第一天”入口按公开集合自动出现。

本应用使用 `petitPlanetEditorial:1` 原生稿件合同，复用现有 title/body/reviewEvidence，无需迁移或重装 CMS，也不冒充旧统一导入记录。现有 CMS 提供版本历史和角色权限；本批没有新增 CMS 服务端身份不可变校验，导出器会拒绝身份、来源或结构不匹配的内容。

来源白名单包含已核对的游戏官网首页、下列精确公告地址及单独审核的第三方文章，新闻路径拒绝其他ID、重复或附加参数；国服URL也要求相同参数顺序：

- `https://planet.hoyoverse.com/zh-cn/news?detail=167105`：星球发射原公告。
- `https://planet.hoyoverse.com/zh-cn/news?detail=167464`：HoYoverse公测FAQ。
- `https://planet.hoyoverse.com/zh-cn/news?detail=167465`：HoYoverse设备推荐清单。
- `https://planet.mihoyo.com/news?tab=0&detail=167456`：国服公测FAQ。
- `https://planet.mihoyo.com/news?tab=0&detail=167631`：国服「致种星人的一封信」。
- `https://planet.hoyoverse.com/zh-cn/news?detail=167634`：HoYoverse「致种星人的一封信」。
- `https://planet.mihoyo.com/news?tab=0&detail=167605`：国服「树下七日七盏茶」。
- `https://planet.hoyoverse.com/zh-cn/news?detail=167612`：HoYoverse「树下七日七盏茶」。
- `https://planet.mihoyo.com/news?tab=0&detail=167604`：国服「种星成长礼」。
- `https://planet.hoyoverse.com/zh-cn/news?detail=167611`：HoYoverse「种星成长礼」。
- `https://planet.mihoyo.com/news?detail=167610`：国服「寻梦星辰」「寻梦星河」上新说明。
- `https://planet.hoyoverse.com/zh-cn/news?detail=167618`：HoYoverse对应服饰上新说明。
- `https://planet.mihoyo.com/news?gacha=1`：国服星海唤舟概率面板。
- `https://planet.mihoyo.com/news?detail=167437`：国服发型染色概率公示。

V7按用户要求另接受两条精确第三方来源：

- `https://www.youtube.com/watch?v=Ep-YIyqcyuY`：予樂 Ler4ü公测当日新手指南公开说明、章节和问答；未取得完整字幕或播放画面。
- `https://forum.gamer.com.tw/C.php?bsn=83741&snA=108&tnum=1`：巴哈姆特Goku（abdc0303）分享的阿翊开服新手帖正文。

第三方必须在sources标题和正文署名，区分官方条件、玩家记录及本站建议；不能把公开章节顺序当作严格任务前置，也不能冒充本站实测。完整NPC坐标、材料数量和完成提示仍待补。仅上述文章被接受，未开放整个YouTube或巴哈域名。

接入其他公告、第三方攻略或商店链接时，应先核实并扩展来源规则，然后才创建对应资料；不应把首页链接当作未经核实细节的证据。批次上限100篇、总请求256 KiB，超限时应扩展存储合同。

星球发射文章已明确网页参与期结束，保留符合资格参与者在2026-12-30 23:59（UTC+8）前使用参与时同一HoYoverse账号建角的条件，未据此确认国服对应规则。公测FAQ中的旧兑换码为11月29日历史记录，12月4日未重新确认当前有效性，也未实测兑换；不能将历史期限当作当前可用保证。

当前Worker版本为`479832b3-8b25-4df5-87f0-cfe3e32e141b`。若回退到V6（`ca043e18-c396-44fd-91e8-3c4f788864d3`）或更早版本，必须先审核并按当前CAS revision同步兼容的完整内容集合，再回退代码。V6不接受本轮两条第三方来源，仅回退代码会导致旧读取器拒绝整个当前集合。优先在当前来源合同上修复；回退时保留后续编辑，不能直接覆盖旧快照。

## 工程与本地开发

```sh
pnpm --filter @gachia/game-petit-planet types
pnpm --filter @gachia/game-petit-planet type-check
pnpm --filter @gachia/game-petit-planet test
pnpm --filter @gachia/game-petit-planet build
pnpm --filter @gachia/game-petit-planet dev
```

开发端口4330。当前安装的本地 workerd 仅支持到2026-07-15，dev 命令显式使用该日期；正式 Worker 使用2026-11-29，已在云端验收。`.dev.vars` 的本地令牌与正式令牌不同，文件及 `.local/` 不入 Git。本地初始化仅对本应用执行 `wrangler d1 migrations apply CONTENT_DB --local`，不得对既有数据库执行生命周期测试。生成的 worker-configuration.d.ts 由 `types` 命令创建。

真实 D1 ID 已写入配置，远程迁移已完成，正式专用 secret 已设置。工程发布使用 `pnpm --filter @gachia/game-petit-planet run deploy`；`run` 不可省略，以免调用 pnpm 自带的 deploy 命令。非主域名预览始终 noindex。

Router 已分发本游戏页面、API、静态资源与 sitemap。中文主站首页首屏与游戏列表、`/zh/games` 目录和页脚已有入口，使用站长提供的原图。入口以原生链接跨越 Worker 边界；Main 只保存轻量入口资料，未生成游戏正文。星布谷地导航、深色样式、栏目与页脚对齐主站，搜索对话框读取本游戏已发布文章及现有全站资料搜索清单；Main 原有搜索组件暂未加入星布谷地文章。总 sitemap 聚合收录仍待后续批次，本游戏独立 sitemap 已覆盖全部已发布页面。

为避免 Main 静态生成新游戏正文，尚未加入旧全局 GameId/GAMES 注册表，本游戏使用独立部署清单和 Router 策略。主站第二批从实际最新生产源码制作，保留现有鸣潮、终末地与崩坏3更新；工作目录仍有其他未发布内容，不能将根目录 Main/Router 整包覆盖生产版本。

本次 Router 从线上实际模块追加封装并发布，保留既有分流。本地根 Router 的其他逻辑早于线上，不能直接整包部署。可恢复的基线、封装入口和配置保存在私有 operations/petit-planet-v1-20261129 下；精确版本及回退命令见发布报告。后续 Router 工程应先对齐最新生产源码。
