import { describe, expect, it } from 'vitest';
import fs from 'node:fs';
import { zzzDriveDiscs, getZzzDriveDiscById, getZzzDriveDiscName, getZzzDriveDiscDesc2pc, getZzzDriveDiscDesc4pc, getZzzDriveDiscAcquisition } from '@gachia/data/games/zzz/drive-discs';
import { ZZZ_EQUIPMENT_REVIEWS } from '@gachia/data/cms/zzz-equipment';

const ids = ['monument-of-the-star', 'bloodwing-nocturne'] as const;
describe('v3.4 Drive Disc publication', () => {
  it('preserves all 24 existing discs and exports the same 26 formal values publicly', () => {
    const before = JSON.parse(fs.readFileSync('../../reports/zzz-v34-drive-discs-2026-12-03/raw-drive-discs-before.json','utf8'));
    const mirror = JSON.parse(fs.readFileSync('public/data/zzz/raw-drive-discs.json','utf8'));
    expect(zzzDriveDiscs.slice(0,24)).toEqual(before);
    expect(mirror).toEqual(zzzDriveDiscs);
    expect(zzzDriveDiscs).toHaveLength(26);
    expect(new Set(zzzDriveDiscs.map(x=>x.id)).size).toBe(26);
  });
  it.each(['zh','en','ja'] as const)('provides localized names, both effects and acquisition in %s', locale => {
    for (const id of ids) {
      const disc = getZzzDriveDiscById(id)!;
      expect(getZzzDriveDiscName(disc,locale)).toBe(disc[({zh:'name',en:'nameEn',ja:'nameJa'} as const)[locale]]);
      expect(getZzzDriveDiscDesc2pc(disc,locale)).toContain('%');
      expect(getZzzDriveDiscDesc4pc(disc,locale)).toContain('%');
      expect(getZzzDriveDiscAcquisition(disc,locale)).toContain('3.4');
      expect(getZzzDriveDiscAcquisition(disc,locale)).not.toContain('undefined');
      if(locale==='ja') expect(getZzzDriveDiscDesc4pc(disc,locale)).toContain('装備者');
    }
    expect(getZzzDriveDiscAcquisition(zzzDriveDiscs[0]!,locale)).toBeUndefined();
  });
  it('keeps the Fire Sharp condition distinct from unconditional CRIT and retains every team buff restriction', () => {
    const star=getZzzDriveDiscById(ids[0])!,wing=getZzzDriveDiscById(ids[1])!;
    expect(star.setDescription2pc).toContain('16%');
    for(const word of ['12%','火属性锐化伤害','20%防御力']) expect(star.setDescription4pc).toContain(word);
    expect(wing.setDescription2pc).toContain('20%');
    for(const word of ['30%','5%','击破','强化特殊技或连携技','大于等于50%','8%','25秒','刷新','全队唯一']) expect(wing.setDescription4pc).toContain(word);
    expect(wing.setDescription4pcEn).toContain('EX Special Attack or Chain Attack');
    expect(wing.setDescription4pcJa).toContain('50%以上');
  });
  it('keeps new builds pending and exposes official acquisition and independent release cross-check separately', () => {
    for(const id of ids){
      const disc=getZzzDriveDiscById(id)!;
      expect(disc.buildReview).toBe('pending');expect(disc.bestFor).toEqual([]);expect(disc.characters).toEqual([]);
      const review=ZZZ_EQUIPMENT_REVIEWS[id]!;
      expect(review.officialSources?.[0]).toContain('zzz.mihoyo.com/news/167568');
      expect(review.source).toContain('baike.mihoyo.com');
      expect(fs.existsSync('public'+review.image)).toBe(true);
    }
    expect(ZZZ_EQUIPMENT_REVIEWS[ids[1]]!.secondarySources?.[0]).toContain('/release/3.4.0/');
    expect(ZZZ_EQUIPMENT_REVIEWS[ids[1]]!.note?.zh).toContain('成');
  });
});
