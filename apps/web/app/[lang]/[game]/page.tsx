import { WUWA_CURRENT } from '@gachia/data/cms/wuwa-current';
import { ZZZ_CURRENT } from '@gachia/data/cms/zzz-current';
import { StarRailCurrentOverview } from '@/components/wiki/starrail-current-overview';
import { serializeJsonLd } from '@/lib/jsonld-script';
import { notFound } from 'next/navigation';
import { GAMES, CATEGORY_LABELS, LOCALES } from '@gachia/core';
import type { GameId, SupportedLocale } from '@gachia/core';
import { Link } from '@/lib/i18n/navigation';
import { getCharacterSummariesByIds } from '@/lib/game-data/characters';
import { getGuideListData } from '@/lib/game-data/guides';
import { buildLocalizedAlternates } from '@/lib/seo-metadata';
import zhMessages from '@/messages/zh.json';
import enMessages from '@/messages/en.json';
import jaMessages from '@/messages/ja.json';
import { rocoPublicReviewMetadata } from '@/lib/roco-public-review';
import { RocoPublicReviewPage } from '@/components/wiki/roco-public-review-page';

const BASE_URL = 'https://gachia.com';
const META_MIN_LENGTH = 150;
const META_SUFFIX: Record<SupportedLocale, string> = {
  zh: '同时收录版本专题、图鉴页、攻略页和实用工具入口，方便继续深入浏览与查找。',
  en: 'It also links to version hubs, character pages, guides, and useful tools for deeper browsing.',
  ja: 'さらに版本特集、図鑑、攻略、実用ツールへの導線もまとめています。',
};

// --- i18n ---
type HomeMessages = Record<string, string>;
const HOME_MSG: Record<string, HomeMessages> = {
  zh: (zhMessages as Record<string, Record<string, string>>).gameHomepage!,
  en: (enMessages as Record<string, Record<string, string>>).gameHomepage!,
  ja: (jaMessages as Record<string, Record<string, string>>).gameHomepage!,
};

// --- Game descriptions (SEO meta + on-page) ---
const GAME_DESCRIPTIONS: Record<string, Record<string, string>> = {
  starrail: {
    zh: '崩坏：星穹铁道资料与攻略入口。查看已发布的版本公告、国服及国际服跃迁日程、活动奖励、角色技能与养成资料；各条目保留来源、核验日期及适用范围。角色、光锥、遗器与工具数据持续补充，帮助你规划抽取目标和养成路线。',
    en: 'Honkai: Star Rail guides for version notices, regional warp schedules, events, characters and progression. Published updates retain their sources, verification dates and scope. Character, light cone, relic and tool data are being expanded.',
    ja: '崩壊：スターレイルの更新情報、地域別跳躍日程、イベント、キャラと育成資料への入口です。公開情報には出典、確認日、対象範囲を記載し、キャラ・光円錐・遺物とツールのデータを順次整備しています。',
  },
  wuwa: WUWA_CURRENT.summary,
  nte: {
    zh: '异环（NTE）Wiki 与官网入口，整理角色图鉴、兑换码、下载安装、官网资讯、武器数据、光盘推荐和祈愿模拟。页面覆盖完整角色库、新手入门、Boss 攻略、伤害公式和养成路线，适合搜索异环官网、异环下载、异环角色和异环攻略时快速进入。',
    en: 'Neverness to Everness character guides, weapon data, disk set recommendations, redeem codes, and gacha simulator. Now released with 19 playable characters, download help, beginner routes, boss guides, and damage formulas.',
    ja: '異環（NTE）のキャラ図鑑、武器データ、ディスクおすすめ、交換コード、ガチャシミュレーターを提供し、正式リリース済みです。19体のキャラ、DL、入門、ボス攻略、ダメージ計算、育成導線をまとめて確認でき、開服期の準備に役立ちます。版本特集や報酬導線もあります。',
  },
  zzz: ZZZ_CURRENT.summary,
  hi3: {
  "zh": "11月29日核验国服9.2全文：15级首日领圣痕箱，30级开始孑遗千星五选四任务，后续任务分期开启。Global 9.1消费活动12月4日、登录奖励12月24日截止；9.0条目保留历史范围。",
  "en": "Checked November 29 against full CN v9.2 notices: level-15 day-1 stigma option and level-30 four-of-five character tasks with staged unlocks. Global v9.1 spending ends December 4 and logins December 24; v9.0 records remain historical.",
  "ja": "11月29日に中国9.2全文確認。Lv.15初日聖痕箱、Lv.30から5任務中4つのキャラ配布は段階開放。Global 9.1消費特典は12月4日、ログインは24日まで。9.0資料は履歴。"
},
  guihuan: {
    zh: '归环角色图鉴、武器数据与攻略百科，整理全部可用角色的技能数据、定位说明、配装推荐和成长思路，帮助你更快了解游戏基础玩法、完成入门判断并找到适合当前版本的培养方向，同时持续补充图鉴与攻略专题。',
    en: 'Guihuan character builds, weapon database, and guides. Full skill data, role notes, build recommendations, and progression ideas for every available character.',
    ja: '帰環のキャラビルド、武器データ、攻略百科をまとめ、全キャラのスキルデータ、役割、ビルド、おすすめ育成を整理。ゲームの基礎理解と現在の育成方針を素早くつかめるので、迷わず次のページへ進めます。図鑑と攻略特集も継続更新中です。',
  },
  ananta: {
    zh: '无限大（Ananta）角色图鉴、下载入口与攻略百科，更新 2027年1月15日全球上线、PS5、PC（含Steam）、Android、iOS、重霄城市开放世界、no-gacha 角色获取和上线前准备信息。',
    en: 'Ananta character database, download hub, and guides updated for the January 15, 2027 global launch, PS5, PC (including Steam), Android, iOS, Chongxiao city gameplay, no-gacha character acquisition, and pre-launch planning.',
    ja: 'Anantaのキャラ図鑑、DL入口、攻略百科を、2027年1月15日グローバル配信、PS5、PC（含Steam）、Android、iOS、Chongxiao都市OW、ガチャなし、配信前準備に合わせて更新。',
  },
  endfield: {
  "zh": "国服11月25日「穿越甚大蘑境与你相逢」已更新：小刻、米米诺、武陵旧水坝与阵列建设。先核邮箱资格、小刻寻访和12月活动；旧测试数值另核。",
  "en": "The November 25 CN update adds 小刻, 米米诺, Old Dam and array construction. Check mail eligibility, the featured search and December schedules; revalidate test values.",
  "ja": "中国版11月25日更新で小刻・米米诺・武陵旧水坝・建設を追加。メール資格・尋訪・12月日程を確認。旧テスト数値は再検証が必要です。"
},
  sea: {
    zh: '遗忘之海 Wiki 与官网入口，整理网易 Joker Studio 海洋冒险 RPG 的角色图鉴、下载入口、官网资讯、云游戏、PC 配置、开服福利、移动端安装和开荒攻略。PC 端已于 2026 年 7 月 9 日公测，移动端入口与下载排错可继续进入下载专题。',
    en: 'Sea of Remnants is an ocean adventure RPG by NetEase Joker Studio. Gachia tracks crews, face sculpting, PC specs, download/install, rewards, and beginner routes.',
    ja: 'シー・オブ・レムナンツはNetEase Joker Studioの海洋アドベンチャー型オープンワールドRPG。PC版は2026年7月9日にCBT開始。Gachiaではキャラ、顔作成、クラウド作成、PC環境、DL、報酬、開荒ルートを整理します。先に全体像を把握したい人向けで、公測特集も見やすいです。',
  },
  skjh: {
    zh: '《失控进化》开放世界硬核生存对抗攻略，当前重点覆盖 S2「制霸王座」、官网/WeGame/TapTap 下载、礼包有效期、服务器模式、安全区 / 标准 / 挑战、0-2 小时开荒和防抄家。',
    en: 'Ashfall Evolution hardcore survival PvP guides, now focused on S2 Throne Rush, official/WeGame/TapTap downloads, reward validity, server modes, safe-zone / standard / challenge, first 0-2 hours, and anti-raid planning.',
    ja: '失控進化のハードコアサバイバル攻略。現在はS2「制霸王座」、公式/WeGame/TapTap DL、報酬期限、サーバーモード、安全区/標準/挑戦、0-2時間開荒、防衛を重点化します。',
  },
  'roco-cn': {
    zh: '《洛克王国：世界》国服已上线，Gachia 重点整理兑换码有效期、宠物图鉴、活动路线、宠物推荐、精灵培养、新手路线和与 Roco Global 的版本分流，国际服入口只提供纠错与核验说明，不能据此确认测试、报名或平台安排。',
    en: 'Roco Kingdom: World CN is live. Gachia focuses on code validity, creature encyclopedia, events, creature picks, training, beginner routes, and separation from Roco Global with global correction and verification notices, not confirmation of tests, signup or platforms.',
    ja: 'ロコキングダム：中国版は配信中。Gachiaはコード期限、ペット図鑑、イベント、推薦、育成、初心者導線、Roco Globalとの分流を整理し、国際版へのリンクは訂正・確認説明であり、テスト・応募・対応機種の確認ではありません。',
  },
};

