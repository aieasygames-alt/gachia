import { describe, expect, it } from 'vitest';
import endfieldGuides from '../public/data/endfield/raw-guides.json';
import genshinGuides from '../public/data/genshin/raw-guides.json';
import starrailGuides from '../public/data/starrail/raw-guides.json';
import zzzGuides from '../public/data/zzz/raw-guides.json';

type SearchGuide = {
  id: string;
  currentVersion?: string;
  serpTitle?: { en?: string };
  serpDescription?: { en?: string };
  quickFacts?: { en?: string[] };
};

function guideById(guides: readonly SearchGuide[], id: string) {
  const guide = guides.find((item) => item.id === id);
  expect(guide).toBeDefined();
  return guide!;
}

describe('high-impression guide freshness', () => {
  it('keeps the HSR relic guide scoped to live set checks', () => {
    const guide = guideById(starrailGuides, 'relic-guide');

    expect(guide.currentVersion).toContain('verify live sets');
    expect(guide.serpTitle?.en).toContain('HSR Relic Guide');
    expect(guide.quickFacts?.en).toContain(
      'Current set effects, drops, and character requirements must be checked in the live client.',
    );
  });

  it('keeps Endfield damage and gear guidance tied to current in-game values', () => {
    for (const id of ['damage-formula-guide', 'gear-guide']) {
      const guide = guideById(endfieldGuides, id);

      expect(guide.currentVersion).toContain('国服基础机制参考');
      expect(guide.serpDescription?.en).toMatch(/attributes|check|verify/i);
      expect(guide.quickFacts?.en).toHaveLength(3);
    }
  });

  it('keeps high-impression banner pages scoped to live banner checks', () => {
    for (const [guides, game, versionPattern, descPattern, factPattern] of [
      [genshinGuides, 'Genshin', /7\.3.*核验日\d{4}-\d{2}-\d{2}/, /Verified|verify live/i, /Verified|confirm the live/i],
      [starrailGuides, 'HSR', /verify live/, /verify live/i, /confirm the live/i],
      [zzzGuides, 'ZZZ', /CN 3\.4\.0 \/ checked \d{4}-\d{2}-\d{2}/, /CN notice|checked/i, /CN current channels/i],
    ] as const) {
      const guide = guideById(guides, 'banner-schedule-guide');

      expect(guide.currentVersion).toMatch(versionPattern);
      expect(guide.serpTitle?.en).toContain(game);
      expect(guide.serpDescription?.en).toMatch(descPattern);
      expect(guide.quickFacts?.en?.[0]).toMatch(factPattern);
    }
  });
});
