import { independentGameHubs } from '@/lib/independent-game-hubs';

// Plain anchors cross the Worker boundary with a full navigation instead of a Main RSC request.
export function IndependentGameCards({ locale, compact = false, directory = false }: {
  locale: string; compact?: boolean; directory?: boolean;
}) {
  return independentGameHubs(locale).map(hub => {
    const href = `/${hub.locale}/${hub.id}`;
    if (compact) return <a key={hub.id} href={href} data-independent-game={hub.id} className="group overflow-hidden rounded-lg border bg-game-bg/50 transition-colors hover:bg-game-surface-alt" style={{ borderColor: `${hub.primary}66` }}>
      <div className="relative aspect-[16/9]"><img src={hub.image} width={1600} height={900} alt="星布谷地星海场景" className="h-full w-full object-cover transition-transform group-hover:scale-105" fetchPriority="high" /></div>
      <div className="flex items-center justify-between gap-2 p-3"><span className="text-sm font-bold text-game-text">{hub.name}</span><span className="rounded-full bg-game-surface px-2 py-0.5 text-[10px] font-semibold text-game-text-muted">公测资讯</span></div>
    </a>;
    if (directory) return <a key={hub.id} href={href} data-independent-game={hub.id} className="flex items-center gap-4 rounded-lg border border-game-border bg-game-surface p-5 transition-colors hover:border-game-primary">
      <img src={hub.image} alt="" width={80} height={45} className="h-12 w-20 rounded object-cover" loading="lazy" /><h2 className="font-bold text-game-text">{hub.name}</h2>
    </a>;
    return <article key={hub.id} data-independent-game={hub.id} className="group grid overflow-hidden rounded-lg border bg-game-surface transition-colors hover:border-game-primary sm:grid-cols-[150px_minmax(0,1fr)]" style={{ borderColor: `${hub.primary}40` }}>
      <a href={href} className="block"><div className="relative h-36 w-full overflow-hidden sm:h-full"><img src={hub.image} alt="星布谷地 游戏封面" width={1600} height={900} className="h-full w-full object-cover transition-transform group-hover:scale-105" loading="lazy" /></div></a>
      <div className="min-w-0 p-4"><div className="mb-3 flex items-start justify-between gap-3"><div><h2 className="text-lg font-black" style={{ color: hub.primary }}>{hub.name}</h2><p className="mt-1 text-xs text-game-text-muted">{hub.description}</p></div><a href={href} className="shrink-0 rounded-md border border-game-border px-2.5 py-1 text-xs text-game-text-muted hover:text-game-primary">进入游戏 →</a></div>
        <div className="grid grid-cols-2 gap-2">{hub.links.map(link => <a key={link.href} href={link.href} className="rounded-md bg-game-surface-alt px-2.5 py-2 text-center text-xs font-semibold text-game-text-muted hover:text-game-primary">{link.label}</a>)}</div>
      </div>
    </article>;
  });
}
