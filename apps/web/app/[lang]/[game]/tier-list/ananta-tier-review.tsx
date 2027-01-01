import type { SupportedLocale } from '@gachia/core';
import { tierLists } from '@gachia/data/games/ananta/tier-lists';
import { Link } from '@/lib/i18n/navigation';

const COPY = {
  zh: {
    title: '无限大节奏榜：角色评级待验证',
    description: '无限大节奏榜核验状态：旧SS/S/A/B评级与职业定位已撤下。说明当前官方资料、角色比较需要的证据及培养判断入口。',
    intro: '核验日：2026年11月30日。当前公开资料不足以支持可复现的角色强度排名，本页暂不提供必练名单或SS/S/A/B分级。',
    statusTitle: '当前评级状态',
    status: '条旧榜记录已标为待验证。保留记录不代表这些条目都是当前确认的可用角色；列表数量也不是官方角色总数。旧输出、辅助、增益等定位同样不能作为培养依据。',
    evidenceTitle: '官方介绍能确认什么',
    evidence: '官网和Steam介绍不同角色、组建自己的团队以及都市开放世界玩法。人物展示和剧情介绍不能单独证明战斗职业、数值强度、获取条件或完整可用名单。旧榜与现有图鉴仍有身份和内容待核对，不能直接互相作为排名证据。',
    sources: ['中文官网人物展示', '全球官网', 'Steam官方商店'],
    requirementsTitle: '恢复评级前需要哪些依据',
    requirements: [
      ['版本与场景', '明确测试版本、可用角色和评价内容，分别说明不同目标；不预设已有终局或竞技模式。'],
      ['技能与队伍条件', '确认技能效果、触发条件、团队规则及比较对象，不从演示画面推导完整机制。'],
      ['投入与操作条件', '记录实际等级、装备、资源成本、操作方法和限制，在可比条件下测试。'],
      ['结果与样本', '保留可复现的过程、结果、样本量和限制；不能用单段演示或一次结果证明普遍强度。'],
    ],
    planningTitle: '现在如何准备培养决定',
    planning: '先关注实际可用条件和自己的目标。规则明确后再比较收益与成本，不按旧SS名单囤材料、付费或承诺某角色能通关全部内容。角色图鉴、武器和材料页仍在逐项核验，相关旧数字不作为本页依据。',
    links: ['角色展示与排名证据', '培养优先级判断', '角色养成前瞻', '配队信息核对'],
    faqTitle: '常见问题',
    faq: [
      ['谁是目前最强或必练角色？', '本轮资料没有建立同版本、同条件的技能、成本与实测比较，因此不指定最强或必练角色。官方人物展示不等于强度排名。'],
      ['待验证是否等于低强度或以后不会有评级？', '待验证表示当前证据不足，不表示角色弱，也不保证未来排名。取得明确规则和可复现比较后，再判断是否适合发布评级。'],
      ['现在能玩并验证排名吗？', '官网宣布2027年1月15日全球上线，Steam目前可加入愿望单、尚未开放游玩。商店日期栏与正文差异请看上线日期FAQ；本页没有客户端强度测试。'],
    ],
    dateLink: '上线日期FAQ',
  },
  en: {
    title: 'Ananta Tier List: Character Ratings Await Verification',
    description: 'Ananta tier-list review status: unsupported SS/S/A/B ratings and roles withdrawn. See official evidence, comparison requirements and investment-planning guides.',
    intro: 'Checked November 30, 2026. Current public sources do not establish reproducible character comparisons. This page supplies no mandatory picks or SS/S/A/B rankings.',
    statusTitle: 'Current rating status',
    status: 'legacy entries are marked unrated. Retaining records does not confirm that every entry is a currently usable character; the count is not an official roster size. Old damage, support and buffer labels are not investment evidence either.',
    evidenceTitle: 'What official introductions establish',
    evidence: 'The official sites and Steam introduce different characters, building a team and urban open-world gameplay. Showcases and story descriptions alone do not establish combat roles, numerical strength, acquisition conditions or a complete playable roster. Identities and content in the old list and current profiles still need review; they cannot validate each other as ranking evidence.',
    sources: ['Chinese official character showcase', 'Global official site', 'Official Steam store'],
    requirementsTitle: 'Evidence needed before publishing ratings',
    requirements: [
      ['Version and activity', 'Identify the tested version, available characters and evaluated content. Separate goals without assuming endgame or competitive modes exist.'],
      ['Skills and team conditions', 'Confirm effects, triggers, team rules and comparison targets. Demonstrations do not supply complete mechanics.'],
      ['Investment and execution', 'Record actual levels, equipment, resource costs, inputs and limitations, then compare equivalent conditions.'],
      ['Results and samples', 'Keep reproducible procedures, results, sample sizes and limitations. One demonstration or result does not establish universal strength.'],
    ],
    planningTitle: 'Preparing an investment decision',
    planning: 'Start with actual availability and personal goals. Compare effects and costs once rules are clear, rather than stockpiling or paying from the old SS list or assuming one character clears everything. Character, weapon and material profiles are still under individual review; their old figures do not support this page.',
    links: ['Showcases and ranking evidence', 'Investment-priority methods', 'Character progression preview', 'Team-rule checks'],
    faqTitle: 'Frequently asked questions',
    faq: [
      ['Who is the strongest or mandatory character?', 'The checked sources do not establish same-version, equivalent-condition comparisons of skills, costs and measured results. No strongest or mandatory character is named. Official showcases are not strength rankings.'],
      ['Does unrated mean weak or that ratings will never be published?', 'Unrated means current evidence is insufficient. It does not mean weak or promise a future ranking. Clear rules and reproducible comparisons are needed before deciding whether ratings are appropriate.'],
      ['Can I play now and verify the rankings?', 'The official sites announce January 15, 2027. Steam offers wishlisting and is not yet playable. See the release-date FAQ for the store date-field/description difference. This page contains no client strength tests.'],
    ],
    dateLink: 'Release-date FAQ',
  },
  ja: {
    title: 'Ananta Tierリスト：キャラクター評価は検証待ち',
    description: 'AnantaのTier情報を確認。根拠が十分でないSS/S/A/B評価と役割を取り下げ、公式情報、比較に必要な条件、育成判断の参考ページを案内します。',
    intro: '確認日：2026年11月30日。現在の公開資料では再現可能なキャラクター比較を確立できないため、必須キャラクターやSS/S/A/B評価を掲載していません。',
    statusTitle: '現在の評価状況',
    status: '件の旧データを評価未確定に変更しました。記録の保持は各キャラクターが現在使用可能であることを意味せず、この件数も公式の総キャラクター数ではありません。旧来のアタッカー、支援、バフなどの役割も育成の根拠にはできません。',
    evidenceTitle: '公式紹介から確認できること',
    evidence: '公式サイトとSteamでは複数のキャラクター、チームの結成、都市型オープンワールドの方向性が紹介されています。人物や物語の紹介だけでは戦闘役割、数値性能、入手条件、全使用可能キャラクターを確定できません。旧リストと図鑑には人物の対応や内容の確認が残っており、互いを評価の根拠にはできません。',
    sources: ['中国公式サイトの人物紹介', 'グローバル公式サイト', 'Steam公式ストア'],
    requirementsTitle: '評価の掲載前に必要な根拠',
    requirements: [
      ['バージョンと対象', '検証バージョン、使用可能なキャラクター、評価対象を明記します。終盤や対戦モードの存在を前提にしません。'],
      ['スキルと編成条件', '効果、発動条件、チームのルール、比較対象を確認します。紹介映像だけで全仕様を補いません。'],
      ['育成と操作条件', '実際のレベル、装備、資源コスト、操作、制限を記録し、比較可能な条件をそろえます。'],
      ['結果とサンプル', '再現手順、結果、サンプル数、制約を残します。一つの映像や結果で普遍的な強さを断定しません。'],
    ],
    planningTitle: '育成の判断に向けた準備',
    planning: '実際の使用条件と自分の目標から確認し、仕様が明らかになってから効果とコストを比較してください。旧SSリストだけで素材の備蓄や課金を決めたり、一人で全コンテンツを攻略できると考えたりしないでください。キャラクター、武器、素材の図鑑は個別確認中で、旧数値を本ページの根拠にはしません。',
    links: ['人物紹介と評価の根拠', '育成優先度の判断', 'キャラクター育成の確認', 'チームのルール確認'],
    faqTitle: 'よくある質問',
    faq: [
      ['最強、または必須のキャラクターは誰ですか？', '同じバージョンと比較条件でのスキル、コスト、実測結果は確立できていません。最強や必須のキャラクターは指定しません。公式の人物紹介は強さの順位ではありません。'],
      ['評価未確定は弱い、または今後も評価しないという意味ですか？', '現在の根拠が不十分という意味です。弱さを示すものでも将来の順位を約束するものでもありません。明確な仕様と再現可能な比較を得てから評価掲載の適否を判断します。'],
      ['今プレイして順位を検証できますか？', '公式サイトは2027年1月15日のグローバルリリースを告知しています。Steamはウィッシュリスト登録が可能ですが、まだプレイできません。日付欄と本文の違いはリリース日FAQを参照してください。本ページにクライアントでの性能検証はありません。'],
    ],
    dateLink: 'リリース日FAQ',
  },
};

