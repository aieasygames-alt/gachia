# 鸣潮新增角色：独立数据候选导出（C1）

第八批提供独立CLI，从常驻CMS读取新角色，生成可审查的数据候选包。常驻3100仍使用第七批封存应用；CLI在工作区执行，通过已有认证读取API工作，不修改安装包、不登录、不写CMS、不覆盖网站数据。

真实莉莉2972已通过preview导出；结果位于仓库`reports/wuwa-character-export-v8-2026-11-28/lili-preview-bundle/`。这份包有53条候选角色，正式数据仍为52条。莉莉保持draft/hold=true；reviewed导出被拒绝。公开角色页、官方图片接入及网站构建/预览/正式发布属于C2，尚未完成。

## 使用

准备精确导出配方JSON，格式参考`reports/wuwa-character-export-v8-2026-11-28/lili-export-recipe.json`：

- `schemaVersion: 1`、固定本机CMS origin、记录ID、当前来源和内容SHA。
- `baselineFiles`必须是两份角色raw、games manifest及三语言search的六项文件SHA。raw镜像、角色ID清单、三语言角色搜索切片还会互相验证。
- `snapshots`给出仓库内证据快照路径及SHA，必须提供来源记录中引用的实际快照字节。格式合法的SHA不能代替文件核验；字节一致仍不等于完成事实审核。

在工作区`services/content-cms`目录执行，当前会话JWT仅放入临时`CMS_WUWA_JWT`环境变量：

```sh
pnpm wuwa:character-export preview \
  --input <配方JSON绝对路径> --pin <配方文件SHA256> \
  --repo <仓库绝对路径> --output <仓库reports下不存在的输出目录>
```

`preview`读取当前草稿。`reviewed`同时读取当前草稿视图和已发布视图，要求两者为同一修订、published、hold=false，并通过B步当前来源/内容审核指纹校验。有较新待审核草稿时拒绝导出旧发布内容。CMS审核仍使用B步专用接口；本命令不会自动调用审核或发布。

两种模式均再次读取CMS修订并核对六项基线及证据字节，检查导出中途的变更。输出只允许写入仓库reports下的新目录；已有目录、网站目录和软链接路径会被拒绝。不接受重定向，以免JWT被传到其他地址。

## 候选包

`character.json`包含单条基础角色投影；`files/`中为两份53条角色raw、路由ID清单和三语言搜索候选。`manifest.json`固定配方、CMS修订/来源/内容、输入及输出文件指纹、候选路径和待办边界；输出目录完整写好后再切入可见位置。

CN属性枚举转成现有消费者使用的小写element，武器枚举保持现有格式。`status=foundation-only`只说明数据覆盖，不根据版本号推断已上线。`foundationSource`保存来源地域、核验日期和URL，**不是人工审核凭证**；CMS是否审核仍看manifest内记录状态及B步审核记录。

未核实的nameEn/nameJa/descriptionEn、图片、面板、技能、材料和排名不输出。英文/日文显示及搜索回退到中文原名，原始字段继续缺省；不能把本站`lili`路径ID当作官方英文名。新基础记录缺图时不拼造默认图片URL；既有52条角色的图像路径、名称、描述和面板保持。

两种模式均有`websitePublishReady=false`。候选包尚不含官方媒体接入、页面渲染和发布验收，不能直接复制preview包到公开数据目录当作已发布内容。旧通用导出器继续拒绝新增来源合同。

## 验证

```sh
pnpm exec tsx --test tests/wuwa-character-export.test.ts tests/wuwa-character-export-cli.test.ts
pnpm typecheck
# 使用已有B步生产构建，在3116启动随机SQLite库，完成后清理：
pnpm test:wuwa-export-http <已有报告目录的绝对路径>
```

命令行故障测试使用独立HTTP夹具；构建后验收另使用实际Payload，验证草稿preview、审核后reviewed，以及新草稿阻断旧发布导出。实际莉莉的常驻验收只读取内容，未审核或发布。详细计数、源码与保全回执见第八批报告。

## C2a网站候选验收（第九批）

真实草稿2972现可在独立源码目录完成Next生产构建并访问三语言详情、角色列表、全局搜索和工具。媒体由`packages/data/games/wuwa/character-media.ts`单独记录官方配置关联及原始WebP指纹；它不修改B步不可变来源，也不替代CMS审核。工作区的正式raw/manifest继续保持52条，preview投影只放在隔离目录。

详情模板已支持CN范围、获取途径、官方来源、缺译名说明与基础资料元数据；未补齐英日名称/描述的页面保持noindex。独立预览仍是held draft；导出manifest的`websitePublishReady=false`继续有效。第九批没有修改常驻安装包或CMS服务端，没有批准该草稿，没有运行OpenNext或Cloudflare上传。完整回执见`reports/wuwa-character-pages-v9-2026-11-28/README.md`。

## C2b正式网站发布（第十批）

2026-11-28，常驻莉莉2972已通过专用审核，published/hold=false；重新读取官方5779与当前两种CMS视图，生成reviewed包后接入六项网站数据，另追加未评级tier投影和当期入口。来源/内容指纹保持，审核由Codex按原文执行并明确仅覆盖中文基础资料。旧52个保留身份不增加，避免使既有新记录失效；后续新角色仍通过同一受控合同。

目前正式角色库存53，中文/英文/日文lili路由均可访问。完整OpenNext、Worker候选及正式验收已通过，最终版本87550313-52d3-41cf-a092-9b43fe5ce3b5。导出器manifest仍不自行声称websitePublishReady；网站层验收见reports/wuwa-character-release-v10-2026-11-28/release.json。技能、面板、材料、强度及正式译名未被本次基础审核覆盖。旧第八/九批候选属于历史证据，不可当作当前输入直接复用。
