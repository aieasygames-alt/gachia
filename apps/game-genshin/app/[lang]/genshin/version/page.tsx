import Link from 'next/link';
import { GameNav } from '@/components/game-nav';
import { ReviewedUpdate } from '@/components/reviewed-update';
import { currentGenshinUpdate } from '@/lib/current-update';
import { readLiveUpdates } from '@/lib/live-updates';
import { asLocale, text } from '@/lib/i18n';
import { breadcrumbJsonLd, genshinMetadata } from '@/lib/seo';

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }) {
  const locale = asLocale((await params).lang);
  const update = currentGenshinUpdate();
  return genshinMetadata(locale, 'version', locale === 'zh' ? update.title : text(locale, { zh: '', en: 'Genshin Impact Version 7.3 Updates', ja: '原神 バージョン7.3更新情報' }), locale === 'zh' ? update.summary : text(locale, { zh: '', en: 'Version 7.3 "The World She Loves" Phase I bulletin and official notice references checked January 2, 2027. Check your local official notices for server-specific timing.', ja: '2027年1月2日確認の原神7.3前半公式告知リンクとバージョン資料。地域ごとの日時は各公式告知で確認してください。' }));
}
export default async function Version({ params }: { params: Promise<{ lang: string }> }) {
  const locale = asLocale((await params).lang);
  const update = currentGenshinUpdate();
  const liveUpdates = await readLiveUpdates('genshin', locale);
  const title = text(locale, { zh: '原神版本与近期更新', en: 'Genshin Impact Version Updates', ja: '原神 バージョン更新情報' });
  const links = [
    { href: 'guides/banner-schedule-guide', zh: '当前祈愿与抽卡规划', en: 'Banner reference', ja: '祈願の資料' },
    { href: 'redeem-codes', zh: '兑换码状态', en: 'Code status', ja: '交換コードの状況' },
    { href: 'characters', zh: '角色图鉴', en: 'Characters', ja: 'キャラクター' },
    { href: 'items', zh: '材料图鉴', en: 'Materials', ja: '素材' },
    { href: 'guides', zh: '攻略列表', en: 'Guides', ja: '攻略一覧' },
  ];
  return <><GameNav locale={locale} current="version" /><main id="main-content" tabIndex={-1} className="content article">
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd(locale, 'version', title)) }} />
    <h1>{title}</h1>
    {liveUpdates.length > 0 && <section aria-label="实时官方动态">{liveUpdates.map((item) => <article className="card" key={item.slug}><h2>{item.title}</h2><p className="card__meta">{item.region} · {item.checkedAt}</p><p>{item.summary}</p><ul>{item.facts.map((fact, idx) => <li key={idx}>{fact.text}</li>)}</ul><p className="card__meta">{item.boundary}</p><div className="link-list">{item.sources.map((src, idx) => <a key={src.url} href={src.url} rel="noreferrer">官方来源 {idx + 1}</a>)}</div></article>)}</section>}
    {locale === 'zh' ? <><p className="lead">{update.summary}</p><ReviewedUpdate content={update.content} /></>
      : <section><p>{text(locale, { zh: '', en: 'Verified January 2, 2027 from HoYoverse official notices 168308 and 168312: Version 7.3 "The World She Loves" Phase I Event Wishes (Anastasya, Danica, Silverdawn, Torrents of Spring) run through 2027/01/05 17:59. Always confirm server countdowns in-game.', ja: '2027年1月2日にHoYoverse公式告知168308・168312を確認：原神7.3「彼女が愛する世界」前半祈願（アナスタシア、ダニカ、銀昼、春潮）は2027/01/05 17:59まで。ゲーム内でサーバー時刻を確認してください。' })}</p><Link href={update.href}>{text(locale, { zh: '', en: 'Read the Version 7.3 Phase I bulletin', ja: '7.3前半の告知まとめを読む' })}</Link></section>}
    <section><h2>{text(locale, { zh: '继续查阅', en: 'Related references', ja: '関連資料' })}</h2><div className="grid">{links.map(link => <Link className="card" href={`/${locale}/genshin/${link.href}`} key={link.href}>{link[locale]}</Link>)}</div></section>
  </main></>;
}