export function anantaTierMetadata(locale: SupportedLocale) {
  const { title, description } = COPY[locale];
  return { title, description };
}

export function AnantaTierReviewPage({ locale }: { locale: SupportedLocale }) {
  const copy = COPY[locale];
  const entries = tierLists.find(list => list.locale === locale)?.entries ?? [];
  const unrated = entries.filter(entry => entry.tier === 'unrated' && entry.role === 'unconfirmed').length;
  const guideSlugs = ['esper-tier-list-guide', 'esper-tier-advanced-guide', 'esper-progression-guide', 'team-building-guide'];
  return <article className="space-y-6">
    <header>
      <h1 className="mb-3 text-2xl font-bold text-game-primary">{copy.title}</h1>
      <p className="leading-relaxed text-game-text-muted">{copy.intro}</p>
    </header>
    <section className="rounded-md border border-game-border bg-game-surface p-4">
      <h2 className="mb-2 text-lg font-semibold">{copy.statusTitle}</h2>
      <p className="leading-relaxed text-game-text-muted">{unrated} {copy.status}</p>
    </section>
    <section>
      <h2 className="mb-2 text-lg font-semibold">{copy.evidenceTitle}</h2>
      <p className="leading-relaxed text-game-text-muted">{copy.evidence}</p>
      <ul className="mt-3 flex flex-wrap gap-4">
        {['https://ananta.163.com/index.html', 'https://www.anantagame.com/', 'https://store.steampowered.com/app/4814120/ANANTA/'].map((href, i) => <li key={href}><a href={href} target="_blank" rel="noopener noreferrer" className="text-game-primary underline">{copy.sources[i]}</a></li>)}
      </ul>
    </section>
    <section>
      <h2 className="mb-3 text-lg font-semibold">{copy.requirementsTitle}</h2>
      <dl className="grid gap-3 md:grid-cols-2">{copy.requirements.map(([title, detail]) => <div key={title} className="rounded-md border border-game-border p-4"><dt className="mb-2 font-semibold">{title}</dt><dd className="text-sm leading-relaxed text-game-text-muted">{detail}</dd></div>)}</dl>
    </section>
    <section>
      <h2 className="mb-2 text-lg font-semibold">{copy.planningTitle}</h2>
      <p className="leading-relaxed text-game-text-muted">{copy.planning}</p>
      <ul className="mt-3 grid gap-3 sm:grid-cols-2">{guideSlugs.map((slug, i) => <li key={slug}><Link href={`/ananta/guides/${slug}` as '/'} className="text-game-primary underline">{copy.links[i]}</Link></li>)}</ul>
    </section>
    <section>
      <h2 className="mb-3 text-lg font-semibold">{copy.faqTitle}</h2>
      <div className="space-y-3">{copy.faq.map(([question, answer]) => <details key={question} className="rounded-md border border-game-border bg-game-surface p-4"><summary className="cursor-pointer font-semibold">{question}</summary><p className="mt-3 leading-relaxed text-game-text-muted">{answer}</p></details>)}</div>
      <Link href={'/ananta/guides/release-date-beta-pc-faq' as '/'} className="mt-3 inline-block text-game-primary underline">{copy.dateLink}</Link>
    </section>
  </article>;
}
