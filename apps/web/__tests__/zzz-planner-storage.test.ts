import { describe, expect, it, vi } from 'vitest';
import { loadZzzPlanner, retireZzzLegacyGaps, readZzzAgentIds, ZZZ_PULL_PLAN_INITIAL } from '@/lib/zzz-planner-storage';
import { readFileSync } from 'node:fs';

import { createElement, type ComponentProps } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { ZzzTeams } from '../app/[lang]/[game]/teams/zzz-teams-client';
vi.mock('@/lib/i18n/navigation', () => ({ Link: (props: ComponentProps<'a'>) => createElement('a', props) }));

const valid = new Set(['anby', 'ellen', 'nicole']);
function store(seed: Record<string, string> = {}) {
  const values = new Map(Object.entries(seed));
  return { values, getItem: (key: string) => values.get(key) ?? null, removeItem: (key: string) => { values.delete(key); } };
}

describe('ZZZ legacy-gap retirement and user plan preservation', () => {
  it('retires old automatic candidates without selecting a target', () => {
    const storage = store({ 'gachia-zzz-roster-gaps': '["ellen","nicole"]' });
    expect(loadZzzPlanner(storage, valid).plan).toEqual(ZZZ_PULL_PLAN_INITIAL);
    expect(storage.values.has('gachia-zzz-roster-gaps')).toBe(false);
    expect(loadZzzPlanner(storage, valid).plan.targetId).toBe('');
  });

  it('preserves an explicit target even when it also appeared in old gaps, along with all unrelated local state', () => {
    const plan = { polychromes: 1600, encryptedTapes: 7, pity: 23, guaranteed: true, wantEngine: false, targetId: 'ellen' };
    const seed = { 'gachia-zzz-roster-gaps': '["ellen","nicole"]', 'gachia-zzz-pull-plan': JSON.stringify(plan), 'gachia-zzz-owned-agents': '["anby"]', 'gachia-zzz-progression-queue': '["anby","nicole"]', 'gachia-owned-materials-wuwa': '{"x":10}' };
    const storage = store(seed);
    expect(loadZzzPlanner(storage, valid)).toEqual({ plan, owned: ['anby'], progressionQueue: ['anby', 'nicole'] });
    for (const [key, value] of Object.entries(seed)) if (key !== 'gachia-zzz-roster-gaps') expect(storage.getItem(key)).toBe(value);
    retireZzzLegacyGaps(storage);
    expect(loadZzzPlanner(storage, valid).plan).toEqual(plan);
  });

  it('never consumes stale candidates even when deletion is blocked', () => {
    const storage = { getItem: (key: string) => { if (key === 'gachia-zzz-roster-gaps') throw Error('must not read retired input'); return null; }, removeItem: () => { throw Error('blocked'); } };
    expect(loadZzzPlanner(storage, valid)).toEqual({ plan: ZZZ_PULL_PLAN_INITIAL, owned: [], progressionQueue: [] });
  });

  it('isolates corrupt fields so a bad plan or queue does not discard a valid roster', () => {
    const storage = store({ 'gachia-zzz-pull-plan': '{bad', 'gachia-zzz-owned-agents': '["anby","anby",null,"unknown"]', 'gachia-zzz-progression-queue': '{"id":"ellen"}', 'gachia-zzz-roster-gaps': 'malformed' });
    expect(loadZzzPlanner(storage, valid)).toEqual({ plan: ZZZ_PULL_PLAN_INITIAL, owned: ['anby'], progressionQueue: [] });
    expect(storage.values.has('gachia-zzz-roster-gaps')).toBe(false);
  });

  it('normalizes invalid plan values and filters agent ids without promoting legacy extras', () => {
    const storage = store({ 'gachia-zzz-pull-plan': JSON.stringify({ polychromes: -10, encryptedTapes: '20', pity: 120, guaranteed: 'true', wantEngine: true, targetId: 'removed', rosterGapIds: ['ellen'] }), 'gachia-zzz-owned-agents': '["anby",3,"ellen","anby"]' });
    expect(loadZzzPlanner(storage, valid).plan).toEqual({ polychromes: 0, encryptedTapes: 0, pity: 89, guaranteed: false, wantEngine: true, targetId: '' });
    expect(readZzzAgentIds(storage, 'gachia-zzz-owned-agents', valid)).toEqual(['anby', 'ellen']);
  });

  it('works with denied local storage and array-shaped plans', () => {
    expect(loadZzzPlanner({ getItem: () => { throw Error('denied'); }, removeItem: () => { throw Error('denied'); } }, valid).plan).toEqual(ZZZ_PULL_PLAN_INITIAL);
    expect(loadZzzPlanner(store({ 'gachia-zzz-pull-plan': '["ellen"]' }), valid).plan).toEqual(ZZZ_PULL_PLAN_INITIAL);
  });

  it('wires both entry routes to retirement and removes automatic candidate producers and priority consumers', () => {
    const teams = readFileSync('app/[lang]/[game]/teams/zzz-teams-client.tsx', 'utf8');
    const planner = readFileSync('app/[lang]/[game]/gacha/zzz-pull-planner.tsx', 'utf8');
    expect(teams).toContain('retireZzzLegacyGaps(localStorage)');
    expect(planner).toContain('loadZzzPlanner(localStorage, VALID_AGENT_IDS)');
    for (const source of [teams, planner]) {
      expect(source).not.toContain('gachia-zzz-roster-gaps');
      expect(source).not.toContain('rosterGapIds');
      expect(source).not.toContain('targetFillsRosterGap');
    }
    expect(teams).toContain('待复核的旧阵容参考');
    expect(planner).toContain('setState((current) => ({ ...current, targetId: event.target.value }))');
    expect(planner).toContain('确认已获得并加入角色池');
    expect(planner).toContain('加入养成队列');
  });
});


describe('legacy team rendering with an empty roster', () => {
  it('does not present placeholder empty-member teams as complete or buildable', () => {
    const html = renderToStaticMarkup(createElement(ZzzTeams, { locale: 'zh' }));
    expect(html).toContain('0 组旧阵容成员齐全');
    expect(html).not.toContain('成员齐全；请先核机制');
    expect(html).not.toContain('推荐配队组合。');
    expect(html).toContain('未拥有成员：');
  });
});