// SEO-rich about paragraphs per game per locale
const GAME_ABOUT: Record<string, Record<string, string>> = {
  starrail: {
    zh: '崩坏：星穹铁道是米哈游开发的回合制策略 RPG。本站整理版本更新、角色、光锥、遗器和养成资料。版本公告与第三方数值资料分别标注来源及适用范围；部分角色技能、配装和材料仍在核验补充中，请结合条目说明使用。',
    en: 'Honkai: Star Rail is a turn-based strategy RPG by HoYoverse. This site organizes updates, characters, light cones, relics and progression notes. Official announcements and community data retain separate attribution and scope; some skills, builds and materials are still being verified.',
    ja: '崩壊：スターレイルはHoYoverseのターン制RPGです。更新情報、キャラ、光円錐、遺物、育成資料を整理しています。公式告知とコミュニティの数値資料は出典と範囲を区別し、一部のスキル・装備・素材は確認中です。',
  },
  wuwa: WUWA_CURRENT.summary,
  nte: {
    zh: '异环（Neverness to Everness）是 Hotta Studio 基于 UE5 开发的超自然开放世界游戏，2026年4月已正式发布。Gachia 提供最全的异环数据库，包含19个可玩角色的图鉴、武器数据、光盘套装推荐、下载安装、新手入门、Boss 攻略、伤害公式、兑换码汇总与祈愿模拟。',
    en: 'Neverness to Everness (NTE) is a supernatural open-world game by Hotta Studio built on UE5, officially released in April 2026. Gachia offers the most comprehensive NTE database with 19 playable character guides, weapon data, disk set recommendations, download/install help, beginner routes, boss guides, damage formulas, redeem codes, and a gacha simulator.',
    ja: '異環（Neverness to Everness）はHotta StudioのUE5製超自然オープンワールドゲーム、2026年4月正式リリース。Gachiaは最も充実したNTEデータベースを提供。19体のプレイアブルキャラ図鑑、武器データ、ディスクセットおすすめ、DL/入門、ボス攻略、ダメージ計算、交換コード、ガチャシミュレーターを網羅。',
  },
  zzz: ZZZ_CURRENT.summary,
  guihuan: {
    zh: '归环（Guihuan）是一款二次元开放世界冒险游戏。Gachia 提供归环角色图鉴、武器数据库、配装推荐与攻略百科，帮助玩家快速上手游戏并了解各角色的最优培养路线。',
    en: 'Guihuan is an anime open-world adventure game. Gachia provides a character database, weapon encyclopedia, build recommendations, and strategy guides to help players get started and optimize character development.',
    ja: '帰環（Guihuan）は二次元オープンワールドアドベンチャーゲームです。Gachiaではキャラ図鑑、武器データベース、ビルドおすすめ、攻略百科を提供し、プレイヤーの迅速なスタートとキャラ育成をサポートします。',
  },
  ananta: {
    zh: '无限大（Ananta，前称 Project Mugen）是网易 Naked Rain 工作室开发的都市开放世界动作游戏。官网与 gamescom 2026 信息显示，游戏计划于 2027年1月15日全球上线，平台为 PS5、PC（含Steam）、Android 和 iOS。Gachia 会持续整理重霄城市玩法、no-gacha 角色获取、下载配置、角色图鉴和上线前准备。',
    en: 'Ananta (formerly Project Mugen) is an urban open-world action game by Naked Rain / NetEase. The official site and gamescom 2026 update list a January 15, 2027 global launch on PS5, PC (including Steam), Android, and iOS. Gachia tracks Chongxiao city gameplay, no-gacha character acquisition, downloads, specs, characters, and pre-launch planning.',
    ja: 'Ananta（旧Project Mugen）はNaked Rain / NetEaseの都市オープンワールドアクションゲームです。公式サイトとgamescom 2026更新では、2027年1月15日にPS5、PC（含Steam）、Android、iOS向けグローバル配信予定。GachiaではChongxiao都市玩法、ガチャなし、DL、環境、キャラ、配信前準備を整理します。',
  },
  endfield: {
  "zh": "《明日方舟：终末地》是鹰角网络开发的3D即时策略RPG，管理员带领干员探索塔卫二。本站整理国服11月25日蘑境更新、寻访与邮件奖励；旧测试图鉴、数值和配装仍需逐条复核。",
  "en": "Arknights: Endfield is a 3D real-time strategy RPG by Hypergryph. The Endministrator leads operators across Talos II. Read the November 25 CN update, search and mail rules separately from older test profiles and builds.",
  "ja": "エンドフィールドはハイパーグリフ開発の3Dリアルタイム戦略RPG。中国版11月25日更新・尋訪・メールを整理。旧テスト図鑑・数値・装備は再検証が必要です。"
},
  sea: {
    zh: '遗忘之海是一款极具美术风格的海洋冒险RPG，采用回合制战斗、即时海战与 Roguelite 遗忘之旅多模式。PC端2026年7月9日公测，移动端2026年7月23日10:00首发。Gachia 会持续整理移动端入口、首周运营、兑换码、角色与 BOSS 档案、捏脸、配置要求、开荒 Build 和海区探索路线。',
    en: 'Sea of Remnants is a stylized ocean adventure RPG with turn-based combat, naval exploration, and creature/crew progression. Gachia now treats the overseas timeline as an early 2027 / December beta watch, separating official site, store pages, platform boundaries, gacha, solo, and gameplay FAQs by source tier.',
    ja: 'ターン制バトルとリアルタイム海戦を特徴とする海洋アドベンチャーRPG。PC版は2026年7月9日にオープンベータ開始、モバイル版は2026年7月23日10:00に開始。Gachiaではモバイル導線、トラブル対応、連携、交換コード、キャラとボス、ビルド、環境、海域ルートを整理します。',
  },
  skjh: {
    zh: '《失控进化》是一款开放世界硬核生存对抗游戏，玩家在荒岛中从徒手采集开始，逐步完成工具制作、武器锻造、庇护所搭建、科技树解锁和领地攻防。游戏强调搜打拆、基地运营、动态天气、饥饿口渴等代谢压力，以及不同服务器模式下的风险选择。Gachia 将优先整理新手 0-10 分钟开荒、基地选址、领地柜维护、资源优先级、基因流派搭配、武器图鉴和公测预约福利。',
    en: 'Ashfall Evolution is a hardcore open-world survival PvP game where players start from bare-handed gathering, then craft tools, forge weapons, build shelters, unlock technology, and fight over territory. The game emphasizes looting, fighting, raiding, base upkeep, dynamic weather, hunger and thirst pressure, and risk choices across server modes. Gachia covers beginner routes, territory cabinets, resource priorities, gene builds, weapons, and launch rewards.',
    ja: '『失控進化』は、採集、道具作成、武器製作、拠点建築、技術解放、領地攻防を中心にしたハードコアなオープンワールドサバイバル対戦ゲームです。Gachiaでは初心者ルート、領地キャビネット、資源優先度、遺伝子ビルド、武器、リリース報酬を整理します。',
  },
  'roco-cn': {
    zh: '《洛克王国：世界》国服已上线，Gachia 重点整理兑换码有效期、宠物图鉴、活动路线、宠物推荐、精灵培养、新手路线和与 Roco Global 的版本分流。法杖系统为外观特效武器，无数值攻击力；节奏榜帮助你在捕捉与培养前判断强势精灵。',
    en: 'Roco Kingdom: World CN is live. Gachia focuses on code validity, creature encyclopedia, events, creature picks, training, beginner routes, and separation from Roco Global. Staves are cosmetic effect weapons with no attack stats, and the tier list helps players judge strong Jinies before capture and training.',
    ja: 'ロコキングダム：中国版は配信中。Gachiaはコード期限、ペット図鑑、イベント、推薦、育成、初心者導線、Roco Globalとの分流を整理します。杖は攻撃数値なしの外観武器で、Tierは捕獲と育成前の判断に役立ちます。',
  },
  aniimo: {
    zh: '伊莫（Aniimo）是 Pawprint Studio 开发的免费开放世界生物收集 RPG，世界名为 Idyll。官方日期为 PC/主机 2026-09-16、移动端 2026-09-23。Gachia 目前整理 89 个公开 Aniimo 条目、6 个区域、下载入口、预注册奖励、兑换码状态和上线后路线验证清单。',
    en: 'Aniimo is a free-to-play creature-catching open-world RPG from Pawprint Studio set on Idyll. The official dates are 2026-09-16 for PC/console and 2026-09-23 for mobile. Gachia tracks 89 public Aniimo entries, 6 regions, downloads, pre-registration rewards, code status, and launch-route verification.',
    ja: 'アニモ（Aniimo）はPawprint Studio開発の無料オープンワールド収集RPG。公式日程はPC/コンソールが2026-09-16、モバイルが2026-09-23。Gachiaは89体、6地域、DL、報酬、コード状態を追跡します。',
  },
};

const GAME_META_TITLES: Partial<Record<GameId, Record<SupportedLocale, string>>> = {
  nte: {
    zh: '异环 Wiki｜官网入口、角色图鉴、兑换码与下载攻略',
    en: 'NTE Wiki — Characters, Codes, Download & Guides',
    ja: 'NTE Wiki — キャラ、コード、DL、攻略',
  },
  sea: {
    zh: '遗忘之海 Wiki｜官网入口、下载、角色图鉴与开荒攻略',
    en: 'Sea of Remnants Wiki — Characters, Tier List, Download & Guides',
    ja: 'Sea of Remnants Wiki — キャラ、Tier、DL、攻略',
  },
  skjh: {
    zh: '失控进化 Wiki｜官网入口、下载、服务器模式与开荒攻略',
    en: 'Ashfall Evolution Wiki — Download, Servers & Starter Guides',
    ja: '失控進化 Wiki — DL、サーバー、開荒攻略',
  },
  zzz: ZZZ_CURRENT.title,
  aniimo: {
    zh: '伊莫 Aniimo Wiki｜发售日期、下载、图鉴、地图与兑换码追踪',
    en: 'Aniimo Wiki — Release Date, Download, Database, Map & Codes',
    ja: 'アニモ Aniimo Wiki — 発売日、DL、図鑑、マップ、コード',
  },
};

// --- Featured character IDs per game ---
const FEATURED_CHARS: Record<string, string[]> = {
  starrail: ['kafka', 'jingliu', 'acheron', 'firefly', 'robin', 'ruan-mei'],
  wuwa: ['jiyan', 'yinlin', 'jinhsi', 'changli', 'zhezhi'],
  nte: ['chiz', 'aurelia', 'skia', 'haniel', 'sakiri', 'nanally'],
  zzz: ['ellen', 'zhu-yuan', 'miyabi', 'burnice', 'caesar'],
  hi3: ['fenghuang-of-vicissitude', 'senadina-astralop'],
  guihuan: [],
  ananta: [],
  endfield: ['laevatain', 'ardelia', 'tangtang', 'endministrator', 'lifeng'],
  sea: ['traveler', 'ais', 'little-axe'],
  skjh: [],
  aniimo: ['susuta', 'emberpup', 'celestis', 'tuckin', 'panpanta', 'sheldon'],
};

type SpecialHubCopy = {
  eyebrow: Record<SupportedLocale, string>;
  title: Record<SupportedLocale, string>;
  description: Record<SupportedLocale, string>;
  chips: Record<SupportedLocale, string[]>;
  cta: Record<SupportedLocale, string>;
  tracks?: Record<SupportedLocale, Array<{
    title: string;
    description: string;
    links: Array<{
      href: string;
      label: string;
    }>;
  }>>;
  faq: Array<{
    question: Record<SupportedLocale, string>;
    answer: Record<SupportedLocale, string>;
  }>;
};

type RocoDailyCard = {
  href: string;
  icon: string;
  title: Record<SupportedLocale, string>;
  description: Record<SupportedLocale, string>;
  metric: (stats: RocoDashboardStats, locale: SupportedLocale) => string;
  action: Record<SupportedLocale, string>;
};

type RocoDashboardStats = {
  characters: number;
  guides: number;
  weapons: number;
  enabledRoutes: number;
  codeStatus: 'watch' | 'active';
};

