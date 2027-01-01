import Link from 'next/link';
import { GameNav } from '@/components/game-nav';
import { ReviewedUpdate } from '@/components/reviewed-update';
import { currentGenshinUpdate } from '@/lib/current-update';
import { asLocale, text } from '@/lib/i18n';
import { breadcrumbJsonLd, genshinMetadata } from '@/lib/seo';

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }) {
  const locale = asLocale((await params).lang);
  const update = currentGenshinUpdate();
  return genshinMetadata(locale, 'version', locale === 'zh' ? update.title : text(locale, { zh: '', en: 'Genshin Impact Version Updates', ja: '原神 バージョン更新情報' }), locale === 'zh' ? update.summary : text(locale, { zh: '', en: 'Version references and a link to the latest verified Chinese-server bulletin. Check your local official notices for server-specific timing.', ja: 'バージョン資料と確認済み中国版告知へのリンク。地域ごとの日時は各公式告知で確認してください。' }));
}
export default async function Version({ params }: { params: Promise<{ lang: string }> }) {
  const locale = asLocale((await params).lang);
  const update = currentGenshinUpdate();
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
    {locale === 'zh' ? <><p className="lead">{update.summary}</p><ReviewedUpdate content={update.content} /></>
      : <section><p>{text(locale, { zh: '', en: 'A Chinese-server bulletin checked on November 25, 2026 is available in Chinese. Dates and banner lineups in that bulletin apply to its cited CN notices; use your regional official notices for other servers.', ja: '2026年11月25日確認の中国版告知を中国語で掲載しています。記載日時と祈願内容は中国版告知のものです。他地域では各公式告知を確認してください。' })}</p><Link href={update.href}>{text(locale, { zh: '', en: 'Read the Chinese-server bulletin', ja: '中国版の告知を読む' })}</Link></section>}
    <section><h2>{text(locale, { zh: '继续查阅', en: 'Related references', ja: '関連資料' })}</h2><div className="grid">{links.map(link => <Link className="card" href={`/${locale}/genshin/${link.href}`} key={link.href}>{link[locale]}</Link>)}</div></section>
  </main></>;
}
