import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { describe, expect, it, vi } from 'vitest';
import { calculateWuWaProfile, getWuWaProfile } from '@gachia/data/games/wuwa/profiles';
import { getWuWaCharacterById, wuwaCharacters } from '@gachia/data/games/wuwa/characters';
import { getWuWaMaterialCoverage } from '@gachia/data/games/wuwa/extras';
import { WuWaProfileCalculator } from '@/components/wiki/wuwa-profile-calculator';
vi.mock('next/dynamic', () => ({default: () => () => null}));
vi.mock('@/lib/i18n/navigation', () => ({Link: ({children,...props}: {children?: React.ReactNode; [key: string]: unknown}) => createElement('a', props, children)}));
import { WuWaCharacterDetailPage } from '../app/[lang]/[game]/characters/[id]/wuwa-character-detail';
const profile = getWuWaProfile('lili')!;
const none = {fromCap:20,toCap:20,skills:{},nodes:[] as string[]};
const allSkills = Object.fromEntries(profile.cultivation.skills.map(s=>[s.key,{from:1,to:10}]));
describe('Lili CMS community profile and cultivation', () => {
  it('adds one profile without changing the official eight-field foundation or other 52 characters', () => {
    const raw=JSON.parse(readFileSync(new URL('../../../packages/data/games/wuwa/raw-characters.json',import.meta.url),'utf8')); 
    expect(wuwaCharacters).toHaveLength(53);
    for (const c of raw) if(c.id!=='lili') expect(getWuWaCharacterById(c.id)).toEqual(c);
    const char=getWuWaCharacterById('lili')!;
    expect(char).toMatchObject({name:'莉莉',stats:{hp:16712,atk:287,def:1099,critRate:5,critDmg:150,energy:175}});
    expect(char.foundationSource).toEqual(raw.find((c: { id: string; foundationSource?: unknown }) => c.id === 'lili')?.foundationSource);
    expect(Object.keys(char.skills!)).toHaveLength(6);
    expect(char.inherentSkills).toHaveLength(4);expect(char.sequences).toHaveLength(6);
    expect(char.tierRank).toBeUndefined();expect(char.nameJa).toBeUndefined();
    expect(char.profileSource?.provider).toContain('community');
    for (const skill of Object.values(char.skills!)) for (const row of skill.attributes ?? []) expect(row.values).toHaveLength(10);
    expect(getWuWaMaterialCoverage(wuwaCharacters.map(c=>c.id))).toMatchObject({recordedIds:expect.arrayContaining(['lili'])});
  });
  it('keeps public mirror and every source snapshot pinned', () => {
    const p='../../../packages/data/games/wuwa/raw-character-profiles.json';
    expect(readFileSync(new URL(p,import.meta.url),'utf8')).toBe(readFileSync(new URL('../public/data/wuwa/raw-character-profiles.json',import.meta.url),'utf8'));
    const raw=JSON.parse(readFileSync(new URL(p,import.meta.url),'utf8'))[0];
    for (const snapshot of raw.sourceReview.snapshots) {
      const bytes=readFileSync(new URL(`../../../reports/wuwa-lili-profile-v12-2026-11-28/${snapshot.file}`,import.meta.url));
      expect(createHash('sha256').update(bytes).digest('hex')).toBe(snapshot.sha256);
    }
  });
  it('counts only the requested ascension, including the final 80→90 unlock', () => {
    expect(calculateWuWaProfile('lili',{...none,fromCap:80,toCap:90})).toEqual({'41400264':16,'42601650':20,'41100064':4,'2':80000});
    expect(calculateWuWaProfile('lili',{...none,toCap:90})).toEqual({'41400264':46,'42601650':60,'41100061':4,'41100062':12,'41100063':12,'41100064':4,'2':170000});
    expect(calculateWuWaProfile('lili',{...none})).toEqual({});
  });
  it('separates ONE 9→10 step from five complete skills and ten extra nodes', () => {
    expect(calculateWuWaProfile('lili',{...none,skills:{basicAtk:{from:9,to:10}}})).toEqual({'43021024':6,'41100064':4,'41400294':1,'2':100000});
    expect(calculateWuWaProfile('lili',{...none,skills:{basicAtk:{from:1,to:10}}})).toEqual({'43021021':5,'43021022':5,'43021023':8,'43021024':11,'41100061':5,'41100062':5,'41100063':5,'41100064':9,'41400294':4,'2':280000});
    const result=calculateWuWaProfile('lili',{fromCap:20,toCap:90,skills:allSkills,nodes:profile.cultivation.nodes.map(n=>n.id)});
    expect(result).toEqual({'2':2200000,'41400264':46,'42601650':60,'41100061':29,'41100062':40,'41100063':52,'41100064':61,'43021021':25,'43021022':28,'43021023':55,'43021024':67,'41400294':26});
  });
  it('preserves unknown and rejects reversed ranges, out-of-range skills and duplicate nodes', () => {
    expect(calculateWuWaProfile('not-recorded',{...none})).toBeNull();
    for (const options of [{...none,fromCap:90,toCap:80},{...none,skills:{basicAtk:{from:10,to:9}}},{...none,skills:{basicAtk:{from:1,to:11}}},{...none,nodes:[profile.cultivation.nodes[0]!.id,profile.cultivation.nodes[0]!.id]}]) expect(()=>calculateWuWaProfile('lili',options)).toThrow();
  });
  it.each(['zh','en','ja'] as const)('renders source-scoped full details and calculator in %s',locale=>{
    const html=renderToStaticMarkup(createElement(WuWaCharacterDetailPage,{id:'lili',locale}));
    expect(html).toContain('data-wuwa-cultivation-reference');expect(html).toContain('encore.moe/character/1512');
    expect(html).toContain('Lv.10');expect(html).toContain('546+1.09%');expect(html).toContain('351+0.70%');
    expect(html).toContain('5.0%');expect(html).toContain('150.0%');
    expect(html).not.toMatch(/技能、Lv.90面板、材料、配装和强度排名尚未补齐|Skills, Lv.90 stats, materials, builds and tier ratings are not yet available|undefined|NaN/);
    const calc=renderToStaticMarkup(createElement(WuWaProfileCalculator,{profile,locale}));
    expect(calc).toContain('data-wuwa-profile-calculator');expect(calc).toContain('1,570,000');
    expect(calc).toContain(locale==='zh'?'经验升级贝币':'leveling credits');
    expect(calc).not.toMatch(/undefined|NaN/);
  });
});