const SPECIAL_HOME_COPY: Partial<Record<GameId, SpecialHubCopy>> = {

  nte: {
    eyebrow: { zh: '异环官网 / Wiki 入口', en: 'NTE Official / Wiki Hub', ja: 'NTE公式 / Wiki導線' },
    title: { zh: '异环 Wiki、官网、角色、兑换码与下载入口', en: 'NTE wiki, official site, characters, codes, and download hub', ja: 'NTE Wiki、公式、キャラ、コード、DL導線' },
    description: {
      zh: '把异环官网、角色图鉴、下载安装、兑换码、999 Nights、Shinku 当前池和 Iroi 预热一起前置，覆盖搜索里最常见的官网、wiki、下载和角色意图。',
      en: 'Put 999 Nights, Shinku, Iroi, codes, Steam/download intent, and install help up front.',
      ja: '999 Nights、Shinku、Iroi、コード、Steam/DL、インストール導線を前面に出します。',
    },
    chips: {
      zh: ['异环官网', '异环 Wiki', '角色图鉴', '兑换码', '下载入口', '999 Nights'],
      en: ['v1.2 live', '999 Nights', 'Shinku', 'Iroi', 'Codes', 'Steam/download'],
      ja: ['v1.2実装', '999 Nights', 'Shinku', 'Iroi', 'コード', 'Steam/DL'],
    },
    cta: { zh: '去 1.2 专题', en: 'Open v1.2 hub', ja: 'v1.2特集へ' },
    tracks: {
      zh: [
        { title: '官网与下载', description: '优先解决异环官网、下载、设备、区服和安装入口。', links: [{ href: '/nte/download', label: '下载入口' }, { href: '/nte/guides/download-install-guide', label: '下载安装指南' }] },
        { title: '角色与 Wiki', description: '把角色图鉴、版本角色和新手培养路线接到可查页面。', links: [{ href: '/nte/characters', label: '角色图鉴' }, { href: '/nte/version', label: '1.2 专题' }] },
        { title: '兑换码与抽卡', description: '搜索兑换码、Shinku、Iroi 的用户继续进入福利和抽卡规划。', links: [{ href: '/nte/redeem-codes', label: '兑换码' }, { href: '/nte/guides/shinku-iroi-pull-plan', label: 'Shinku vs Iroi' }] },
      ],
      en: [
        { title: 'Patch and characters', description: 'Catch 999 Nights, Shinku, and Iroi searches first.', links: [{ href: '/nte/version', label: 'v1.2 hub' }, { href: '/nte/guides/shinku-iroi-pull-plan', label: 'Shinku vs Iroi' }] },
        { title: 'Pulls and rewards', description: 'Route codes and gacha strategy into practical pages.', links: [{ href: '/nte/redeem-codes', label: 'Codes' }, { href: '/nte/guides/gacha-strategy', label: 'Gacha strategy' }] },
        { title: 'Mode and start', description: 'Steam/download users need official entry, then the 999 Nights daily route.', links: [{ href: '/nte/guides/download-install-guide', label: 'Download/install' }, { href: '/nte/guides/999-nights-mode-guide', label: '999 Nights' }] },
      ],
      ja: [
        { title: '版本とキャラ', description: '999 Nights、Shinku、Iroi検索を先に受け止めます。', links: [{ href: '/nte/version', label: 'v1.2特集' }, { href: '/nte/guides/shinku-iroi-pull-plan', label: 'Shinku vs Iroi' }] },
        { title: 'ガチャと報酬', description: 'コードとガチャ戦略を実用ページへつなげます。', links: [{ href: '/nte/redeem-codes', label: 'コード' }, { href: '/nte/guides/gacha-strategy', label: 'ガチャ戦略' }] },
        { title: 'モードと入門', description: 'Steam/DLユーザーは公式入口を確認し、999 Nightsの毎日ルートへ。', links: [{ href: '/nte/guides/download-install-guide', label: 'DLとインストール' }, { href: '/nte/guides/999-nights-mode-guide', label: '999 Nights' }] },
      ],
    },
    faq: [
      { question: { zh: '异环官网、Wiki 和下载应该先点哪个？', en: 'What should I open first for NTE?', ja: 'NTEホームで最初に見るべきものは？' }, answer: { zh: '找安装包先点下载入口或下载安装指南；查角色和攻略先点角色图鉴、1.2 专题和兑换码。', en: 'Start with v1.2 / 999 Nights, then Shinku, Iroi, codes, and download/install.', ja: 'まずv1.2 / 999 Nights、その後Shinku、Iroi、コード、DLへ。' } },
    ],
  },
  sea: {
    eyebrow: { zh: '遗忘之海 early 2027 / Beta 观察', en: 'Sea Early 2027 / Beta Watch', ja: 'Sea early 2027 / Beta注目' },
    title: { zh: '遗忘之海官网、平台、early 2027 与 December beta 入口', en: 'Sea of Remnants official, platform, early 2027, and December beta hub', ja: 'Sea of Remnants 公式・平台・early 2027・December beta導線' },
    description: {
      zh: '这里整理遗忘之海官网入口、Steam/PS5/Xbox/mobile 平台边界、early 2027、December closed beta、gacha、solo 和玩法 FAQ，避免把测试资格或平台日期写死。',
      en: 'Find official entry points, Steam/PS5/Xbox/mobile platform boundaries, early 2027, December closed beta, gacha, solo, and gameplay FAQs without treating beta access or platform dates as final.',
      ja: '公式入口、Steam/PS5/Xbox/mobile平台境界、early 2027、December closed beta、gacha、solo、玩法FAQを整理し、未確認資格や平台日程を確定扱いしません。',
    },
    chips: {
      zh: ['early 2027', 'December beta', 'Steam', 'PS5/Xbox', 'mobile', 'gacha/solo'],
      en: ['early 2027', 'December beta', 'Steam', 'PS5/Xbox', 'mobile', 'gacha/solo'],
      ja: ['early 2027', 'December beta', 'Steam', 'PS5/Xbox', 'mobile', 'gacha/solo'],
    },
    cta: { zh: '去 Beta 观察', en: 'Open beta watch', ja: 'Beta注目へ' },
    tracks: {
      zh: [
        { title: '时间线与 Beta', description: '先确认 early 2027、December closed beta 和测试资格来源。', links: [{ href: '/sea/version', label: '版本专题' }, { href: '/sea/guides/early-2027-december-closed-beta-faq', label: 'Beta FAQ' }] },
        { title: '平台与下载', description: '把 Steam、PS5、Xbox、移动端和官网入口按来源分层。', links: [{ href: '/sea/download', label: '下载入口' }, { href: '/sea/guides/platform-download-guide', label: '平台 FAQ' }] },
        { title: '玩法与抽卡', description: '继续承接 gacha、solo、角色、战斗和是否 MMO 的搜索。', links: [{ href: '/sea/guides/what-is-forgotten-sea', label: '玩法 FAQ' }, { href: '/sea/characters', label: '角色图鉴' }] },
      ],
      en: [
        { title: 'Timeline and beta', description: 'Check early 2027, December closed beta, and access-source tiers first.', links: [{ href: '/sea/version', label: 'Version hub' }, { href: '/sea/guides/early-2027-december-closed-beta-faq', label: 'Beta FAQ' }] },
        { title: 'Platforms and download', description: 'Tier Steam, PS5, Xbox, mobile, and official entry points by source.', links: [{ href: '/sea/download', label: 'Download hub' }, { href: '/sea/guides/platform-download-guide', label: 'Platform FAQ' }] },
        { title: 'Gameplay and gacha', description: 'Route gacha, solo, characters, combat, and MMO-boundary searches.', links: [{ href: '/sea/guides/what-is-forgotten-sea', label: 'Gameplay FAQ' }, { href: '/sea/characters', label: 'Characters' }] },
      ],
      ja: [
        { title: '時期とBeta', description: 'early 2027、December closed beta、資格情報の出典を先に確認します。', links: [{ href: '/sea/version', label: '版本特集' }, { href: '/sea/guides/early-2027-december-closed-beta-faq', label: 'Beta FAQ' }] },
        { title: '平台とDL', description: 'Steam、PS5、Xbox、mobile、公式入口を出典別に分けます。', links: [{ href: '/sea/download', label: 'DL入口' }, { href: '/sea/guides/platform-download-guide', label: '平台FAQ' }] },
        { title: '玩法とガチャ', description: 'gacha、solo、キャラ、戦闘、MMO境界検索を受け止めます。', links: [{ href: '/sea/guides/what-is-forgotten-sea', label: '玩法FAQ' }, { href: '/sea/characters', label: 'キャラ図鑑' }] },
      ],
    },
    faq: [
      { question: { zh: '遗忘之海现在应该先看什么？', en: 'What should I check first for Sea of Remnants?', ja: 'Sea of Remnantsで最初に見るべきものは？' }, answer: { zh: '先看 early 2027 / December beta 观察，再看平台 FAQ、下载入口和玩法说明。', en: 'Start with early 2027 / December beta watch, then platform FAQ, download entry, and gameplay explanation.', ja: 'まずearly 2027 / December beta注目、その後平台FAQ、DL入口、玩法説明へ。' } },
    ],
  },
  zzz: {
    eyebrow: { zh: '国服版本与资源入口', en: 'CN version and resource hub', ja: '中国版・資源ガイド' },
    title: ZZZ_CURRENT.title, description: ZZZ_CURRENT.summary,
    chips: { zh: ['国服3.4.0', '免费知更鸟', '活动日历'], en: ['CN v3.4.0', 'Free Robin', 'Event dates'], ja: ['中国版3.4.0', '知更鳥無料配布', 'イベント期限'] },
    cta: { zh: '查看3.4卡池与福利', en: 'Open version status', ja: 'バージョン状況を見る' },
    tracks: {
      zh: [{ title: '当前国服版本', description: ZZZ_CURRENT.summary.zh, links: [{ href: '/zzz/version', label: '版本核验' }, { href: '/zzz/redeem-codes', label: '兑换码状态' }] }],
      en: [{ title: 'CN version status', description: ZZZ_CURRENT.summary.en, links: [{ href: '/zzz/version', label: 'Version status' }, { href: '/zzz/redeem-codes', label: 'Code status' }] }],
      ja: [{ title: '中国版の現況', description: ZZZ_CURRENT.summary.ja, links: [{ href: '/zzz/version', label: 'バージョン' }, { href: '/zzz/redeem-codes', label: 'コード状況' }] }],
    },
    faq: [{ question: { zh: '现在应先确认什么？', en: 'What should I check first?', ja: '最初に確認することは？' }, answer: ZZZ_CURRENT.summary }],
  },
  wuwa: {
    eyebrow: { zh: '国服版本与活动', en: 'CN version and events', ja: '中国版の更新情報' },
    title: WUWA_CURRENT.title, description: WUWA_CURRENT.summary,
    chips: { zh: ['国服3.8', '12月3日切换', '活动期限'], en: ['CN v3.8', 'December 3 switch', 'Event deadlines'], ja: ['中国版3.8', '12月3日切替', 'イベント期限'] },
    cta: { zh: '查看当前卡池与活动', en: 'Open current CN status', ja: '中国版の現況を見る' },
    tracks: {
      zh: [{ title: '先核对当前窗口', description: WUWA_CURRENT.summary.zh, links: [{ href: '/wuwa/guides/banner-schedule-guide', label: '卡池与活动日程' }, { href: '/wuwa/events', label: '活动看板' }, { href: '/wuwa/characters/lili', label: '莉莉基础资料' }] }],
      en: [{ title: 'Check current CN windows', description: WUWA_CURRENT.summary.en, links: [{ href: '/wuwa/guides/banner-schedule-guide', label: 'CN banners and events' }, { href: '/wuwa/events', label: 'Event board' }, { href: '/wuwa/characters/lili', label: '莉莉 — CN basic profile' }] }],
      ja: [{ title: '中国版の開催期間', description: WUWA_CURRENT.summary.ja, links: [{ href: '/wuwa/guides/banner-schedule-guide', label: '中国版の集音とイベント' }, { href: '/wuwa/events', label: 'イベント' }, { href: '/wuwa/characters/lili', label: '莉莉・中国版基礎情報' }] }],
    },
    faq: [{ question: { zh: '现在应先确认什么？', en: 'What should I check first?', ja: '最初に確認することは？' }, answer: WUWA_CURRENT.summary }],
  },
  endfield: {
  "eyebrow": {
    "zh": "国服11月25日更新 / 11月28日核验",
    "en": "CN November 25 update / checked November 28",
    "ja": "中国版11月25日更新 / 11月28日確認"
  },
  "title": {
    "zh": "「穿越甚大蘑境与你相逢」：小刻、旧水坝与阵列建设",
    "en": "CN November update: 小刻, Old Dam and rebuilding",
    "ja": "中国版11月更新：小刻・旧水坝・建設"
  },
  "description": {
    "zh": "国服11月25日「穿越甚大蘑境与你相逢」已更新：小刻、米米诺、武陵旧水坝与阵列建设。先核邮箱资格、小刻寻访和12月活动；旧测试数值另核。",
    "en": "The November 25 CN update adds 小刻, 米米诺, Old Dam and array construction. Check mail eligibility, the featured search and December schedules; revalidate test values.",
    "ja": "中国版11月25日更新で小刻・米米诺・武陵旧水坝・建設を追加。メール資格・尋訪・12月日程を確認。旧テスト数値は再検証が必要です。"
  },
  "chips": {
    "zh": [
      "小刻寻访",
      "米米诺12月活动",
      "邮件资格",
      "旧水坝",
      "阵列建设"
    ],
    "en": [
      "CN featured search",
      "December rewards",
      "Mail eligibility",
      "Old Dam",
      "Rebuilding"
    ],
    "ja": [
      "小刻尋訪",
      "12月配布予定",
      "メール資格",
      "旧水坝",
      "建設"
    ]
  },
  "cta": {
    "zh": "查看国服当前版本",
    "en": "Open current CN version",
    "ja": "中国版現行情報へ"
  },
  "faq": [
    {
      "question": {
        "zh": "现在先看什么？",
        "en": "Where should I start?",
        "ja": "最初に見るべきものは？"
      },
      "answer": {
        "zh": "国服11月25日「穿越甚大蘑境与你相逢」已更新：小刻、米米诺、武陵旧水坝与阵列建设。先核邮箱资格、小刻寻访和12月活动；旧测试数值另核。",
        "en": "The November 25 CN update adds 小刻, 米米诺, Old Dam and array construction. Check mail eligibility, the featured search and December schedules; revalidate test values.",
        "ja": "中国版11月25日更新で小刻・米米诺・武陵旧水坝・建設を追加。メール資格・尋訪・12月日程を確認。旧テスト数値は再検証が必要です。"
      }
    }
  ],
  "tracks": {
    "zh": [
      {
        "title": "当前入坑与回流",
        "description": "国服11月25日「穿越甚大蘑境与你相逢」已更新：小刻、米米诺、武陵旧水坝与阵列建设。先核邮箱资格、小刻寻访和12月活动；旧测试数值另核。",
        "links": [
          {
            "href": "/endfield/guides/beginner-guide",
            "label": "蘑境版本路线"
          }
        ]
      },
      {
        "title": "当期寻访规则",
        "description": "小刻特许寻访至12月23日11:59；洁尔佩塔重构寻访至12月16日11:59，洛茜12月16日12:00起至版本维护前（服务器时间）。",
        "links": [
          {
            "href": "/endfield/guides/gacha-headhunting-guide",
            "label": "小刻与累计奖励"
          }
        ]
      },
      {
        "title": "官方更新与活动",
        "description": "11月28日核验国服官方公告，未做客户端实测；12月内容依公告排期与进度解锁。Pioneer Test为历史资料，国际服状态与本地化另核。",
        "links": [
          {
            "href": "/endfield/guides/download-install-guide",
            "label": "客户端更新"
          },
          {
            "href": "/endfield/events",
            "label": "活动日程"
          }
        ]
      }
    ],
    "en": [
      {
        "title": "Current starter route",
        "description": "The November 25 CN update adds 小刻, 米米诺, Old Dam and array construction. Check mail eligibility, the featured search and December schedules; revalidate test values.",
        "links": [
          {
            "href": "/endfield/guides/beginner-guide",
            "label": "November CN route"
          }
        ]
      },
      {
        "title": "Featured search rules",
        "description": "小刻 ends December 23 at 11:59; 洁尔佩塔 reconstruction ends December 16 at 11:59, and 洛茜 begins at 12:00 until version maintenance, all server time.",
        "links": [
          {
            "href": "/endfield/guides/gacha-headhunting-guide",
            "label": "Dates and rewards"
          }
        ]
      },
      {
        "title": "Official updates and events",
        "description": "Checked CN official notices November 28, without client testing. December content follows scheduled unlocks and progress. Pioneer Test is historical; international status needs separate verification.",
        "links": [
          {
            "href": "/endfield/guides/download-install-guide",
            "label": "Client update"
          },
          {
            "href": "/endfield/events",
            "label": "Event schedule"
          }
        ]
      }
    ],
    "ja": [
      {
        "title": "中国版入門",
        "description": "中国版11月25日更新で小刻・米米诺・武陵旧水坝・建設を追加。メール資格・尋訪・12月日程を確認。旧テスト数値は再検証が必要です。",
        "links": [
          {
            "href": "/endfield/guides/beginner-guide",
            "label": "11月ルート"
          }
        ]
      },
      {
        "title": "尋訪の規則",
        "description": "小刻は12月23日11:59まで。洁尔佩塔は12月16日11:59まで、洛茜は同日12:00からメンテナンス前まで。サーバー時刻です。",
        "links": [
          {
            "href": "/endfield/guides/gacha-headhunting-guide",
            "label": "日程・報酬"
          }
        ]
      },
      {
        "title": "公式更新・イベント",
        "description": "11月28日に中国版告知を確認。実機検証は未実施。12月内容は予定と進行に応じ解放。Pioneer Testは履歴、国際版は別途確認。",
        "links": [
          {
            "href": "/endfield/guides/download-install-guide",
            "label": "クライアント更新"
          },
          {
            "href": "/endfield/events",
            "label": "イベント日程"
          }
        ]
      }
    ]
  }
},
  skjh: {
    eyebrow: { zh: 'S2 制霸王座 / 下载入口', en: 'S2 Throne Rush / Download Hub', ja: 'S2 制霸王座 / DL導線' },
    title: { zh: '失控进化 S2、官网、下载、服务器模式与防抄家入口', en: 'Ashfall Evolution S2, download, server modes, and anti-raid hub', ja: '失控進化 S2・DL・サーバー・防衛導線' },
    description: { zh: '把 S2「制霸王座」、礼包有效期、官网/WeGame/TapTap 下载、服务器模式、安全区 / 标准 / 挑战、0-2 小时开荒和防抄家前置。', en: 'Surface S2 Throne Rush, reward validity, official/WeGame/TapTap download, server modes, safe-zone / standard / challenge, first 0-2 hours, and anti-raid basics.', ja: 'S2「制霸王座」、報酬期限、公式/WeGame/TapTap DL、サーバーモード、安全区/標準/挑戦、0-2時間開荒、防衛を前面に出します。' },
    chips: { zh: ['S2 制霸王座', '官网下载', 'WeGame', '服务器模式', '安全区', '防抄家'], en: ['S2 Throne Rush', 'Official download', 'WeGame', 'Server modes', 'Safe-zone', 'Anti-raid'], ja: ['S2 制霸王座', '公式DL', 'WeGame', 'サーバー', '安全区', '防衛'] },
    cta: { zh: '看 S2 专题', en: 'Open S2 hub', ja: 'S2特集へ' },
    tracks: { zh: [{ title: '官网与下载', description: '先解决官网、WeGame、TapTap、下载电脑版和安装前检查。', links: [{ href: '/skjh/download', label: '下载入口' }, { href: '/skjh/guides/official-pc-download-faq', label: '官方下载 FAQ' }] }, { title: 'S2 与服务器', description: 'S2 活动、礼包有效期、安全区、标准和挑战服会直接影响开局选择。', links: [{ href: '/skjh/version', label: 'S2 专题' }, { href: '/skjh/guides/server-mode-choice', label: '服务器模式' }] }, { title: '开荒与防抄家', description: '先算领地柜维护、抄家爆破和烧矿收益，再看基地防御路线。', links: [{ href: '/skjh/guides/first-2-hours-starter-route', label: '0-2 小时' }, { href: '/skjh/guides/base-location-anti-raid-plan', label: '选址防抄家' }] }], en: [{ title: 'Download and modes', description: 'Solve official PC entry, WeGame/TapTap, and install checks first.', links: [{ href: '/skjh/download', label: 'Download hub' }, { href: '/skjh/guides/official-pc-download-faq', label: 'Official PC FAQ' }] }, { title: 'S2 and servers', description: 'S2 events, reward validity, safe-zone, standard, and challenge servers shape your start.', links: [{ href: '/skjh/version', label: 'S2 hub' }, { href: '/skjh/guides/server-mode-choice', label: 'Server modes' }] }, { title: 'Starter and anti-raid', description: 'Turn tools, territory cabinet, and low-risk loot lines into a route.', links: [{ href: '/skjh/guides/first-2-hours-starter-route', label: '0-2 hour route' }, { href: '/skjh/guides/base-location-anti-raid-plan', label: 'Base sites' }] }], ja: [{ title: 'DLとモード', description: '公式PC入口、WeGame/TapTap、インストール確認を先に解決します。', links: [{ href: '/skjh/download', label: 'DL入口' }, { href: '/skjh/guides/official-pc-download-faq', label: '公式PC FAQ' }] }, { title: 'S2とサーバー', description: 'S2イベント、報酬期限、安全区、標準、挑戦が序盤選択に影響します。', links: [{ href: '/skjh/version', label: 'S2特集' }, { href: '/skjh/guides/server-mode-choice', label: 'サーバーモード' }] }, { title: '開荒と防衛', description: '道具、領地柜、低リスク資源線を実行ルートにします。', links: [{ href: '/skjh/guides/first-2-hours-starter-route', label: '0-2時間ルート' }, { href: '/skjh/guides/base-location-anti-raid-plan', label: '拠点選び' }] }] },
    faq: [{ question: { zh: '失控进化官网和下载入口应该先点哪？', en: 'What should I click first now that S2 is live?', ja: 'S2で最初に押すべきものは？' }, answer: { zh: '找安装包先点下载入口或官方下载 FAQ；准备开局再看 S2 专题、服务器模式、0-2 小时路线和防抄家。', en: 'Open download or the official PC FAQ first, then S2 hub, server modes, 0-2 hour route, and anti-raid planning.', ja: 'まずDL入口か公式PC FAQ、その後S2特集、サーバーモード、0-2時間ルート、防衛へ。' } }],
  },
  'roco-cn': {
    eyebrow: { zh: '国服上线后 / 图鉴与兑换码入口', en: 'CN Live / Codes and Encyclopedia Hub', ja: '中国版配信中 / 図鑑とコード導線' },
    title: { zh: '洛克王国世界国服图鉴、兑换码、活动与新手入口', en: 'Roco CN creature wiki, codes, events, and beginner hub', ja: 'Roco CN 図鑑・コード・イベント・初心者導線' },
    description: { zh: '把国服兑换码有效期、宠物图鉴、活动、宠物推荐、精灵培养、新手路线和与 Roco Global 分流放到首页。', en: 'Bring CN code validity, creature encyclopedia, events, creature picks, training, beginner routes, and separation from Roco Global to the homepage.', ja: '中国版コード期限、ペット図鑑、イベント、推薦、育成、初心者導線、Roco Globalとの分流をトップに出します。' },
    chips: { zh: ['国服已上线', '兑换码有效期', '宠物图鉴', '活动路线', '宠物推荐', '国际服分流'], en: ['CN live', 'Code validity', 'Creature index', 'Event route', 'Creature picks', 'Global split'], ja: ['中国版配信中', 'コード期限', 'ペット図鑑', 'イベント導線', '推薦', '国際版分流'] },
    cta: { zh: '去国服专题', en: 'Open CN hub', ja: '中国版特集へ' },
    tracks: { zh: [{ title: '兑换码与活动', description: '先确认兑换码来源、有效期和当前活动入口。', links: [{ href: '/roco-cn/redeem-codes', label: '兑换码' }, { href: '/roco-cn/version', label: '国服专题' }] }, { title: '宠物图鉴与培养', description: '先看图鉴、属性克制、宠物推荐和培养顺序。', links: [{ href: '/roco-cn/characters', label: '宠物图鉴' }, { href: '/roco-cn/tier-list', label: '节奏榜' }] }, { title: '版本分流', description: '国服内容与国际服待核实资料分开阅读；国际服入口是纠错说明，不是测试公告。', links: [{ href: '/roco-cn/download', label: '国服入口' }, { href: '/roco/version', label: 'Global review' }] }], en: [{ title: 'Codes and events', description: 'Verify code source, validity, and current event entry first.', links: [{ href: '/roco-cn/redeem-codes', label: 'Codes' }, { href: '/roco-cn/version', label: 'CN hub' }] }, { title: 'Creatures and training', description: 'Start with the encyclopedia, type matchups, creature picks, and training order.', links: [{ href: '/roco-cn/characters', label: 'Creature index' }, { href: '/roco-cn/tier-list', label: 'Tier list' }] }, { title: 'Version split', description: 'Keep CN content separate from unverified global information; the global link is a correction notice, not a test announcement.', links: [{ href: '/roco-cn/download', label: 'CN entry' }, { href: '/roco/version', label: 'Global review' }] }], ja: [{ title: 'コードとイベント', description: 'コード出典、期限、現在イベント入口を先に確認します。', links: [{ href: '/roco-cn/redeem-codes', label: 'コード' }, { href: '/roco-cn/version', label: '中国版特集' }] }, { title: 'ペット図鑑と育成', description: '図鑑、属性相性、推薦、育成順を先に確認します。', links: [{ href: '/roco-cn/characters', label: 'ペット図鑑' }, { href: '/roco-cn/tier-list', label: 'Tier' }] }, { title: '版本分流', description: '中国版と未確認の国際版資料を区別します。国際版へのリンクは訂正説明で、テスト告知ではありません。', links: [{ href: '/roco-cn/download', label: '中国版入口' }, { href: '/roco/version', label: 'Global review' }] }] },
    faq: [{ question: { zh: '国服和国际服内容怎么分？', en: 'How should I separate CN and global Roco content?', ja: '中国版と国際版はどう分ける？' }, answer: { zh: '国服页面看兑换码、图鉴、活动和培养；Roco Global 页面仅提供国际服资料纠错与核验说明，不证明测试、预约或平台已经确认。', en: 'Use CN pages for codes, encyclopedia, events, and progression; use Roco Global for correction and verification notices, not confirmation of tests, preregistration or platforms.', ja: '中国版ページはコード、図鑑、イベント、育成。Roco Globalは訂正・確認説明であり、テスト・事前登録・対応機種の確認ではありません。' } }],
  },
};

