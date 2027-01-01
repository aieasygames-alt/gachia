import { expect, it } from 'vitest';
import snapshot from '../cms/roco-profiles.snapshot.json';
import { parseRocoProfilePublication, getRocoJinieProfile } from '../cms/roco-profiles';

it('accepts only the selected formal global showcase publication', () => {
  expect(parseRocoProfilePublication(snapshot)).not.toBeNull();
  expect(snapshot.records).toHaveLength(6);
  expect(getRocoJinieProfile('sparka')?.nameJa).toBe('スパーカ');
  expect(getRocoJinieProfile('cerulla')?.nameJa).toBe('ポワワ');
  expect(getRocoJinieProfile('meewee')).toBeNull();
  expect(getRocoJinieProfile('dimo')?.nameJa).toBe('ディーモ');
  expect(getRocoJinieProfile('meevy')?.nameJa).toBe('ニャーブ');
  expect(getRocoJinieProfile('meevy')?.elementEn).toBe('Flora');
  expect(getRocoJinieProfile('vargyr')).toMatchObject({ nameEn: 'Vargyr', nameJa: 'デモルガ', elementEn: 'Havoc', elementJa: '悪', height: '1.23-1.76m', weight: '74-92kg' });
  expect(getRocoJinieProfile('duckiji')).toMatchObject({ nameEn: 'Duckiji', nameJa: 'ダッキージ', elementEn: 'Common', elementJa: 'ノーマル', height: '0.65-0.94m', weight: '14.6-17.6kg' });
});
it('rejects draft, hold, duplicate and wrong-scope records', () => {
  for (const patch of [{ _status: 'draft' }, { hold: true }, { id: 0 }]) {
    const v = structuredClone(snapshot);Object.assign(v.records[0]!, patch);expect(parseRocoProfilePublication(v)).toBeNull();
  }
  const duplicate = structuredClone(snapshot);duplicate.records[1] = structuredClone(duplicate.records[0]!);expect(parseRocoProfilePublication(duplicate)).toBeNull();
  for (const patch of [{ id: 'meewee' }, { region: 'cn' }, { skills: [] }, { checkedAt: '2026-02-30' }, { checkedAt: '2027-01-01' }]) {
    const v = structuredClone(snapshot);Object.assign(v.records[0]!.structuredValue, patch);expect(parseRocoProfilePublication(v)).toBeNull();
  }
});
it('rejects arbitrary image URLs, missing translations and unofficial sources', () => {
  for (const patch of [{ imageSource: 'https://example.com/sparka.png' }, { imageSource: 'https://rocokingdom.com/web/assets/images/home/page3/sprite-3.png' }, { sourceEn: 'https://rocokingdom.com.evil.test/#page3' }, { description: { en: 'Only English' } }, { nameJa: '' }]) {
    const v = structuredClone(snapshot);Object.assign(v.records[0]!.structuredValue, patch);expect(parseRocoProfilePublication(v)).toBeNull();
  }
  for (const id of ['dimo', 'meevy', 'vargyr', 'duckiji']) {
    const value = structuredClone(snapshot);
    const record = value.records.find(record => record.structuredValue.id === id)!;
    record.structuredValue.imageSource = 'https://rocokingdom.com/web/assets/images/home/page3/sprite-2.png';
    expect(parseRocoProfilePublication(value)).toBeNull();
  }
});
it('fails closed for invalid envelopes instead of exposing intake templates', () => {
  for (const value of [null, {}, { ...snapshot, gameId: 'roco-cn' }, { ...snapshot, schemaVersion: 2 }, { ...snapshot, checkedAt: '2026-02-30' }, { ...snapshot, extra: true }]) expect(parseRocoProfilePublication(value)).toBeNull();
  expect(parseRocoProfilePublication({ ...snapshot, records: [] })?.records).toEqual([]);
});
