import { characters, tierLists, weapons } from '@gachia/data/games/azur-promilia';
import type { SupportedLocale } from '@gachia/core';

export { characters, tierLists, weapons };

export type Guide = {
  id: string;
  title: Record<SupportedLocale, string>;
  summary: Record<SupportedLocale, string>;
  content: Record<SupportedLocale, string>;
  source?: { name: string; url: string; checkedAt: string; sourceType: 'official' | 'cbt' | 'community' | 'third-party'; version: 'official' | 'cbt-beta'; status: 'official' | 'reference' | 'unverified' };
};

export const sourceStatusLabel = (status: 'official' | 'reference' | 'unverified' | undefined, locale: SupportedLocale) => ({
  official: { zh: '官方已确认', en: 'Officially verified', ja: '公式確認済み' },
  reference: { zh: '测试参考', en: 'Test reference', ja: 'テスト参照' },
  unverified: { zh: '待核验', en: 'Unverified', ja: '未確認' },
}[status ?? 'reference'][locale]);

export const travelTraceVerification = [
  {
    id: 'access-and-client',
    status: 'official' as const,
    label: { zh: '测试资格与客户端归档', en: 'Archived test access and client', ja: 'テスト参加とクライアントの記録' },
    summary: { zh: '旅迹测试已结束；保留资格、客户端来源和版本号，仅用于核对当时资料。', en: 'Travel Trace has ended; access, client-source, and version records remain only for checking period material.', ja: '旅跡テストは終了しました。参加資格、クライアント出典、版の記録は当時の資料確認にのみ使います。' },
    action: { zh: '仅通过官方页面追踪下一次开放或正式上线公告；不要使用旧客户端尝试登录。', en: 'Track a future opening or launch only through official pages; do not attempt to log in with an old client.', ja: '次回の開放または正式配信は公式ページだけで追跡し、旧クライアントでのログインは試みません。' },
    href: 'version',
  },
  {
    id: 'kibo-and-homestead',
    status: 'reference' as const,
    label: { zh: '奇波与家园循环', en: 'Kibo and homestead loop', ja: 'キボと拠点循環' },
    summary: { zh: '捕捉、派遣、设施与产出均为旅迹测试记录，旧录像不推导正式效率。', en: 'Capture, dispatch, facilities, and output are Travel Trace records; old footage does not establish release efficiency.', ja: '捕獲、派遣、施設、産出は旅跡テストの記録であり、古い映像から正式版効率を導きません。' },
    action: { zh: '保留前置条件、派遣技能、实际产出与核验日期，待下一次官方版本开放后重新复核。', en: 'Retain prerequisites, dispatch skills, actual output, and verification date for re-checking when an official build next opens.', ja: '前提条件、派遣スキル、実際の産出、確認日を残し、次の公式版公開時に再確認します。' },
    href: 'kibo',
  },
  {
    id: 'combat-and-progression',
    status: 'reference' as const,
    label: { zh: '战斗与养成', en: 'Combat and progression', ja: '戦闘と育成' },
    summary: { zh: '角色数值、材料、配装和强度仅作为测试参考，不建立正式服优先级。', en: 'Character values, materials, builds, and power are test references only and do not establish release priorities.', ja: 'キャラ数値、素材、ビルド、強さはテスト参照であり、正式版優先度を定めません。' },
    action: { zh: '待正式材料表公开并复核后，再计算养成缺口；测试数值仅保留为对照。', en: 'Calculate material gaps only after official release tables are published and verified; retain test values only for comparison.', ja: '正式版の素材表が公開・確認された後に不足を計算し、テスト数値は比較用にのみ残します。' },
    href: 'planner',
  },
  {
    id: 'banner-and-currency',
    status: 'unverified' as const,
    label: { zh: '抽取、货币与保底', en: 'Banners, currency, and pity', ja: 'バナー、通貨、天井' },
    summary: { zh: '讨论“不歪池”时，仍须分别核对池名、概率、保底、货币来源与跨池规则。', en: 'Even when discussing no off-banner loss, verify banner name, rates, pity, currency sources, and carryover separately.', ja: 'すり抜けなしを議論する場合でも、バナー名、確率、天井、通貨源、持越し規則を個別に確認します。' },
    action: { zh: '以未来正式客户端概率页和官方公告为准；未确认项目不纳入抽数规划。', en: 'Use a future release client rate page and official notices; exclude unverified items from pull planning.', ja: '今後の正式クライアント確率画面と公式告知を基準にし、未確認項目はガチャ計画に含めません。' },
    href: 'guides/banner-system-status',
  },
  {
    id: 'rewards-and-codes',
    status: 'unverified' as const,
    label: { zh: '奖励与兑换码', en: 'Rewards and codes', ja: '報酬と交換コード' },
    summary: { zh: '测试奖励、预约福利、活动邮件和兑换码是不同机制，不能合并估算。', en: 'Test rewards, pre-registration benefits, event mail, and codes are separate mechanisms and cannot be combined for estimates.', ja: 'テスト報酬、事前登録特典、イベントメール、交換コードは別の仕組みであり、まとめて見積もれません。' },
    action: { zh: '记录奖励来源、领取条件、有效期和适用角色；无官方公告即保持待核验。', en: 'Record reward source, claim condition, expiry, and applicable character; keep it unverified without an official notice.', ja: '報酬の出典、受取条件、期限、対象キャラを記録し、公式告知がなければ未確認のままにします。' },
    href: 'redeem-codes',
  },
  {
    id: 'feedback-and-change-log',
    status: 'official' as const,
    label: { zh: '反馈与改动记录', en: 'Feedback and change log', ja: 'フィードバックと変更記録' },
    summary: { zh: '把复现步骤、版本号与截图/录像上下文分开记录，便于跟踪后续公告是否修复或调整。', en: 'Separate reproduction steps, version number, and screenshot/video context so later fixes or changes can be tracked.', ja: '再現手順、バージョン番号、スクリーンショット・動画の文脈を分けて記録し、後続の修正や調整を追跡します。' },
    action: { zh: '保留可复现记录，待官方再次开放反馈渠道后按版本重新提交。', en: 'Retain reproducible records and submit them against the relevant version when an official feedback channel reopens.', ja: '再現記録を残し、公式フィードバック窓口が再開した際に対象版で再提出します。' },
    href: 'guides/test-feedback-tracker',
  },
] as const;

export const kiboFacilities = [
  { id: 'logging-camp', label: { zh: '伐木场', en: 'Logging camp', ja: '伐採場' } },
  { id: 'quarry', label: { zh: '采石场', en: 'Quarry', ja: '採石場' } },
  { id: 'gathering-hut', label: { zh: '采集屋', en: 'Gathering hut', ja: '採集小屋' } },
  { id: 'hunting-ground', label: { zh: '狩猎场', en: 'Hunting ground', ja: '狩猟場' } },
  { id: 'mining-camp', label: { zh: '采矿营地', en: 'Mining camp', ja: '採掘場' } },
  { id: 'element-altar', label: { zh: '元素祭坛', en: 'Element altar', ja: '元素祭壇' } },
  { id: 'feeding-ground', label: { zh: '饲养场', en: 'Feeding ground', ja: '飼育場' } },
  { id: 'fishery', label: { zh: '渔场', en: 'Fishery', ja: '漁場' } },
  { id: 'sawmill', label: { zh: '锯木厂', en: 'Sawmill', ja: '製材所' } },
  { id: 'armor-workshop', label: { zh: '制甲工坊', en: 'Armor workshop', ja: '防具工房' } },
];

export const facilityReference = [
  { id: 'logging-camp', label: { zh: '伐木场', en: 'Logging camp', ja: '伐採場' }, description: { zh: 'CBT 中的基础木材供给入口。建设和制作出现木材缺口时优先检查此处。', en: 'A CBT source of basic wood. Check it first when construction or crafting needs wood.', ja: 'CBTでの基礎木材供給。建設・製作で木材が不足したら先に確認。' } },
  { id: 'quarry', label: { zh: '采石场', en: 'Quarry', ja: '採石場' }, description: { zh: 'CBT 中的基础石材供给入口，与伐木场共同支撑早期建设循环。', en: 'A CBT source of basic stone, paired with logging for early construction loops.', ja: 'CBTでの基礎石材供給。伐採場と組み合わせて序盤の建設循環を支える。' } },
  { id: 'gathering-hut', label: { zh: '采集屋', en: 'Gathering hut', ja: '採集小屋' }, description: { zh: '用于补足食物类供给；测试期需注意 Kibo 饱食等派遣条件。', en: 'Used for food supply; watch Kibo satiety and dispatch rules during tests.', ja: '食料供給を補う施設。テスト中はキボの満腹度など派遣条件に注意。' } },
  { id: 'hunting-ground', label: { zh: '狩猎场', en: 'Hunting ground', ja: '狩猟場' }, description: { zh: '按当前配方需求补皮革与肉类，通常排在木材、石材和基础食物之后。', en: 'Adds leather and meat as recipes demand them, usually after wood, stone, and basic food.', ja: '必要なレシピに応じて革と肉を補う。通常は木材・石材・基礎食料の後。' } },
  { id: 'mining-camp', label: { zh: '采矿营地', en: 'Mining camp', ja: '採掘場' }, description: { zh: '在装备或设施配方需要矿石时投入，不以旧测试产量推导正式优先级。', en: 'Use when equipment or facility recipes need ore; do not infer release priority from old output.', ja: '装備・施設レシピが鉱石を必要とする時に使う。旧テストの産出量から正式優先度を推測しない。' } },
  { id: 'element-altar', label: { zh: '元素祭坛', en: 'Element altar', ja: '元素祭壇' }, description: { zh: '服务于元素材料链，适合在队伍、成长或配方确有元素需求后再配置。', en: 'Supports elemental materials; add it when teams, growth, or recipes actually need them.', ja: '元素素材の供給に関わる。編成・育成・レシピで実際に必要になってから配置。' } },
  { id: 'feeding-ground', label: { zh: '饲养场', en: 'Feeding ground', ja: '飼育場' }, description: { zh: '与 Kibo 养护和生产链相关；产出与开放条件为旅迹测试记录，须待正式版本重新确认。', en: 'Related to Kibo care and production; output and unlock conditions are Travel Trace records and need release verification.', ja: 'キボの世話と生産に関係。産出と解放条件は旅跡テストの記録であり、正式版で再確認が必要です。' } },
  { id: 'fishery', label: { zh: '渔场', en: 'Fishery', ja: '漁場' }, description: { zh: '为料理、制作或特定任务补充水产资源；投资顺序仅记录旅迹测试中的资源判断。', en: 'Adds aquatic resources for cooking, crafting, or specific tasks; its investment order records only the Travel Trace resource judgment.', ja: '料理、製作、特定任務向けの水産資源を補う。投資順は旅跡テストでの資源判断のみを記録します。' } },
];

export const kiboLifeSkills = [
  { id: 'watering', label: { zh: '浇水', en: 'Watering', ja: '水やり' } },
  { id: 'farm labor', label: { zh: '农场劳作', en: 'Farm labor', ja: '農場作業' } },
  { id: 'woodworking', label: { zh: '木工', en: 'Woodworking', ja: '木工' } },
  { id: 'weaponsmithing', label: { zh: '武器锻造', en: 'Weaponsmithing', ja: '武器鍛造' } },
  { id: 'ignition', label: { zh: '点火', en: 'Ignition', ja: '点火' } },
  { id: 'mining', label: { zh: '采矿', en: 'Mining', ja: '採掘' } },
  { id: 'hunting', label: { zh: '狩猎', en: 'Hunting', ja: '狩猟' } },
  { id: 'caretaking', label: { zh: '照料', en: 'Caretaking', ja: '世話' } },
  { id: 'field-work', label: { zh: '野外劳作', en: 'Field work', ja: 'フィールド作業' } },
  { id: 'elemental-work', label: { zh: '元素作业', en: 'Elemental work', ja: '元素作業' } },
  { id: 'armorsmithing', label: { zh: '制甲', en: 'Armorsmithing', ja: '鎧製作' } },
];

export function kiboLabel(id: string, locale: SupportedLocale) {
  return [...kiboFacilities, ...kiboLifeSkills].find((entry) => entry.id === id)?.label[locale] ?? id;
}

export const tuningMarkGlossary = [
  { id: 'gains', label: { zh: '获得方式', en: 'How marks are gained', ja: '獲得方法' }, description: { zh: '角色通过攻击、技能或特定条件积累调谐印记。', en: 'Characters gain marks through attacks, skills, or specific conditions.', ja: '攻撃、スキル、特定条件で調律マークを蓄積します。' } },
  { id: 'consumes', label: { zh: '消耗方式', en: 'How marks are spent', ja: '消費方法' }, description: { zh: '部分技能会消耗已积累的调谐印记。', en: 'Some skills consume accumulated marks.', ja: '一部スキルは蓄積した調律マークを消費します。' } },
  { id: 'requires', label: { zh: '触发条件', en: 'Trigger requirements', ja: '発動条件' }, description: { zh: '技能或祝福可能要求特定元素、层数或战斗状态。', en: 'Skills or blessings may require an element, stack count, or combat state.', ja: 'スキルや祝福には属性、スタック数、戦闘状態が必要な場合があります。' } },
];

export const kiboLifecycle = [
  { id: 'capture', label: { zh: '捕捉', en: 'Capture', ja: '捕獲' }, description: { zh: '使用 Stella Card 通过 Star Link 尝试捕捉；降低目标生命值或使用更高稀有度卡片可提高成功率。', en: 'Use a Stella Card through Star Link; lowering target HP or using a higher-rarity card can improve success.', ja: 'ステラカードでスターリンク捕獲。対象HPを下げるか高レアカードで成功率が上がる場合があります。' } },
  { id: 'evolution', label: { zh: '进化', en: 'Evolution', ja: '進化' }, description: { zh: '进化规则和消耗尚未有正式版本数据；当前仅记录 CBT 中外观与战斗表现可能变化。', en: 'Release evolution rules and costs are not verified; CBT references only indicate appearance and behavior may change.', ja: '正式版の進化条件と消費は未確認。CBTでは外見や挙動が変化する可能性のみ記録しています。' } },
];