// --- Route icons ---
const ROUTE_ICONS: Record<string, string> = {
  characters: '👤', weapons: '⚔️', items: '📦', 'tier-list': '🏆',
  calculator: '🔢', map: '🗺️', guides: '📖', artifacts: '🏺',
  version: '📰',
  build: '🔧', compare: '⚖️', teams: '👥', echoes: '🔮',
  'drive-discs': '💿', 'disk-sets': '💿', gacha: '🎰',
  'redeem-codes': '🎁', anomalies: '🌀',
};

const ROCO_DAILY_COPY: Record<'roco' | 'roco-cn', RocoDailyCard[]> = {
  roco: [],
  'roco-cn': [
    {
      href: '/roco-cn/events',
      icon: '📰',
      title: { zh: '活动日历', en: 'Events calendar', ja: 'イベント日程' },
      description: {
        zh: '按进行中、即将开始和已结束查看赛季与兑换码。',
        en: 'Review live, upcoming, and ended seasons and code windows.',
        ja: '開催中、近日開始、終了したシーズンとコードを確認。',
      },
      metric: () => 'Live',
      action: { zh: '看活动', en: 'Open events', ja: 'イベントへ' },
    },
    {
      href: '/roco-cn/characters',
      icon: '👤',
      title: { zh: '精灵图鉴', en: 'Jinie wiki', ja: 'ジニー図鑑' },
      description: {
        zh: '筛选国服精灵、属性、技能和进化链。',
        en: 'Filter CN Jinies by type, skills, and evolution lines.',
        ja: '中国版ジニーの属性、スキル、進化を確認。',
      },
      metric: (stats, locale) => locale === 'zh' ? `${stats.characters} 只` : locale === 'ja' ? `${stats.characters}体` : `${stats.characters} Jinies`,
      action: { zh: '打开图鉴', en: 'Open wiki', ja: '図鑑へ' },
    },
    {
      href: '/roco-cn/redeem-codes',
      icon: '🎁',
      title: { zh: '兑换码', en: 'Redeem codes', ja: '交換コード' },
      description: {
        zh: '集中核验国服礼包码、奖励与过期状态。',
        en: 'Check CN codes, rewards, and expiration status.',
        ja: '中国版コード、報酬、期限を確認。',
      },
      metric: (_stats, locale) => locale === 'zh' ? '有效码' : locale === 'ja' ? '有効コード' : 'Active',
      action: { zh: '领取奖励', en: 'Check rewards', ja: '報酬確認' },
    },
    {
      href: '/roco-cn/eggs',
      icon: '🥚',
      title: { zh: '精灵蛋', en: 'Eggs', ja: '卵' },
      description: {
        zh: '查看活动蛋、异色蛋和兑换优先级。',
        en: 'Check event eggs, shiny eggs, and exchange priorities.',
        ja: 'イベント卵、色違い卵、交換優先度を確認。',
      },
      metric: (_stats, locale) => locale === 'zh' ? '限时优先' : locale === 'ja' ? '限定優先' : 'Limited first',
      action: { zh: '看精灵蛋', en: 'Open eggs', ja: '卵へ' },
    },
    {
      href: '/roco-cn/weapons',
      icon: '⚔️',
      title: { zh: '法杖外观', en: 'Staff catalog', ja: '杖図鑑' },
      description: {
        zh: '按活动、战令和商城来源查看法杖特效。',
        en: 'Browse staff effects by event, pass, and shop source.',
        ja: 'イベント、パス、ショップ別に杖を確認。',
      },
      metric: (stats, locale) => locale === 'zh' ? `${stats.weapons} 款` : locale === 'ja' ? `${stats.weapons}本` : `${stats.weapons} staves`,
      action: { zh: '查看法杖', en: 'View staves', ja: '杖を見る' },
    },
    {
      href: '/roco-cn/merchant',
      icon: '🧾',
      title: { zh: '商人刷新', en: 'Merchant refresh', ja: '商人更新' },
      description: {
        zh: '查看远行商人、活动商店和每日购买优先级。',
        en: 'Check wandering merchants, event shops, and daily buy priorities.',
        ja: '行商人、イベントショップ、毎日の購入優先度を確認。',
      },
      metric: (_stats, locale) => locale === 'zh' ? '每日复核' : locale === 'ja' ? '毎日確認' : 'Daily',
      action: { zh: '看商店', en: 'Open shops', ja: 'ショップへ' },
    },
  ],
};

