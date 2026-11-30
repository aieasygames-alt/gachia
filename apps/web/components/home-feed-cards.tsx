import { publicGame, type SupportedLocale } from '@gachia/core';
import type { HomeEntry } from '@gachia/core/home-feed';
import { Link } from '@/lib/i18n/navigation';

export function HomeFeedCards({ entries, locale, title, empty }: {
  entries: Array<HomeEntry & { reason?: string }>; locale: SupportedLocale; title: string; empty?: boolean;
}) {
  if (!entries.length && !empty) return null;
  const copy = {
    zh: { checked: '来源核验', published: '发布', revised: '实质更新', empty: '当前语言暂无可展示的正式摘要。', starts: '开始', deadline: '截止', scheduled: '预告', reference: '资料参考' },
    en: { checked: 'Source checked', published: 'Published', revised: 'Updated', empty: 'No published summaries are available in this language.', starts: 'Starts', deadline: 'Ends', scheduled: 'Scheduled', reference: 'Reference' },
    ja: { checked: '出典確認', published: '公開', revised: '更新', empty: 'この言語の公開済み要約はありません。', starts: '開始', deadline: '終了', scheduled: '予定', reference: '参考資料' },
  }[locale];
  return <section className="mb-8 rounded-lg border border-game-border bg-game-surface p-5 md:p-6" data-home-feed>
    <h2 className="mb-4 text-xl font-bold text-game-text">{title}</h2>
    {!entries.length && <p className="text-sm text-game-text-muted">{copy.empty}</p>}
    <div className="grid gap-3 md:grid-cols-2">
      {entries.map(entry => {
        const game = publicGame(entry.gameId)!;
        const date = entry.substantivelyUpdatedAt ?? entry.publishedAt ?? entry.verifiedAt;
        const dateLabel = entry.substantivelyUpdatedAt ? copy.revised : entry.publishedAt ? copy.published : copy.checked;
        return <article key={`${entry.locale}:${entry.contentId}`} className="rounded-lg border border-game-border bg-game-surface-alt p-4" data-content-id={entry.contentId} data-content-revision={entry.contentRevision}>
          <div className="mb-2 flex flex-wrap gap-2 text-xs text-game-text-muted">
            <span className="font-semibold" style={{ color: game.primary }}>{game.name[locale]}</span>
            <span>{entry.region}</span>
            {entry.status !== 'current' && <span>{entry.status === 'scheduled' ? copy.scheduled : copy.reference}</span>}
          </div>
          <Link href={entry.canonicalPath.replace(/^\/(zh|en|ja)/, '') as '/'} className="font-semibold text-game-text hover:text-game-primary">{entry.title}</Link>
          <p className="mt-2 line-clamp-3 text-sm leading-6 text-game-text-muted">{entry.summary}</p>
          {entry.reason && <p className="mt-2 text-sm text-game-primary">{entry.reason}</p>}
          <p className="mt-3 text-xs text-game-text-muted">{dateLabel} <time dateTime={date}>{date.slice(0, 10)}</time>
            {entry.startsAt && <> · {copy.starts} <time dateTime={entry.startsAt}>{entry.startsAt}</time> {entry.serverTimeZone}</>}
            {entry.endsAt && <> · {copy.deadline} <time dateTime={entry.endsAt}>{entry.endsAt}</time> {entry.serverTimeZone}</>}
          </p>
        </article>;
      })}
    </div>
  </section>;
}
