import type { SupportedLocale } from '@gachia/core';

const sources = [
  ['CN 9.0', 'https://bh3.mihoyo.com/news/694/165337'],
  ['CN 9.1', 'https://bh3.mihoyo.com/news/694/166469'],
  ['CN 9.1 BP', 'https://bh3.mihoyo.com/news/694/166332'],
  ['Global 9.0', 'https://honkaiimpact3.hoyoverse.com/global/en-us/news/165770'],
  ['Global 9.1', 'https://honkaiimpact3.hoyoverse.com/global/en-us/news/166943'],
] as const;

export function Hi3EntrySources({ locale }: { locale: SupportedLocale }) {
  return (
    <aside className="my-6 rounded-lg border border-game-border bg-game-surface p-4 text-sm text-game-text-muted">
      <p>{locale === 'zh' ? '官方来源 · 2026年11月29日核验。国服与 Global 版本进度不同；9.0 是收录版本，9.1 是本次技能及获取条件的更新依据。' : locale === 'ja' ? '公式出典・2026年11月29日確認。中国版とGlobalの進行は異なります。9.0は初出、9.1は今回の能力・入手条件の出典です。日本語公式名称は未確認です。' : 'Official sources checked November 29, 2026. CN and Global have separate schedules; v9.0 is the introduction version and v9.1 supports the ability and acquisition updates.'}</p>
      <div className="mt-2 flex flex-wrap gap-4">{sources.map(([label, href]) => <a key={href} href={href} target="_blank" rel="noopener noreferrer" className="text-game-primary hover:underline">{label}</a>)}</div>
    </aside>
  );
}