export const guides: Guide[] = [
  {
    "id": "kibo-battle-and-ecology",
    "title": {
      "en": "Travel Trace Kibo Guide: Ecology, Capture, Duels, and Release Boundaries",
      "ja": "旅跡テストのキボガイド：生態、捕獲、対決、正式版の確認範囲",
      "zh": "国服奇波名录与入门：23个官网展示名称、地区分组和捕捉查阅"
    },
    "source": {
      "url": "https://promilia.cn/",
      "name": "Azur Promilia Travel Trace Test official page",
      "status": "official",
      "version": "cbt-beta",
      "checkedAt": "2026-09-30",
      "sourceType": "official"
    },
    "content": {
      "en": "In Travel Trace, Kibo connects exploration, combat, homestead play, and duels. Separate four questions in every record: where a Kibo appears, how it is captured, what it contributes to the current team or homestead, and how duel mode unlocks and settles. This avoids turning a single encounter video, a CBT tier list, or an old screenshot into a universal “best Kibo” conclusion.\n\nExploration notes should retain region, time, weather, prerequisites, and test version. Capture notes should retain tools, target state, and tutorial conditions. Homestead notes should retain dispatch skills, facility needs, actual output, and verification date. Duel notes should separate play feel, matchmaking conditions, and rewards; the client and official notice decide the reward facts.\n\nBefore release, a Kibo record that is easy to update is more valuable than a fixed build table: source status, acquisition conditions, use cases, connected systems, and open verification items.",
      "ja": "旅跡テストでは、キボは探索、戦闘、拠点、対決の複数システムをつなぎます。記録は、どこで遭遇するか、どう捕獲するか、現在の編成・拠点に何をもたらすか、対決モードの解放と精算はどうなるかの4点に分けます。単発の遭遇動画、CBT Tier表、旧スクリーンショットを「最強キボ」という一つの結論にしないためです。\n\n探索記録には地域、時間、天候、前提任務、テスト版を残します。捕獲記録には道具、対象状態、チュートリアル条件を残します。拠点記録には派遣技能、施設需要、実際の産出、確認日を残します。対決記録は体験、マッチング条件、報酬を分け、報酬は現行クライアントと公式告知を基準にします。\n\n正式版前は固定育成表よりも、出典状態、入手条件、用途、関連システム、未確認項目を持つ更新しやすいキボ記録の方が価値があります。",
      "zh": "【国服官网奇波展示｜2026年12月5日核对】以下按官网「奇波」栏的三个地区切换页整理，共23个不同的展示名称。同一名称重复出现时合并记一次，「椒饱饱&鲜灵灵」保留为一个官网展示项；这不是物种总数、当前背包数量或公测全图鉴完成度。 新补[森彩灵蝶捕捉与三只奇波用途](/zh/azur-promilia/guides/cbt-kibo-capture-growth-mount-dispatch)，方便从名称继续查实用攻略。\n\n【新芽山谷｜7项】森彩灵蝶、小雪狼、风剪鹰、飞鳐、河狸仔、小芽狐、焰哞哞。官网提供这些名称的介绍按钮，其中森彩灵蝶介绍图可查看外观设定。此分组用于查找官网资料，不将展示顺序当作开局捕捉顺序或实际刷新位置。\n\n【弗利斯城邦｜8项】跳跳稻草人、摩空球、爆爆鲨、柯瑞夏、咩嗷仔、绒心布里尼、小音浮、布鲁达。查找时优先使用这组国服中文名；名称、外观展示不单独证明生活技能、派遣设施、捕捉率或可骑乘能力。\n\n【辰王朝｜8项】骊渊蛟、珍美螺、戏风鸢、浮结鱼、香浮浮、椒饱饱&鲜灵灵、青华幼狐、糖鸟。官网页面中「戏风鸢」出现重复展示，本清单合并一次；部分条目没有可点开的介绍按钮，不能把按钮不可用写成游戏内尚未开放或不可获取。\n\n【名称清单怎么用】打开[国服官方网站](https://azurpromilia.manjuu.com/home)的「奇波」，按新芽山谷、弗利斯城邦或辰王朝切换查找。需要捕捉时回到正式客户端确认已开放区域、任务条件、地图提示和道具；官网分组不能替代坐标、天气、时间或刷新机制。实用步骤见[捕捉、成长、骑乘与派遣](/zh/azur-promilia/guides/cbt-kibo-capture-growth-mount-dispatch)。\n\n【捕捉与家园参考说明】下面保留此前整理的开局检查方法与CBT对照，新增官方名称清单不意味着旧测试的技能、派遣和消耗已全部完成公测核验。\n\n公测开局更新（2026年11月27日）：奇波可以从“当前需要它做什么”开始了解。先判断你要完成捕捉教程、补足家园生产，还是解决队伍与探索中的问题，再查看目标的获取条件和技能。本页整理开局时的判断顺序，尚未提供公测实测点位、捕捉率或固定最强名单；页面来源标签对应旅迹测试资料。\n\n一、捕捉前，先看当前教程与目标提示。确认任务是否要求特定目标、是否已经解锁相应功能，以及当前道具的用途和数量。若界面提供目标状态、捕捉条件或成功率提示，按正式客户端说明操作。旧测试里关于血量、卡片等级或特殊状态的经验只能作对照，公测是否继续适用需要重新确认。\n\n二、用实际需求决定这次捕捉的价值。为了家园生产，优先查看目标是否具备当前设施需要的生活技能；为了战斗或探索，先看已解锁能力能否解决眼前的问题。准备培养重复个体前，查看正式版的成长、消耗与重复获取说明；用途暂不清楚时，可以先记录位置和目标信息，保留捕捉道具。\n\n三、派遣前，检查设施要求和奇波状态。依次看设施需要的技能、可用派遣位置、奇波是否能被选中，以及界面是否提示出战、饱食或其他限制。派遣失败时，先读当前提示，再调整对应条件。这里列的是检查项，各项是否存在及具体数值由公测版本决定。\n\n四、战斗、探索、家园和对决分别看用途。战斗适配看技能与队伍缺口；家园适配看生活技能和当前产出需求；探索能力看实际开放条件。若对决模式开放，再查看它自己的参战、匹配、结算和奖励规则。一只奇波在某个模式中的表现，不能直接说明它在其他模式也值得同样投入。\n\n五、遇到找不到目标或旧点位失效。先核对地区、任务进度和当前版本，再检查游戏是否明确提示时间、天气等条件。旧视频里的单次遭遇只能提供搜索线索。想稍后继续寻找时，记下地图位置、附近地标和未满足的提示即可，避免为未经验证的刷新时间反复等待。\n\n旅迹测试参考：当时的奇波资料同时涉及生态、捕捉、家园派遣与对决。回看旧资料时，保留目标名称、地区、前置条件、生活技能和测试版本，方便与正式版逐项对照。具体捕捉率、道具消耗、设施产量、派遣容量和奖励在公测客户端确认后再补充。\n\n开局可执行的小循环：遇到当前任务或生产缺口 → 查看所需能力 → 判断是否值得捕捉或培养 → 在已开放的功能中安排用途 → 回到主线或探索。一次解决一个问题即可，不必为了补齐旧测试图鉴占用全部资源。"
    },
    "summary": {
      "en": "Puts Kibo ecology, capture, homestead dispatch, and duel discussion into one test-recording framework without presenting test rewards or balance as release rules.",
      "ja": "キボの探索生態、捕獲、拠点派遣、対決を一つのテスト記録枠にまとめ、テスト環境の報酬や強さを正式版規則として扱いません。",
      "zh": "12月5日核对国服官网奇波页，整理新芽山谷7项、弗利斯城邦8项、辰王朝8项展示名称；附捕捉与派遣入门，地区展示分组与实机刷新点分别阅读。"
    }
  },
  {
    "id": "homestead-progression",
    "title": {
      "en": "Travel Trace Homestead Progression: Facilities, Dispatch, Resource Gaps, and Low-Friction Logs",
      "ja": "旅跡テストの拠点育成：施設、派遣、資源不足、負担を抑える記録法",
      "zh": "公测家园九类工种入门：派工伙伴、设施词条与建设顺序"
    },
    "source": {
      "url": "https://promilia.cn/",
      "name": "Azur Promilia Travel Trace Test official page",
      "status": "official",
      "version": "cbt-beta",
      "checkedAt": "2026-09-30",
      "sourceType": "official"
    },
    "content": {
      "en": "Homestead systems can feel overwhelming, so each construction decision should answer one clear question: which current quest, reliable resource, or dispatch bottleneck does it solve? Wood, stone, and basic food usually precede low-frequency recipes. Add hunting, mining, elemental, care, or fishing chains only when equipment, cooking, saddles, or a task creates a real shortage.\n\nWhen dispatching, record facility fit, life skill, whether a Kibo is in the active party, satiety conditions, and actual output. If output has no current use, do not fill dispatch slots only for completion. Every record should name Travel Trace as its source so old conclusions are not carried into release after recipes, yields, or gates change.\n\nPlayer-facing pages should lead with a short loop: claim finished output, fill one real shortage, check dispatch conditions, then return to story or exploration. This serves “how to build homestead” searches without turning CBT repetition into a mandatory daily checklist.",
      "ja": "拠点システムはやることが多く見えやすいため、各建設判断は現在の任務、安定資源、派遣ボトルネックのどれを解決するかを明確にします。木材、石材、基礎食料は通常、低頻度レシピより先です。装備、料理、鞍、任務で本当の不足が出てから、狩猟、採掘、元素、飼育、漁業を追加します。\n\n派遣では、施設適性、生活技能、キボが出撃編成か、満腹度、実際の産出を記録します。現在使い道がない産出なら、達成目的だけで派遣枠を埋めません。すべての記録に旅跡テスト由来であることを記載し、正式版でレシピ、産出量、解放条件が変わった後に古い結論を使わないようにします。\n\nプレイヤー向けには、完了した産出を受け取り、一つの実際の不足を補い、派遣条件を確認し、メイン進行か探索へ戻る短い循環を案内します。CBTの反復を必須日課にせず、「拠点をどう育てるか」という検索に応えます。",
      "zh": "【家园九类工种速查｜2026年12月5日补齐入口】燃火、手工、伐木、元素、耕作、浇水、采矿、照料、锻造按当前材料缺口与设施需求查阅。以下伙伴例子与对应攻略采用TapTap用户「来自网络」的公测社区指南，先让需要的产线运转，再按个体词条调整。\n\n【新增元素、锻造与照料】元素石炉加工、锻造铺缺人，或想安排孵化桩与投食点时，看[元素、锻造、照料伙伴速查](/zh/azur-promilia/guides/cbt-kibo-system-reference)。新补木灵仔、火岩灵、小夜蝠、柔风鹰等过渡例子，重点区分元素能手与石炉词条、促进孵化与狩猎词条的适用设施。\n\n【新增三类材料岗位】矿场缺人、木料不足或加工排队时，接着看[采矿、伐木与手工伙伴速查](/zh/azur-promilia/guides/cbt-homestead-facility-decision-guide)。新补岩甲蜥、哈加、普隆、叶冠驼与木灵苞等过渡候选、社区寻路线索，以及磨坊、纺织和制革的词条区别。先按当前缺料选择一项调整，燃火、耕作和浇水仍可继续往下查。\n\n【燃火：焰哞哞先补熔炉】指南将燃火对应到熔炉、熔炼铺、烹饪锅和料理铺。开局已选焰哞哞时，可以先检查燃火岗位；需要野外过渡伙伴时，可关注新芽山谷的火花雀，指南给出狼行野径等寻路线索。熔炉与熔炼铺挑词条时，「熔炼先锋」侧重加工提速，「熔炼天性」侧重加工完成后的材料返还；按当前缺时间还是缺材料选择，不必一开始就追完整毕业配置。\n\n【耕作：小芽狐与驮驮龙先顶种植位】耕作对应耕作小屋、旱田和良田。已有小芽狐可以先安排种植；在新芽山谷抓到驮驮龙后，也能作为耕作过渡伙伴。指南还将木灵仔列为兼顾元素与耕作的候选。后续需要优化时，再看个体是否有「种植先锋」，该词条面向种下作物的成熟时间。\n\n【浇水：河狸仔先用，按需调爆爆鲨】开局已有河狸仔时，可以先查看浇水岗位。布鲁达与爆爆鲨是指南列出的弗利斯野外补位候选；其中爆爆鲨同时具备浇水与燃火用途，按当前最缺人的工位分配。「浇水先锋」面向浇过作物的成熟时间。耕作和浇水分别检查岗位要求，别只派了种植伙伴就忽略另一项。\n\n【照料与耕作：把战斗伙伴的另一用途用起来】摩空球在该指南中列为照料伙伴，驮驮龙列为耕作伙伴。已经为战斗捕捉它们时，也可以回家园核对对应岗位，减少额外捕捉。摩空球与驮驮龙的寻路线索见[三只奇波的获取与用途](/zh/azur-promilia/guides/cbt-kibo-capture-growth-mount-dispatch)。\n\n【社区来源与更多查询】[TapTap「来自网络」的指南说明](https://www.taptap.cn/moment/876935209721792947)及[家园奇波派工指南](https://www.taptap.cn/tools/35760)。工具可按工种、奇波名和建筑查候选；本站选取上述开荒例子，没有将工具的评分和产量当作本站实测。词条效果随等级分别核对，本页不把Ⅲ级效果套给所有个体。\n\n【继续查建设顺序与材料缺口】\n\n公测开局更新（2026年11月27日）：家园开局可以围绕一个问题安排：下一项任务或配方，究竟缺什么？先看当前已经开放的设施、可用奇波和材料需求，再决定建设与派遣。本页提供决策顺序，页面保留的来源与日期对应旅迹测试资料；公测的设施开放条件、配方、产量和容量仍需客户端确认。\n\n一、先看任务，再列材料缺口。打开当前需要完成的任务或制作配方，把已有材料与需要数量对照，只处理眼前真正缺少的部分。若任务要求建设某类设施，先完成它的开放或教程条件；若缺口能从已开放的采集与奖励入口解决，可以先用现有途径推进。\n\n二、建设顺序按用途调整。材料缺口直接阻碍主线或教程时，优先考虑能补足它的设施；已有生产因为配套条件受限时，先解决限制再继续扩建；暂时没有消耗去向的材料链，可以等相关任务或配方出现后再投入。升级前比较当前所需材料与预期用途，避免扩建本身又制造更大的缺口。\n\n三、派遣按设施要求选奇波。先看所需生活技能和可用位置，再查看当前奇波能否满足条件。若界面提示奇波正在出战、状态不足或尚未满足其他要求，按提示处理后再尝试。高稀有度本身不能代替设施适配；正式版如何计算效率与技能效果，查看当前说明。\n\n四、产出没增加时，按这个顺序查。确认是否已完成派遣与生产操作，再查看当前状态、剩余时间和材料条件；如果界面存在容量、领取、饱食或暂停提示，先处理对应项。只有在这些项目正常后，才考虑更换奇波、补配套设施或调整生产计划。每个检查项是否适用，以公测实际界面为准。\n\n五、离开家园前做一次短检查。领取已完成且可领取的产出，补上下一项任务真正需要的材料，确认正在运行的设施没有明显提示，然后回到主线或探索。后续根据实际产出时间安排回来查看，无需按旧测试的时间表定闹钟。\n\n旅迹测试路线参考：旧测试通常围绕木材、石材与基础食物建立早期供给，再随配方需要补皮革、肉类、矿石等材料。伐木场、采石场、采集屋、狩猎场、采矿营地，以及元素、饲养、渔业相关设施的名称与用途可作为查找线索。公测中若名称、开放顺序或配方改变，优先跟随当前教程，不照搬固定建设表。\n\n一个假设例子：当前建设只缺木材，而石材已有存量，就先检查木材的现有获取与生产入口；木材条件满足后推进任务，再看下一步缺什么。这个例子说明按缺口安排资源的方法，不代表公测第一项建设一定需要木材。\n\n家园、奇波和队伍需要一起考虑。有限资源先投入当前确实使用的角色、奇波与设施；新功能开放后再重新分配。想保留记录时，记下任务目标、缺少材料、派遣安排和下一次要领取的产出就足够了。"
    },
    "summary": {
      "en": "Organizes homestead construction around current resource gaps instead of unlocking every facility immediately, with separate records for output, dispatch conditions, and test version.",
      "ja": "全施設の即時解放ではなく現在の資源不足で拠点建設を考え、産出、派遣条件、テスト版を分けて記録します。",
      "zh": "燃火、手工、伐木、元素、耕作、浇水、采矿、照料、锻造九类岗位的开荒查阅入口，按设施与材料缺口安排伙伴。"
    }
  },
  {
    "id": "banner-system-status",
    "title": {
      "zh": "旅迹测试抽卡与“不歪池”状态说明：已确认内容、测试规则与公测待核验项",
      "en": "Travel Trace Banner Status: Confirmed Details, Test Rules, and Release Checks",
      "ja": "旅跡テストのバナー状況：確認済み情報、テスト規則、正式版確認項目"
    },
    "summary": {
      "zh": "围绕“不歪池”讨论，明确限定获取、保底、概率、货币和角色规划必须按来源和版本拆分；测试口径不外推到公测。",
      "en": "Clarifies that limited acquisition, pity, rates, currency, and pull planning must be separated by source and version; CBT wording is not projected onto release.",
      "ja": "「すり抜けなし」議論を軸に、限定入手、天井、確率、通貨、ガチャ計画を出典と版で分け、CBT表現を正式版へ外挿しません。"
    },
    "content": {
      "zh": "“不歪池”是旅迹测试期间最容易传播的抽卡话题，但它不足以单独说明整个获取系统。页面应把四类信息分开：官方明确公布的测试规则、当前客户端能看到的展示规则、玩家对体感和资源压力的讨论，以及公测尚未确认的项目。\n\n在测试期，任何抽取建议都应先写清适用版本、池子名称、角色/武器范围、保底显示、概率说明和结束时间。不要把单次结果、社区汇总或上一轮测试的规则包装成正式服福利。对没有正式确认的部分，最有价值的内容是核验清单：公测时需要确认是否仍适用、是否跨池继承、货币来源和礼包边界是什么。\n\n对玩家而言，测试期可先按目标角色与试玩需求安排资源，不建议以未确认的长期产出或公测返利来计算最终抽数。",
      "en": "“No off-banner loss” is one of Travel Trace’s most shareable pull topics, but it does not describe the whole acquisition system. Separate four layers on the page: test rules explicitly published by the official team, rules visible in the current client, player discussion about feel and resource pressure, and items not confirmed for release.\n\nDuring a test, every pull recommendation should state its version, banner name, character/weapon scope, displayed pity, rate notice, and end time. Do not present a single result, community compilation, or a prior test rule as a release benefit. For unconfirmed points, the most useful content is a release checklist: whether it remains applicable, whether pity carries between banners, and how currency sources and package limits work.\n\nPlayers can plan around a target character and test needs, but should not calculate final pulls from unconfirmed long-term income or release rebates.",
      "ja": "「すり抜けなし」は旅跡テストで広まりやすいガチャ話題ですが、取得システム全体を説明するものではありません。公式が明示したテスト規則、現行クライアントで見える規則、体感や資源負担に関するプレイヤー議論、正式版未確認項目の4層を分けます。\n\nテスト中のガチャ推奨には、適用バージョン、バナー名、キャラ/武器範囲、表示天井、確率表示、終了時刻を必ず記します。単発結果、コミュニティ集計、前回テスト規則を正式版の福利として扱いません。未確認項目は、正式版でも適用されるか、天井がバナー間で引き継がれるか、通貨入手とパック境界は何かを確認するリストとして出すのが有用です。\n\nプレイヤーは目標キャラとテスト需要に沿って資源を計画できますが、未確認の長期収入や正式版還元から最終抽数を計算すべきではありません。"
    },
    "source": {
      "name": "Azur Promilia Travel Trace Test official page",
      "url": "https://promilia.cn/",
      "checkedAt": "2026-09-30",
      "version": "cbt-beta",
      "sourceType": "official",
      "status": "official"
    }
  },
  {
    "id": "test-feedback-tracker",
    "title": {
      "zh": "旅迹测试反馈追踪：家园、奇波、战斗、探索、养成与界面如何记录",
      "en": "Travel Trace Feedback Tracker: Homestead, Kibo, Combat, Exploration, Progression, and UI",
      "ja": "旅跡テストのフィードバック追跡：拠点、キボ、戦闘、探索、育成、UIの記録方法"
    },
    "summary": {
      "zh": "将社媒高频讨论转为可复核反馈：记录平台、版本、前置条件、复现路径和影响，而不是只保留情绪化结论。",
      "en": "Turns high-frequency social discussion into verifiable feedback by recording platform, version, prerequisites, reproduction, and impact rather than preserving only sentiment.",
      "ja": "SNSの頻出議論を、感情的な結論だけでなく、機種、版、前提、再現手順、影響を記録する検証可能なフィードバックに変えます。"
    },
    "content": {
      "zh": "旅迹测试的反馈应按系统分类：家园与派遣、奇波生态和对决、战斗手感、探索路径、养成节奏、界面与性能。每条记录至少包含平台、客户端版本、发生时间、前置任务/队伍状态、可复现步骤、实际结果、预期结果和截图或官方公告链接。\n\n“太肝”“没新意”“很好玩”可以保留为情绪信号，但不能直接成为站内事实。编辑时将其改写为可行动的问题，例如：某个资源循环的完成时长、某项功能的引导缺口、某个界面在移动端的可读性，或某个叙事视角的理解门槛。若官方随后回应或修复，应在原问题旁标注版本、状态和来源，而不是删除历史反馈。\n\n该追踪页的目标不是制造争议，而是让玩家、编辑和开发观察到哪些问题可以在下一次测试或公测版本中被验证。",
      "en": "Classify Travel Trace feedback by system: homestead and dispatch, Kibo ecology and duels, combat feel, exploration paths, progression pacing, and UI/performance. Each record should include platform, client version, time, prerequisite quest or party state, reproduction steps, actual result, expected result, and a screenshot or official-notice link.\n\n“Too grindy,” “not novel,” and “very fun” may remain as sentiment signals, but they cannot become site facts. Rewrite them into actionable questions: time to complete a resource loop, a missing onboarding step, mobile UI readability, or the comprehension burden of a narrative viewpoint. When the official team responds or fixes something, annotate the original issue with version, status, and source instead of deleting feedback history.\n\nThe tracker exists to let players, editors, and developers see which problems can be verified in a later test or release, not to manufacture controversy.",
      "ja": "旅跡テストのフィードバックは、拠点と派遣、キボ生態と対決、戦闘感、探索経路、育成テンポ、UIと性能で分類します。各記録には、機種、クライアント版、時刻、前提任務/編成状態、再現手順、実際結果、期待結果、スクリーンショットまたは公式告知リンクを含めます。\n\n「周回が重い」「新しさがない」「とても楽しい」は感情シグナルとして残せますが、サイト上の事実にはできません。資源循環の完了時間、案内不足、モバイルUIの可読性、物語視点の理解負荷など、実行可能な問いに書き換えます。公式が対応・修正した時は、元の問題を消さずに、版、状態、出典を追記します。\n\nこの追跡ページの目的は論争を作ることではなく、次のテストや正式版で検証できる問題をプレイヤー、編集者、開発者が見つけられるようにすることです。"
    },
    "source": {
      "name": "Azur Promilia Travel Trace Test official page",
      "url": "https://promilia.cn/",
      "checkedAt": "2026-09-30",
      "version": "cbt-beta",
      "sourceType": "official",
      "status": "official"
    }
  },
  {
    "id": "official-character-region-guide",
    "title": {
      "en": "Official Character and Region Connections",
      "ja": "公式キャラクターと地域の関係",
      "zh": "国服地区导航：新芽山谷、夏露露村、镜花洲、勒布与弗利斯城邦"
    },
    "source": {
      "url": "https://azurpromilia.jp/character",
      "name": "Azur Promilia official character and world pages",
      "status": "official",
      "version": "official",
      "checkedAt": "2026-09-25",
      "sourceType": "official"
    },
    "content": {
      "en": "Official character pages currently confirm these affiliations: Anais and Cathbelle with Fris, Symphoria and Metsa with Los Lancer, and Terara with Charlulu Village. The character-index “Official region” filter uses only these verifiable links. Missing fields do not mean a character lacks a background; they mean this site has not found a directly citable official profile. The world page then provides landmarks and official introductions for the relevant cities, settlements, and regional atmosphere. Character element, profession, battle tags, and regional affiliation come from different source layers. Do not infer combat roles from a region or use CBT combat data to fill official story details.",
      "ja": "公式キャラクターページで確認できる関連は、アニスとキャスベルがフリス、シンフォーリアとメーツァがロスランサ、テララがシャルル村です。キャラクター図鑑の「公式関連地域」フィルターは、これらの検証可能な関係だけを使います。項目がないキャラクターに背景がないわけではなく、当サイトが直接引用できる公式プロフィールをまだ見つけていないことを示します。世界ページでは対応する都市、集落、地域の雰囲気について、地標と公式紹介を確認できます。属性、職業、戦闘タグ、地域の関係は出典層が異なるため、地域から戦闘役割を推測したり、CBT戦闘データで公式ストーリーを補完したりしません。",
      "zh": "【国服官网地区入口｜2026年12月5日核对】官网「文明」页当前列出新芽山谷、夏露露村、镜花洲、勒布、弗利斯城邦五个地区入口。本页采用国服中文写法，替代以往只依赖日本官网原名查找的入口说明；这里记录的是官网世界展示，不是公测所有可进入地图的完整清单。\n\n【新芽山谷｜雾叶密林】官网介绍图以「山谷的法则」展示森林、河流与奇波生态，并单独介绍「雾叶密林」：展示山谷森林深处的菌菇与迷雾景观。图中的自然景观和叙事线索不提供传送点、采集坐标或副本解锁条件，探索时继续按当前任务和地图提示推进。\n\n【夏露露村｜使用国服入口名查找】国服官网文明页入口写作「夏露露村」。此前站内日本官网资料曾使用「查露露村」等索引写法；查找当前国服内容时优先使用本页记录的国服名称。人物背景与村落地名分别核对，不从地区入口推导某位角色的获取任务。\n\n【镜花洲｜注意“洲”的写法】国服官网当前入口使用「镜花洲」。早期资料里的其他译法保留在对应历史来源中，当前查找以国服界面为准。本次没有从该名称推出任务等级、开放顺序或新增玩法。\n\n【勒布｜官网已展示的地区入口】「勒布」出现在国服文明页入口中。本次收录名称与入口，尚未据此确认具体进入方式、任务链或地图边界；官网展示和客户端可进入是两类信息。\n\n【弗利斯城邦｜与奇波分组交叉查找】国服文明页使用「弗利斯城邦」，奇波页也提供同名分组，便于在两个栏目间查阅。奇波分组列出的8个展示名称见[国服奇波名录](/zh/azur-promilia/guides/kibo-battle-and-ecology)；这不等于已确认它们都固定在城内刷新。\n\n【世界入口与奇波分组不是同一张表】文明页本次核对的是上述五个入口；奇波页按新芽山谷、弗利斯城邦、辰王朝三个标签展示伙伴。没有在文明页看到同名入口，不代表某地区或文明不存在；不能将两个栏目的分类强行一一对应。\n\n【查阅与探索】打开[国服官方网站](https://azurpromilia.manjuu.com/home)进入「文明」，再按地区查看介绍；游戏内路线、受阻位置与采集安排可用[探索记录指南](/zh/azur-promilia/guides/cbt-exploration-tools-mounts-and-resources)整理。站内旧地图和日服设定继续保留各自来源，不将旧测试坐标改标为本次已实测。\n"
    },
    "summary": {
      "en": "Connects officially published character affiliations with the world index while preserving boundaries for unannounced characters.",
      "ja": "公式キャラクターページの関連地域と世界図鑑を結び、未発表キャラの境界を明確にします。",
      "zh": "12月5日核对国服官网文明页的五个地区入口，补充新芽山谷的雾叶密林介绍，并区分世界地图名称、奇波地区分组和实机探索路线。"
    }
  },
  {
    "id": "cbt-homestead-facility-decision-guide",
    "title": {
      "en": "CBT Homestead Facility Decisions: What to Build and Dispatch First",
      "ja": "CBT拠点施設の判断表：建設と派遣の優先順位",
      "zh": "公测家园材料与派工：采矿、伐木、手工伙伴及设施选择"
    },
    "source": {
      "url": "https://gamewith.ai/azurpromilia/en/beginner-guide",
      "name": "GameWith Beginner Guide",
      "status": "reference",
      "version": "cbt-beta",
      "checkedAt": "2026-09-25",
      "sourceType": "cbt"
    },
    "content": {
      "en": "The key to homestead play is not unlocking every facility at once, but closing the loop between facilities, Kibo dispatch, and current recipes. Start with wood and stone, then food that keeps dispatch running. Add hunting, mining, elemental, care, or fishing facilities only when equipment, saddles, cooking, or a task creates a specific shortage. When dispatching a Kibo, consider facility fit, life skill, whether the Kibo is in the active team, and satiety or other test restrictions. If an output has no current use, do not consume a dispatch slot merely for completion. Log each build by current need, assigned Kibo, expected output, and verification date so rules can be reprioritized at release.",
      "ja": "拠点プレイの要点は全施設を同時に解放することではなく、施設、キボ派遣、現在のレシピを循環させることです。まず木材と石材、次に派遣維持の食料を解決します。装備、鞍、料理、任務で具体的な不足が出てから、狩猟、採掘、元素、飼育、漁業を追加します。キボ派遣では施設適性、生活技能、編成で使用中か、満腹度などのテスト制限を見ます。産出物に使い道がないなら、収集目的だけで派遣枠を使いません。建設ごとに現在の需要、派遣キボ、期待産出、確認日を記録すれば、正式版でルールが変わってもすぐ優先度を入れ替えられます。",
      "zh": "【采矿、伐木与手工实用补充｜2026年12月5日】建设缺矿料、木料或加工材料时，先找对应产线，再安排合适伙伴。以下选取TapTap「来自网络」公测家园指南的过渡例子，方便按手头已有奇波开工；具体设施开放和个体工种请在当前客户端核对。\n\n【采矿：先补常用矿场】指南将采矿对应到风铜、空铁、星辉、闪锡、镜铁矿场。前期可以先检查岩甲蜥或哈加：岩甲蜥的寻路线索为新芽山谷坚岩隧洞等区域，哈加可从狼行野径等区域查起。到弗利斯后，蓝宝刺的融冬湖一带、雷冠牦的融冬湖附近可作为后续寻找线索。「采矿先锋」面向开采间隔，「采矿直觉」面向开采成功后的额外产物；选择时对照自己的矿场和个体词条。\n\n【伐木：普隆、叶冠驼先补林果园】本次社区指南里的伐木设施为「林果园」。普隆可从新芽山谷狼行野径等区域查找，叶冠驼可从灰石遗迹等区域查找；已有剧情获得的乌尔时，也可先核对它能否补位。雷冠牦与雷咚咚同时具备采矿、伐木用途，分配时看当前哪条产线更缺人。林果园词条看「采伐先锋」或「伐木直觉」，不将采矿词条当作伐木加成。\n\n【手工：先看是磨坊、纺织还是制革】手工覆盖多种加工设施，选伙伴时还要看词条适用范围。「磨制先锋／磨制天性」对应磨坊，「纺织先锋／纺织天性」对应纺车和纺织铺，「制革先锋／制革天性」对应制革台和制革铺。先锋侧重加工时间，天性侧重加工完成后的基础材料返还；同为手工伙伴，词条不合适时不一定解决当前瓶颈。\n\n【手工过渡伙伴与寻路线索】木灵苞可作为新芽山谷的手工补位候选，指南列出狼行野径等寻路线索；已经持有风灵苞，也可以先查是否适合当前空位。到弗利斯后，木兜兜可从迷迹森林一带查找，并兼顾手工与耕作；分配前先看会不会让原有种植岗位缺人。这里的区域名称是社区寻路线索，不保证每次到达都刷新目标。\n\n【缺原料和缺加工速度分别处理】矿料或木料库存不足时，先看矿场或林果园；原料充足而加工排队时，再看磨坊、纺织、制革等加工设施。每次先调整当前卡住的一环，完成手头任务后再扩建。燃火、耕作、浇水的伙伴例子见[家园常用工种入门](/zh/azur-promilia/guides/homestead-progression)。\n\n【本批社区来源】[TapTap家园奇波派工指南](https://www.taptap.cn/tools/35760)，作者「来自网络」，2026年12月5日查阅采矿、伐木、手工页。本站只归纳上述候选、设施与词条方向，未采用工具评分和产量作为本站实测。页面显示的天赋数值以Ⅲ级为例，自己的个体应按实际等级查看。\n\n【继续查材料缺口与库存预留】\n\n【开工前先看眼前配方】先打开当前任务或准备制作的物品，记下所需材料、已有数量和缺口；再看缺少的材料能否通过当前已开放的家园设施取得。优先让一个确实有用途的生产环节运转，再决定下一个建设目标。这是建设安排建议，公测设施名称、解锁条件、配方和产量以客户端为准。\n\n【按缺口查设施：CBT 对照】旧测试资料中，木材对应伐木场，石材对应采石场，基础食物可查看采集屋，皮革与肉类可查看狩猎场，矿石可查看采矿营地，元素材料可查看元素祭坛，养护与蛋类等生产可查看饲养场，水产可查看渔场。上述为测试期用途索引，公测要逐项确认设施的实际产物，不能据此认定全部已开放或仍使用相同配方。\n\n【建设顺序按当前任务调整】如果当前多个配方都缺木材和石材，可先检查这两条供给；需要维持生产条件时，再处理食物等实际消耗。只有目标装备、料理或任务明确需要某种材料时，再考虑对应的专门设施。任务要求、已有库存和当前解锁范围可以改变顺序，不把这份对照当作所有账号通用的固定开局路线。\n\n【派谁先看要求】在当前设施界面确认所需生活技能、可用位置和其他条件，再从现有奇波里找匹配候选。先满足能否工作，再比较实际效果；稀有度或战斗强度不能代替生活技能。调整派遣前，查看是否影响自己正在使用的战斗或探索安排；是否存在占用、饱食等具体限制，按公测提示处理，不沿用旧测试假设。\n\n【产出不足的检查顺序】先确认设施是否建好并可用，再看奇波是否已分配、技能是否符合、生产条件是否满足，最后查看材料、存储与领取提示。观察产出时记下同一时段的开始和结束库存，区分“没有生产”“速度不够”“已生产但未领取或被其他配方消耗”。不要把仓库中的变化都算成单座设施的收益。\n\n【新建还是调整派遣】已有设施尚未正常运转时，先解决原因；能通过调整现有安排补齐缺口时，可先小步调整并观察。如果目标还没有解锁，或产物暂时用不上，可以保留材料，先推进当前任务。拆除、替换和升级前，先看游戏的消耗与返还说明，不默认建设投入能够全额收回。\n\n【一行建设记录就够用】目标物品：；当前缺料：；对应设施及解锁条件：；安排的奇波和生活技能：；本次投入：；观察时段与实际结果：。下一次只更新变化的部分。奇波用途与成长材料可接着用本站成长记录模板整理，探索采集需求则结合路线指南处理。\n\n【材料需求清单：每种材料写一行】材料名及品质：____；目标配方与制作份数：____；这些目标合计需要：____；当前库存：____；留给其他用途：____；本次可用：____；还缺：____；已确认的获取来源：____。名称相近但品质或用途不同的材料分开记录。\n\n【计算顺序】先按计划制作份数汇总同种材料需求，再扣除已留给其他用途的库存，得到本次可用数量；需求超过可用数量的部分才是缺口。若库存不足以覆盖预留，先调整计划，不能把“本次可用”记成负数。已列入目标配方的用料不要再重复计为其他用途预留。\n\n【填写示例：仅演示算账】假设两个目标分别需要某材料18份和12份，合计30份。库存有27份，其中5份留给其他用途，本次可用22份，还缺8份。这里的材料与数字都是假设，不对应游戏内某个实际配方、产量或建设成本。\n\n【建设成本另列】如果打算新建设施来补料，先查建设本身是否也消耗正在短缺的材料。把这笔新增需求记入清单，再决定先采集、先制作还是延后建设；不能只计算设施未来可能产出的材料，却漏掉开工前的投入。预计产出尚未领取时，也先不算进当前库存。\n\n【多项制作共用库存时】先确定本次最想完成的目标，再按顺序分配材料。完成一项后更新库存与剩余需求，避免把同一批材料同时许给两件装备或两座设施。任务交付、制作消耗与生产领取都可能改变库存；发生变动后再看是否还需要原定采集量。\n\n【清单对应到行动】已开放设施能补足缺口时，按实际条件安排奇波；来源只能靠当前探索时，接着填写[探索出发与返程记录](/zh/azur-promilia/guides/cbt-exploration-tools-mounts-and-resources)。奇波的用途与材料投入可放入[奇波成长记录](/zh/azur-promilia/guides/cbt-kibo-growth-and-collection-log)。清单补充日期：2026年11月24日。"
    },
    "summary": {
      "en": "Turns fragmented homestead information into a resource-gap decision table rather than a fixed copy-paste route.",
      "ja": "競合サイトに分散する拠点情報を、固定手順ではなく資源不足で判断する表に整理。",
      "zh": "岩甲蜥与哈加采矿、普隆与叶冠驼伐木、木灵苞手工的过渡例子，附寻路线索及磨制、纺织、制革词条区别。"
    }
  },
  {
    "id": "cbt-character-index-reading-guide",
    "title": {
      "en": "How to Read the CBT Character Index: Elements, Roles, Tags, and Tuning",
      "ja": "CBTキャラクター図鑑の読み方：属性、職業、タグ、調律",
      "zh": "公测角色用法与培养：涂山小玉输出、枫糖辅助和风光队过渡"
    },
    "source": {
      "url": "https://gamewith.ai/azurpromilia/en/characters",
      "name": "GameWith character index",
      "status": "reference",
      "version": "cbt-beta",
      "checkedAt": "2026-09-25",
      "sourceType": "cbt"
    },
    "content": {
      "en": "Element, profession, rarity, weapon, battle type, and Tuning Marks on character pages are explicitly labelled CBT references. Read them in this order: use element and profession to narrow candidates; use battle types to see whether a character creates break windows, stays on field for damage, supplies survival, or revolves around Tuning Marks; then inspect which marks the character gains, consumes, or requires before reading skill summaries. Rarity and one passive alone do not prove investment value, especially in a test where versions, weapons, enemies, and resources are not stable. For a team experiment, start a log with one mark generator, one consumer or beneficiary, and one character that fills survival or break needs rather than publishing a fixed best team.",
      "ja": "キャラクターページの属性、職業、レアリティ、武器、戦闘タイプ、調律マークは、明確にCBT参照と表示されています。まず属性と職業で候補を絞り、戦闘タイプでブレイク機会を作るのか、場に残って火力を出すのか、生存を補うのか、調律マーク中心なのかを見ます。次に獲得・消費・要求するマークを確認してからスキル概要を読みます。レアリティや一つのパッシブだけで育成価値は決められません。バージョン、武器、敵、資源が安定していないテスト期では特に重要です。編成実験は、マーク生成役、消費または恩恵を受ける役、生存またはブレイク不足を補う役の3枠から記録を始め、固定最強編成として発信しません。",
      "zh": "【公测风光配队用法｜2026年12月5日补充】这次补涂山小玉与枫糖的实战分工，采用18183手游网11月29日的公测后攻略整理。适合作为已有角色的配队起点；以下是社区配队建议，具体技能条件请对照当前客户端，不把这套方案当作强度排名或抽卡要求。\n\n【涂山小玉：辅助铺印记，再进场输出】她在这套队伍里承担主要输出，自身能生成风印记。先用星临者铺风印记，再让枫糖与驮驮龙补光印记，然后切回小玉进行爆发。来源攻略给出的星决技消耗上限是3枚风印记与3枚光印记；缺少光印记来源时，先按风印记循环打输出，避免为了等满光印记一直停手。\n\n【小玉的输出衔接与过渡配装】来源建议先施放配套奇波特技，再开星决技，接特殊重击、星鸣技与重击输出；星决技冷却期间，用重击积攒缘结值，进入「与君结缘」后继续输出。武器缺少云啸风吟时，可用逐风惊岚过渡；灵子缺少花之舞时，可先用折纸寄情。把这些当作现有装备的替换候选，先读词条与触发条件，再决定是否培养。\n\n【枫糖：补光印记与全队增益】这篇攻略将枫糖列为光／木元素、增幅定位，她在风光队中的工作是供给光印记并提供全队增益。出场顺序放在小玉爆发之前，观察光印记补足后再切回主输出；驮驮龙可以一起补充光印记。这里的定位与用途来自社区攻略，未并入上方官网角色档案。\n\n【没有枫糖时怎么过渡】已有驮驮龙时，可以用它补充少量光印记，先维持小玉自身与风系队友的输出循环。不要把「没有完整阵容」直接理解为无法开荒，也不用为了照抄一套阵容一次投入所有资源。摩空球、森彩灵蝶与驮驮龙的作用和获取说明见[风光队奇波与森彩灵蝶捕捉](/zh/azur-promilia/guides/cbt-kibo-capture-growth-mount-dispatch)。\n\n【本段来源】[18183手游网：涂山小玉风光超限队分工与过渡方案](https://www.msn.com/zh-cn/news/other/%E8%93%9D%E8%89%B2%E6%98%9F%E5%8E%9F%E6%97%85%E8%B0%A3%E6%B6%82%E5%B1%B1%E5%B0%8F%E7%8E%89%E9%A3%8E%E5%85%89%E8%B6%85%E9%99%90%E9%98%9F%E6%80%8E%E4%B9%88%E9%85%8D-%E5%8D%B0%E8%AE%B0%E5%BE%AA%E7%8E%AF%E4%B8%8E%E7%88%86%E5%8F%91%E8%8A%82%E5%A5%8F%E6%8B%86%E8%A7%A3/ar-AA2isZjg)（2026年11月29日，MSN转载）。本站据此归纳操作思路，未开展角色伤害或装备收益实测。\n\n【以下继续查阅观测与培养安排】\n\n【常驻选角新增：先看50次自选｜2026年11月27日】恒常角色常驻观测使用纯粹忆痕，首次累计50次可获一次常驻五星角色自选，此后每累计200次再获一次。选择前先查看福利界面可选范围，再对照已获得角色与队伍缺口；不用为尚未确定的阵容提前重复投入。该福利独立于90次五星保底，新手观测次数与其他池不互通，不将新手次数算入常驻进度。[完整观测规则与官方依据](/zh/azur-promilia/guides/banner-system-status)。\n\n【公测获取规则已公布｜2026年11月27日】始源新手观测使用纯粹忆痕，仅十连、每次消耗8个，30次内至少获得1名五星角色，累计30次关闭且保底独立；角色限定弦定观测使用璀璨忆痕，最多90次获得五星角色，五星中的限定占比100%。先看实际获得的阵容再补队伍缺口；本公告没有新手五星自选说明。概率与继承见[公测观测规则](/zh/azur-promilia/guides/banner-system-status)。\n\n【开服后先做这三步】先确认自己已获得哪些角色，再看当前任务或敌人卡在输出、生存还是机制处理，最后围绕一个明确目标安排培养。以下是选角和记录方法建议；本站角色图鉴里的战斗标签、武器适配和调谐资料仍包含 CBT 参考，公测技能名称、条件、数值与可用队伍人数以客户端为准。\n\n【图鉴筛选怎么用】先用元素和职业找候选，再看武器及战斗类型是否符合当前需求。每轮只比较少量角色：能否稳定完成主要输出、是否提供需要的生存手段、能否配合当前敌人和队友。筛选器显示“符合标签”只表示资料匹配，不能证明该角色是当前版本最优解；稀有度也不能单独代表培养价值。\n\n【队伍先补缺口】容易倒下时，先检查闪避和敌人提示，再看已有角色是否能提供合适的生存支持；输出衔接不顺时，检查技能冷却、切换时机和角色站场时间。把“主要输出”“协助衔接”“补足生存或机制需求”作为观察分工，不要求每个角色只能承担一种职责，也不按旧测试标签硬凑固定阵容。\n\n【调谐搭配看完整条件】CBT 资料曾记录围绕调谐印记的获取、消耗与配合。公测实测时，分别读清谁提供什么印记、谁需要或消耗印记、触发需要哪些前置条件，再做一次短流程测试。记录技能顺序和实际提示；如果只看见相同关键词，却没有满足触发条件，就不能直接认定配合有效。站内角色对比和角色—奇波参考工具可用于找候选，最终仍要回到当前技能说明。\n\n【资源投入顺序】先把承担当前任务的核心角色补到够用，再处理实际拖慢推进的队友短板。一次只改变一个主要因素，例如调整一名角色或一件装备，方便判断提升来自哪里。正式材料数量、突破条件和返还规则没有确认前，不照抄旧测试毕业表，也不用为凑齐网上的完整阵容提前投入大量稀缺资源。\n\n【对比结果怎么留】记下客户端版本、角色等级、技能与装备、敌人和操作顺序，再比较完成情况与生存表现。卡关时先回看公测新手准备、战斗与调谐入门；需要材料再查探索和家园指南。本页提供开服选角的方法，不发布首发强度榜或固定最强队。\n\n【培养前先写下卡在哪里】当前任务或敌人：____；使用角色与分工：____；结果是完成、失败还是中断：____；最明显的问题：____；准备尝试的一项调整：____。把“打不过”写成可观察的问题，例如主要角色倒下、技能条件没有满足，或攻击机会经常错过。\n\n【投入顺序示例：先解决影响推进的一项】如果主要角色在失误后倒下，先观察敌人提示并调整闪避、站位；仍有生存缺口，再核对现有角色或装备能提供什么帮助。如果能存活但推进缓慢，先查技能是否按条件生效，再考虑培养投入。这里是判断方法，不是对所有关卡通用的固定培养路线。\n\n【培养改动记录，可直接复制】角色：____；本次改动：____；计划投入上限：____；实际材料消耗：____；对比任务或敌人：____；改动前的等级、技能和装备：____；改动后的完成与生存表现：____；下一步：继续投入／先补操作／换候选／暂缓。每次选一项主要改动，便于看出效果。\n\n【怎么判断本轮够用了】已经能稳定完成眼前目标时，可以先结束这一轮投入，把剩余材料留给后续实际需求。没有改善时，回看是否选错了问题、效果条件未触发，或对比时同时换了角色、装备和敌人；这类记录不足以直接判定角色强弱。用途或返还规则不清楚的稀缺材料，先查说明再决定。\n\n【把培养和装备分开核对】准备更换装备时使用[装备替换对照记录](/zh/azur-promilia/guides/cbt-weapons-and-equipment-reference)；缺制作材料时接着看[家园材料需求清单](/zh/azur-promilia/guides/cbt-homestead-facility-decision-guide)；技能衔接不清楚时查[战斗操作与调谐入门](/zh/azur-promilia/guides/cbt-combat-controls-and-tuning-guide)。记录模板补充日期：2026年11月24日。"
    },
    "summary": {
      "en": "Explains the character-filter fields so players research rather than mistake test labels for a tier list.",
      "ja": "キャラクターフィルターの項目を説明し、テストタグをTier表と誤解せず資料を探せるようにします。",
      "zh": "补充涂山小玉的印记循环与过渡装备、枫糖的光印记辅助分工，并保留常驻50次自选与开荒培养建议。"
    }
  },
  {
    "id": "test-registration-download-verification-guide",
    "title": {
      "zh": "测试报名与下载核验指南",
      "en": "Test Registration and Download Verification Guide",
      "ja": "テスト募集・ダウンロード確認ガイド"
    },
    "summary": {
      "zh": "避免把旧招募帖、第三方安装包或跨区信息误当作当前测试资格。",
      "en": "Avoid mistaking old recruitment posts, third-party installers, or cross-region claims for current test access.",
      "ja": "古い募集投稿、第三者インストーラー、地域外情報を現在の参加資格と誤認しないためのガイド。"
    },
    "content": {
      "zh": "每次测试只按四个入口核验：官网测试/预约页、官方社交账号、已认证应用商店页面和报名成功后的官方邮件或游戏内通知。先核对测试名称、报名截止时间、地区、平台、账号条件、是否删档和是否计费；再下载与公告域名或官方商店一致的客户端。第三方攻略、视频描述、群聊截图和旧测试安装包只能作为线索，不能证明当前资格、下载安全性或服务器开放状态。若公告没有明确 PC、iOS、Android、主机或地区，就在站内保持“待确认”，不要根据过去测试补写。",
      "en": "Verify every test through four entry points only: the official test or pre-registration page, official social accounts, authenticated app-store listings, and the official email or in-game notice after successful registration. Check the test name, deadline, region, platform, account conditions, whether data is wiped, and whether it is paid before downloading a client whose domain or store matches the notice. Third-party guides, video descriptions, chat screenshots, and old installers are leads only; they do not prove current access, download safety, or server status. When a notice does not explicitly name PC, iOS, Android, console, or a region, retain “pending confirmation” instead of filling it from an old test.",
      "ja": "各テストは、公式テスト・事前登録ページ、公式SNS、認証済みストア掲載、登録後の公式メールまたはゲーム内通知の4つだけで確認します。テスト名、締切、地域、対応機種、アカウント条件、データ削除、課金有無を確認してから、告知と同じドメインまたは公式ストアのクライアントを入手します。第三者攻略、動画説明、チャットのスクリーンショット、旧インストーラーは手掛かりに過ぎず、現在の参加資格、ダウンロードの安全性、サーバー状態を証明しません。告知にPC、iOS、Android、家庭用機、地域が明記されない場合は、過去テストから補完せず「確認待ち」にします。"
    },
    "source": {
      "name": "Azur Promilia official website",
      "url": "https://azurpromilia.jimi-global.com/en/",
      "checkedAt": "2026-09-25",
      "version": "official",
      "sourceType": "official",
      "status": "official"
    }
  },
  {
    "id": "patch-notes-and-feedback-watch-guide",
    "title": {
      "zh": "更新公告与反馈追踪：如何判断“已改”还是“计划改”",
      "en": "Patch Notes and Feedback Watch: Separating Implemented and Planned Changes",
      "ja": "更新告知とフィードバック追跡：実装済みと予定の区別"
    },
    "summary": {
      "zh": "为控制器、移动端操作、奇波对决和角色互动等热门问题建立可验证的追踪方法。",
      "en": "A verifiable tracking method for controller support, mobile controls, Kibo fights, and character interaction.",
      "ja": "コントローラー、モバイル操作、キボ対決、キャラクター交流などの話題を検証可能な形で追跡します。"
    },
    "content": {
      "zh": "面对“下个版本会不会修复”的讨论，先把信息分成三类：官方已上线的补丁说明、官方公布但尚未开放的计划、社区转述或玩家体验。只有第一类可写成当前功能；第二类应标为观察项；第三类只能作为问题线索。追踪每项改动时记录公告日期、原文链接、适用平台、版本号、测试或正式状态，以及能否在游戏内复现。控制器支持、移动端操作、奇波对决、宝箱限制、角色互动和职业平衡都适合按这个结构维护。这样内容既能回应热门讨论，也不会在正式版本前制造错误承诺。",
      "en": "When discussion asks whether the next version will fix something, classify information into three groups: official patch notes for features already live, official plans not yet opened, and community retellings or player experience. Only the first can be published as current functionality; the second needs a watch label; the third is only a lead. For every tracked change, record notice date, original link, applicable platform, version, test or release status, and whether it can be reproduced in-game. Controller support, mobile controls, Kibo fights, chest limits, character interaction, and class balance all fit this structure. It answers popular questions without creating false promises before release.",
      "ja": "「次のバージョンで直るか」という話題では、情報を3種類に分けます。実装済みの公式パッチノート、未公開の公式計画、コミュニティの伝聞またはプレイヤー体験です。現在の機能として書けるのは一つ目だけで、二つ目は観測ラベル、三つ目は問題の手掛かりに留めます。各変更は告知日、原文リンク、対象機種、バージョン、テストか正式版か、ゲーム内で再現できるかを記録します。コントローラー、モバイル操作、キボ対決、宝箱制限、キャラクター交流、職業バランスはすべてこの形で管理できます。正式配信前に誤った約束をせず、話題の疑問に答えられます。"
    },
    "source": {
      "name": "Community translation of JP update post",
      "url": "https://www.reddit.com/r/AzurPromilia/comments/1vrm30f/translation_of_the_jp_post/",
      "checkedAt": "2026-09-25",
      "version": "cbt-beta",
      "sourceType": "community",
      "status": "reference"
    }
  },
  {
    "id": "cbt-combat-controls-and-tuning-guide",
    "title": {
      "zh": "CBT 战斗入门：切换、闪避、反制与调谐印记",
      "en": "CBT Combat Primer: Switching, Dodge, Counters, and Tuning Marks",
      "ja": "CBT戦闘入門：交代、回避、反制、調律マーク"
    },
    "summary": {
      "zh": "用测试期资料梳理队伍切换、星鸣/星决、完美闪避与调谐系统的阅读顺序。",
      "en": "A test-period reading order for switching, Resonance/Decision skills, perfect dodges, and Tuning Marks.",
      "ja": "交代、共鳴/決断スキル、ジャスト回避、調律マークをCBT資料で整理します。"
    },
    "content": {
      "zh": "CBT 资料将战斗拆成四个观察层次。第一层是当前角色的普通攻击、重击和星鸣技；第二层是通过攻击、闪避或时间积累后释放的星决技；第三层是角色切换带来的星携技，可能是入场立即释放或留场持续生效；第四层是奇波协作与调谐印记。面对攻击时，先区分可通过防御反制的提示与需要闪避的危险攻击；完美闪避后的反击窗口是测试中应优先练习的基础。调谐印记在 CBT 中可由特定角色或奇波获得，同属性层数存在上限，并可能被特定技能消耗为额外伤害或效果。进入测试时，建议先记录“谁产印记、谁消耗印记、谁受益于切换入场”三个问题，而不是直接套用固定配队。按键、数值、印记效果和可反制提示均可能更新，以游戏内教学为准。",
      "en": "CBT material divides combat into four observation layers. First are the active character’s normal attacks, charged attacks, and Resonance Skill. Second is the Decision Skill, charged through attacks, dodges, or time. Third are switch-triggered Companion Skills, which may fire on entry or persist on the field. Fourth are Kibo cooperation and Tuning Marks. When answering enemy attacks, distinguish attacks that can be countered from hazards that need a dodge; the perfect-dodge counter window is a core test skill worth practicing first. In CBT, certain characters or Kibo gain Tuning Marks, same-element stacks have a cap, and specific skills may consume them for extra damage or effects. During a test, first record who generates marks, who consumes them, and who benefits from switch entry instead of copying a fixed team. Controls, values, mark effects, and counter prompts may change, so follow the in-game tutorial.",
      "ja": "CBT資料では戦闘を4層に分けて観察します。第一は操作キャラの通常攻撃、重撃、共鳴スキル。第二は攻撃、回避、時間経過で溜まる決断スキル。第三は交代で発生する同伴スキルで、入場時に即時発動するものと場に残るものがあります。第四はキボ協力と調律マークです。敵の攻撃には反制できるものと回避すべき危険攻撃があるため、まず区別し、ジャスト回避後の反撃窓を練習します。CBTでは特定のキャラやキボが調律マークを獲得し、同属性の蓄積には上限があり、特定スキルが追加効果のために消費する場合があります。テスト中は固定編成を写す前に、誰がマークを作り、誰が消費し、誰が交代入場で得をするかを記録してください。操作、数値、マーク効果、反制表示は変更される可能性があるため、ゲーム内チュートリアルを優先します。"
    },
    "source": {
      "name": "BWiki help directory and element reference",
      "url": "https://wiki.biligame.com/ap/%E5%B8%AE%E5%8A%A9%E7%9B%AE%E5%BD%95",
      "checkedAt": "2026-09-25",
      "version": "cbt-beta",
      "sourceType": "community",
      "status": "reference"
    }
  },
  {
    "id": "cbt-exploration-tools-mounts-and-resources",
    "title": {
      "zh": "CBT 探索准备：坐骑、采集工具与资源循环",
      "en": "CBT Exploration Prep: Mounts, Gathering Tools, and Resource Loops",
      "ja": "CBT探索準備：騎乗、採集道具、資源循環"
    },
    "summary": {
      "zh": "把探索、工具耐久、资源采集和坐骑用途放在同一条准备清单中。",
      "en": "A single preparation checklist for exploration, tool durability, resource gathering, and mounts.",
      "ja": "探索、道具耐久、資源採集、騎乗用途を一つの準備リストにまとめます。"
    },
    "content": {
      "zh": "测试期探索不要只看角色战斗力。先确认是否携带可用采集工具，并留意工具耐久；纤维、兽皮、木材、石材等基础资源会连接到建设、制作和奇波生产链。坐骑在 CBT 资料中属于具有骑乘天赋的特定奇波，需要完成星结并获得对应鞍具后使用；陆行、飞行、游泳的使用场景不同，不能用单一“跑图最强”结论替代。遇到探索挑战、迷失的息灵或资源点时，优先判断当前缺的是移动方式、工具、还是设施产出，而非立刻消耗稀缺资源。家园采集设施在解锁并派遣合适奇波后可减少手动采集压力，但派遣容量和奇波饱食等规则需在测试内复核。",
      "en": "Do not judge test exploration by character combat alone. First confirm that gathering tools are equipped and watch their durability; basics such as fiber, hide, wood, and stone connect to construction, crafting, and Kibo production loops. In CBT material, mounts are specific Kibo with a riding trait, usable after Star Link and obtaining the matching saddle. Ground, flight, and swimming serve different contexts, so they cannot be replaced by one universal “best traversal” verdict. At exploration challenges, lost wisps, or resource nodes, decide whether the current shortage is mobility, tools, or facility output before spending scarce resources. Homestead gathering facilities can reduce manual gathering after unlocking and dispatching appropriate Kibo, but dispatch capacity and Kibo satiety rules need in-test verification.",
      "ja": "テスト期の探索をキャラ火力だけで判断しません。まず採集道具を持っているか、耐久が残っているかを確認します。繊維、獣皮、木材、石材などの基礎資源は建設、製作、キボ生産の循環につながります。CBT資料では、騎乗は騎乗天賦を持つ特定キボを星結し、対応する鞍を得た後に使えるとされています。陸行、飛行、遊泳は用途が異なるため、一つの「最強移動手段」で置き換えられません。探索チャレンジ、迷子の息霊、資源地点では、希少資源を使う前に、足りないものが移動手段、道具、施設産出のどれかを判断します。拠点の採集施設は解放して適切なキボを派遣すれば手作業を減らせますが、派遣枠と満腹度のルールはテスト内で再確認が必要です。"
    },
    "source": {
      "name": "BWiki help directory",
      "url": "https://wiki.biligame.com/ap/%E5%B8%AE%E5%8A%A9%E7%9B%AE%E5%BD%95",
      "checkedAt": "2026-09-25",
      "version": "cbt-beta",
      "sourceType": "community",
      "status": "reference"
    }
  },
  {
    "id": "cbt-kibo-growth-and-collection-log",
    "title": {
      "zh": "CBT 奇波成长与收集记录法",
      "en": "CBT Kibo Growth and Collection Log",
      "ja": "CBTキボ成長・収集ログの作り方"
    },
    "summary": {
      "zh": "用可复核的记录方式管理捕捉、成长、派遣与骑乘，不把旧测试数据当作固定养成表。",
      "en": "A verifiable way to track capture, growth, dispatch, and mounts without treating old test data as a fixed progression table.",
      "ja": "過去のテストデータを固定育成表にせず、捕獲、成長、派遣、騎乗を検証可能な形で記録します。"
    },
    "content": {
      "zh": "竞品 Wiki 的奇波页覆盖了成长阶段、技能、战斗特性、因子、种族、体型和骑乘，这也是本站后续应持续扩张的数据维度。测试中每获得一只奇波，先记录名称/编号、元素、成长阶段、当前用途、是否可捕捉、派遣设施、生活技能、战斗标签、是否已确认骑乘和信息来源。成长阶段可作为观察字段，但具体等级、材料和技能数值会随着测试版本变化，不应照抄为正式养成成本。若一个奇波同时用于战斗和生产，分别记录两种用途，避免因更换派遣影响队伍判断。带有双元素、特殊体型、成熟体或首领标签的奇波尤其需要记录版本与截图来源。这样在下次测试或正式上线时，可以快速标记哪些结论过期，并将图鉴从“展示列表”升级为“可决策资料”。",
      "en": "Competitor Kibo pages cover growth stages, skills, combat traits, factors, species, size, and mounts. Those are also the data dimensions this site should keep expanding. For each Kibo obtained in a test, record name or number, element, growth stage, current use, catchability, dispatch facility, life skill, combat tag, confirmed mount status, and source. Growth stages can be observed, but exact levels, materials, and skill values change across test builds and should not be copied as release costs. If a Kibo serves both combat and production, record each use separately so dispatch changes do not corrupt team reasoning. Kibo with dual elements, unusual sizes, mature forms, or boss tags especially need a version and screenshot source. This lets the index mark stale conclusions quickly at the next test or release and become a decision tool rather than a display list.",
      "ja": "競合Wikiのキボページは成長段階、スキル、戦闘特性、因子、種族、体型、騎乗まで扱っています。これらは当サイトでも継続して増やすべきデータ軸です。テストでキボを得たら、名称または番号、属性、成長段階、現在の用途、捕獲可否、派遣施設、生活技能、戦闘タグ、騎乗確認状況、出典を記録します。成長段階は観察項目にできますが、必要レベル、素材、スキル数値はテスト版ごとに変わるため正式コストとして写しません。戦闘と生産の両方に使うキボは用途を分けて記録し、派遣変更が編成判断を壊さないようにします。二属性、特殊な体型、成熟体、首領タグを持つキボは、特にバージョンとスクリーンショットの出典が必要です。次のテストや正式配信時に古い結論をすぐ見分け、図鑑を表示リストから判断資料へ更新できます。"
    },
    "source": {
      "name": "BWiki Kibo and growth references",
      "url": "https://wiki.biligame.com/ap/%E5%A5%87%E6%B3%A2",
      "checkedAt": "2026-09-25",
      "version": "cbt-beta",
      "sourceType": "community",
      "status": "reference"
    }
  },
  {
    "id": "cbt-beginner-progression-priorities",
    "title": {
      "zh": "CBT 新手推进优先级：主线、采集设施与奇波分配",
      "en": "CBT Beginner Priorities: Story, Gathering Facilities, and Kibo Dispatch",
      "ja": "CBT初心者の優先順位：メイン任務、採集施設、キボ派遣"
    },
    "summary": {
      "zh": "将竞品站分散的新手内容整理为一条测试期决策路径：先解锁系统，再建立木材、石材与食物供给。",
      "en": "A test-period decision path synthesized from competitor coverage: unlock systems first, then establish wood, stone, and food supply.",
      "ja": "競合サイトに分散している初心者情報を、システム解放から木材・石材・食料供給の構築までのテスト期ルートに整理します。"
    },
    "content": {
      "zh": "以下是 CBT 参考路线，不是正式版任务表。优先推进主线，直到解锁家园、日常与消耗体力的内容；同时完成星途记录中能自然达成的引导目标。开始生产后，先解锁并派遣奇波至伐木场和采石场，解决多数建设与制作的基础材料；接着补采集屋，避免因奇波饱食不足中断派遣。狩猎场和采矿营地用于补皮革、肉与矿石，元素祭坛、饲养场和渔场适合在派遣容量有余、且当前配方确有需求时再投入。星结卡数量有限，早期优先补足能开启生产链或满足当前素材缺口的奇波，而不是平均捕捉所有重复个体。设施开放条件、产量、体力、任务名称与派遣容量均可能在正式版调整，进入测试后请以游戏内说明为准。",
      "en": "This is a CBT reference route, not a release quest list. Advance the main story until homestead, daily, and stamina content unlock, while completing naturally occurring Star Journey Record tutorials. Once production starts, unlock and staff the Logging Camp and Quarry first to cover the materials behind most construction and crafting. Add the Gathering Hut next so Kibo dispatch does not stop from low satiety. Use the Hunting Ground and Mining Camp for leather, meat, and ore; reserve the Element Altar, Feeding Ground, and Fishery for spare dispatch capacity and real recipe demand. Stella Cards are limited, so early capture priority should be Kibo that open a production chain or fill an immediate material gap, not duplicates. Unlock conditions, output, stamina, mission names, and dispatch capacity may change for release; verify every value in-game during a test.",
      "ja": "これは正式版の任務表ではなくCBT参照ルートです。拠点、デイリー、スタミナ消費コンテンツが解放されるまでメイン任務を進め、自然に達成できる星旅記録の導線も消化します。生産が始まったら、建設と製作の基礎素材を確保するため、伐採場と採石場を先に解放してキボを派遣します。次に採集小屋を開け、満腹度不足で派遣が止まるのを防ぎます。狩猟場と採掘場は革、肉、鉱石の補充に使い、元素祭壇、飼育場、漁場は派遣枠に余裕があり、現在必要なレシピがある場合に回します。ステラカードは限られるため、序盤は重複個体を平均的に捕獲するのではなく、生産チェーンの開始や直近の素材不足を解消できるキボを優先します。解放条件、産出量、スタミナ、任務名、派遣枠は正式版で変更される可能性があるため、テスト中はゲーム内説明を確認してください。"
    },
    "source": {
      "name": "GameWith Azur Promilia Beginner Guide",
      "url": "https://gamewith.ai/azurpromilia/en/beginner-guide",
      "checkedAt": "2026-09-25",
      "version": "cbt-beta",
      "sourceType": "cbt",
      "status": "reference"
    }
  },
  {
    "id": "cbt-kibo-capture-growth-mount-dispatch",
    "title": {
      "en": "CBT Kibo Field Guide: Capture, Growth, Mounts, and Dispatch",
      "ja": "CBTキボ実用ガイド：捕獲、成長、騎乗、派遣",
      "zh": "公测奇波获取与用途：森彩灵蝶、摩空球和驮驮龙"
    },
    "source": {
      "url": "https://wiki.biligame.com/ap/%E5%A5%87%E6%B3%A2",
      "name": "BWiki Kibo reference",
      "status": "reference",
      "version": "cbt-beta",
      "checkedAt": "2026-09-25",
      "sourceType": "community"
    },
    "content": {
      "en": "CBT references describe Star Link capture with Stella Cards; lowering a target’s HP or using a higher-rarity card can improve success. Assess a Kibo through at least four questions: whether it fills the current facility-dispatch need, whether it adds a useful combat tag, whether it supplies a needed traversal method, and whether its growth materials justify continued investment. Competitor wikis record juvenile, growth, mature, and overlimit stages, and say some mature or overlimit Kibo can be mounted after obtaining the corresponding saddle. Ground, flight, and swimming are not interchangeable, and caves, quests, or map limits can restrict use. References also divide combat utility into labels such as solo fighter, combat support, defense support, survival support, territory, disruption, ambush, and healing. Growth, mounts, skills, and tags here are CBT/Wiki references, not a release best-Kibo list. During a test, record each capture under one priority only: production shortage, exploration need, or team survivability/break need. This prevents display, combat, and dispatch Kibo from being treated as the same investment priority.",
      "ja": "CBT資料では、ステラカードで星結を行い、対象HPを下げるか高レアリティのカードを使うと成功率が上がるとされています。キボの価値は、現在の施設派遣の不足を埋めるか、戦闘タグを補うか、必要な移動手段を持つか、成長素材の投資に見合うか、の少なくとも4点で判断します。競合Wikiでは幼年期、成長期、成熟期、超限体が記録され、一部の成熟期または超限体は対応する鞍を得ることで騎乗可能とされています。陸行、飛行、遊泳は相互に代替できず、洞窟、任務、マップ制限で使えない場合もあります。戦闘用途は独獵、協同、防護、緩衝、領地、変換、猛襲、侵擾、回復などのタグに分けられます。ここでの成長、騎乗、技能、タグはCBT/Wiki参照であり、正式版の最強キボ一覧ではありません。テスト中は捕獲ごとに、生産不足、探索需要、チームの生存またはブレイク不足、のどれか一つだけを優先理由として記録してください。展示用、戦闘用、派遣用を同じ投資優先度として混同しないためです。",
      "zh": "【本批实用条目｜2026年12月5日】先看森彩灵蝶的获取与风系辅助用途，再比较摩空球的回血和驮驮龙的光印记供给。捕捉部分来自11月27日公测玩家图文，配队用途来自11月29日18183攻略；本批新增摩空球与驮驮龙的社区寻路记录和家园工种，来源为TapTap「家园奇波派工指南」，12月5日查阅。\n\n【森彩灵蝶：雾叶密林捕捉准备】TapTap玩家「时差」的公测图文把目标标在雾叶密林，并提示BOSS有3条血量，捕捉前留意阶段与剩余血量，压低血量后再尝试。建议准备紫色「珍贵的星结卡」；图文给出的补卡入口是家园→家园中枢→闲享奇珍。先在当前版本确认商店库存、捕捉提示与所需条件，再消耗道具；本条不提供固定成功率、天气限制或精确坐标。\n\n【森彩灵蝶：风系辅助替补】18183的风光队攻略将它列作摩空球的替换方案，保留风系增伤用途，但缺少摩空球对应的队伍回血。已有森彩灵蝶时，可以先尝试配合涂山小玉；如果队伍生存明显下降，再从已有角色或奇波里补足治疗。它在官网归入新芽山谷展示组，这个官网分组与上面玩家提供的捕捉路线是两类资料。\n\n【摩空球：风光队中兼顾回血】该攻略把摩空球特技安排在切回小玉、开启星决技之前，并明确提到换成森彩灵蝶会失去队伍回血。比较这两只时，先看当前是否缺生存，再看风系辅助需求。新增寻路线索：TapTap社区派工指南把它标在弗利斯「丰饶谷地下方」，可从丰饶谷地往南、沿通往迷迹森林的一带寻找；家园工种列为「照料」。这是社区地图线索，抵达后再按当前地图和捕捉提示找目标，不承诺固定刷新或解锁等级。\n\n【驮驮龙：补光印记】来源攻略将驮驮龙列为光属性成熟期奇波，用于补充光印记，帮助小玉的风光队衔接爆发。已有枫糖时一起补充光印记；没有枫糖时可先用驮驮龙过渡，但不要假定它单独就能填满全部印记。新增获取与家园用途：TapTap社区指南收录新芽山谷与弗利斯的野外分布，并将驮驮龙列为「耕作」过渡伙伴。开荒时先查已开放的新芽山谷区域，已有个体也可安排耕作；工具内的「获取」按钮可切换两地地图查看点位。地图点数代表工具已收录的标记，不是同屏刷新数量或全图总数。\n\n【新增寻路与工种来源】[家园奇波派工指南](https://www.taptap.cn/tools/35760)及[作者说明](https://www.taptap.cn/moment/876935209721792947)（12月1日发布，12月5日查阅）。输入「摩空球」或「驮驮龙」，点击「获取」查分布；更多岗位安排见[燃火、耕作和浇水入门](/zh/azur-promilia/guides/homestead-progression)。\n\n【这三只怎么选】缺回血且已有摩空球时，先尝试它的特技；已有森彩灵蝶、主要想补风系辅助时，可以先用现有个体；需要补光印记时，再看驮驮龙。角色衔接和过渡配装见[涂山小玉与枫糖用法](/zh/azur-promilia/guides/cbt-character-index-reading-guide)，官网名称分组见[23个奇波展示名称](/zh/azur-promilia/guides/kibo-battle-and-ecology)。\n\n【本批来源】[TapTap「时差」：公测森彩灵蝶获取图文](https://www.taptap.cn/moment/875365845360968831)（2026年11月27日，捕捉步骤见第1张图）；[18183手游网：风光队奇波用途与替换](https://www.msn.com/zh-cn/news/other/%E8%93%9D%E8%89%B2%E6%98%9F%E5%8E%9F%E6%97%85%E8%B0%A3%E6%B6%82%E5%B1%B1%E5%B0%8F%E7%8E%89%E9%A3%8E%E5%85%89%E8%B6%85%E9%99%90%E9%98%9F%E6%80%8E%E4%B9%88%E9%85%8D-%E5%8D%B0%E8%AE%B0%E5%BE%AA%E7%8E%AF%E4%B8%8E%E7%88%86%E5%8F%91%E8%8A%82%E5%A5%8F%E6%8B%86%E8%A7%A3/ar-AA2isZjg)（2026年11月29日，MSN转载）。只整理可读到的步骤与用途，未把旧三测WIKI技能倍率当成公测数据。\n\n【以下为其他奇波的通用检查】\n\n【出发前先定一个目标】这次寻找奇波是为了补材料生产、改善战斗配合，还是完成一段探索路线？先选最紧迫的一项，再查当前已拥有的奇波能否满足。能直接解决问题时，先使用现有伙伴；需要新捕捉时，再核对目标、工具和当前可用区域，减少没有明确用途的额外投入。\n\n【捕捉前看当前提示】先确认目标在当前状态下是否允许捕捉、所需道具是否齐全，以及任务或引导是否已经开放相关功能。优先读游戏给出的提示，不用外观、名字或社区标签代替判断。旧 CBT 资料提到星结与星结卡，以及降低目标生命值或使用更高稀有度卡片影响成功率；这些只作历史参考，公测是否保留、具体条件与概率以正式说明为准。\n\n【失败后先分原因】若不能发起捕捉，记录界面提示，区分功能前置、目标条件和道具问题；若已经发起但未成功，先检查实际消耗和当前规则，再决定是否继续。不根据少量尝试计算固定概率，也不把旧测试点位当作公测稳定刷新点。捕捉后可用本站成长记录模板记下主要用途和下一步材料需求。\n\n【骑乘先查能力与解锁】想骑乘时，先在当前伙伴信息和引导中确认是否具有对应能力，再检查成长、任务、道具等实际要求及所在场景的限制。CBT 社区资料记录过部分成长阶段配合对应鞍具开启骑乘，但不能据此认定每只奇波或公测同名个体都可骑乘。陆行、飞行和游泳也要分别确认，不能由一种能力推定另外两种。\n\n【无法移动到目标地点】先看当前路线需要哪一种移动方式，再核对已解锁能力和场景提示。必要时回到任务指引或换一条当前可行路线，不为越过一个障碍就先投入整条成长链。具体耐力、距离、区域限制和解锁等级未确认前，不照抄旧测试的数值要求。\n\n【派遣从材料缺口倒查】先看眼前配方缺什么，再查相应设施当前的派遣要求，最后选具备所需生活技能且条件合适的奇波。产出不符合预期时，逐项查看设施状态、生产条件、材料与存储提示。只在相同设施和观察时段下比较安排效果，不用旧测试产量承诺公测每小时收益；也不要只按稀有度决定派谁。\n\n【成长投入保持小步】先确认本次成长能否解决当前生产、战斗或移动问题，再核对消耗；没有明确收益时可以暂缓。切换用途后简单记下结果，方便回看。本站奇波图鉴的筛选标签可用于寻找候选，正式技能、成长成本和能力仍以公测客户端为准，本页不提供固定最强奇波或必抓顺序。"
    },
    "summary": {
      "en": "Fills the Kibo decision gap covered strongly by competitor sites while separating test-build details from release conclusions.",
      "ja": "競合サイトで厚いキボの判断情報を補い、テスト版の内容と正式版の結論を分離します。",
      "zh": "森彩灵蝶捕捉准备与紫卡入口、摩空球丰饶谷地寻路与照料用途，以及驮驮龙分布、耕作和光印记用途。"
    }
  },
  {
    "id": "latest-test-feedback-and-content-watch",
    "title": {
      "zh": "最新测试内容与社区反馈：探索、Kibo 与移动端体验",
      "en": "Latest Test Content and Community Feedback: Exploration, Kibo, and Mobile Play",
      "ja": "最新テスト内容とコミュニティの反応：探索、キボ、モバイル体験"
    },
    "summary": {
      "zh": "汇总 2026 年 9 月公开试玩报道与社区讨论：新增探索机动性、Kibo 玩法关注，以及移动端操作问题反馈。",
      "en": "A summary of public September 2026 playtest coverage and community discussion: new traversal options, Kibo interest, and mobile-control concerns.",
      "ja": "2026年9月の公開試遊記事とコミュニティの話題を整理。新しい探索アクション、キボ、モバイル操作への関心をまとめます。"
    },
    "content": {
      "zh": "近期公开试玩报道显示，测试版本强化了大世界探索：部分 Kibo 可协助空中移动，主角拥有蹬墙跳等机动方式。讨论热度集中在三类问题：第一，Kibo 是否同时服务于探索、战斗与家园生产；第二，开放世界的移动和收集体验是否足够顺畅；第三，移动端技能断触、操作手感和性能表现能否在后续测试改善。前两类属于可通过试玩观察的内容，第三类来自社区反馈，不能外推为全平台或正式版本结论。当前不应发布角色强度、配队、抽取概率、上线时间或设备配置的确定答案，后续应优先用官方测试公告、招募页和商店页逐项更新。",
      "en": "Recent public playtest coverage indicates that the test build expands open-world traversal: some Kibo can assist aerial movement and the protagonist has wall-jump mobility. Discussion clusters around three questions: whether Kibo support exploration, combat, and homestead production together; whether traversal and collection feel smooth in the open world; and whether mobile missed inputs, controls, and performance improve in later tests. The first two can be observed through playtest material; the third is community feedback and cannot be generalized to every platform or the release build. Do not publish definitive character rankings, team advice, gacha rates, launch timing, or device requirements until official test notices, recruitment pages, and store listings confirm them.",
      "ja": "最近の公開試遊記事では、テスト版でオープンワールド探索が強化され、一部のキボによる空中移動の補助や主人公の壁蹴りジャンプが紹介されています。話題は、キボが探索・戦闘・拠点生産を横断して機能するか、移動と収集の手触り、そしてモバイル版の入力抜け・操作感・性能が次回テストで改善されるか、の3点に集中しています。前2点は試遊資料で確認できますが、最後はコミュニティの感想であり、全プラットフォームや正式版に一般化できません。公式のテスト告知、募集ページ、ストア掲載が確認されるまで、キャラ評価、編成、ガチャ確率、配信時期、端末要件を断定しません。"
    },
    "source": {
      "name": "Gamersky public playtest report",
      "url": "https://www.gamersky.com/news/202609/2204913.shtml",
      "checkedAt": "2026-09-25",
      "version": "cbt-beta",
      "sourceType": "third-party",
      "status": "reference"
    }
  },
  {
    "id": "official-information-checklist",
    "title": {
      "zh": "《蓝色星原：旅谣》官方信息核对清单",
      "en": "Azur Promilia Official Information Checklist",
      "ja": "アズールプロミリア公式情報チェックリスト"
    },
    "summary": {
      "zh": "上线前或版本更新后，用这份清单核对平台、地区、测试资格与公告来源。",
      "en": "Use this checklist to verify platforms, regions, test access, and official announcements before launch or after an update.",
      "ja": "配信前やアップデート後に、対応プラットフォーム、地域、テスト参加条件、公式告知を確認するための一覧です。"
    },
    "content": {
      "zh": "请优先核对游戏官网、官方社交媒体和应用商店页面。测试资格、开放时间、地区限制、设备要求与兑换活动可能变化；本站不会将未证实的传闻作为已确认内容。",
      "en": "Check the official website, official social channels, and app-store listings first. Test access, launch timing, region limits, device requirements, and promotions can change; this site does not treat unverified reports as confirmed facts.",
      "ja": "まず公式サイト、公式SNS、アプリストアの掲載情報を確認してください。テスト参加条件、配信時期、地域制限、端末要件、キャンペーンは変更される場合があります。未確認情報は確定情報として扱いません。"
    }
  },
  {
    "id": "official-character-index",
    "title": {
      "en": "Official Character Index: Anais, Cathbelle, Symphoria, Terara, and Metsa",
      "ja": "公式キャラクター一覧：アニス、キャスベル、シンフォーリア、テララ、メーツァ",
      "zh": "国服官网角色档案：涂山小玉、源千代与阿比的元素和定位"
    },
    "content": {
      "en": "The official site currently introduces Anais, Cathbelle, Symphoria, Terara, and Metsa. This entry records only official profiles and does not infer rarity, element, skills, teams, or release version.",
      "ja": "公式サイトではアニス、キャスベル、シンフォーリア、テララ、メーツァが紹介されています。本項では公式設定のみを記録し、レアリティ、属性、スキル、編成、実装時期は推測しません。",
      "zh": "【国服官网角色展示｜2026年12月5日核对】本页先整理国服官网当前可切换查阅的三位角色：涂山小玉、源千代、阿比。元素图标和定位采用官网原文；这是本次核对的展示条目，不是公测完整角色名单，也不据此推定稀有度、技能倍率、武器或当前卡池。\n\n【涂山小玉｜风／光 · 猛攻】官网同时展示「风」与「光」两种元素图标，定位为「猛攻」。人物台词围绕结缘红线、桃花和守护缘分展开。查找时使用国服中文名「涂山小玉」；两个图标只说明官网展示的元素标签，不从中推导元素切换条件或同时造成两种伤害的机制。 实战衔接与过渡装备另见[涂山小玉风光队用法](/zh/azur-promilia/guides/cbt-character-index-reading-guide)（社区攻略整理）。\n\n【源千代｜暗 · 爆发】官网元素标注为「暗」，定位为「爆发」。人物表达强调目标一致时相伴同行。这里的爆发是官网角色标签，不等于已核验的伤害排名；技能释放条件、循环和适配装备仍以当前客户端说明为准。\n\n【阿比｜水／木 · 破坏】官网同时展示「水」与「木」元素图标，定位为「破坏」。人物台词提到自己的长名字，以及龙形态时的表达。设定台词不单独证明玩家可用的变身技能、触发方式或形态数值，选人时继续读正式技能页。\n\n【在官网怎么找】打开[国服官方网站](https://azurpromilia.manjuu.com/home)，进入「角色」，用角色切换按钮查看名字、元素和定位；角色页还提供中文、日文语音选项。本页没有把其他地区的译名自动合并为国服同一角色。抽取渠道和概率另见[五类观测规则](/zh/azur-promilia/guides/banner-system-status)，培养安排见[开服选角与培养](/zh/azur-promilia/guides/cbt-character-index-reading-guide)。\n\n【历史参考：2026年11月24日日本官网档案】以下保留此前五位角色的背景与原名，仅用于查阅当时日本官网资料；不作为本次国服角色元素、定位或获取方式的证据。\n\n【这份名单收录什么】2026年11月24日核对日本官网角色总览及五位独立人物页，以下是该页面当前列出的角色档案，不是国服公测完整阵容、首发卡池或赠送名单。中文沿用本站已有索引名，附日文与英文名方便对照；国服正式名称和获取方式以国服公告及客户端为准。\n\n【阿妮斯：Anais／アニス】官方介绍她是从「カルノン療養院」派来的护士，性格温和，愿意照顾伙伴。这里的护士身份属于人物设定，不能仅凭这段介绍推出公测治疗技能、稀有度或培养优先级。独立档案：https://azurpromilia.jp/character/anais 。\n\n【卡斯贝尔：Cathbelle／キャスベル】官方描述她奉领主之命前来侍奉，重视契约，人物留言还围绕派遣通知与整理工作展开。查找时可以先按原名确认档案，再查看所玩版本的角色资料。独立档案：https://azurpromilia.jp/character/cathbelle 。\n\n【辛福莉娅：Symphoria／シンフォーリア】官方介绍她是一位训练充分、箭术精准的弓箭手。这说明人物形象与故事表达，公测的武器适配、技能和输出方式仍应读当前角色说明，不从设定文案直接推出配装。独立档案：https://azurpromilia.jp/character/symphoria 。\n\n【特拉拉：Terara／テララ】官方介绍她在查露露村长大，是村中出色的猎人，并表达保护伙伴的意愿。可继续结合村落的狩猎、采集和传说了解背景；这些内容不等于角色的公测获取地点。独立档案：https://azurpromilia.jp/character/terara 。\n\n【梅茨娅：Metsa／メーツァ】官方介绍她是「エヴァーガーデン」的园丁，希望陪伴旅者直到花朵盛放。园丁设定与旧测试的战斗标签分别阅读，不能只凭人物身份判断公测元素、治疗或生产能力。独立档案：https://azurpromilia.jp/character/metsa 。\n\n【公测怎么继续查】先用名字和外观确认是同一角色，再核对国服正式档案中的技能、可用装备及当前获取入口。公告中的赠送角色、任务奖励与具体卡池各读自己的说明，不因角色出现在日本官网就认定国服首日可获取，也不将不同中文译名直接合并。本页只补人物介绍；选角方法、抽卡预算和地区设定分别见本站角色选择、公测抽卡准备及角色与地区导航。\n\n官方总览：https://azurpromilia.jp/character 。本次正文核对日期为2026年11月24日；站内旧测试战斗数值和来源日期另行保留，不据此宣称已完成公测实机验证。"
    },
    "summary": {
      "en": "A first index based on the official Japanese character pages; combat values and release details are not announced.",
      "ja": "日本公式キャラクターページに基づく初期一覧。戦闘数値と正式版情報は未発表です。",
      "zh": "12月5日核对国服官网：涂山小玉为风／光、猛攻；源千代为暗、爆发；阿比为水／木、破坏。补充人物表达与查阅入口，日服五位角色档案保留为历史参考。"
    }
  },
  {
    "id": "cbt-combat-system-reference",
    "title": {
      "zh": "CBT 战斗系统参考：队伍、技能与调谐印记",
      "en": "CBT Combat System Reference: Teams, Skills, and Tuning Marks",
      "ja": "CBT戦闘システム参照：編成、スキル、調律マーク"
    },
    "summary": {
      "zh": "根据公开 CBT 指南整理的系统摘要，不包含正式数值、配装结论或角色强度排名。",
      "en": "A system summary based on a public CBT guide; it does not include release values, build conclusions, or character rankings.",
      "ja": "公開CBTガイドに基づくシステム概要です。正式数値、ビルド結論、キャラクター順位は含みません。"
    },
    "content": {
      "zh": "CBT 参考资料显示，队伍可由三名角色组成，并搭配一只 Kibo 伙伴。战斗资料将角色按元素、职业与战斗类型区分；常见类型包括攻击手、刺客、坦克、治疗、增益、减益、破防、超限与调谐印记叠层。角色动作会涉及普通攻击、重击、闪避、星之共鸣技、星之决断技、星之同伴技和被动类效果。调谐印记用于记录部分角色在战斗中的积累、消耗或触发条件。上述名称和功能均为 CBT 期间的公开参考，正式版可能重做或改名，因此不应据此推导最终配队、武器选择或强度结论。",
      "en": "CBT references describe a team of up to three characters with one Kibo companion. Combat references classify characters by element, profession, and battle type; common labels include attacker, assassin, tank, healer, buff, debuff, break, overlimit, and Tuning Mark stacking. Character actions can include normal attacks, charged attacks, dodges, Star Resonance skills, Star Decision skills, Star Companion skills, and passives. Tuning Marks stack up to five per element, are shared by the team, gradually expire, and can apply simultaneously across elements. These names and functions are CBT references and may be redesigned or renamed at release, so they should not be used to infer final teams, weapon choices, or power rankings.",
      "ja": "CBT参照資料では、最大3人のキャラクターと1体のキボを編成します。戦闘資料は属性、職業、戦闘タイプでキャラクターを区分し、アタッカー、アサシン、タンク、ヒーラー、バフ、デバフ、ブレイク、オーバーリミット、調律マーク蓄積などが挙げられます。アクションには通常攻撃、重撃、回避、星の共鳴スキル、星の決断スキル、星の同伴スキル、パッシブ系効果が含まれます。調律マークは一部キャラクターの蓄積、消費、発動条件を記録する仕組みです。これらはCBT期の参照情報であり、正式版では設計や名称が変わる場合があるため、最終的な編成、武器選択、強さの結論には使用できません。"
    },
    "source": {
      "name": "GameWith Azur Promilia Beginner Guide",
      "url": "https://gamewith.ai/azurpromilia/en/article/show/52295",
      "checkedAt": "2026-09-10",
      "version": "cbt-beta",
      "sourceType": "cbt",
      "status": "reference"
    }
  },
  {
    "id": "cbt-weapons-and-equipment-reference",
    "title": {
      "zh": "CBT 武器与装备系统参考",
      "en": "CBT Weapons and Equipment Reference",
      "ja": "CBT武器・装備システム参照"
    },
    "summary": {
      "zh": "整理公开 CBT 资料中出现的武器、装备和制作系统；具体名称与数值可能变化。",
      "en": "A reference to weapons, equipment, and crafting systems seen in public CBT materials; names and values may change.",
      "ja": "公開CBT資料に登場した武器、装備、クラフトシステムの参照情報です。名称と数値は変更される場合があります。"
    },
    "content": {
      "zh": "公开 CBT 资料显示，武器不会改变角色外观，并可通过农场与工坊制作或从抽取系统获得。已出现的武器类型包括剑、弓、法杖、长枪、锤等，角色武器适配和具体武器池仍需按测试版本核对。制作系统还涉及武器工作台、护甲工作台、皮革台、纺车、锻造与加工设施；装备资料可能包含武器、胸甲、护腿、戒指、耳饰以及 Stellar Essence 等槽位。当前本站只记录系统级参考，不发布未经逐条核验的武器名称、概率、基础属性或最终配装结论。",
      "en": "Public CBT materials indicate that weapons do not change a character’s appearance and may be crafted through the farm and workshops or obtained through a gacha system. Weapon types seen in references include sword, bow, staff, lance, and hammer, while character compatibility and exact weapon pools must be checked per test build. Crafting references include weapon and armor workbenches, leather stands, spinning wheels, forging, and processing facilities. Equipment references may include weapons, chest pieces, leggings, rings, earrings, and Stellar Essence slots. This site currently records system-level references only and does not publish unverified weapon names, rates, base stats, or final build recommendations.",
      "ja": "公開CBT資料では、武器はキャラクターの見た目を変えず、農場や工房で製作、またはガチャ系システムで入手できるとされています。参照資料には剣、弓、杖、ランス、ハンマーなどの武器種が登場しますが、装備適性と武器プールはテストビルドごとに確認が必要です。製作には武器作業台、防具作業台、革台、糸車、鍛造・加工施設などが関係します。装備枠として武器、胸部、脚部、指輪、耳飾り、Stellar Essenceなどが参照されています。現時点ではシステムレベルの参照情報のみを掲載し、未確認の武器名、確率、基礎属性、最終ビルド結論は掲載しません。"
    },
    "source": {
      "name": "GameWith Azur Promilia Beginner Guide",
      "url": "https://gamewith.ai/azurpromilia/en/beginner-guide",
      "checkedAt": "2026-09-10",
      "version": "cbt-beta",
      "sourceType": "cbt",
      "status": "reference"
    }
  },
  {
    "id": "cbt-kibo-system-reference",
    "title": {
      "en": "CBT Kibo Companion and Production Reference",
      "ja": "CBTキボの仲間・生産能力参照",
      "zh": "公测奇波派工：元素、锻造、照料伙伴与设施词条"
    },
    "source": {
      "url": "https://gamewith.ai/azurpromilia/en/starter-kibo",
      "name": "GameWith Starter Kibo Guide",
      "status": "reference",
      "version": "cbt-beta",
      "checkedAt": "2026-09-10",
      "sourceType": "cbt"
    },
    "content": {
      "en": "Kibo can be captured with Stella Cards through Star Link; lowering a target’s HP or using a higher-rarity card improves the success rate. Each character can be assigned one Kibo in battle, and the partner assigned to the active character joins automatically and can use Kibo Strike. Kibo can also be dispatched to logging camps, quarries, gathering huts, hunting grounds, mining camps, element altars, feeding grounds, and fisheries to produce wood, stone, food, leather, ore, elemental materials, eggs, and fish. Different Kibo have life skills such as weaponsmithing, woodworking, ignition, armorsmithing, and watering. Evolution changes appearance and can change combat behavior.",
      "ja": "キボはステラカードでスターリンク捕獲できます。対象のHPを下げるか高レアリティのカードを使うと成功率が上がります。戦闘では各キャラクターに1体のキボを割り当てられ、操作中のキャラクターのパートナーが自動参加してキボストライクを使えます。キボは伐採場、採石場、採集小屋、狩猟場、採掘場、元素祭壇、飼育場、漁場にも派遣でき、木材、石材、食料、革、鉱石、元素素材、卵、魚を生産します。武器鍛造、木工、点火、鎧製作、水やりなどの生活技能を持つ個体もおり、進化で外見や戦闘挙動が変化します。",
      "zh": "【元素、锻造与照料｜2026年12月5日补充】这三类岗位容易出现「伙伴能上岗，词条却没用在当前设施上」的情况。下面按TapTap用户「来自网络」的公测社区指南，先区分设施，再选手头伙伴；个体工种、技能等级和实际效果请在当前客户端核对。\n\n【元素：祭坛与石炉分开选词条】指南将元素岗位对应到共鸣石台、元素石炉、元素祭坛与炼金台。其中，元素祭坛按需要的产物属性挑对应「元素能手」；元素石炉则看「元素先锋」的加工提速，或「提炼天性」的材料返还。别只看到「元素」两个字就把不同设施的词条混用。\n\n【元素过渡：木灵仔、火岩灵与噼啪丁】木灵仔可从新芽山谷沐风小径等区域查起，兼顾元素与耕作；需要木元素产物时，再看个体是否有木元素能手。火岩灵的社区寻路线索是新芽山谷河间廊桥，兼顾燃火与元素；做火元素产物时，祭坛关注火元素能手。噼啪丁也被列为新芽山谷的元素、浇水补位候选。调岗前先看另一条产线是否仍需要它。\n\n【锻造：小夜蝠或已有森彩灵蝶先补位】锻造对应锻造铺。指南将新芽山谷的小夜蝠、已有的森彩灵蝶列为过渡候选；到弗利斯后，可从迷迹森林附近查找竖耳蝠，它还能做手工。经常锻造时关注「锻造先锋」，长期运行再比较省饱腹的词条；不要把手工岗位的磨制、纺织或制革词条直接当作锻造加成。\n\n【照料：孵化桩与投食点分别安排】孵化桩关注「促进孵化」；投食点关注缩短产出间隔的「狩猎先锋」，或获得额外产物的「狩猎直觉」。同属照料工种，仍要按具体设施选择。新芽山谷的柔风鹰可从沐风小径等区域查找，嘟噜可从狼行野径等区域查找；已有风灵苞时，也可检查是否能先补照料空位。\n\n【摩空球也能照料，先用现有伙伴】如果上一批已为战斗抓到摩空球，可回家园检查其照料工种与个体词条，再决定去投食点还是孵化桩。摩空球的社区寻路与森彩灵蝶捕捉准备见[奇波获取与用途](/zh/azur-promilia/guides/cbt-kibo-capture-growth-mount-dispatch)。采矿、伐木、手工另外见[材料岗位速查](/zh/azur-promilia/guides/cbt-homestead-facility-decision-guide)，九类工种入口见[家园派工入门](/zh/azur-promilia/guides/homestead-progression)。\n\n【本批社区来源】[TapTap家园奇波派工指南](https://www.taptap.cn/tools/35760)，作者「来自网络」，2026年12月5日查阅元素、锻造与照料页。上述地区作为寻找线索，不承诺固定刷新；本页未采用工具评分、产量及Ⅲ级天赋数值作为所有个体的效果，也未将活动款奇波写成当前必定可领。\n\n【以下保留奇波系统与旧测试对照】\n\n【先按用途找资料】需要战斗配合时看技能与触发条件，需要材料时看生活技能和设施要求，需要通过路线时看已确认的移动能力。一只奇波可以有多种观察方向，但不能因为战斗表现好，就默认它适合所有生产或探索任务。以下整理旧测试系统与使用方法，正式规则以公测客户端为准。\n\n【战斗伙伴看哪些字段】CBT 资料提到奇波作为角色伙伴参与战斗，并有 Kibo Strike 等协作表现。公测使用前，先看实际分配方式、主动或自动触发条件、作用对象和效果，再与当前角色一起试用。元素或“协同”“生存支持”等标签可帮助找候选，但不能代替完整技能说明，也不等于已确认的最佳搭配。\n\n【生活技能与元素分别看】木工、浇水、点火、采矿、武器锻造和制甲等名称曾出现在测试资料中，用于对照生产能力。安排生产时直接读当前设施需要的技能，再找满足条件的奇波；不要仅凭元素相同或外观合适就判断能胜任。技能等级、效率和可用设施范围均需按公测界面核对。\n\n【设施对应的是实际需求】木材、石材、食物、皮革、矿石和水产等旧测试生产链可作为查找方向，具体产物先看设施说明。先确定当前配方缺什么，再安排一个能补缺口的生产目标；查看产出时同时记录设施、奇波与观察时段。设施选择和异常排查可接着使用本站家园设施指南。\n\n【探索能力单独确认】能参战、能派遣、能骑乘是不同结论。需要陆行、飞行或游泳时，分别查看当前伙伴的说明、解锁条件与场景提示，不能从体型或成长阶段推定。旧测试骑乘和鞍具记录仅供对照；具体捕捉、骑乘与派遣检查见本站奇波实用指南。\n\n【捕捉与成长另看成本】测试资料提到星结卡捕捉及成长带来的变化，但公测的成功率、材料和技能变化不从旧资料直接计算。先确认新伙伴能解决什么，再查看当前捕捉和成长说明。需要比较重复个体时，用成长记录表留下可见技能、当前用途和材料缺口，便于后续替换。\n\n【三行用途清单】战斗：搭配谁、需要何种条件、实际效果如何；生产：对应设施、生活技能、当前缺料；探索：已确认能力、解锁状态、适用场景。未确认的一栏可以留空。本站图鉴筛选用于缩小查找范围，最终采用当前客户端可见的信息，不据此发布固定必抓或最强奇波名单。"
    },
    "summary": {
      "en": "Covers Kibo capture, combat cooperation, evolution, and farm production utility.",
      "ja": "キボの捕獲、戦闘協力、進化、ファーム生産の機能を整理します。",
      "zh": "区分元素祭坛与石炉、锻造铺、孵化桩与投食点，补充木灵仔、火岩灵、小夜蝠、柔风鹰等过渡伙伴与寻路线索。"
    }
  }
];

