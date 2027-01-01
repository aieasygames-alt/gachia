# B07：3.4材料与资源获取指南（已上线）

2026-12-03，Asia/Shanghai。Main`23c82672-0018-4863-bc64-718b94e9b178`100%，部署`7849f17f-0d9f-475b-adf6-f5453ea33c7c`。累计构建源`/Volumes/Work/Projects/gachia-discovery-homepage-20261130`；原worktree仅定向镜像。未Git提交／推送。

- [劫日凶刃](https://gachia.com/zh/zzz/items/zzz-doomsday-blade)：Doomsday Blade／太陽を奪う凶刃。恶名狩猎「新生之结」；社区词条核高等级核心技用途。
- [高维数据：劣梦残纱](https://gachia.com/zh/zzz/items/zzz-tattered-dreamveil)：Higher Dimensional Data: Tattered Dreamveil／高次元データ：朽ちた夢のベール。专业挑战室「复写体·特里薇亚」；社区词条核核心技用途。
- [3.4材料获取与知更鸟补给指南](https://gachia.com/zh/zzz/guides/v3-4-materials-farming-guide)：完整中英日正文，连接两种材料、免费知更鸟40级补给、两套新盘及版本总览。

## 事实来源及范围

官网中文167568、英文／日文167559的3.4正式更新说明确认两项挑战新增和材料名称／来源。fresh API原响应、选定条目、正文及哈希在sources。挑战已经实装不等于所有账号已解锁；官方更新说明未单列对应绳网等级或主线要求，页面说明通过客户端材料获取跳转查看锁定提示，未臆造固定等级。

社区绳网情报站材料2331／2332均列出挽昼和知更鸟。知更鸟角色2293的养成总计9劫日凶刃、60劣梦残纱只作为标注来源的社区总量，不能解释成当前剩余缺口或分阶段需求。两名角色的各阶段成本、挽昼完整总量与补给抵扣未完整核验，保留calculatorReview=pending，未注入角色材料计算规则。无实测单次掉落、体力效率、周回限制或刷满天数。社区虽列劫日凶刃「哨站后勤」，本批未核库存／价格／开放条件，仅作未核实补充说明。

社区事实是CUA读取可见页面所得，观察记录在sources/community-observations.json，未声称取得完整原HTTP档案。两张可见素材图像为社区原GIF首帧转同源无损WebP；S／A品级从图像图标核对，见源图及export-verification.json的哈希。

## Payload与数据保持

通过已安装CMS受控intake导入held草稿3010、3011、3012，核稿后Publish，并draft=false正式读回。全量正式／草稿3009→3012、ZZZ218→221；原3009条记录逐对象保持，17游戏完全不变，切流前重复全量校验。完整快照仅在GachiaCMS operations/zzz-v34-materials-20261203私有目录。

材料35→37，攻略33→34；原35材料、原33攻略完全保留。角色64、音擎48、驱动盘26保持。193份data／manifest JSON中仅7份变化、186份逐字保持。四份raw定向导出，三语搜索仅各追加两条ZZZ items，其他类别和其他游戏投影保留；games及main-contract索引保持。新材料与新指南三语均有canonical和站点地图入口。无全局generate:manifests。

## 工程和验收

18份源码／测试／图片／数据文件变化，冻结3647份源文件。材料专用详情移除新材料的通用「等级突破」模板误述，明确核心技用途、解锁和数量范围。新材料列表／详情、指南HTML与RSC、raw-materials均no-store；原不可变JS/CSS策略保持。原worktree共享的详情／列表、middleware、headers及搜索只做ZZZ定向修改，保留其他游戏累计差异。

相关6文件45项测试、类型检查和最终OpenNext构建通过。额外历史zzz-independent-grade测试有2条职业文案断言失配（中文／日文仍期待旧Attack文案），其测试及角色代码已按B06冻结哈希确认未改；详见legacy-test-debt.json与tests-expanded.log，本批未放宽断言掩盖失败。

候选／公网各217项内容资源检查（157页、42项JS/CSS，外加raw、索引、图片、站点地图和动态API），各384项缓存检查通过。浏览器检查材料列表点击、详情语言切换、指南正文、图片与新盘待测限制；候选390×844手机日文材料页宽382／scrollWidth382，viewport已复原。浏览器曾发现检查脚本把article内部header也删除，修正解析器后重新完整验收；不是线上缺失H1。

既有`/zzz/calculator`受路由白名单限制会跳回游戏首页，未宣称该入口已完成材料计算UI验收。新角色估算的禁用由代码和测试核对；本批不开放原35条未重审材料的计算工具。待后续工具质量批次结合旧材料和入口一起处理。详情／指南明确暂不提供阶段估算；正文提及待核验代表数据状态。

模块SHA256`c081bc5277564a8f725e6a00aab1a3c1caf4e4a85aa0dd2b13f7e431493d57d9`，云端不可变版本字节证明通过；保留上一版2116条静态路径，碰撞字节相同。fresh CMS和八服务快照后，仅Main切100%。其他7服务部署及全部8服务设置／路由／绑定保持，星铁79条动态记录及revision、洛克12页最新档案保持。

## 下一批

B08：薇薇安／橘福福潜能。先核官方图像、正式潜能说明与现有角色条目，再确定最小发布范围。解锁前置、阶段材料与计算器属于B07后续开放项，取得完整证据后再启用，不阻止本批已核来源内容上线。

证据入口：release.json、cms-verification／cms-prepromotion、export-verification、data-preservation、source-files／source-mirrors、runtime-prepared／upload／after、preview／production acceptance与cache、browser回执。
