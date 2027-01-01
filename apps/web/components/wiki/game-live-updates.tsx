import type { SupportedLocale } from '@gachia/core';
import type { LiveCodeStatus, LiveUpdate, LiveUpdateKind } from '@gachia/data/cms/live-updates';

const KIND_LABELS: Record<LiveUpdateKind, Record<SupportedLocale, string>> = {
  version: { zh: '版本更新', en: 'Version', ja: 'バージョン' },
  banner: { zh: '卡池日程', en: 'Banner', ja: 'ガチャ' },
  event: { zh: '活动公告', en: 'Event', ja: 'イベント' },
  'redeem-code': { zh: '兑换码', en: 'Redeem Code', ja: '交換コード' },
};

const CODE_STATUS_LABELS: Record<LiveCodeStatus, Record<SupportedLocale, string>> = {
  active: { zh: '当前有效', en: 'Active', ja: '有効' },
  expired: { zh: '已过期', en: 'Expired', ja: '期限切れ' },
  unverified: { zh: '待复核', en: 'Unverified', ja: '要確認' },
};

export function GameLiveUpdates({
  updates,
  locale,
}: {
  updates: LiveUpdate[];
  locale: SupportedLocale;
}) {
  if (!updates.length) return null;

  const copy = {
    zh: {
      title: '最新动态更新（CMS 直推）',
      checked: '来源核验',
      boundary: '适用范围与待核验项',
      source: '官方来源',
      code: '兑换码',
      rewards: '奖励',
      expires: '截止',
      window: '时间窗口',
    },
    en: {
      title: 'Live updates (CMS published)',
      checked: 'Source checked',
      boundary: 'Scope and pending checks',
      source: 'Official source',
      code: 'Code',
      rewards: 'Rewards',
      expires: 'Expires',
      window: 'Window',
    },
    ja: {
      title: '最新ライブ更新（CMS配信）',
      checked: '出典確認',
      boundary: '対象範囲と未確認事項',
      source: '公式出典',
      code: 'コード',
      rewards: '報酬',
      expires: '期限',
      window: '期間',
    },
  }[locale];

  return (
    <section className="my-8 space-y-4" aria-labelledby="game-live-updates-title">
      <h2 id="game-live-updates-title" className="text-xl font-semibold text-game-text">
        {copy.title}
      </h2>
      {updates.map((update) => (
        <article
          id={update.slug}
          key={update.slug}
          className="scroll-mt-20 rounded-xl border border-game-border bg-game-surface p-5"
        >
          <div className="flex flex-wrap items-center gap-2 text-xs text-game-text-muted">
            <span className="rounded-full bg-game-primary/10 px-2.5 py-0.5 font-medium text-game-primary">
              {KIND_LABELS[update.kind][locale]}
            </span>
            <span>
              {update.region} · {copy.checked}{' '}
              <time dateTime={update.checkedAt}>{update.checkedAt}</time>
            </span>
          </div>
          <h3 className="mt-2 text-lg font-semibold text-game-text">{update.title}</h3>
          <p className="mt-2 text-sm leading-6 text-game-text-muted">{update.summary}</p>

          {update.window && (update.window.startsAt || update.window.endsAt || update.window.timezoneNote) && (
            <p className="mt-3 text-xs text-game-text-muted">
              <span className="font-semibold text-game-text">{copy.window}：</span>
              {[update.window.startsAt, update.window.endsAt].filter(Boolean).join(' → ')}
              {update.window.timezoneNote ? `（${update.window.timezoneNote}）` : ''}
            </p>
          )}

          {update.codeData && (
            <div className="mt-3 flex flex-wrap items-center gap-3 rounded-lg border border-game-border bg-game-bg/60 px-3 py-2 text-sm">
              <span className="text-game-text-muted">{copy.code}：</span>
              <code className="font-mono font-semibold text-game-primary">{update.codeData.code}</code>
              <span className="rounded-full border border-game-border px-2 py-0.5 text-xs text-game-text-muted">
                {CODE_STATUS_LABELS[update.codeData.status][locale]}
              </span>
              <span className="text-game-text-muted">
                {copy.rewards}：{update.codeData.rewards}
              </span>
              {update.codeData.expiresAt && (
                <span className="text-xs text-game-text-muted">
                  {copy.expires}：{update.codeData.expiresAt}
                </span>
              )}
            </div>
          )}

          <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-6 text-game-text-muted">
            {update.facts.map((fact, index) => (
              <li key={index}>{fact.text}</li>
            ))}
          </ul>
          <p className="mt-4 border-l-2 border-game-primary pl-3 text-sm leading-6 text-game-text-muted">
            {copy.boundary}：{update.boundary}
          </p>
          <div className="mt-4 flex flex-wrap gap-4">
            {update.sources.map((source, index) => (
              <a
                key={source.url}
                href={source.url}
                rel="noreferrer"
                className="text-sm text-game-primary underline"
              >
                {copy.source} {index + 1}
              </a>
            ))}
          </div>
        </article>
      ))}
    </section>
  );
}
