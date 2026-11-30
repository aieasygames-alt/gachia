import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import { EndfieldGuideVersionNotice, EndfieldGuideVersionChip } from '@/components/wiki/endfield-guide-version';
import { EndfieldWeaponReference } from '@/components/wiki/endfield-weapon-reference';
import { endfieldGuides } from '@gachia/data/games/endfield/guides';
import { getWeaponDetailData, getWeaponListData } from '@/lib/game-data/weapons';
import { weapons } from '@gachia/data/games/endfield/weapons';
import { compatibleEndfieldAlternative } from '@gachia/data/games/endfield/weapon-reference';
import { endfieldCharacters } from '@gachia/data/games/endfield/characters';

const leak = 'CN combat fundamentals checked 2026-11-28; 穿越甚大蘑境与你相逢; skill-specific conditions follow in-game descriptions';
describe('Endfield player-facing version scope and reviewed weapon', () => {
  it('renders both version surfaces without editorial English in Chinese', () => {
    for (const version of [leak, ...endfieldGuides.flatMap(g => g.currentVersion ? [g.currentVersion] : [])]) {
      const html = renderToStaticMarkup(React.createElement(React.Fragment, null, React.createElement(EndfieldGuideVersionNotice, { version, locale: 'zh' }), React.createElement(EndfieldGuideVersionChip, { version, locale: 'zh' })));
      expect(html).not.toMatch(/CN |checked|skill-specific|industry|verify live|Pioneer Test|tracked separately/);
    }
    const html = renderToStaticMarkup(React.createElement(EndfieldGuideVersionNotice, { version: leak, locale: 'zh' }));
    expect(html).toContain('国服「穿越甚大蘑境与你相逢」');
  });
  it.each(['zh', 'en', 'ja'] as const)('keeps archives and unknown scopes honest in %s', locale => {
    const archive = renderToStaticMarkup(React.createElement(EndfieldGuideVersionNotice, { version: 'Pioneer Test archive / CN Danqingdu tracked separately', locale }));
    expect(archive).toContain({ zh: '历史测试资料', en: 'Historical test material', ja: '過去のテスト資料' }[locale]);
    expect(archive).not.toContain('tracked separately');
    const unknown = renderToStaticMarkup(React.createElement(EndfieldGuideVersionChip, { version: 'internal unchecked note', locale }));
    expect(unknown).toContain({ zh: '版本范围待核实', en: 'Version scope needs verification', ja: '対応バージョンは要確認' }[locale]);
  });
  it.each(['zh', 'en', 'ja'] as const)('projects the CMS weapon with explicit level/rank scope in %s', async locale => {
    const detail = await getWeaponDetailData('endfield', 'exemplar', locale);
    expect(detail?.rarity).toBe(6);
    expect(detail?.infoCards).toContainEqual({ label: { zh: '基础攻击力（1级）', en: 'Base ATK (Lv.1)', ja: '基礎攻撃力（Lv.1）' }[locale], value: '51' });
    expect(detail?.statsLine).toContain('51');
    expect(detail?.effectDescription).toContain('0.1');
    const list = await getWeaponListData('endfield', locale);
    const weapon = list.find(w => w.id === 'exemplar')!;
    expect(weapon.typeGroup).toBe('Great Sword');
    expect(weapon.stats.join(' ')).toMatch(/1级|Lv.1/);
    const html = renderToStaticMarkup(React.createElement(EndfieldWeaponReference, { locale }));
    expect(html).toContain('gameEntryId=85');
    expect(html).toContain('500');
    expect(html).toContain('三相纳米片 × 16');
  });
  it('does not fabricate costs or recommend a great sword to arts-unit operators', () => {
    expect(weapons.find(w => w.id === 'exemplar')?.ascensionMaterials).toEqual([]);
    const incompatible = endfieldCharacters.filter(c => c.recommendedBuild.alternativeWeapons?.includes('exemplar'));
    expect(incompatible).toHaveLength(6);
    for (const character of incompatible) expect(compatibleEndfieldAlternative('exemplar', character.weaponType)).toBe(false);
    expect(compatibleEndfieldAlternative('exemplar', 'Great Sword')).toBe(true);
    expect(compatibleEndfieldAlternative('auronyx', 'Arts Unit')).toBe(true);
  });
});
