import { describe, it, expect } from 'vitest';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { getZzzMaterialName, getZzzMaterialById } from '@gachia/data/games/zzz/items';
import { isReviewedZzzMaterial, zzzMaterialMetadata } from '../components/wiki/zzz-material-review';
const root = resolve(process.cwd(), '../..');
const read = (p: string) => JSON.parse(readFileSync(resolve(root, p), 'utf8'));
const report = 'reports/zzz-v34-materials-2026-12-03/';
describe('v3.4 material publication boundaries', () => {
  it('retains older materials and guides, including the reviewed B10 overview and B11 guide revisions', () => {
    for (const family of ['materials', 'guides']) {
      const old = read(report + `raw-${family}-before.json`);
      if (family === 'guides') {
        for (const [receipt, cmsId] of [
          ['reports/zzz-v34-knight-2026-12-04/cms-published.json', 3002],
          ['reports/zzz-v30-archive-2026-12-04/cms-published.json', 2772],
          ['reports/zzz-equipment-guides-2026-12-04/cms-published.json', 2763],
          ['reports/zzz-equipment-guides-2026-12-04/cms-published.json', 2764],
          ['reports/zzz-progression-guides-2026-12-04/cms-published.json', 2769],
          ['reports/zzz-progression-guides-2026-12-04/cms-published.json', 2771],
          ['reports/zzz-resource-guides-2026-12-04/cms-published.json', 2765],
          ['reports/zzz-resource-guides-2026-12-04/cms-published.json', 2780],
          ['reports/zzz-anniversary-guides-2026-12-04/cms-published.json', 2783],
          ['reports/zzz-anniversary-guides-2026-12-04/cms-published.json', 2784],
        ] as const) {
          const reviewed = read(receipt).find((row: { id: number }) => row.id === cmsId).structuredValue;
          const index = old.findIndex((guide: { id: string }) => guide.id === reviewed.id);
          expect(index).toBeGreaterThanOrEqual(0);
          old[index] = reviewed;
        }
      }
      const data = read(`packages/data/games/zzz/raw-${family}.json`);
      expect(data.slice(0, old.length)).toEqual(old);
      expect(data).toEqual(read(`apps/web/public/data/zzz/raw-${family}.json`));
      expect(new Set(data.map((x: { id: string }) => x.id)).size).toBe(data.length);
    }
  });
  it('gives each material its own source, official localized name and honest scope', () => {
    for (const id of ['zzz-doomsday-blade', 'zzz-tattered-dreamveil']) {
      const material = getZzzMaterialById(id)!;
      expect(isReviewedZzzMaterial(material)).toBe(true);
      expect(material.calculatorReview).toBe('pending');
      for (const locale of ['zh', 'en', 'ja'] as const) {
        const meta = zzzMaterialMetadata(material, locale);
        expect(meta.title).toContain(getZzzMaterialName(material, locale));
        expect(meta.description).toContain(locale === 'zh' ? material.source : locale === 'ja' ? material.sourceJa! : material.sourceEn!);
        expect(meta.description).toContain(locale === 'zh' ? '待核' : locale === 'ja' ? '未確認' : 'review');
        expect(material.officialSources?.[locale]).toMatch(/^https:/);
      }
    }
    expect(getZzzMaterialById('zzz-doomsday-blade')?.source).toContain('新生之结');
    expect(getZzzMaterialById('zzz-tattered-dreamveil')?.source).toContain('复写体·特里薇亚');
    expect(isReviewedZzzMaterial(getZzzMaterialById('zzz-denny'))).toBe(false);
  });
  it('limits search changes to two new ZZZ material identities in each language', () => {
    for (const lang of ['zh', 'en', 'ja']) {
      const before = read(report + `search-${lang}-before.json`);
      const after = read(`apps/web/public/data-manifest/search-${lang}.json`);
      const added = after.zzz.items.splice(35);
      expect(added.map((x: { id: string }) => x.id)).toEqual(['zzz-doomsday-blade', 'zzz-tattered-dreamveil']);
      expect(Object.keys(after).sort()).toEqual(Object.keys(before).sort());
      for (const game of Object.keys(before)) {
        if (game === 'ananta') {
          expect(after.ananta.characters.map((x: { id: string }) => x.id)).toEqual(before.ananta.characters.map((x: { id: string }) => x.id));
          expect(after.ananta.weapons.map((x: { id: string }) => x.id)).toEqual(before.ananta.weapons.map((x: { id: string }) => x.id));
          continue;
        }
        expect(after[game]).toEqual(before[game]);
      }
    }
  });
  it('keeps new-agent costs disabled and links the complete progression route', () => {
    const calc = readFileSync(resolve(root, 'apps/web/app/[lang]/[game]/calculator/zzz-calculator-client.tsx'), 'utf8');
    expect(calc).toContain("selected?.id === 'robin' || selected?.id === 'sunbringer'");
    const guide = read('packages/data/games/zzz/raw-guides.json').find((x: { id: string }) => x.id === 'v3-4-materials-farming-guide');
    for (const key of ['content', 'contentEn', 'contentJa']) {
      for (const link of ['robin-free-claim-guide', 'monument-of-the-star', 'bloodwing-nocturne', 'zzz-doomsday-blade', 'zzz-tattered-dreamveil']) expect(guide[key]).toContain(link);
      expect(guide[key]).toContain('167559');
    }
  });
});