// --- Helper: resolve character data ---
interface CharInfo { id: string; name: string; image: string }

async function getCharInfos(gameId: GameId, locale: SupportedLocale): Promise<CharInfo[]> {
  const ids = FEATURED_CHARS[gameId] ?? [];
  return getCharacterSummariesByIds(gameId, ids, locale);
}

// --- Helper: get guides for a game ---
interface GuideInfo { id: string; title: string; summary: string }

const FEATURED_GUIDE_IDS: Record<string, string[]> = {
  starrail: ['banner-schedule-guide'],
  wuwa: ['banner-schedule-guide', 'v3-7-live-route', 'v3-7-hsin-suoming-official-reference'],
  nte: ['999-nights-mode-guide', 'shinku-iroi-pull-plan', 'v1-2-999-nights-guide'],
  zzz: ['banner-schedule-guide', 'anniversary-rewards-codes-plan', 'v3-1-anniversary-xbox-guide'],
  guihuan: ['test-recruit-international-download-faq', 'official-release-company-faq', 'test-release-timeline-guide'],
  ananta: ['release-date-beta-pc-faq', 'download-install-guide', 'gameplay-city-no-gacha-comparison-faq'],
  endfield: [
  "beginner-guide",
  "gacha-headhunting-guide",
  "download-install-guide"
],
  sea: ['identity-v-signin-screenshot-rewards-guide', 'lost-sea-new-islands-ship-prep-guide', 'sea-of-remnants-p2w-gacha-explained'],
  skjh: ['official-pc-download-faq', 'first-2-hours-starter-route', 'base-location-anti-raid-plan'],
  aniimo: ['s1-new-player-route', 'rainbow-aniimo-guide', 'homeland-resource-guide'],
};