export type AzurRedeemCode = { code: string; status: 'active' | 'expired' | 'watch'; reward: Record<SupportedLocale, string>; region: string[]; platform: string[]; firstSeenAt?: string; expiresAt?: string; claimConditions: Record<SupportedLocale, string>; source?: { name: string; url: string; checkedAt: string; sourceType: 'official' | 'cbt' | 'community' | 'third-party'; version: 'official' | 'cbt-beta'; status: 'official' | 'reference' | 'unverified' } };
export const redeemCodes: AzurRedeemCode[] = [];

export type AzurVersionEntry = { id: string; label: Record<SupportedLocale, string>; status: 'confirmed' | 'watch'; date?: string; platform: string[]; region: string[]; eligibility: Record<SupportedLocale, string>; downloadStatus: 'available' | 'watch' | 'unavailable'; changeSummary: Record<SupportedLocale, string>; source?: { name: string; url: string; checkedAt: string; sourceType: 'official' | 'cbt' | 'community' | 'third-party'; version: 'official' | 'cbt-beta'; status: 'official' | 'reference' | 'unverified' } };
export const versionTimeline: AzurVersionEntry[] = [
  {
    id: 'v1-1-update-2027-01',
    label: { zh: '1.1 版本「吹向未来的风」更新预告', en: 'Version 1.1 Update Preview (Jan 5, 2027)', ja: 'Ver.1.1 更新予定（2027年1月5日）' },
    status: 'confirmed',
    date: '2027-01-05',
    platform: ['PC', 'iOS', 'Android', 'HarmonyOS', 'PS5'],
    region: ['CN'],
    eligibility: { zh: '预下载：2027年1月3日10:00（UTC+8）；停机维护：2027年1月5日08:00–14:00（UTC+8，强制更新）。维护补偿【秘虹晶】×300（限维护前注册并解锁邮箱）。', en: 'Pre-download opens Jan 3, 2027 at 10:00 (UTC+8); forced maintenance Jan 5, 2027, 08:00–14:00 (UTC+8). Compensation: 300 currency (mailbox unlocked before maintenance).', ja: '事前ダウンロードは2027年1月3日10:00（UTC+8）、強制更新メンテは1月5日08:00–14:00（UTC+8）。補償300（メンテ前メール解放対象）。' },
    downloadStatus: 'available',
    changeSummary: { zh: '更新后邮件可领【旅伴邀约·星辉】×1（恒常观测五星自选）；新五星角色「丁香」即将登场。同期签到活动「新禧夜话」持续至2027年2月16日03:59（UTC+8），累计登录可领幻彩星结卡×3、无瑕星结卡×20。', en: 'Post-update mail grants one standard 5-star selector, alongside new 5-star character Lilac. Sign-in event runs Jan 1–Feb 16, 2027 (UTC+8) with 3 colorful and 20 flawless star-link cards.', ja: '更新後メールで恒常星5選択1通を配布し、新星5キャラも登場。ログインイベントは2027年1月1日〜2月16日（UTC+8）。' },
    source: { name: 'Official TapTap 1.1 Pre-download & Event Notices', url: 'https://www.taptap.cn/app/237561/topic?type=official', checkedAt: '2027-01-02', version: 'official', sourceType: 'official', status: 'official' },
  },
  {
    id: 'public-beta-launch-2026-11',
    label: { zh: '全平台公测开启', en: 'Public Launch Live', ja: '正式配信開始' },
    status: 'confirmed',
    date: '2026-11-26',
    platform: ['PC', 'iOS', 'Android', 'HarmonyOS', 'PS5'],
    region: ['CN'],
    eligibility: { zh: '已于2026年11月26日开启全平台公测；本站部分旧奇波、家园与养成数值仍保留旅迹测试历史标签，待逐项按正式客户端复核。', en: 'Public launch began Nov 26, 2026. Selected legacy Kibo, homestead, and progression notes remain tagged as Travel Trace references until re-verified in-client.', ja: '2026年11月26日に正式配信開始。一部旧キボ・拠点・育成資料は実機再確認まで旅跡テスト参照のまま保持します。' },
    downloadStatus: 'available',
    changeSummary: { zh: '由旅迹测试归档过渡到正式运营版本追踪。', en: 'Transitioned from archived Travel Trace tracking to live-version tracking.', ja: '旅跡テスト記録から正式版バージョン追跡へ移行。' },
  },
  {
    id: 'post-cbt-improvement-watch',
    label: { zh: 'CBT 后续改进方向', en: 'Post-CBT improvement watch', ja: 'CBT後の改善方針ウォッチ' },
    status: 'watch',
    date: '2026-09',
    platform: [],
    region: [],
    eligibility: { zh: '社区转载的日文公告提及控制器支持、奇波对决、宝箱限制、角色互动和职业平衡等改进方向；等待官方原文与上线版本核验。', en: 'A community translation of a Japanese post mentions controller support, Kibo fights, chest limits, character interaction, and class balance; await the official original and release-build verification.', ja: 'コミュニティ翻訳の日本語投稿では、コントローラー対応、キボ対決、宝箱制限、キャラクター交流、クラスバランスの改善方針が挙げられています。公式原文と正式版での確認待ちです。' },
    downloadStatus: 'watch',
    changeSummary: { zh: '作为反馈追踪项，不将计划中的改进视为已实装功能。', en: 'Tracked as feedback only; planned improvements are not treated as implemented features.', ja: 'フィードバック追跡項目です。予定されている改善を実装済み機能として扱いません。' },
    source: { name: 'Community translation of JP update post', url: 'https://www.reddit.com/r/AzurPromilia/comments/1vrm30f/translation_of_the_jp_post/', checkedAt: '2026-09-25', version: 'cbt-beta', sourceType: 'community', status: 'reference' },
  },
  {
    id: 'september-2026-test-observation',
    label: { zh: '2026 年 9 月公开测试观察', en: 'September 2026 public test observation', ja: '2026年9月の公開テスト観測' },
    status: 'confirmed',
    date: '2026-09',
    platform: [],
    region: [],
    eligibility: { zh: '公开试玩报道确认测试版本存在；具体招募资格、地区与开放时间仍以官方公告为准。', en: 'Public playtest coverage confirms a test build, while recruitment eligibility, regions, and opening times still require official confirmation.', ja: '公開試遊記事でテスト版の存在は確認できますが、募集条件、地域、実施時間は公式告知での確認が必要です。' },
    downloadStatus: 'watch',
    changeSummary: { zh: '试玩报道提及探索机动性调整，包括 Kibo 空中移动辅助与主角蹬墙跳；并非正式版本改动承诺。', en: 'Playtest coverage mentions traversal adjustments, including Kibo-assisted aerial movement and protagonist wall jumps; these are not release commitments.', ja: '試遊記事ではキボによる空中移動補助と主人公の壁蹴りジャンプを含む探索調整が触れられています。正式版への確約ではありません。' },
    source: { name: 'Gamersky public playtest report', url: 'https://www.gamersky.com/news/202609/2204913.shtml', checkedAt: '2026-09-25', version: 'cbt-beta', sourceType: 'third-party', status: 'reference' },
  },
  { id: 'launch-watch', label: { zh: '正式上线时间', en: 'Official launch timing', ja: '正式配信時期' }, status: 'watch', platform: [], region: [], eligibility: { zh: '待官方公告', en: 'Awaiting official announcement', ja: '公式告知待ち' }, downloadStatus: 'watch', changeSummary: { zh: '尚无已核验变更记录', en: 'No verified change history yet', ja: '確認済みの変更履歴はありません' } },
  { id: 'platform-watch', label: { zh: '平台与地区', en: 'Platforms and regions', ja: '対応機種と地域' }, status: 'watch', platform: [], region: [], eligibility: { zh: '待官方公告', en: 'Awaiting official announcement', ja: '公式告知待ち' }, downloadStatus: 'watch', changeSummary: { zh: '尚无已核验变更记录', en: 'No verified change history yet', ja: '確認済みの変更履歴はありません' } },
  { id: 'test-watch', label: { zh: '测试资格与开放时间', en: 'Test access and schedule', ja: 'テスト参加条件と日程' }, status: 'watch', platform: [], region: [], eligibility: { zh: '待官方公告', en: 'Awaiting official announcement', ja: '公式告知待ち' }, downloadStatus: 'watch', changeSummary: { zh: '尚无已核验变更记录', en: 'No verified change history yet', ja: '確認済みの変更履歴はありません' } },
];

