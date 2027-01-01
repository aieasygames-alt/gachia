type PlannerStorage = Pick<Storage, 'getItem' | 'removeItem'>;

export const ZZZ_PULL_PLAN_INITIAL = {
  polychromes: 0,
  encryptedTapes: 0,
  pity: 0,
  guaranteed: false,
  wantEngine: false,
  targetId: '',
};

function read(storage: PlannerStorage, key: string): unknown {
  try { return JSON.parse(storage.getItem(key) ?? 'null'); } catch { return null; }
}

// This key contained every missing member of unreviewed legacy teams. It never
// represented a user's chosen target, so it must not be migrated into one.
export function retireZzzLegacyGaps(storage: PlannerStorage) {
  try { storage.removeItem('gachia-zzz-roster-gaps'); } catch { /* Never consumed even if removal is blocked. */ }
}

export function readZzzAgentIds(storage: PlannerStorage, key: string, validIds: ReadonlySet<string>): string[] {
  const value = read(storage, key);
  return Array.isArray(value)
    ? [...new Set(value.filter((id): id is string => typeof id === 'string' && validIds.has(id)))]
    : [];
}

export function loadZzzPlanner(storage: PlannerStorage, validIds: ReadonlySet<string>) {
  retireZzzLegacyGaps(storage);
  const saved = read(storage, 'gachia-zzz-pull-plan');
  const value = saved && typeof saved === 'object' && !Array.isArray(saved)
    ? saved as Record<string, unknown>
    : {};
  const number = (key: string, max = Number.MAX_SAFE_INTEGER) => {
    const n = value[key];
    return typeof n === 'number' && Number.isFinite(n) ? Math.min(max, Math.max(0, Math.floor(n))) : 0;
  };
  return {
    plan: {
      polychromes: number('polychromes'),
      encryptedTapes: number('encryptedTapes'),
      pity: number('pity', 89),
      guaranteed: value.guaranteed === true,
      wantEngine: value.wantEngine === true,
      // The old planner only saved targetId after a user selected a target.
      targetId: typeof value.targetId === 'string' && validIds.has(value.targetId) ? value.targetId : '',
    },
    owned: readZzzAgentIds(storage, 'gachia-zzz-owned-agents', validIds),
    progressionQueue: readZzzAgentIds(storage, 'gachia-zzz-progression-queue', validIds),
  };
}