async function getGuideInfos(gameId: GameId, locale: SupportedLocale): Promise<GuideInfo[]> {
  const featuredIds = FEATURED_GUIDE_IDS[gameId] ?? [];
  const { guides } = await getGuideListData(gameId, locale);
  const guideMap = new Map(guides.map((guide) => [guide.id, guide] as const));
  const featured = featuredIds.map((id) => guideMap.get(id)).filter((guide): guide is typeof guides[number] => Boolean(guide));
  const fallback = guides.filter((guide) => !featuredIds.includes(guide.id));
  return (gameId === 'starrail' ? featured : [...featured, ...fallback]).slice(0, 3).map((guide) => ({ id: guide.id, title: guide.title, summary: guide.summary }));
}

async function getRocoDashboardStats(
  gameId: GameId,
  guideCount: number,
  enabledRouteCount: number,
): Promise<RocoDashboardStats | null> {
  if (gameId === 'roco-cn') {
    const [{ rocoCnCharacterSummaries }, { rocoCnWeapons }] = await Promise.all([
      import('@gachia/data/games/roco-cn/character-summaries'),
      import('@gachia/data/games/roco-cn/weapons'),
    ]);
    return {
      characters: rocoCnCharacterSummaries.length,
      guides: guideCount,
      weapons: rocoCnWeapons.length,
      enabledRoutes: enabledRouteCount,
      codeStatus: 'active',
    };
  }

  return null;
}

function ensureMetaLength(value: string, locale: SupportedLocale, target = META_MIN_LENGTH) {
  if ([...value].length >= target) return value;
  return `${value}${META_SUFFIX[locale] ?? META_SUFFIX.zh}`;
}

// --- Metadata ---
export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string; game: string }>;
}) {
  const { lang, game } = await params;
  if (game === 'genshin') return { robots: { index: false, follow: false } };
  const locale = lang as SupportedLocale;
  const gameId = game as GameId;
  const gameName = GAMES[gameId]?.name[locale];
  if (gameId === 'roco') return rocoPublicReviewMetadata('', locale);
  const desc = ensureMetaLength(GAME_DESCRIPTIONS[gameId]?.[locale] ?? `${gameName} Wiki`, locale);
  const alternates = buildLocalizedAlternates(locale, (lang) => `/${lang}/${gameId}`, LOCALES);

  const title = GAME_META_TITLES[gameId]?.[locale] ?? (gameId === 'hi3' ? ({ zh: '崩坏3攻略：国服9.2、国际服9.1与历史图鉴', en: 'Honkai Impact 3rd: CN v9.2, Global v9.1 and Archives', ja: '崩壊3rd：中国版9.2・Global 9.1・履歴図鑑' }[locale]) : locale === 'zh'
    ? `${gameName}攻略Wiki — 角色图鉴/武器/圣遗物/攻略`
    : locale === 'ja'
      ? `${gameName}攻略Wiki — キャラ/武器/ガイド`
      : `${gameName} Wiki — Characters, Weapons, Builds & Guides`);

  return {
    title,
    description: desc,
    alternates,
    openGraph: {
      title,
      description: desc,
      url: `${BASE_URL}/${locale}/${gameId}`,
      siteName: 'Gachia',
      images: [{ url: `${BASE_URL}/images/og/${gameId}.webp`, width: 1200, height: 630 }],
      locale: locale === 'zh' ? 'zh_CN' : locale === 'ja' ? 'ja_JP' : 'en_US',
    },
  };
}