export type Kibo = {
  id: string;
  name: Record<SupportedLocale, string>;
  species: Record<SupportedLocale, string>;
  element: string;
  combatSkill: Record<SupportedLocale, string>;
  lifeSkills: string[];
  facilities: string[];
  battleTags: string[];
  catchable: boolean;
  mountType: 'flying' | 'ground' | 'unknown';
  source: { name: string; url: string; checkedAt: string; sourceType: 'official' | 'cbt' | 'community' | 'third-party'; version: 'official' | 'cbt-beta'; status: 'official' | 'reference' | 'unverified' };
  description: Record<SupportedLocale, string>;
};

export const kibo: Kibo[] = [
  { id: 'leaf-fox', name: { zh: '小芽狐', en: 'Leaf Fox', ja: 'コメギツネ' }, species: { zh: '草木族', en: 'Plant clan', ja: '草木族' }, element: 'nature', combatSkill: { zh: '以干扰型协作攻击配合战斗。', en: 'Supports combat with disruption-oriented cooperation.', ja: '妨害型の協力攻撃で戦闘を支援する。' }, lifeSkills: ['weaponsmithing', 'woodworking'], facilities: ['logging-camp', 'sawmill'], battleTags: ['disruption'], catchable: true, mountType: 'ground', source: { name: 'GameWith Kibo index', url: 'https://gamewith.ai/azurpromilia/en/kibos', checkedAt: '2026-09-25', version: 'cbt-beta', sourceType: 'cbt', status: 'reference' }, description: { zh: 'CBT 索引中的木属性奇波；生产与战斗标签需以实际测试版本为准。', en: 'A Nature Kibo in the CBT index; production and combat tags must be confirmed in the active test build.', ja: 'CBT索引にある木属性キボ。生産・戦闘タグは実際のテスト版で確認が必要。' } },
  { id: 'flame-calf', name: { zh: '焰哞哞', en: 'Flame Calf', ja: 'ホムモ' }, species: { zh: '兽形族', en: 'Beast clan', ja: '獣形族' }, element: 'fire', combatSkill: { zh: '偏向单体输出的协作攻击。', en: 'Cooperative attacks oriented toward single-target damage.', ja: '単体火力寄りの協力攻撃。' }, lifeSkills: ['ignition', 'weaponsmithing'], facilities: ['feeding-ground', 'hunting-ground'], battleTags: ['solo-fighter'], catchable: true, mountType: 'unknown', source: { name: 'GameWith Kibo index', url: 'https://gamewith.ai/azurpromilia/en/kibos', checkedAt: '2026-09-25', version: 'cbt-beta', sourceType: 'cbt', status: 'reference' }, description: { zh: '火属性奇波的 CBT 参考记录，适合按点火或单体战斗需求筛选。', en: 'A CBT reference entry for a Fire Kibo; filter it by ignition or single-target combat needs.', ja: '火属性キボのCBT参照記録。点火または単体戦闘の需要で絞り込み可能。' } },
  { id: 'river-beaver', name: { zh: '河狸大师', en: 'River Beaver', ja: 'ビリバー' }, species: { zh: '兽形族', en: 'Beast clan', ja: '獣形族' }, element: 'water', combatSkill: { zh: '提供持续干扰型的水属性协作。', en: 'Provides Water cooperation with sustained disruption.', ja: '持続妨害型の水属性協力を行う。' }, lifeSkills: ['watering', 'armorsmithing'], facilities: ['fishery', 'gathering-hut'], battleTags: ['sustained-disruption'], catchable: true, mountType: 'ground', source: { name: 'GameWith Kibo index', url: 'https://gamewith.ai/azurpromilia/en/kibos', checkedAt: '2026-09-25', version: 'cbt-beta', sourceType: 'cbt', status: 'reference' }, description: { zh: '水域和生产玩法的 CBT 参考入口；是否可骑乘须待正式版本公布鞍具与限制后重新确认。', en: 'A CBT reference for water and production play; mount availability needs release verification once saddles and restrictions are published.', ja: '水上・生産プレイのCBT参照。騎乗可否は正式版で鞍と制限が公開された後に再確認が必要です。' } },
  { id: 'ice-bud', name: { zh: '冰灵芽', en: 'Ice Bud', ja: 'アイシィ' }, species: { zh: '元素族', en: 'Elemental clan', ja: '元素族' }, element: 'ice', combatSkill: { zh: '以持续干扰型协作影响敌方行动。', en: 'Influences enemy actions through sustained-disruption cooperation.', ja: '持続妨害型の協力で敵の行動に干渉する。' }, lifeSkills: ['elemental-work', 'hunting'], facilities: ['element-altar', 'hunting-ground'], battleTags: ['sustained-disruption'], catchable: true, mountType: 'unknown', source: { name: 'GameWith Kibo index', url: 'https://gamewith.ai/azurpromilia/en/kibos', checkedAt: '2026-09-25', version: 'cbt-beta', sourceType: 'cbt', status: 'reference' }, description: { zh: '冰属性奇波的 CBT 索引记录，可作为元素素材与干扰标签的筛选样本。', en: 'A CBT-indexed Ice Kibo, useful as a filter sample for elemental materials and disruption tags.', ja: '氷属性キボのCBT索引記録。元素素材と妨害タグの絞り込み例。' } },
  { id: 'windy', name: { zh: '风灵', en: 'Windy', ja: 'ウィンディ' }, species: { zh: '元素族', en: 'Elemental clan', ja: '元素族' }, element: 'wind', combatSkill: { zh: '提供干扰型风属性协作。', en: 'Provides disruption-oriented Wind cooperation.', ja: '妨害型の風属性協力を行う。' }, lifeSkills: ['elemental-work', 'caretaking'], facilities: ['element-altar', 'feeding-ground'], battleTags: ['disruption'], catchable: true, mountType: 'unknown', source: { name: 'GameWith Kibo index', url: 'https://gamewith.ai/azurpromilia/en/kibos', checkedAt: '2026-09-25', version: 'cbt-beta', sourceType: 'cbt', status: 'reference' }, description: { zh: '风属性奇波的 CBT 索引记录。飞行能力不能由元素或名称推断，需以游戏内状态为准。', en: 'A CBT-indexed Wind Kibo. Flight cannot be inferred from element or name; verify it in-game.', ja: '風属性キボのCBT索引記録。飛行能力は属性や名称から推測せず、ゲーム内で確認。' } },
  { id: 'fumo', name: { zh: '浮云兽', en: 'Fumo', ja: 'フーモ' }, species: { zh: '羽形族', en: 'Wing clan', ja: '羽形族' }, element: 'wind', combatSkill: { zh: '提供战斗支援型协作。', en: 'Provides combat-support cooperation.', ja: '戦闘支援型の協力を行う。' }, lifeSkills: ['field-work'], facilities: ['gathering-hut', 'mining-camp'], battleTags: ['combat-support'], catchable: true, mountType: 'unknown', source: { name: 'GameWith Kibo index', url: 'https://gamewith.ai/azurpromilia/en/kibos', checkedAt: '2026-09-25', version: 'cbt-beta', sourceType: 'cbt', status: 'reference' }, description: { zh: '羽形奇波的 CBT 参考记录，可按野外劳作与战斗支援标签筛选。', en: 'A CBT reference entry for a Wing-clan Kibo, filterable by field work and combat support.', ja: '羽形族キボのCBT参照記録。フィールド作業と戦闘支援で絞り込み可能。' } },
  { id: 'thunder-squirrel', name: { zh: '雷栗鼠', en: 'Thunder Squirrel', ja: 'リーモ' }, species: { zh: '兽形族', en: 'Beast clan', ja: '獣形族' }, element: 'thunder', combatSkill: { zh: '以干扰型雷属性协作参与战斗。', en: 'Joins combat with disruption-oriented Thunder cooperation.', ja: '妨害型の雷属性協力で戦闘に参加する。' }, lifeSkills: ['field-work'], facilities: ['logging-camp', 'mining-camp'], battleTags: ['disruption'], catchable: true, mountType: 'unknown', source: { name: 'GameWith Kibo index', url: 'https://gamewith.ai/azurpromilia/en/kibos', checkedAt: '2026-09-25', version: 'cbt-beta', sourceType: 'cbt', status: 'reference' }, description: { zh: '雷属性奇波的 CBT 索引记录，用于完善元素和设施筛选覆盖。', en: 'A CBT-indexed Thunder Kibo that fills element and facility filter coverage.', ja: '雷属性キボのCBT索引記録。属性・施設フィルターのカバー範囲を補完。' } },
  { id: 'peachy', name: { zh: '桃焰兽', en: 'Peachy', ja: 'ピーチィ' }, species: { zh: '兽形族', en: 'Beast clan', ja: '獣形族' }, element: 'fire', combatSkill: { zh: '偏向伏击型战斗协作。', en: 'Provides ambush-specialist combat cooperation.', ja: '奇襲特化の戦闘協力を行う。' }, lifeSkills: ['ignition', 'hunting'], facilities: ['hunting-ground', 'feeding-ground'], battleTags: ['ambush-specialist'], catchable: true, mountType: 'unknown', source: { name: 'GameWith Kibo index', url: 'https://gamewith.ai/azurpromilia/en/kibos', checkedAt: '2026-09-25', version: 'cbt-beta', sourceType: 'cbt', status: 'reference' }, description: { zh: '火属性伏击标签的 CBT 参考条目；不代表当前版本中的推荐强度。', en: 'A CBT reference for a Fire ambush tag; it is not a current-version recommendation.', ja: '炎属性の奇襲タグに関するCBT参照。現行版の推奨度を示すものではない。' } },
  { id: 'glimmer-ray', name: { zh: '星鳐', en: 'Glimmer Ray', ja: 'ホシエイ' }, species: { zh: '鳞形族', en: 'Scale clan', ja: '鱗形族' }, element: 'light', combatSkill: { zh: '提供生存支援型协作。', en: 'Provides survival-support cooperation.', ja: '生存支援型の協力を行う。' }, lifeSkills: ['weaponsmithing', 'field-work'], facilities: ['fishery', 'gathering-hut'], battleTags: ['survival-support'], catchable: true, mountType: 'unknown', source: { name: 'GameWith Kibo index', url: 'https://gamewith.ai/azurpromilia/en/kibos', checkedAt: '2026-09-25', version: 'cbt-beta', sourceType: 'cbt', status: 'reference' }, description: { zh: '光属性生存支援型奇波的 CBT 参考记录，具体技能效果等待正式测试核验。', en: 'A CBT reference for a Light survival-support Kibo; exact skill effects await release-test verification.', ja: '光属性・生存支援型キボのCBT参照。正確なスキル効果は正式テストで確認待ち。' } },
  { id: 'night-puff', name: { zh: '夜团子', en: 'Night Puff', ja: 'グルル' }, species: { zh: '精怪族', en: 'Spirit clan', ja: '精怪族' }, element: 'dark', combatSkill: { zh: '提供持续干扰型暗属性协作。', en: 'Provides Dark cooperation with sustained disruption.', ja: '持続妨害型の闇属性協力を行う。' }, lifeSkills: ['caretaking'], facilities: ['feeding-ground', 'fishery'], battleTags: ['sustained-disruption'], catchable: true, mountType: 'unknown', source: { name: 'GameWith Kibo index', url: 'https://gamewith.ai/azurpromilia/en/kibos', checkedAt: '2026-09-25', version: 'cbt-beta', sourceType: 'cbt', status: 'reference' }, description: { zh: '暗属性奇波的 CBT 参考记录，用于补齐元素、照料和持续干扰的筛选路径。', en: 'A CBT reference for a Dark Kibo, completing filters for element, caretaking, and sustained disruption.', ja: '闇属性キボのCBT参照。属性、世話、持続妨害の絞り込み経路を補完。' } },
  { id: 'earth-mole', name: { zh: '地灵鼹', en: 'Earth Mole', ja: 'ドゥル' }, species: { zh: '元素族', en: 'Elemental clan', ja: '元素族' }, element: 'earth', combatSkill: { zh: '以干扰型协作参与战斗。', en: 'Participates in combat with disruption-oriented cooperation.', ja: '妨害型の協力で戦闘に参加する。' }, lifeSkills: ['caretaking'], facilities: ['quarry', 'mining-camp'], battleTags: ['disruption'], catchable: true, mountType: 'unknown', source: { name: 'GameWith Kibo index', url: 'https://gamewith.ai/azurpromilia/en/kibos', checkedAt: '2026-09-25', version: 'cbt-beta', sourceType: 'cbt', status: 'reference' }, description: { zh: '地属性奇波的 CBT 参考记录，适合按采石或采矿需求筛选。', en: 'A CBT reference for an Earth Kibo, filterable by quarry or mining needs.', ja: '地属性キボのCBT参照。採石・採掘の需要で絞り込み可能。' } },
  { id: 'staray', name: { zh: '梅特奥尔', en: 'Staray', ja: 'メテオール' }, species: { zh: '鳞形族', en: 'Scale-form clan', ja: '鱗形族' }, element: 'poison', combatSkill: { zh: '释放毒素攻击敌人。', en: 'Releases poison to attack enemies.', ja: '毒を放って敵を攻撃する。' }, lifeSkills: ['watering'], facilities: ['feeding-ground', 'fishery'], battleTags: ['combat-support'], catchable: true, mountType: 'unknown', source: { name: 'Azur Promilia official Kibo page', url: 'https://azurpromilia.jp/kibo', checkedAt: '2026-09-10', version: 'official', sourceType: 'official', status: 'official' }, description: { zh: '官方介绍：拥有强韧翅膀、可以长时间滑翔，并能释放毒素攻击敌人的 Kibo。', en: 'Official profile: a Kibo with strong wings that can glide for long periods and attack with freely released poison.', ja: '公式紹介：強靭な翼で長時間滑空し、毒をまいて敵を攻撃するキボ。' } },
  { id: 'downybrinny', name: { zh: '莫芙琳', en: 'Downybrinny', ja: 'モフリーネ' }, species: { zh: '兽形族', en: 'Beast-form clan', ja: '獣形族' }, element: 'nature', combatSkill: { zh: '以伙伴攻击协助当前角色。', en: 'Assists the active character with a companion attack.', ja: '仲間攻撃で操作キャラクターを支援する。' }, lifeSkills: ['farm labor'], facilities: ['gathering-hut', 'feeding-ground'], battleTags: ['combat-support'], catchable: true, mountType: 'unknown', source: { name: 'Azur Promilia official Kibo page', url: 'https://azurpromilia.jp/kibo', checkedAt: '2026-09-10', version: 'official', sourceType: 'official', status: 'official' }, description: { zh: '官方介绍：数量稀少、拥有八只可以独立活动耳朵的珍稀 Kibo。', en: 'Official profile: a very rare Kibo whose eight ears can move independently.', ja: '公式紹介：個体数が少なく、8つの耳を独立して動かす珍しいキボ。' } },
  { id: 'cabbird', name: { zh: '卡巴德', en: 'Cabbird', ja: 'キャバード' }, species: { zh: '翼形族', en: 'Wing-form clan', ja: '翼形族' }, element: 'wind', combatSkill: { zh: '提供基础 Kibo Strike 协作攻击。', en: 'Provides a basic Kibo Strike companion attack.', ja: '基本的なキボストライクで協力攻撃を行う。' }, lifeSkills: ['woodworking'], facilities: ['logging-camp', 'sawmill'], battleTags: ['combat-support'], catchable: true, mountType: 'unknown', source: { name: 'Azur Promilia official Kibo page', url: 'https://azurpromilia.jp/kibo', checkedAt: '2026-09-10', version: 'official', sourceType: 'official', status: 'official' }, description: { zh: '官方介绍：性格温和、警戒心低，常被智慧种族饲养的 Kibo。', en: 'Official profile: a mild, low-alert Kibo commonly raised by intelligent peoples.', ja: '公式紹介：警戒心が薄く温和で、知的種族によく飼育されるキボ。' } },
  { id: 'bluda', name: { zh: '布鲁达', en: 'Bluda', ja: 'ブルーダ' }, species: { zh: '翼形族', en: 'Wing-form clan', ja: '翼形族' }, element: 'water', combatSkill: { zh: '在水域移动与战斗中提供协作。', en: 'Provides cooperation during water traversal and combat.', ja: '水上移動と戦闘で協力する。' }, lifeSkills: ['watering'], facilities: ['fishery', 'gathering-hut'], battleTags: ['combat-support'], catchable: true, mountType: 'unknown', source: { name: 'Azur Promilia official Kibo page', url: 'https://azurpromilia.jp/kibo', checkedAt: '2026-09-10', version: 'official', sourceType: 'official', status: 'official' }, description: { zh: '官方介绍：外表独特、平衡感较差，可能在水面移动时翻转下沉。', en: 'Official profile: a uniquely shaped Kibo with poor balance that can flip and sink while moving across water.', ja: '公式紹介：ユニークな姿で、バランスが悪く水上移動中にひっくり返ることもあるキボ。' } },
  { id: 'vespervamp', name: { zh: '奈特弗尔', en: 'Vespervamp', ja: 'ナイトフォール' }, species: { zh: '精鬼族', en: 'Spirit-demon clan', ja: '精鬼族' }, element: 'dark', combatSkill: { zh: '通过 Kibo Strike 进行暗属性协作攻击。', en: 'Performs a Dark cooperative attack through Kibo Strike.', ja: 'キボストライクで闇属性の協力攻撃を行う。' }, lifeSkills: ['armorsmithing'], facilities: ['armor-workshop', 'hunting-ground'], battleTags: ['combat-support'], catchable: true, mountType: 'unknown', source: { name: 'Azur Promilia official Kibo page', url: 'https://azurpromilia.jp/kibo', checkedAt: '2026-09-10', version: 'official', sourceType: 'official', status: 'official' }, description: { zh: '官方介绍：容易害怕、性格内向，但闻到感兴趣的食物气味时会展现好战一面。', en: 'Official profile: a shy, easily frightened Kibo that reveals a fierce side when it smells appealing food.', ja: '公式紹介：内向的で怯えやすいが、興味を引く食べ物の匂いには好戦的な一面を見せるキボ。' } },
];

