# 星布谷地独立 Worker

2026-11-29 已接通主域名并完成第三批内容，共6篇、云端revision 4。使用原生 TypeScript Worker 服务端渲染，中文首页、攻略目录、详情、sitemap 和 CMS 发布接口属于本应用。正文在独立 D1 `gachia-petit-planet-content` 中，日常修改和使用现有模板新增文章均无需构建。第三批仅扩展一条已核实官方公告的来源校验，脚本上传体积为48.77 KiB，gzip 11.94 KiB；图片和 CSS/JS 使用 Static Assets。

- 网站：https://gachia.com/zh/petit-planet
- 首篇：https://gachia.com/zh/petit-planet/guides/launch-status
- 预约与下载：https://gachia.com/zh/petit-planet/guides/reservation-download
- 公测 FAQ：https://gachia.com/zh/petit-planet/guides/launch-faq
- 玩法前瞻：https://gachia.com/zh/petit-planet/guides/gameplay-overview
- 友邻介绍：https://gachia.com/zh/petit-planet/guides/neighbors-introduction
- 星球发射活动：https://gachia.com/zh/petit-planet/guides/planet-launch-event
- Payload：http://127.0.0.1:3100/admin/collections/content-records/2979
- Sitemap：https://gachia.com/sitemaps/petit-planet/index.xml
- 最新发布验收与回退信息：`../../reports/petit-planet-v3-2026-11-29/README.md`（入口与样式证据保留于 v2，首批历史回执保留于 v1）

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

游戏已登记为 ID 17，无需重复创建。现有文章 ID 为2979（公测信息）、2980（预约下载）、2981（FAQ）、2982（玩法前瞻）、2983（友邻介绍）、2984（星球发射活动）。复制 `../../reports/petit-planet-v3-2026-11-29/gameplay-overview.input.json` 作为新稿输入，使用新的固定 slug，填写核实后的正文和元数据。设置本机 `CMS_PETIT_PLANET_JWT` 后：

```sh
pnpm --filter @gachia/game-petit-planet run cms plan --input /absolute/article.json
pnpm --filter @gachia/game-petit-planet run cms draft --input /absolute/article.json --pin INPUT_SHA256
pnpm --filter @gachia/game-petit-planet run cms review --id RECORD_ID
pnpm --filter @gachia/game-petit-planet run cms approve --id RECORD_ID --pin CURRENT_REVISION_SHA256 --note '核对来源及范围'
pnpm --filter @gachia/game-petit-planet run publish:content
```

也可以在 Payload 审核发布已创建的草稿。受控新增命令填写固定关系及来源合同；更新已有稿件时 `cms draft` 必须带同一 `--id`。不要改动 game、kind、stableKey、legacyId、legacyPath、sourceRecord 或 bodyFormat。

本应用使用 `petitPlanetEditorial:1` 原生稿件合同，复用现有 title/body/reviewEvidence，无需迁移或重装 CMS，也不冒充旧统一导入记录。现有 CMS 提供版本历史和角色权限；本批没有新增 CMS 服务端身份不可变校验，导出器会拒绝身份、来源或结构不匹配的内容。

来源白名单包含已核对的游戏官网首页，以及第三批逐字核对的精确公告地址 `https://planet.hoyoverse.com/zh-cn/news?detail=167105`。新闻路径只接受这一ID和参数形式，拒绝其他ID、重复或附加参数。接入其他公告或商店链接时，应先核实并扩展来源规则，然后才创建对应资料；不应把首页链接当作未经核实细节的证据。批次上限100篇、总请求256 KiB，超限时应扩展存储合同。

第三批活动资料适用于已核实的HoYoverse公告：网页活动至2026-11-30 23:59（UTC+8），领奖需在2026-12-30 23:59（UTC+8）前使用参与时同一账号建角。未据此确认国服对应规则。若回退到不支持这一公告来源的V2 Worker，必须先通过审核及当前CAS revision同步兼容的完整内容集合，再回退代码；仅回退代码会导致旧读取器拒绝当前六篇集合。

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
