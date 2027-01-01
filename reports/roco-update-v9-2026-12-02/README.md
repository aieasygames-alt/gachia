# 洛克王国国际服第九批：Sparka、Cerulla社区玩法参考

2026-12-02，Asia/Shanghai。用户允许技能、进化、获取方式与强度采用第三方资料。本批通过Payload新增两条社区参考记录，网站在原官方基础资料之后展示独立参考区。已完成CMS草稿隔离、正式发布/回读、限定导出、构建、候选验收、同UUID切流、正式公网/浏览器检查和最终对账。[最终回执](release.json)为passed。

| Payload ID | 对象 | 本批内容 | 线上页面 |
| --- | --- | --- | --- |
| 2990 | Sparka / 火花 | 助燃；火苗、力量增效、火焰切割、吹火；16/36级进化；初始选择的来源记载；物理进攻培养分析 | [Sparka](https://gachia.com/zh/roco/characters/sparka) |
| 2991 | Cerulla / 水蓝蓝 | 浸润；甩水、气泡、魔法增效、水泡盾；16/36级进化；初始选择的来源记载；水系魔法持续输出分析 | [Cerulla](https://gachia.com/zh/roco/characters/cerulla) |

## 来源与适用范围

[BiliWiki火花](https://wiki.biligame.com/rocom/火花?oldid=39096)、[BiliWiki水蓝蓝](https://wiki.biligame.com/rocom/水蓝蓝?oldid=39064)原始页均标记“S3 铅字幻梦 2026/08/18”。本批明确按**国服S3参考**展示技能与进化，尚未交叉核验国际服测试客户端；2026-12-02为资料核对日。官网基础资料2986—2989不改，国服参考不升级成国际服官方机制。

[社区英文Sparka图鉴](https://rocokingdomworld.org/pokedex/huohua/)、[Cerulla图鉴](https://rocokingdomworld.org/pokedex/shuilanlan/)对照相同BiliWiki revision，提供英文术语与初始选择记载，但没有客户端版号。获取段落单独注明这一限制，不填未读到的野外坐标、任务节点或当前可领取承诺。进化链包括来源记载的首领化阶段，完整解锁操作尚缺，不写成普通升级即可获得。

[该站Tier List](https://rocokingdomworld.org/tier-list)按基础种族值合计自动分档，基础Sparka368、Cerulla372均为D。此方法混列进化阶段，不衡量特性、配招和实战胜率。因此公开页面解释来源方法，并提供原创培养方向，**没有发布国际服PvP名次或最强初始结论**。8招是关键技能节选，非完整技能表；中文国服名、社区英文名与编辑日文翻译有说明。

少量事实数值与自行撰写的机制概述引用原始出处，不批量转载第三方文章或图片。Fandom403/超时未采用；HeyVeteranX视频核到标题/作者，字幕需登录，未引用未读到的具体结论。[来源证据](source-evidence.json)、[复核决定](review-decision.md)、[四只精灵研究矩阵](../roco-third-party-research-2026-12-02/README.md)。

## Payload维护

新家族`inline-rocoCommunityProfiles`使用不可变导入源`packages/data/games/roco/community-v9.ts`。现有CMS应用、schema与表结构未改。两条先held草稿、验证不进入批准投影，再published/hold=false发布，正式回读生成`packages/data/cms/roco-community.snapshot.json`。快照SHA256：`5b29ce4d71c05e7cce42c0d1d4137a58649bb8625bfebe205baed1d7f8cbd338`。

维护时在Payload编辑2990/2991现有JSON叶子，再正式发布，并从唯一构建源导出：

```sh
pnpm --filter @gachia/data exec tsx ../../scripts/export-roco-community.mts --ids 2990,2991 --checked-at 2026-12-02
```

后续使用实际复核日期。导出器检查game10、家族、精确来源、locator身份、正式状态、scope、完整三语、日期、数值和二次读取漂移，原子更新快照；不修改CMS，不自动切网站流量。网页只消费正式回读，不直接读导入模板。新增对象、资料区服类型或字段形状需另建受控扩展，不能把未知资料硬塞官网简介。

CMS共2,991条，其他2,989条双视图与17Games保持。冷备份`20261202T075710Z-8264b0`完成实际隔离PostgreSQL恢复及媒体检查，凭据、全库快照和一次性intent在私有Application Support目录。[CMS验收](cms-acceptance.json)、[最终回读](cms-final-readback.json)、[备份](backup-local.log)、[恢复](restore-check.log)。

## 发布与验证

唯一构建源`/Volumes/Work/Projects/gachia-discovery-homepage-20261130`。第八批3,606源文件逐一对账后，本批修改1个既有组件、新增8文件，冻结3,614文件。91对raw逐字节保持，30篇攻略、四只官方基础资料、事件快照、历史身份、图片和国服页面保持。详情noindex、自canonical、无hreflang及no-store延续。[数据保全](data-preservation.json)、[源清单](source-files.json)。

Main由`926db6bf-79fb-423b-8b62-78587d9c79c7`切至候选同UUID`e8e5675c-46cf-450d-873a-5e30f8a229b9`，模块SHA256`7a9c0d840732c8b7d42e22984360ae11b16c8eb8b87693affba97af0315d2a6b`，13,312,159字节，封存`release-private/roco-v9`。上传与切流分开。上版全部2,041个static保留，补拷1,917个，所有碰撞hash一致。其他七服务、bindings/runtime/assets规则保持。未执行生产回滚。[制品](main-prepared.json)、[上传](main-upload.json)、[静态资源公网检查](old-static-public-check.json)、[发布回执](release.json)。

| 验证 | 结果/覆盖 | 证据 |
| --- | --- | --- |
| 相关测试 | web54 + data65 = 119通过；类型、raw release-ready、OpenNext构建通过 | tests-recheck.log、data-tests.log、typecheck-final.log、release-ready.log、build.log |
| 测试范围 | 未重跑无关全套；前批全web37失败、全data断言及缺失历史报告仍是独立待办，不宣称全库绿 | 第六/七批原日志 |
| 候选HTTP | 241 HTML/RSC/prefetch/控制请求及91raw通过 | candidate-check.json |
| 候选浏览器 | 两详情三语6状态、6语言切换；中文版技能表截图检查；最终所取error/warn为空 | candidate-browser.json |
| 正式HTTP | 同241请求及91raw，按实际owner检查，并验证国服及历史条目 | production-check.json |
| 正式浏览器 | Cerulla三语及3次切换，版本、scope、4招与来源可见；Sparka由候选浏览器和正式HTTP覆盖 | production-browser.json |
| 最终对账 | CMS双视图/17Games、8服务部署资源、冻结3,614文件 | cms-final-readback.json、control-plane-final.json |

## 下批接续

先补Meevy、Dimo的第三方资料原始revision与版本，再沿同样方法每批1—2只扩展社区合同。已有完整英文图鉴正文可用，Meevy需核16/32级进化，Dimo需核剧情节点和首领化条件。国际服实战排名寻找注明测试版本、玩法与配队条件的作者评价；可以明确归属于作者，不再要求必须等官方排名。不要用自动种族值榜替代实战评价，也不凭搜索片段补值。

本批导入、CMS发布、上传、推广脚本均绑定一次性intent和固定基线，不可重跑来做下一批。原`/Users/robert/Documents/gachia`仅更新文档/报告索引，不能用其旧源码构建覆盖线上。