// --- Page ---
export default async function GameHome({
  params,
}: {
  params: Promise<{ lang: string; game: string }>;
}) {
  const { lang, game } = await params;
  if (game === 'genshin') notFound();
  const gameId = game as GameId;
  const locale = lang as SupportedLocale;
  const gameConfig = GAMES[gameId];

  if (!gameConfig) return null;
  if (gameId === 'roco') return <RocoPublicReviewPage route="" locale={locale} />;

  const enabledRoutes = Object.entries(gameConfig.routes)
    .filter(([, enabled]) => enabled)
    .map(([route]) => route);

  const description = ensureMetaLength(GAME_DESCRIPTIONS[gameId]?.[locale] ?? '', locale);
  const about = GAME_ABOUT[gameId]?.[locale] ?? '';
  const t = HOME_MSG[locale] ?? HOME_MSG['zh']!;
  const specialCopy = gameId === 'starrail' ? undefined : SPECIAL_HOME_COPY[gameId];

  const [chars, guides] = await Promise.all([
    getCharInfos(gameId, locale),
    getGuideInfos(gameId, locale),
  ]);
  const rocoDashboardStats = await getRocoDashboardStats(gameId, guides.length, enabledRoutes.length);
  const rocoDailyCards = gameId === 'roco-cn' ? ROCO_DAILY_COPY[gameId] : null;
  const breadcrumbJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Gachia', item: `${BASE_URL}/${locale}` },
      { '@type': 'ListItem', position: 2, name: gameConfig.name[locale], item: `${BASE_URL}/${locale}/${gameId}` },
    ],
  };

  return (
    <div>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(breadcrumbJsonLd) }} />
      {/* Game Header */}
      <div className="mb-8">
        <div className="flex items-center gap-4 mb-2">
          <div className="relative h-14 w-14 flex-shrink-0 overflow-hidden rounded-xl">
            <img
              src={`/images/og/${gameId}.webp`}
              alt={`${gameConfig.name[locale]} ${locale === 'zh' ? '游戏封面' : locale === 'ja' ? 'ゲームアイコン' : 'game cover'}`}
              width={56}
              height={56}
              className="h-full w-full object-cover"
              loading="eager"
            />
          </div>
          <h1
            className="text-3xl font-bold"
            style={{ color: gameConfig.theme.primary }}
          >
            {gameConfig.name[locale]}
          </h1>
        </div>
        {description && (
          <p className="text-sm leading-relaxed text-game-text-muted max-w-2xl">
            {description}
          </p>
        )}
      </div>

      {gameId === 'starrail' && <StarRailCurrentOverview locale={locale} />}

      {specialCopy && (
        <section className="mb-10 overflow-hidden rounded-2xl border border-game-border bg-game-surface shadow-lg">
          <div className="border-b border-game-border bg-gradient-to-r from-game-surface-alt/70 to-transparent px-6 py-4">
            <div className="mb-2 flex flex-wrap items-center gap-2">
              <span className="rounded-full bg-game-primary/15 px-3 py-1 text-xs font-semibold text-game-primary">
                {specialCopy.eyebrow[locale]}
              </span>
              <span className="rounded-full border border-game-border px-3 py-1 text-xs text-game-text-muted">
                {CATEGORY_LABELS.version?.[locale] ?? 'Version Hub'}
              </span>
            </div>
            <h2 className="text-2xl font-bold text-game-text">
              {specialCopy.title[locale]}
            </h2>
            <p className="mt-2 max-w-3xl text-sm leading-relaxed text-game-text-muted">
              {specialCopy.description[locale]}
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              {specialCopy.chips[locale].map((chip) => (
                <span key={chip} className="rounded-full bg-game-surface px-3 py-1 text-xs text-game-text-muted">
                  {chip}
                </span>
              ))}
            </div>
          </div>

          {specialCopy.tracks && (
            <div className="border-t border-game-border px-6 py-5">
              <div className="mb-3 flex items-center justify-between gap-4">
                <h3 className="text-sm font-semibold uppercase tracking-wide text-game-text-muted">
                  {locale === 'zh' ? '专题展开' : locale === 'ja' ? '特集の展開' : 'Topic tracks'}
                </h3>
                <span className="text-xs text-game-text-muted">
                  {locale === 'zh' ? '继续查看相关内容' : locale === 'ja' ? '関連コンテンツへ進む' : 'Continue into related pages'}
                </span>
              </div>
              <div className="grid gap-3 md:grid-cols-3">
                {specialCopy.tracks[locale].map((track) => (
                  <article key={track.title} className="rounded-xl border border-game-border bg-game-surface-alt p-4">
                    <h4 className="text-base font-semibold text-game-text">{track.title}</h4>
                    <p className="mt-2 text-sm leading-relaxed text-game-text-muted">
                      {track.description}
                    </p>
                    <div className="mt-4 flex flex-wrap gap-2">
                      {track.links.map((link) => (
                        <Link
                          key={link.href}
                          href={link.href as '/'}
                          className="rounded-full border border-game-border bg-game-surface px-3 py-1.5 text-xs text-game-text-muted transition-colors hover:border-game-primary hover:text-game-primary"
                        >
                          {link.label}
                        </Link>
                      ))}
                    </div>
                  </article>
                ))}
              </div>
            </div>
          )}

          <div className="grid gap-4 px-6 py-5 lg:grid-cols-[1.3fr_0.7fr]">
            <div>
              <h3 className="mb-3 text-sm font-semibold uppercase tracking-wide text-game-text-muted">
                {locale === 'zh' ? '优先入口' : locale === 'ja' ? '優先導線' : 'Priority entry points'}
              </h3>
              <div className="flex flex-wrap gap-2">
                <Link
                  href={`/${gameId}/version` as '/'}
                  className="rounded-full bg-game-primary px-4 py-2 text-sm font-semibold text-white transition-colors hover:opacity-90"
                >
                  {specialCopy.cta[locale]}
                </Link>
                {gameId === 'nte' && (
                  <>
                    <Link href={`/${gameId}/guides/download-install-guide` as '/'} className="rounded-full border border-game-border px-4 py-2 text-sm text-game-text-muted transition-colors hover:border-game-primary hover:text-game-primary">
                      {locale === 'zh' ? '下载安装' : locale === 'ja' ? 'DLとインストール' : 'Download/install'}
                    </Link>
                    <Link href={`/${gameId}/guides/beginner-guide` as '/'} className="rounded-full border border-game-border px-4 py-2 text-sm text-game-text-muted transition-colors hover:border-game-primary hover:text-game-primary">
                      {locale === 'zh' ? '新手入门' : locale === 'ja' ? '初心者ガイド' : 'Beginner Guide'}
                    </Link>
                    <Link href={`/${gameId}/guides/boss-guide` as '/'} className="rounded-full border border-game-border px-4 py-2 text-sm text-game-text-muted transition-colors hover:border-game-primary hover:text-game-primary">
                      {locale === 'zh' ? 'Boss 攻略' : locale === 'ja' ? 'ボス攻略' : 'Boss Guide'}
                    </Link>
                  </>
                )}
                {gameId === 'sea' && (
                  <>
                    <Link href={`/${gameId}/guides/open-beta-version-center` as '/'} className="rounded-full border border-game-border px-4 py-2 text-sm text-game-text-muted transition-colors hover:border-game-primary hover:text-game-primary">
                      {locale === 'zh' ? '公测版本中心' : locale === 'ja' ? 'CBT特集' : 'Open Beta Center'}
                    </Link>
                    <Link href={`/${gameId}/guides/launch-day-guide` as '/'} className="rounded-full border border-game-border px-4 py-2 text-sm text-game-text-muted transition-colors hover:border-game-primary hover:text-game-primary">
                      {locale === 'zh' ? '开服攻略' : locale === 'ja' ? '開服攻略' : 'Launch guide'}
                    </Link>
                    <Link href={`/${gameId}/guides/download-install-guide` as '/'} className="rounded-full border border-game-border px-4 py-2 text-sm text-game-text-muted transition-colors hover:border-game-primary hover:text-game-primary">
                      {locale === 'zh' ? '下载安装' : locale === 'ja' ? 'DLとインストール' : 'Download/install'}
                    </Link>
                    <Link href={`/${gameId}/guides/tier-list-guide` as '/'} className="rounded-full border border-game-border px-4 py-2 text-sm text-game-text-muted transition-colors hover:border-game-primary hover:text-game-primary">
                      {locale === 'zh' ? '节奏榜' : locale === 'ja' ? 'Tier' : 'Tier list'}
                    </Link>
                    <Link href={`/${gameId}/guides/team-building-guide` as '/'} className="rounded-full border border-game-border px-4 py-2 text-sm text-game-text-muted transition-colors hover:border-game-primary hover:text-game-primary">
                      {locale === 'zh' ? '队伍思路' : locale === 'ja' ? '編成案' : 'Team building'}
                    </Link>
                    <Link href={`/${gameId}/characters` as '/'} className="rounded-full border border-game-border px-4 py-2 text-sm text-game-text-muted transition-colors hover:border-game-primary hover:text-game-primary">
                      {locale === 'zh' ? '角色图鉴' : locale === 'ja' ? 'キャラ図鑑' : 'Characters'}
                    </Link>
                  </>
                )}
                {gameId === 'skjh' && (
                  <>
                    <Link href={`/${gameId}/guides/season-1-launch` as '/'} className="rounded-full border border-game-border px-4 py-2 text-sm text-game-text-muted transition-colors hover:border-game-primary hover:text-game-primary">
                      {locale === 'zh' ? '上线总专题' : locale === 'ja' ? 'ローンチ特集' : 'Launch Center'}
                    </Link>
                    <Link href={`/${gameId}/guides/launch-rewards-complete` as '/'} className="rounded-full border border-game-border px-4 py-2 text-sm text-game-text-muted transition-colors hover:border-game-primary hover:text-game-primary">
                      {locale === 'zh' ? '预约福利' : locale === 'ja' ? '事前登録報酬' : 'Reservation Rewards'}
                    </Link>
                    <Link href={`/${gameId}/guides/official-pc-download-faq` as '/'} className="rounded-full border border-game-border px-4 py-2 text-sm text-game-text-muted transition-colors hover:border-game-primary hover:text-game-primary">
                      {locale === 'zh' ? '官网 PC 下载' : locale === 'ja' ? '公式PC DL' : 'Official PC Download'}
                    </Link>
                    <Link href={`/${gameId}/calculator` as '/'} className="rounded-full border border-game-border px-4 py-2 text-sm text-game-text-muted transition-colors hover:border-game-primary hover:text-game-primary">
                      {locale === 'zh' ? '资源计算器' : locale === 'ja' ? '資源計算機' : 'Resource Calculator'}
                    </Link>
                  </>
                )}
                {gameId === 'zzz' && (
                  <>
                    <Link href={`/${gameId}/version` as '/'} className="rounded-full border border-game-border px-4 py-2 text-sm text-game-text-muted transition-colors hover:border-game-primary hover:text-game-primary">
                      {locale === 'zh' ? '版本专题' : locale === 'ja' ? 'バージョン特集' : 'Version Hub'}
                    </Link>
                    <Link href={`/${gameId}/guides/banner-schedule-guide` as '/'} className="rounded-full border border-game-border px-4 py-2 text-sm text-game-text-muted transition-colors hover:border-game-primary hover:text-game-primary">
                      {locale === 'zh' ? '当前卡池' : locale === 'ja' ? '現在バナー' : 'Current Banners'}
                    </Link>
                    <Link href={`/${gameId}/guides/meta-teams-v3-guide` as '/'} className="rounded-full border border-game-border px-4 py-2 text-sm text-game-text-muted transition-colors hover:border-game-primary hover:text-game-primary">
                      {locale === 'zh' ? '当前版本配队' : locale === 'ja' ? '現在版本の編成' : 'Current Meta Teams'}
                    </Link>
                    <Link href={`/${gameId}/guides/w-engine-guide` as '/'} className="rounded-full border border-game-border px-4 py-2 text-sm text-game-text-muted transition-colors hover:border-game-primary hover:text-game-primary">
                      {locale === 'zh' ? '音擎指南' : locale === 'ja' ? 'Wエンジン' : 'W-Engine Guide'}
                    </Link>
                    <Link href={`/${gameId}/guides/drive-disc-guide` as '/'} className="rounded-full border border-game-border px-4 py-2 text-sm text-game-text-muted transition-colors hover:border-game-primary hover:text-game-primary">
                      {locale === 'zh' ? '驱动盘指南' : locale === 'ja' ? 'ディスク攻略' : 'Drive Disc Guide'}
                    </Link>
                    <Link href={`/${gameId}/guides/steam-3-0-start-guide` as '/'} className="rounded-full border border-game-border px-4 py-2 text-sm text-game-text-muted transition-colors hover:border-game-primary hover:text-game-primary">
                      {locale === 'zh' ? 'Steam 入坑' : locale === 'ja' ? 'Steam入門' : 'Steam Starter'}
                    </Link>
                  </>
                )}
                {gameId === 'wuwa' && (
                  <>
                    <Link href={`/${gameId}/version` as '/'} className="rounded-full border border-game-border px-4 py-2 text-sm text-game-text-muted transition-colors hover:border-game-primary hover:text-game-primary">
                      {locale === 'zh' ? '版本专题' : locale === 'ja' ? 'バージョン特集' : 'Version Hub'}
                    </Link>
                    <Link href={`/${gameId}/guides/banner-schedule-guide` as '/'} className="rounded-full border border-game-border px-4 py-2 text-sm text-game-text-muted transition-colors hover:border-game-primary hover:text-game-primary">
                      {locale === 'zh' ? '当前卡池与活动' : locale === 'ja' ? '中国版の集音とイベント' : 'CN banners and events'}
                    </Link>
                    <Link href={`/${gameId}/events` as '/'} className="rounded-full border border-game-border px-4 py-2 text-sm text-game-text-muted transition-colors hover:border-game-primary hover:text-game-primary">
                      {locale === 'zh' ? '活动日程' : locale === 'ja' ? 'イベント日程' : 'Event schedule'}
                    </Link>
                    <Link href={`/${gameId}/map` as '/'} className="rounded-full border border-game-border px-4 py-2 text-sm text-game-text-muted transition-colors hover:border-game-primary hover:text-game-primary">
                      {locale === 'zh' ? '梦枢天罗地图' : locale === 'ja' ? '夢枢天羅マップ' : 'Simulacrum Nexus Map'}
                    </Link>
                  </>
                )}
                {gameId === 'endfield' && (
                  <>
                    <Link href={`/${gameId}/version` as '/'} className="rounded-full border border-game-border px-4 py-2 text-sm text-game-text-muted transition-colors hover:border-game-primary hover:text-game-primary">
                      {locale === 'zh' ? '国服当前版本' : locale === 'ja' ? '中国版現行情報' : 'Current CN version'}
                    </Link>
                    <Link href={`/${gameId}/guides/download-install-guide` as '/'} className="rounded-full border border-game-border px-4 py-2 text-sm text-game-text-muted transition-colors hover:border-game-primary hover:text-game-primary">
                      {locale === 'zh' ? '下载与配置' : locale === 'ja' ? 'DLと環境' : 'Download & Specs'}
                    </Link>
                    <Link href={`/${gameId}/guides/combat-system-guide` as '/'} className="rounded-full border border-game-border px-4 py-2 text-sm text-game-text-muted transition-colors hover:border-game-primary hover:text-game-primary">
                      {locale === 'zh' ? '战斗系统' : locale === 'ja' ? '戦闘システム' : 'Combat Guide'}
                    </Link>
                    <Link href={`/${gameId}/guides/base-building-guide` as '/'} className="rounded-full border border-game-border px-4 py-2 text-sm text-game-text-muted transition-colors hover:border-game-primary hover:text-game-primary">
                      {locale === 'zh' ? '基地建设' : locale === 'ja' ? '基地建設' : 'Base Building'}
                    </Link>
                  </>
                )}
                {gameId === 'roco-cn' && (
                  <>
                    <Link href={`/${gameId}/characters` as '/'} className="rounded-full border border-game-border px-4 py-2 text-sm text-game-text-muted transition-colors hover:border-game-primary hover:text-game-primary">
                      {locale === 'zh' ? '精灵图鉴' : locale === 'ja' ? 'ジニー図鑑' : 'Jinie wiki'}
                    </Link>
                    <Link href={`/${gameId}/weapons` as '/'} className="rounded-full border border-game-border px-4 py-2 text-sm text-game-text-muted transition-colors hover:border-game-primary hover:text-game-primary">
                      {locale === 'zh' ? '法杖图鉴' : locale === 'ja' ? '杖図鑑' : 'Staff catalog'}
                    </Link>
                    <Link href={`/${gameId}/tier-list` as '/'} className="rounded-full border border-game-border px-4 py-2 text-sm text-game-text-muted transition-colors hover:border-game-primary hover:text-game-primary">
                      {locale === 'zh' ? '节奏榜' : locale === 'ja' ? 'Tier' : 'Tier list'}
                    </Link>
                    <Link href={`/${gameId}/version` as '/'} className="rounded-full border border-game-border px-4 py-2 text-sm text-game-text-muted transition-colors hover:border-game-primary hover:text-game-primary">
                      {locale === 'zh' ? 'S2 专题' : locale === 'ja' ? 'S2特集' : 'S2 hub'}
                    </Link>
                  </>
                )}

              </div>
            </div>
            <div className="rounded-xl border border-game-border bg-game-surface-alt p-4">
              <h3 className="mb-3 text-sm font-semibold text-game-text">
                {locale === 'zh' ? '补充问答' : locale === 'ja' ? '補足Q&A' : 'Supporting FAQ'}
              </h3>
              <div className="space-y-3">
                {specialCopy.faq.map((faq) => (
                  <details key={faq.question[locale]} className="rounded-lg border border-game-border bg-game-surface">
                    <summary className="cursor-pointer px-3 py-2 text-sm font-medium text-game-text">
                      {faq.question[locale]}
                    </summary>
                    <div className="border-t border-game-border px-3 py-2 text-sm leading-relaxed text-game-text-muted">
                      {faq.answer[locale]}
                    </div>
                  </details>
                ))}
              </div>
            </div>
          </div>
        </section>
      )}

      {gameId === 'roco-cn' && rocoDashboardStats && rocoDailyCards && (
        <section className="mb-10 rounded-2xl border border-game-border bg-game-surface p-6 shadow-lg">
          <div className="mb-5 flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wide text-game-primary">
                {locale === 'zh' ? '今日入口' : locale === 'ja' ? '今日の入口' : 'Today hub'}
              </p>
              <h2 className="mt-1 text-2xl font-bold text-game-text">
                {locale === 'zh' ? '国服日常资料入口' : locale === 'ja' ? '中国版デイリー資料入口' : 'CN daily data hub'}
              </h2>
              <p className="mt-2 max-w-3xl text-sm leading-relaxed text-game-text-muted">
                {locale === 'zh'
                  ? '把活动、兑换码、精灵图鉴、法杖和地图路线放在同一屏，适合每天快速确认下一步。'
                  : locale === 'ja'
                    ? 'イベント、コード、ジニー図鑑、杖、マップ導線を一画面にまとめます。'
                    : 'Events, codes, Jinies, staves, and map routes are grouped for quick daily checks.'}
              </p>
            </div>
            <div className="grid grid-cols-2 gap-2 text-right text-xs text-game-text-muted sm:grid-cols-4">
              <div className="rounded-lg border border-game-border bg-game-surface-alt px-3 py-2">
                <div className="text-base font-bold text-game-text">{rocoDashboardStats.characters}</div>
                <div>{locale === 'zh' ? '精灵' : locale === 'ja' ? 'ジニー' : 'Jinies'}</div>
              </div>
              <div className="rounded-lg border border-game-border bg-game-surface-alt px-3 py-2">
                <div className="text-base font-bold text-game-text">{rocoDashboardStats.weapons}</div>
                <div>{locale === 'zh' ? '法杖' : locale === 'ja' ? '杖' : 'Staves'}</div>
              </div>
              <div className="rounded-lg border border-game-border bg-game-surface-alt px-3 py-2">
                <div className="text-base font-bold text-game-text">{rocoDashboardStats.guides}</div>
                <div>{locale === 'zh' ? '精选攻略' : locale === 'ja' ? '注目ガイド' : 'Featured guides'}</div>
              </div>
              <div className="rounded-lg border border-game-border bg-game-surface-alt px-3 py-2">
                <div className="text-base font-bold text-game-text">{rocoDashboardStats.enabledRoutes}</div>
                <div>{locale === 'zh' ? '可用入口' : locale === 'ja' ? '入口' : 'Routes'}</div>
              </div>
            </div>
          </div>

          <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
            {rocoDailyCards.map((card) => (
              <Link
                key={card.href}
                href={card.href as '/'}
                className="group flex min-h-[150px] flex-col rounded-xl border border-game-border bg-game-surface-alt p-4 transition-all hover:border-game-primary/60 hover:shadow-lg"
              >
                <div className="mb-3 flex items-center justify-between gap-3">
                  <span className="text-2xl" aria-hidden="true">{card.icon}</span>
                  <span className="rounded-full bg-game-surface px-3 py-1 text-xs font-semibold text-game-primary">
                    {card.metric(rocoDashboardStats, locale)}
                  </span>
                </div>
                <h3 className="text-base font-semibold text-game-text group-hover:text-game-primary">
                  {card.title[locale]}
                </h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-game-text-muted">
                  {card.description[locale]}
                </p>
                <span className="mt-4 text-sm font-semibold text-game-primary">
                  {card.action[locale]}
                </span>
              </Link>
            ))}
          </div>
        </section>
      )}

      {/* Quick Navigation Grid */}
      <div className="mb-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {enabledRoutes.map((route) => (
          <Link
            key={route}
            href={`/${gameId}/${route}` as '/'}
            className="group flex items-center gap-3 rounded-lg border border-game-border bg-game-surface p-4 transition-all hover:border-game-primary/50 hover:shadow-lg"
          >
            <span className="text-2xl flex-shrink-0">
              {ROUTE_ICONS[route] ?? '📋'}
            </span>
            <div>
              <h2 className="font-semibold text-game-text group-hover:text-game-primary transition-colors">
                {CATEGORY_LABELS[route]?.[locale] ?? route}
              </h2>
            </div>
          </Link>
        ))}
      </div>

      {/* Featured Characters */}
      {chars.length > 0 && (
        <section className="mb-10">
          <div className="mb-4 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h2
                className="text-xl font-bold"
                style={{ color: gameConfig.theme.primary }}
              >
                {gameId === 'nte'
                  ? locale === 'zh' ? '异环角色图鉴入口' : locale === 'ja' ? 'NTE キャラWiki入口' : 'NTE character wiki entry'
                  : gameId === 'sea'
                    ? locale === 'zh' ? '遗忘之海角色图鉴入口' : locale === 'ja' ? 'Sea of Remnants キャラWiki入口' : 'Sea of Remnants character wiki entry'
                    : t.featuredTitle}
              </h2>
              {(gameId === 'nte' || gameId === 'sea') && (
                <p className="mt-1 max-w-2xl text-sm leading-relaxed text-game-text-muted">
                  {gameId === 'nte'
                    ? locale === 'zh'
                      ? '先看高频角色、强度排行和抽卡价值，再进入完整角色图鉴。'
                      : locale === 'ja'
                        ? '主要キャラ、Tier、ガチャ価値を確認してから全キャラWikiへ。'
                        : 'Start with high-frequency characters, tier value, and pull planning before opening the full roster.'
                    : locale === 'zh'
                      ? '先看高频船员、强度排行和开荒培养顺序，再进入完整角色图鉴。'
                      : locale === 'ja'
                        ? '主要キャラ、Tier、序盤育成順を確認してから全キャラWikiへ。'
                        : 'Start with frequent crews, tier value, and early progression before opening the full roster.'}
                </p>
              )}
            </div>
            {(gameId === 'nte' || gameId === 'sea') && (
              <Link
                href={`/${gameId}/characters` as '/'}
                className="inline-flex rounded-full border border-game-border px-4 py-2 text-sm font-semibold text-game-text-muted transition-colors hover:border-game-primary hover:text-game-primary"
              >
                {locale === 'zh' ? '查看全部角色' : locale === 'ja' ? '全キャラを見る' : 'View all characters'}
              </Link>
            )}
          </div>
          <div className="flex flex-wrap gap-3">
            {chars.map((char) => (
              <Link
                key={char.id}
                href={`/${gameId}/characters/${char.id}` as '/'}
                className="group flex items-center gap-2.5 rounded-lg border border-game-border bg-game-surface px-3 py-2 transition-colors hover:border-game-primary"
              >
                <div className="relative h-10 w-10 overflow-hidden rounded-full">
                  <img
                    src={char.image}
                    alt={char.name}
                    width={40}
                    height={40}
                    className="h-full w-full object-cover"
                    loading="lazy"
                  />
                </div>
                <span className="text-sm font-medium text-game-text group-hover:text-game-primary">
                  {char.name}
                </span>
              </Link>
            ))}
          </div>
        </section>
      )}

      {/* Featured Guides */}
      {guides.length > 0 && (
        <section className="mb-10">
          <h2
            className="mb-4 text-xl font-bold"
            style={{ color: gameConfig.theme.primary }}
          >
            {t.guidesTitle}
          </h2>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {guides.map((guide) => (
              <Link
                key={guide.id}
                href={`/${gameId}/guides/${guide.id}` as '/'}
                className="group rounded-lg border border-game-border bg-game-surface p-4 transition-all hover:border-game-primary/50 hover:shadow-lg"
              >
                <h3 className="mb-1.5 font-semibold text-game-text group-hover:text-game-primary line-clamp-2">
                  {guide.title}
                </h3>
                {guide.summary && (
                  <p className="text-sm text-game-text-muted line-clamp-2">
                    {guide.summary}
                  </p>
                )}
              </Link>
            ))}
          </div>
        </section>
      )}

      {/* SEO About Section */}
      {about && (
        <section className="mb-8 rounded-lg border border-game-border bg-game-surface p-6">
          <h2 className="mb-3 text-lg font-semibold text-game-text">
            {t.aboutTitle}
          </h2>
          <p className="leading-relaxed text-game-text-muted">
            {about}
          </p>
        </section>
      )}

      {/* Quick Navigation (SEO internal links) */}
      <div className="rounded-lg border border-game-border bg-game-surface p-6">
        <h2 className="mb-4 text-lg font-semibold text-game-text">
          {t.quickNavTitle}
        </h2>
        <div className="flex flex-wrap gap-2">
          {enabledRoutes.map((route) => (
            <Link
              key={`link-${route}`}
              href={`/${gameId}/${route}` as '/'}
              className="rounded-full bg-game-surface-alt px-3 py-1.5 text-sm text-game-text-muted transition-colors hover:text-game-primary hover:bg-game-primary/10"
            >
              {ROUTE_ICONS[route] ?? ''}{' '}
              {CATEGORY_LABELS[route]?.[locale] ?? route}
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