export const worldRegions = [
  { id: 'sprout-valley', name: { zh: '芽吹之谷', en: 'Sprout Valley', ja: '芽吹の谷' }, description: { zh: '绿意环绕、以巨树和山谷为特征的地区。', en: 'A green valley marked by a large tree and forests.', ja: '緑に包まれた渓谷と大きな樹が印象的な地域。' }, landmarks: { zh: ['雾隐森林', '星云菇', '山谷聚落'], en: ['Mist-hidden forest', 'Nebula mushroom', 'Valley settlements'], ja: ['霧隠れの森', 'ネビュラタケ', '谷の集落'] }, associations: { zh: ['自然生态', '奇波活动', '早期探索'], en: ['Natural ecology', 'Kibo activity', 'Early exploration'], ja: ['自然生態', 'キボの活動', '序盤探索'] }, status: 'official' as const },
  { id: 'charlulu-village', name: { zh: '查露露村', en: 'Charlulu Village', ja: 'シャルル村' }, description: { zh: '芽吹之谷西南的兽人聚落，也是特拉拉的故乡。', en: 'A beastfolk settlement southwest of Sprout Valley and Terara’s home.', ja: '芽吹の谷南西にある獣人族の村で、テララの故郷。' }, landmarks: { zh: ['狩猎与采集聚落', '群狼传说'], en: ['Hunting and gathering settlement', 'Wolf-pack legend'], ja: ['狩猟・採集の集落', '群狼の伝承'] }, associations: { zh: ['特拉拉', '兽人族', '狩猎'], en: ['Terara', 'Beastfolk', 'Hunting'], ja: ['テララ', '獣人族', '狩猟'] }, status: 'official' as const },
  { id: 'jinghua-cape', name: { zh: '镜花州', en: 'Jinghua Cape', ja: '鏡花州' }, description: { zh: '以东方建筑、水乡景观和天花祭闻名的地区。', en: 'A region known for East-Asian-inspired architecture, waterways, and the Tenka Festival.', ja: '東方風の建築、水郷、天花祭で知られる地域。' }, landmarks: { zh: ['天花祭', '朔之濑', '吉逸楼'], en: ['Tenka Festival', 'Saku no Se', 'Kichiitsu Tower'], ja: ['天花祭', '朔の瀬', '吉逸楼'] }, associations: { zh: ['寒悠悠', '花与节庆', '水乡'], en: ['Han Youyou', 'Flowers and festival', 'Water town'], ja: ['寒悠悠', '花と祭り', '水郷'] }, status: 'official' as const },
  { id: 'reave', name: { zh: '雷夫', en: 'Reave', ja: 'レーブ' }, description: { zh: '带有机械文明气息的未知工业城市，官方描述仍强调其尚待探索。', en: 'An unknown industrial city with a mechanical-civilization feel, still described by the official site as unexplored.', ja: '機械文明の気配を持つ未知の工業都市。公式サイトでも未探索と説明されています。' }, landmarks: { zh: ['工业城市', '机械文明'], en: ['Industrial city', 'Mechanical civilization'], ja: ['工業都市', '機械文明'] }, associations: { zh: ['后续区域观察', '地图与开放条件待确认'], en: ['Future-region watch', 'Map and access pending'], ja: ['今後の地域観測', 'マップ・解放条件は確認待ち'] }, status: 'watch' as const },
  { id: 'fris', name: { zh: '弗里斯', en: 'Fris', ja: 'フリス' }, description: { zh: '草原、贸易、圆环遗迹和热气球市集共同构成的城市地区。', en: 'A city region shaped by grasslands, trade, ring-like ruins, and a balloon market.', ja: '草原、交易、環状遺跡、気球市場で形作られる都市地域。' }, landmarks: { zh: ['丰收大厅拍卖场', '梅梅屋', '广场市集', '第三纪元圆环遗迹'], en: ['Harvest Hall auction house', 'Meimei House', 'Plaza market', 'Third-era ring ruins'], ja: ['ハーベストホール', 'メイメイハウス', '広場の市場', '第三紀元の環状遺跡'] }, associations: { zh: ['阿妮斯', '卡斯贝尔', '贸易与饮食'], en: ['Anais', 'Cathbelle', 'Trade and dining'], ja: ['アニス', 'キャスベル', '交易と食'] }, status: 'official' as const },
];

export function gameName(locale: SupportedLocale) {
  return { zh: '蓝色星原：旅谣', en: 'Azur Promilia', ja: 'アズールプロミリア' }[locale];
}

export function characterName(character: (typeof characters)[number], locale: SupportedLocale) {
  return character.name[locale];
}

export function weaponName(weapon: (typeof weapons)[number], locale: SupportedLocale) {
  return weapon.name[locale];
}
