import type { SupportedLocale } from '@gachia/core';
import snapshot from '@gachia/data/cms/roco-events.snapshot.json';
import { parseRocoEventPublication, getRocoGlobalEventStatus, formatRocoGlobalTime } from '@gachia/data/cms/roco-events';
import { Link } from '@/lib/i18n/navigation';

export const ROCO_EVENT_COPY = {
  zh: { title: '国际服测试日历与历史档案', description: '按官方开测和结束公告整理国际服测试档案，保留准确时间、账号条件与奖励边界。当前没有新增已确认的开放测试或正式发售日期。', clock: '时间按北京时间（UTC+8）显示，原始UTC时间见日期提示。', snapshot: '资料核对日', notice: 'Quack Quack Test已结束，不能再加入或补做任务。下方档案依据官方开始和结束公告整理。后续测试与正式发售等待新公告。', live: '进行中', upcoming: '即将开始', ended: '已结束', empty: '截至资料核对日，本档案没有该状态的已确认测试。这不表示未来不会开放，也不覆盖全部活动或兑换码。', access: '参加与平台', rewards: '历史奖励条件', progress: '进度与后续', start: '开始', end: '结束', sources: '官方来源', invalid: '测试档案暂不可用，请查看官方公告。', related: '继续阅读', links: ['测试资格与后续通知', '预约名片与测试奖励', '平台与下载状态'] },
  en: { title: 'Global Test Calendar and Archive', description: 'A sourced archive of global tests with exact start/closure times, access conditions and reward scope. No newly confirmed open test or release date is included.', clock: 'Times are displayed in UTC. Original UTC instants are retained on each date.', snapshot: 'Sources checked', notice: 'The Quack Quack Test is closed; entry and unfinished tasks are no longer available. This archive is based on official start and conclusion notices. Future tests and release timing await announcements.', live: 'Live', upcoming: 'Upcoming', ended: 'Ended', empty: 'No confirmed test in this status is included as of the source-check date. This does not rule out future tests or cover every event or code.', access: 'Access and platforms', rewards: 'Historical reward conditions', progress: 'Progress and next steps', start: 'Start', end: 'End', sources: 'Official sources', invalid: 'The test archive is unavailable. Please consult official announcements.', related: 'Read next', links: ['Test access and future notices', 'Namecard and test rewards', 'Platforms and download status'] },
  ja: { title: '国際版テスト日程と過去の記録', description: '公式開始・終了告知に基づくテスト記録です。正確な時刻、参加条件、特典の範囲を区別し、新たな参加可能テストや正式配信日は未掲載です。', clock: '日本時間（UTC+9）で表示し、元のUTC時刻も日付情報に保持します。', snapshot: '出典確認日', notice: 'クワックテストは終了し、今から参加や未完了課題の達成はできません。以下は公式開始・終了告知に基づく記録です。次回テストと正式配信日は続報待ちです。', live: '開催中', upcoming: '近日開始', ended: '終了', empty: '出典確認日時点で、この状態の確認済みテストは掲載していません。将来の開催を否定せず、全イベントやコードを網羅するものでもありません。', access: '参加条件と機種', rewards: '過去テストの特典条件', progress: '進行と今後', start: '開始', end: '終了', sources: '公式出典', invalid: 'テスト記録を表示できません。公式告知をご確認ください。', related: '関連ガイド', links: ['参加資格と今後の案内', '事前登録名刺とテスト特典', '機種とダウンロード状況'] },
};

export function RocoGlobalEvents({ locale }: { locale: SupportedLocale }) {
  const copy = ROCO_EVENT_COPY[locale];
  const publication = parseRocoEventPublication(snapshot);
  if (!publication) return <div data-roco-event-unavailable><h1 className="text-2xl font-bold text-game-text">{copy.title}</h1><p className="mt-4 text-game-text-muted">{copy.invalid} <a className="text-game-primary underline" href={locale === 'ja' ? 'https://rocokingdom.com/ja/' : 'https://rocokingdom.com/'}>{copy.sources}</a></p></div>;
  const now = new Date(publication.checkedAt + 'T00:00:00Z');
  const events = publication.records.map(record => ({ ...record.structuredValue, status: getRocoGlobalEventStatus(record.structuredValue, now) }));
  const statuses = ['live', 'upcoming', 'ended'] as const;
  return <div data-roco-event-archive>
    <h1 className="mb-2 text-2xl font-bold text-game-text">{copy.title}</h1>
    <p className="mb-3 max-w-3xl text-sm leading-relaxed text-game-text-muted">{copy.description}</p>
    <p className="mb-6 text-xs text-game-text-muted">{copy.snapshot}: <time dateTime={publication.checkedAt}>{publication.checkedAt}</time> · {copy.clock}</p>
    <aside data-roco-schedule-review className="mb-6 rounded-md border border-game-border bg-game-surface p-4 text-sm leading-relaxed text-game-text-muted">{copy.notice}</aside>
    <nav aria-label={copy.title} className="mb-8 grid gap-3 sm:grid-cols-3">{statuses.map(status => <a key={status} href={`#${status}`} className="rounded-md border border-game-border bg-game-surface p-4"><span className="text-xs text-game-text-muted">{copy[status]}</span><span className="mt-1 block text-2xl font-bold text-game-primary">{events.filter(e => e.status === status).length}</span></a>)}</nav>
    {statuses.map(status => <section key={status} id={status} className="mb-8"><h2 className="mb-4 text-lg font-semibold text-game-text">{copy[status]}</h2>{events.filter(e => e.status === status).length === 0
      ? <p className="rounded-md border border-dashed border-game-border p-6 text-sm text-game-text-muted">{copy.empty}</p>
      : events.filter(e => e.status === status).map(event => <article key={event.id} data-event-id={event.id} className="rounded-md border border-game-border bg-game-surface p-5">
        <h3 className="mb-3 text-base font-semibold text-game-text">{event.title[locale]}</h3>
        <p className="mb-4 text-sm text-game-text-muted">{copy.start}: <time dateTime={event.startAt} title={event.startAt}>{formatRocoGlobalTime(event.startAt, locale)}</time><br />{copy.end}: <time dateTime={event.endAt} title={event.endAt}>{formatRocoGlobalTime(event.endAt, locale)}</time></p>
        <dl className="space-y-4 text-sm leading-relaxed">{(['access', 'rewards', 'progress'] as const).map(key => <div key={key}><dt className="mb-1 font-medium text-game-text">{copy[key]}</dt><dd className="text-game-text-muted">{event[key][locale]}</dd></div>)}
          <div><dt className="mb-1 font-medium text-game-text">{copy.sources}</dt><dd className="flex flex-wrap gap-4">{event.sources.map(source => <a key={source.url} className="text-game-primary underline" href={locale === 'ja' ? source.urlJa : source.url} target="_blank" rel="noopener noreferrer">{source.label[locale]}</a>)}</dd></div>
        </dl>
      </article>)}</section>)}
    <section className="rounded-md border border-game-border bg-game-surface p-4"><h2 className="mb-3 font-semibold text-game-text">{copy.related}</h2><div className="flex flex-wrap gap-4">{['cbt-registration-guide', 'pre-registration-rewards-faq', 'platforms-and-download-guide'].map((slug, i) => <Link key={slug} href={`/roco/guides/${slug}`} className="text-sm text-game-primary underline">{copy.links[i]}</Link>)}</div></section>
  </div>;
}
