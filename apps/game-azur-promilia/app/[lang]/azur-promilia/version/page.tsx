import { versionTimeline } from '@/lib/data';
import { readLiveUpdates } from '@/lib/live-updates';
import { asLocale, localize } from '@/lib/i18n';
import { metadata, url } from '@/lib/seo';
import { GameNav } from '@/components/game-nav';

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }) {
  const locale = asLocale((await params).lang);
  return metadata(locale, localize(locale, { zh: '蓝色星原：旅谣版本与上线时间', en: 'Azur Promilia Version and Launch Status', ja: 'アズールプロミリア バージョン・配信状況' }), localize(locale, { zh: '追踪蓝色星原：旅谣官方测试、平台、地区与上线公告。', en: 'Track official Azur Promilia test, platform, region, and launch announcements.', ja: '公式テスト、対応機種、地域、配信告知を追跡します。' }), 'version');
}

export default async function Version({ params }: { params: Promise<{ lang: string }> }) {
  const locale = asLocale((await params).lang);
  const liveUpdates = await readLiveUpdates('azur-promilia', locale);
  const title = localize(locale, { zh: '版本与上线状态', en: 'Version and launch status', ja: 'バージョン・配信状況' });
  const feedback = locale === 'zh'
    ? ['性能与切场：玩家集中提到掉帧、黑屏和加载切换问题；这些是测试反馈线索，不代表官方已承诺修复。', '养成与抽取：保底、常驻自选、资源产出和装备打造随机性是高频讨论；正式规则与福利仍待官方公测公告。', '操作与界面：转向手感、键位自定义、奇波分类与家园界面效率被多次提及；后续仅以补丁公告或正式客户端可复现结果更新。']
    : locale === 'ja'
      ? ['パフォーマンスと画面遷移：フレーム低下、ブラックスクリーン、ロードはテストのフィードバックであり、公式の修正約束ではありません。', '育成とガチャ：天井、恒常選択、資源産出、製作乱数は頻出話題ですが、正式版の規則は公式告知待ちです。', '操作とUI：旋回感、キー設定、キボ分類、拠点導線が繰り返し話題になっています。更新はパッチノートまたは正式版で再現できる結果のみ反映します。']
      : ['Performance and transitions: players frequently mentioned frame drops, black screens, and loading; these are test-feedback leads, not promised fixes.', 'Progression and pulls: pity, standard selection, resource income, and crafting RNG are recurring discussion points; release rules remain pending official notice.', 'Controls and UI: turning feel, key remapping, Kibo sorting, and homestead navigation were repeatedly discussed; updates require patch notes or reproducible release behavior.'];

  return <><GameNav locale={locale} current="version"/><main id="main-content" tabIndex={-1} className="content">
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@type': 'CollectionPage', name: title, url: url(locale, 'version') }) }} />
    <h1>{title}</h1>{liveUpdates.length > 0 && <section aria-label="实时官方动态">{liveUpdates.map((item) => <article className="card" key={item.slug}><h2>{item.title}</h2><p className="card__meta">{item.region} · {item.checkedAt}</p><p>{item.summary}</p><ul>{item.facts.map((fact, idx) => <li key={idx}>{fact.text}</li>)}</ul><p className="card__meta">{item.boundary}</p><p>{item.sources.map((src, idx) => <a key={src.url} href={src.url} rel="noreferrer" style={{ marginRight: '1rem' }}>官方来源 {idx + 1}</a>)}</p></article>)}</section>}<section className="card"><h2>{localize(locale, { zh: '10月14日：测试后优化计划', en: 'October 14: Post-test improvement plans', ja: '10月14日：テスト後の改善計画' })}</h2><p>{localize(locale, { zh: '官方项目组来信公布性能、界面、星结卡成本、奇波养成和家园等优化方向。这些是后续推进计划，不是正式服已经实装的规则；旧测试成本与掉落继续保留历史标记。', en: 'The official letter outlines performance, UI, catch-card costs, Kibo progression and Homestead improvements. These are plans, not implemented release rules; old test costs and drops remain historical.', ja: '公式書簡で性能、UI、カード費用、キボ育成、拠点の改善方針を公開。実装済み規則ではなく計画であり、旧テストの費用とドロップは履歴参考です。' })}</p><a href="https://www.taptap.cn/moment/859424390947801787" rel="noreferrer">{localize(locale, { zh: '官方项目组来信', en: 'Official developer letter', ja: '公式開発書簡' })}</a></section>
    <p className="lead">{localize(locale, { zh: '只记录可由官方来源核验的公告；未确认项目保持观察状态。', en: 'Only announcements verifiable through official sources are published; unconfirmed items remain under watch.', ja: '公式情報で確認できる告知のみ掲載し、未確認項目は監視状態にします。' })}</p>
    <p className="notice">{localize(locale, { zh: '全平台公测已于 2026 年 11 月 26 日开启（PC / iOS / Android / 鸿蒙 / PS5）。1.1 版本「吹向未来的风」预下载于 2027 年 1 月 3 日 10:00（UTC+8）开放，预计 2027 年 1 月 5 日 08:00–14:00（UTC+8）停机强制更新；维护补偿【秘虹晶】×300，更新后邮件可领【旅伴邀约·星辉】×1（常驻五星自选），五星角色「丁香」即将登场。', en: 'Public launch began Nov 26, 2026 (PC / iOS / Android / HarmonyOS / PS5). Version 1.1 pre-download opens Jan 3, 2027 at 10:00 (UTC+8) ahead of forced maintenance on Jan 5, 2027, 08:00–14:00 (UTC+8). Compensation: 300 currency plus one standard 5-star selector mail after update, with new 5-star Lilac arriving.', ja: '2026年11月26日に正式配信開始（PC / iOS / Android / HarmonyOS / PS5）。v1.1の事前ダウンロードは2027年1月3日10:00（UTC+8）、強制更新メンテは1月5日08:00–14:00（UTC+8）予定。補償300と恒常星5選択メール1通が配布予定。' })}</p>
    <section className="grid">{versionTimeline.map((entry) => <article className="card" key={entry.id}><div className="card__title">{entry.label[locale]}</div><div className="card__badge">{entry.status === 'confirmed' ? 'Confirmed' : localize(locale, { zh: '待官方确认', en: 'Awaiting official confirmation', ja: '公式確認待ち' })}</div><p className="card__meta">{entry.platform.join(', ') || localize(locale, { zh: '平台待确认', en: 'Platforms pending', ja: '対応機種確認待ち' })} · {entry.region.join(', ') || localize(locale, { zh: '地区待确认', en: 'Regions pending', ja: '地域確認待ち' })}</p><p>{entry.eligibility[locale]}</p><p className="card__meta">{entry.changeSummary[locale]}</p>{entry.source && <p className="source-line"><a href={entry.source.url} target="_blank" rel="noreferrer">{entry.source.name}</a> ({entry.source.checkedAt})</p>}</article>)}</section>
    <section><h2>{localize(locale, { zh: '测试反馈观察', en: 'Test feedback watch', ja: 'テストフィードバック観測' })}</h2><p className="lead">{localize(locale, { zh: '以下为公开社媒讨论的归纳，用于后续核验，不是官方修复清单或正式版承诺。', en: 'The following is a synthesis of public social discussion for later verification, not an official fix list or release promise.', ja: '以下は後続検証のための公開SNS議論の要約であり、公式の修正リストや正式版の約束ではありません。' })}</p><div className="grid">{feedback.map((item) => <article className="card" key={item}><p>{item}</p></article>)}</div></section>
  </main></>;
}
