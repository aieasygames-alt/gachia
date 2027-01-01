import { describe, expect, it } from 'vitest';
import snapshot from '../cms/roco-community.snapshot.json';
import { getRocoCommunityProfile, parseRocoCommunityPublication } from '../cms/roco-community';

describe('Roco attributed community publication', () => {
  it('consumes the six formal CMS records with explicit CN scope and key skills', () => {
    expect(parseRocoCommunityPublication(snapshot)?.records).toHaveLength(6);
    expect(getRocoCommunityProfile('sparka')?.scope).toBe('cn-reference');
    expect(getRocoCommunityProfile('sparka')?.skills.find(s => s.nameEn === 'Sparkflame')).toMatchObject({ level: 1, power: 30, energy: 0 });
    expect(getRocoCommunityProfile('cerulla')?.sourceRevision).toBe(8092);
    expect(getRocoCommunityProfile('meevy')?.sourceRevision).toBe(7721);
    expect(getRocoCommunityProfile('meevy')?.skills.find(s => s.nameEn === 'Vine Strangle')).toMatchObject({ level: 8, power: 80, energy: 4 });
    expect(getRocoCommunityProfile('dimo')?.skills.find(s => s.nameEn === 'Diffuse Reflection')).toMatchObject({ level: 30, power: null, energy: 1 });
    expect(getRocoCommunityProfile('vargyr')?.skills.find(s => s.nameEn === 'Crunch')).toMatchObject({ power: 20, energy: 3 });
    expect(getRocoCommunityProfile('duckiji')?.translatedSource).toBe('https://rocokingdomworld.org/pokedex/yajiji-pengsongdeyangzi/');
    expect(getRocoCommunityProfile('duckiji')?.skills.find(s => s.nameEn === 'Fierce Crash')).toMatchObject({ power: 65, energy: 1 });
    expect(getRocoCommunityProfile('meewee')).toBeNull();
  });
  it.each(['draft', 'hold', 'scope', 'source', 'translation', 'number', 'duplicate', 'extra', 'date', 'unknown', 'source-pair', 'wrong-duck-form'])('rejects invalid %s without exposing partial data', fault => {
    const value = structuredClone(snapshot) as any;
    const row = value.records[0];
    if (fault === 'wrong-duck-form') value.records.find((r: any) => r.structuredValue.id === 'duckiji').structuredValue.translatedSource = 'https://rocokingdomworld.org/pokedex/yajiji/';
    if (fault === 'draft') row._status = 'draft';
    if (fault === 'hold') row.hold = true;
    if (fault === 'scope') row.structuredValue.scope = 'global';
    if (fault === 'source') row.structuredValue.source = 'javascript:alert(1)';
    if (fault === 'translation') delete row.structuredValue.ranking.ja;
    if (fault === 'number') row.structuredValue.skills[0].energy = -1;
    if (fault === 'duplicate') value.records[1].structuredValue.id = row.structuredValue.id;
    if (fault === 'extra') row.structuredValue.globalRank = 1;
    if (fault === 'date') row.structuredValue.checkedAt = '2026-02-30';
    if (fault === 'unknown') value.records[2].structuredValue.id = 'meewee';
    if (fault === 'source-pair') value.records[2].structuredValue.source = row.structuredValue.source;
    expect(parseRocoCommunityPublication(value)).toBeNull();
  });
  it('accepts bounded learning notes beyond the old single-field limit and legacy single paragraphs', () => {
    const value = structuredClone(snapshot);
    value.records[0]!.structuredValue.acquisition.en = Array(20).fill('a'.repeat(120)).join('\n\n');
    value.records[1]!.structuredValue.acquisition.en = 'Legacy acquisition note';
    expect(parseRocoCommunityPublication(value)).not.toBeNull();
  });
  it.each(['paragraph', 'count', 'total', 'empty', 'locale', 'other-field'])('rejects invalid learning note budget: %s', fault => {
    const value = structuredClone(snapshot) as any;
    const profile = value.records[0].structuredValue;
    if (fault === 'paragraph') profile.acquisition.en = 'a'.repeat(2001);
    if (fault === 'count') profile.acquisition.en = Array(65).fill('a').join('\n\n');
    if (fault === 'total') profile.acquisition.en = Array(9).fill('a'.repeat(1900)).join('\n\n');
    if (fault === 'empty') profile.acquisition.en = 'note\n\n ';
    if (fault === 'locale') delete profile.acquisition.ja;
    if (fault === 'other-field') profile.assessment.en = 'a'.repeat(2001);
    expect(parseRocoCommunityPublication(value)).toBeNull();
  });
});
