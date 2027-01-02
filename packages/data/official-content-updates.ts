import { WUWA_CURRENT } from './cms/wuwa-current';
import { ZZZ_CURRENT } from './cms/zzz-current';
import type { GameId } from '@gachia/core';
import type { SupportedLocale } from '@gachia/core';

type LocalizedText = Record<SupportedLocale, string>;

export interface OfficialContentUpdate {
  id: string;
  gameId: GameId;
  checkedAt: string;
  publishedAt?: string;
  kind: 'version' | 'hotfix' | 'reference';
  region: LocalizedText;
  title: LocalizedText;
  facts: LocalizedText[];
  boundary: LocalizedText;
  sources: string[];
}

const text = (zh: string, en: string, ja: string): LocalizedText => ({ zh, en, ja });

// Publication, scheduled server times, and our source check are separate facts.
export const OFFICIAL_CONTENT_UPDATES: OfficialContentUpdate[] = [
  {
  "id": "endfield-mushroom-cn",
  "gameId": "endfield",
  "checkedAt": "2026-11-28",
  "publishedAt": "2026-11-25",
  "kind": "version",
  "region": {
    "zh": "国服公告；日程保留服务器时间，不外推国际服",
    "en": "Mainland China notice; retain server time, verify global separately",
    "ja": "中国版告知。サーバー時刻を維持し国際版は別途確認"
  },
  "title": {
    "zh": "「穿越甚大蘑境与你相逢」：小刻、旧水坝与阵列建设",
    "en": "CN November update: 小刻, Old Dam and rebuilding",
    "ja": "中国版11月更新：小刻・旧水坝・建設"
  },
  "facts": [
    {
      "zh": "新增6星小刻、5星米米诺及「武陵－旧水坝」；米米诺活动12月16日12:00起，并非11月28日已可领取。",
      "en": "Adds 6-star 小刻, 5-star 米米诺 and Wuling — Old Dam. The 米米诺 reward event starts December 16 at 12:00, not November 28.",
      "ja": "小刻・米米诺と旧水坝を追加。米米诺配布イベントは12月16日12:00開始で、11月28日時点は予定です。"
    },
    {
      "zh": "小刻特许寻访至12月23日11:59；洁尔佩塔重构寻访至12月16日11:59，洛茜12月16日12:00起至版本维护前（服务器时间）。",
      "en": "小刻 ends December 23 at 11:59; 洁尔佩塔 reconstruction ends December 16 at 11:59, and 洛茜 begins at 12:00 until version maintenance, all server time.",
      "ja": "小刻は12月23日11:59まで。洁尔佩塔は12月16日11:59まで、洛茜は同日12:00からメンテナンス前まで。サーバー時刻です。"
    },
    {
      "zh": "维护与修复各900嵌晶玉，限11月25日更新前建角，邮件下次版本维护失效；另有3000答谢邮件，本版本结束前建角并解锁邮箱可获，邮件有效30天。",
      "en": "Maintenance and fixes grant 900 each to pre-update characters; mail expires next maintenance. Separate 3000 thank-you mail requires character/mailbox before version end and is valid for 30 days.",
      "ja": "補償は各900で11月25日更新前のキャラ対象、次回メンテ失効。別の3000謝礼は今期終了前の作成・メール解放が条件で、有効30日です。"
    },
    {
      "zh": "完成「重建家园·其二」解锁重建禁区；工业生产物资推动重建。限时建设任务奖励与常驻建设进度奖励分开；旧蓝图成本仍须重验。",
      "en": "Complete 重建家园·其二 to unlock rebuilding and supply industrial goods. Limited construction-task rewards differ from permanent progress rewards; revalidate old blueprint costs.",
      "ja": "重建家园·其二で建設を解放し工業物資を供給。期間任務報酬と常設進捗報酬を区別し、旧設計図コストは再確認。"
    },
    {
      "zh": "漫野探奇累计7日签到得凭证×5，至12月23日11:59；丰碑挑战12月2日12:00起；理智补给12月9日04:00起，均为服务器时间与后续计划。",
      "en": "Seven-day sign-in grants five permits by December 23 at 11:59. Monument event starts December 2 at 12:00; sanity supplies December 9 at 04:00, all server-time schedules.",
      "ja": "7日ログインで券5枚、12月23日11:59まで。挑戦は12月2日12:00、理智補給は12月9日04:00開始。サーバー時刻の予定です。"
    }
  ],
  "boundary": {
    "zh": "11月28日核验国服官方公告，未做客户端实测；12月内容依公告排期与进度解锁。Pioneer Test为历史资料，国际服状态与本地化另核。",
    "en": "Checked CN official notices November 28, without client testing. December content follows scheduled unlocks and progress. Pioneer Test is historical; international status needs separate verification.",
    "ja": "11月28日に中国版告知を確認。実機検証は未実施。12月内容は予定と進行に応じ解放。Pioneer Testは履歴、国際版は別途確認。"
  },
  "sources": [
    "https://endfield.hypergryph.com/news/5979",
    "https://endfield.hypergryph.com/news/8535",
    "https://endfield.hypergryph.com/news/0419"
  ]
},
  {
  "id": "hi3-cn-92-global-91",
  "gameId": "hi3",
  "checkedAt": "2026-11-29",
  "kind": "version",
  "region": {
    "zh": "国服9.2完整公告 / Global 9.1 / 9.0档案",
    "en": "CN v9.2 full notices / Global v9.1 / v9.0 archive",
    "ja": "中国9.2全文告知・Global 9.1・9.0履歴"
  },
  "title": {
    "zh": "国服9.2与国际服9.1：回归与奖励期限",
    "en": "CN v9.2 and Global v9.1: Returnee and Reward Checks",
    "ja": "中国版9.2・Global 9.1：復帰と報酬期限"
  },
  "facts": [
    {
      "zh": "11月29日核验国服9.2全文：15级首日领圣痕箱，30级开始孑遗千星五选四任务，后续任务分期开启。Global 9.1消费活动12月4日、登录奖励12月24日截止；9.0条目保留历史范围。",
      "en": "Checked November 29 against full CN v9.2 notices: level-15 day-1 stigma option and level-30 four-of-five character tasks with staged unlocks. Global v9.1 spending ends December 4 and logins December 24; v9.0 records remain historical.",
      "ja": "11月29日に中国9.2全文確認。Lv.15初日聖痕箱、Lv.30から5任務中4つのキャラ配布は段階開放。Global 9.1消費特典は12月4日、ログインは24日まで。9.0資料は履歴。"
    },
    {
      "zh": "Global公告：嘉年华消费活动至12月4日12:00；多项登录奖励至12月24日04:00。赠十连卡与银海抽奖已于11月19日结束。",
      "en": "Global notice: Carnival spending ends December 4 at 12:00; several login rewards end December 24 at 04:00. Carnival cards and Silver Sea draws ended November 19.",
      "ja": "Global告知：嘉年華消費特典は12月4日12:00、複数ログイン報酬は24日04:00まで。カード配布・Silver Sea抽選は11月19日終了。"
    },
    {
      "zh": "国际服9.1新增Herrscher of Time及推荐装备；本站现有9.0女武神、AstralOp与装备条目仍按历史版本收录，未变成完整9.1图鉴。",
      "en": "Global v9.1 introduces Herrscher of Time and recommended gear. Existing v9.0 battlesuit, AstralOp and gear records remain a historical slice, not a complete v9.1 database.",
      "ja": "Global 9.1はHerrscher of Timeと推奨装備を追加。既存9.0キャラ・補助・装備は履歴であり、全9.1図鑑ではありません。"
    },
    {
      "zh": "国服游羽欣临：30级、五选四至2027年1月28日04:00；剧情12月10日、竞拍17日、50级挑战1月11日开启。首日圣痕箱与免费角色任务分开领取。",
      "en": "CN character event: level 30, four of five tasks by January 28, 2027 at 04:00; story opens December 10, auctions December 17 and level-50 stages January 11. The day-1 stigma box is separate.",
      "ja": "中国配布任務はLv.30・5項目中4つ、2027年1月28日04:00まで。物語12月10日、競売17日、Lv.50挑戦1月11日開放。初日聖痕箱とは別です。"
    }
  ],
  "boundary": {
    "zh": "国服9.2已核完整更新及活动正文，并核覆羽终端装备补给排期图：该补给至2027年1月8日12:00。11月29日尚不能完成五选四；账号资格以客户端为准。Global时刻沿用公告范围，不推算UTC偏移。",
    "en": "CN v9.2 full notices and the equipment-Supply schedule image are checked: the 覆羽终端 pool ends January 8, 2027 at 12:00. Four tasks cannot yet be completed on November 29. Check account eligibility; keep Global times without inferring a UTC offset.",
    "ja": "中国9.2全文・個別任務と装備補給画像を確認。覆羽终端補給は2027年1月8日12:00まで。11月29日は4任務を完了できません。本人の資格を確認し、GlobalのUTC差を推定しません。"
  },
  "sources": [
    "https://bh3.mihoyo.com/",
    "https://bh3.mihoyo.com/news/694/167468",
    "https://bh3.mihoyo.com/news/694/167433",
    "https://bh3.mihoyo.com/news/694/167420",
    "https://honkaiimpact3.hoyoverse.com/global/en-us/news/166943"
  ],
  "publishedAt": "2026-11-26"
},
  {
    id: 'aniimo-oct16', gameId: 'aniimo', checkedAt: '2026-10-18', publishedAt: '2026-10-16', kind: 'hotfix',
    region: text('国服官方公告', 'CN official notice', '中国版公式告知'),
    title: text('10月16日周更新与家园赛季', 'October 16 weekly update and Homeland season', '10月16日週次更新とホームランドシーズン'),
    facts: [
      text('官方已进行不停服资源更新，重启客户端获取最新资源。月露萝卜、盈月椒变异概率及产物盈月值提升，不填未公布的倍率。', 'A live resource update is available after restarting. Moondew Radish and Yingyue Pepper mutation chances and seasonal output value increase; no unpublished multiplier is claimed.', '再起動で取得する無停止リソース更新。月露萝卜・盈月椒の変異確率と生産物の盈月値が上昇。未公開倍率は記載しません。'),
      text('10月21日04:00开放家园赛季第三阶段「丰收集会」，举办或参与均可获奖励；该公告未注明时区，不自行换算。', 'Homeland phase three, “丰收集会”, opens October 21 at 04:00, with rewards for hosting or joining. The notice does not specify a timezone; none is invented.', 'ホームランド第3段階「丰收集会」は10月21日04:00開始。開催・参加で報酬。告知にタイムゾーンの明記がないため推測換算しません。'),
      text('辉石×100更新补偿要求1.1版本更新前完成注册；公告未给出领取截止日。另有抢蛋大作战钥匙门、家具数量与手柄批量加速等修复优化。', 'The 100-currency compensation requires registration before the v1.1 update; no claim deadline is given. Fixes include the egg mode key door, furniture quantity and controller bulk acceleration.', '補償100は1.1更新前の登録が条件。受取期限は未記載。卵モードの鍵扉、家具数量、手柄の一括加速などを修正・改善。'),
    ],
    boundary: text('同日「逐风启程·下」内容伊览标题已公开，图片细节和实装日期仍待核验；不把下半赛季预览与「逐风启程·上」周更新混为同一次全部实装。', 'The lower-half season preview is also published, but its images and implementation dates need verification. Do not treat it and the upper-half weekly update as one fully live release.', '同日の下半期プレビューは公開済みですが、画像詳細と実装日は確認待ち。上半期週次更新と混同して全実装扱いにしません。'),
    sources: ['https://www.yimo.com/newslist/detail/100043', 'https://www.yimo.com/newslist/detail/100046'],
  },
  {
    id: 'zzz-cn-current', gameId: 'zzz', checkedAt: ZZZ_CURRENT.updatedAt, kind: 'version',
    region: text('国服官网；国际服另行核验', 'CN official site; verify Global separately', '中国公式。日本版は別途確認'),
    title: ZZZ_CURRENT.title, facts: [ZZZ_CURRENT.summary],
    boundary: text('国服3.4已开启。频道、版本与免费知更鸟领取各有截止；卡芙卡为1月1日后预告，国服完整调频规则及角色数值仍需核验。', 'CN v3.4 is live. Channels, the patch and free Robin claims have different deadlines. Kafka is announced for after January 1; detailed CN search rules and full Agent values still need verification.', '中国版3.4は配信中。バナー、版本、知更鳥の無料配布は期限が異なります。カフカは1月1日以降の予告。中国版の詳細ルールと数値は確認中。'),
    sources: [...ZZZ_CURRENT.sources],
  },
  {
    id: 'wuwa-cn-38-nov27', gameId: 'wuwa', checkedAt: WUWA_CURRENT.updatedAt, publishedAt: WUWA_CURRENT.releaseDate, kind: 'version',
    region: text('国服官方公告', 'CN official notices', '中国版公式告知'),
    title: WUWA_CURRENT.title, facts: [WUWA_CURRENT.summary],
    boundary: text('按国服公告整理，服务器时间须对应区服核对；莉莉完整倍率、材料与配装仍待补。', 'CN scope; verify server clocks separately. Complete character multipliers, materials and builds remain pending.', '中国版の情報です。サーバー時刻は別途確認。倍率・素材・最終ビルドは未確認。'),
    sources: [...WUWA_CURRENT.sources],
  },
  {
    id: 'wuwa-suoming-oct18', gameId: 'wuwa', checkedAt: '2026-10-18', publishedAt: '2026-10-18', kind: 'reference',
    region: text('国服官网动态', 'CN official news', '中国版公式ニュース'),
    title: text('锁暝战斗演示：3.7角色资料增量', 'Suoming combat showcase: v3.7 reference update', '鎖暝戦闘紹介：Ver.3.7資料更新'),
    facts: [text('官网10月18日新闻列表新增「共鸣者战斗演示 | 锁暝」。这是演示来源，不是技能倍率、毕业声骸或强度排名的实测依据。', 'The official October 18 news list adds the Suoming combat showcase. A showcase is not validation of skill multipliers, best Echoes or a tier ranking.', '公式10月18日ニュースに鎖暝の戦闘紹介を追加。紹介映像は技能倍率・最適エコー・Tierの実測根拠ではありません。')],
    boundary: text('本条保留10月18日的历史演示资料；当前国服3.8信息见上方11月27日核验条目。', 'Historical October 18 showcase reference; use the November 27 CN v3.8 entry above for current information.', '10月18日の過去資料です。現在の中国版3.8情報は11月27日の項目を参照。'),
    sources: ['https://mc.kurogames.com/main/news'],
  },
  {
    id: 'nte-cn-16-dec23', gameId: 'nte', checkedAt: '2027-01-02', publishedAt: '2026-12-21', kind: 'version',
    region: text('国服1.6；不外推国际服', 'CN v1.6; verify global separately', '中国版1.6。国際版は別途確認'),
    title: text('1.6「绯愿的终幕曲」更新公告', 'v1.6 update notice (Dec 23)', '1.6更新告知（12月23日）'),
    facts: [
      text('更新维护：2026年12月23日06:00–11:00 (UTC+8)，更新维护与问题修复补偿各环石×300（限维护前建角，邮件发放）。', 'Maintenance ran Dec 23, 2026, 06:00–11:00 (UTC+8). Compensation: 300 Rings for maintenance plus 300 for fixes via mail (pre-maintenance accounts).', '更新メンテは2026年12月23日06:00–11:00 (UTC+8)。更新補償・不具合修正補償は各300（メンテ前作成、メール配布）。'),
      text('限定棋盘「流形理论」新增S级角色「妮夏」，限定棋盘「生命线」复刻S级角色「伊洛伊」；「终局特刊」新增S级弧盘「e8=Q#」。三项窗口均为12月23日更新后至2027年1月13日05:59 (UTC+8)。', 'From the Dec 23 update to Jan 13, 2027, 05:59 (UTC+8): new S-rank Nishia (Manifold Theory), rerun S-rank Eloy (Lifeline), and new S-rank Arc e8=Q# (Endgame Special).', '12月23日更新後から2027年1月13日05:59 (UTC+8)まで、新S級キャラ・復刻S級キャラ・新S級アークの限定期間が開催。'),
      text('正篇剧情「嘉年华不妙夜」已上线；官方公告注明男主角与「妮夏」部分偶遇及居家邀约日语配音仍在补齐中。', 'The new main story chapter is live. Official notes state partial Japanese voice lines for the male protagonist and Nishia are still being completed.', '新メインストーリーが実装済み。公式告知では男性主人公と新キャラの一部日本語音声は順次追加予定とされています。'),
    ],
    boundary: text('依据2026年12月21日国服官方更新公告（2027年1月2日核验）；未逐项实测新角色数值与后续活动，国际服排期另核。', 'Verified Jan 2, 2027 against the Dec 21, 2026 CN official notice. Character values and follow-up events are not client-tested; verify global servers separately.', '2026年12月21日の中国版公式告知を2027年1月2日に確認。数値と後続イベントは未実測で、国際版日程は別途確認。'),
    sources: ['https://nte.perfectworld.com/cn/article/news/gamenews/20261221/265732.html'],
  },
  {
    id: 'nte-oct16-17', gameId: 'nte', checkedAt: '2026-10-18', kind: 'hotfix',
    region: text('国服1.4；不外推国际服', 'CN v1.4; not a global patch claim', '中国版1.4。国際版へ適用しません'),
    title: text('1.4后续修复：10月16、17日', 'v1.4 follow-up fixes: October 16–17', '1.4追加修正：10月16・17日'),
    facts: [
      text('10月16日更新说明确认番外剧情女性主角日语语音已实装，并修复键盘操作、任务与界面问题。', 'The October 16 update confirms Japanese voice implementation for the female protagonist in the side story, plus keyboard, quest and UI fixes.', '10月16日更新で番外物語の女性主人公日本語音声を実装し、キーボード操作・任務・UIを修正。'),
      text('10月17日更新涉及番外剧情任务对话、「诡乐屋不打烊」首领无敌与任务阻断等问题。公告发布日与生效更新日不同，按原文日期分段阅读。', 'The October 17 update covers side-story dialogue, boss invulnerability and blockers in “诡乐屋不打烊”. Publication and update dates differ; follow each notice’s dated section.', '10月17日更新は番外会話や「诡乐屋不打烊」のボス無敵・進行不能を修正。掲載日と更新日は異なるため、原文の日付区分を確認してください。'),
    ],
    boundary: text('明音凛拥抱表现问题在10月16日公告中仍属“近期更新中修复”，不能改写为已经修好；这些热修复不是1.5版本。', 'The Mingyin Lin hug issue is still described as a forthcoming fix in the October 16 notice, not already fixed. These hotfixes are not v1.5.', '10月16日告知の明音凛の抱擁問題は今後の修正予定で、修正済みとしません。これらは1.5ではありません。'),
    sources: ['https://yh.wanmei.com/news/gamebroad/20261015/264630.html', 'https://yh.wanmei.com/news/gamebroad/20261016/264655.html'],
  },
];

export function getOfficialContentUpdates(gameId: GameId) {
  return OFFICIAL_CONTENT_UPDATES.filter((entry) => entry.gameId === gameId);
}
