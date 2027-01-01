# B06：3.4星之碑、赤翼夜曲（已上线）

核验日期2026-12-03，Asia/Shanghai。Main`71344b3e-cf00-4728-af89-8400d322dddd`100%，部署`1d889dc5-170b-4303-b332-5e446e0c6189`。构建源`/Volumes/Work/Projects/gachia-discovery-homepage-20261130`；原worktree仅定向镜像。未Git提交／推送。

- [星之碑](https://gachia.com/zh/zzz/drive-discs/monument-of-the-star)：Monument of the Star／星の碑。2件防御16%；4件暴击率12%，造成火属性锐化伤害时无视敌人20%防御力。
- [赤翼夜曲](https://gachia.com/zh/zzz/drive-discs/bloodwing-nocturne)：Bloodwing Nocturne／紅き翼の夜想曲。2件能量自动回复20%；4件暴击伤害30%、攻击失衡值5%。装备者为击破且自身暴击率≥50%时，强化特殊技或连携技触发全队锐化伤害8%，25秒，再触发刷新，全队唯一。
- 两套均由区域巡防「扈从与私兵」获得，来自官网3.4更新说明167568；英文／日文名称与来源核对167559对应公告。

## 来源及边界

套装数值来自绳网情报站社区共建词条2347／2345，不冒充官网直接数值认证。赤翼夜曲社区原文把触发连接词写作「成」，本页以独立Gachabase数据库3.4正式版交叉核对为「或」，来源和修订解释在三语详情明示；未采用Beta数值。中文正式版页面标记最后变更Rev20542020，英文正式记录Rev20966653；Rev为来源数据修订编号，不作为日期。详情链接到固定release/3.4.0记录。

英日名称与获取途径经过官网确认；效果和锐化术语为本站翻译，未宣称官方本地化。无角色最佳搭配、刷盘效率、抽取建议或游戏账号实测。两套bestFor／characters均空、buildReview=pending；用户在刷盘工具选择新盘时，隐藏套装评分、属性评分结果和升级结论，明确等待配装测试。旧工具其他评分未在本批全面重审，留B11。

源码HTTP归档部分请求403，未绕过保护；实际浏览器渲染的词条和独立正式版效果已读，观察摘要存sources/community-observations.json。官方CN／EN／JA API原响应、选定公告与文本及哈希在sources/manifest.json；两张源图与同源webp哈希在equipment-evidence.json。未将无法保存的HTTP正文声称为完整原始快照。

## CMS与定向导出

受控intake新增hold草稿3008／3009，经审核后Publish及draft=false读回。全量正式／草稿3007→3009，ZZZ216→218，17游戏及其余3007条记录逐对象保持；切流前再次全量验证。私有完整快照位于GachiaCMS operations/zzz-v34-drive-discs-20261203。

两份drive-discs raw定向导出，原24条对象保持，增至26；64角色、48音擎、33攻略不变。193份data／manifest JSON中仅2份变化、191份逐字保持。现有搜索合同只支持角色／音擎／材料，无驱动盘搜索消费者，因此搜索及games索引保持；两套新盘的三语URL已由站点地图生成并验收。未全局generate:manifests。

## 工程与发布验证

13个源码／图片文件变化，冻结3643个文件；原worktree定向镜像，其中middleware只扩展ZZZ已核驱动盘scope，保留其他游戏差异。补日文效果与来源字段、列表／详情获取途径、图片、三语metadata、动态26套计数和当前3.4下一步入口。新盘HTML／RSC均no-store；其他既定缓存边界保持。

5文件42项测试、类型检查与OpenNext构建通过。候选／公网各201项内容资源检查（145页、40项JS/CSS，外加raw、索引、图片、站点地图与动态API）、360项缓存检查通过。浏览器检查列表点击、三语详情、图片、来源边界及新盘不评分；候选手机390×844星之碑日文页无横向溢出，viewport已恢复。正式浏览器回执见browser-verification.json。

模块SHA256`4276c75bf263a53839103e12369308b02818a362bf51d9b61e99b0667659e5ba`。上传零流量候选并证明云端模块字节相同，fresh CMS与八服务快照后只Main切100%。保留2111条上一版静态路径，碰撞字节一致。其他7服务部署和全部8服务配置／路由／绑定保持；星铁79条动态内容及revision、洛克12页最新档案保持。B01—B05累计改动继续保留。

## 下一批

B07：劫日凶刃、高维数据：劣梦残纱及资源获取指南。先核来源、解锁条件与角色实际需求，再决定计算器接入；不套用旧通用数量，不把免费40级补给当最优完整养成配方。本批未写材料或计算器。

完整回执release.json；其余验收见cms-verification／cms-prepromotion、export-verification、source-files／data-preservation、runtime-prepared／upload／after、preview／production acceptance与cache、browser回执。README是执行总结，不替代证据。
