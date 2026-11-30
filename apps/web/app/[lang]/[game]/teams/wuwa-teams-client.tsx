'use client';

import { useState, useMemo } from 'react';
import { GAMES, type SupportedLocale } from '@gachia/core';
import { wuwaCharacters, getWuWaCharacterName, getWuWaCharacterImage } from '@gachia/data/games/wuwa/characters';
import type { WuWaCharacter } from '@gachia/data/games/wuwa/types';
import { CharacterAvatar } from '@/components/wiki/character-avatar';
import { canSelectWuWaCharacter, selectWuWaCharacter, type WuWaTeam } from '@/lib/wuwa-tools';

function t(locale: SupportedLocale, zh: string, en: string, ja?: string) {
  return locale === 'zh' ? zh : locale === 'ja' ? (ja ?? en) : en;
}

const WUWA_ELEMENTS = ['glacio', 'fusion', 'electro', 'aero', 'spectro', 'havoc'] as const;
const WUWA_ELEMENT_COLORS: Record<string, string> = {
  glacio: '#67e8f9', fusion: '#ef4444', electro: '#8b5cf6',
  aero: '#6ee7b7', spectro: '#fbbf24', havoc: '#a855f7',
};
const WUWA_ELEMENT_NAMES: Record<string, Record<string, string>> = {
  glacio: { zh: '冷凝', en: 'Glacio', ja: '氷凝' }, fusion: { zh: '热熔', en: 'Fusion', ja: '融合' },
  electro: { zh: '导电', en: 'Electro', ja: '導電' }, aero: { zh: '气动', en: 'Aero', ja: '気動' },
  spectro: { zh: '衍射', en: 'Spectro', ja: '回折' }, havoc: { zh: '湮灭', en: 'Havoc', ja: '壊滅' },
};


export function WuWaTeams({ locale }: { locale: SupportedLocale }) {
  const [team, setTeam] = useState<WuWaTeam>([null, null, null]);
  const [editingSlot, setEditingSlot] = useState<number | null>(null);
  const [search, setSearch] = useState('');
  const [filterElement, setFilterElement] = useState<string>('all');

  const filtered = useMemo(() => {
    let chars = wuwaCharacters;
    if (filterElement !== 'all') chars = chars.filter((c) => c.element === filterElement);
    if (search.trim()) {
      const q = search.trim().toLowerCase();
      chars = chars.filter((c) => c.name.toLowerCase().includes(q) || (c.nameEn ?? '').toLowerCase().includes(q) || c.id.includes(q) || c.nameJa?.toLowerCase().includes(q));
    }
    return chars;
  }, [search, filterElement]);

  const activeChars = team.filter(Boolean) as WuWaCharacter[];
  const gameConfig = GAMES.wuwa;

  function selectChar(char: WuWaCharacter) {
    if (editingSlot === null || !canSelectWuWaCharacter(team, editingSlot, char)) return;
    setTeam(current => selectWuWaCharacter(current, editingSlot, char));
    setEditingSlot(null);
    setSearch('');
    setFilterElement('all');
  }

  return (
    <div>
      <h1 className="mb-3 text-2xl font-bold" style={{ color: gameConfig.theme.primary }}>
        {t(locale, '配队模拟器', 'Team Builder', 'パーティ編成')}
      </h1>

      <p className="mb-6 text-sm text-game-text-muted">{t(locale,
        '每队最多3名共鸣者，漂泊者的不同属性共用一个队伍名额，可在原位置更换属性。此工具整理队伍名单；技能衔接、增益条件与输出表现需结合实际配装和轮换核对。当前图鉴仍在补充3.8角色。',
        'Choose up to 3 Resonators. Rover variants share one party slot; change element by replacing Rover in that slot. This roster planner does not calculate damage; check skills, buff conditions and rotations with your actual builds. The database is still adding v3.8 characters.',
        '共鳴者は最大3名。漂泊者の属性違いは同じ1枠を使い、その枠で属性を変更できます。編成メモとして使用し、スキル・バフ条件・ローテーションは実際の装備で確認してください。Ver.3.8のキャラ情報は追加中です。')}</p>
      <div className="mb-6 rounded-xl border border-game-border bg-game-surface p-4">
        <div className="mb-3 flex items-center justify-between gap-3">
          <h2 className="text-sm font-semibold text-game-primary">{t(locale, '队伍成员', 'Team Members', 'パーティメンバー')} ({activeChars.length}/3)</h2>
          <button disabled={activeChars.length === 0} onClick={() => { setTeam([null, null, null]); setEditingSlot(null); setSearch(''); setFilterElement('all'); }} className="min-h-10 px-2 text-sm text-game-text-muted disabled:opacity-40">{t(locale, '清空队伍', 'Clear team', '全員を外す')}</button>
        </div>
        <div className="grid grid-cols-3 gap-2 sm:gap-3">
          {team.map((char, idx) => (
            <div key={idx} className="relative">
              {char ? (
                <div className={`group relative flex flex-col items-center rounded-xl border p-3 transition-all ${editingSlot === idx ? 'border-game-primary ring-2 ring-game-primary/30 bg-game-primary/5' : 'border-game-border bg-game-surface-alt hover:border-game-primary/50'}`}>
                  <CharacterAvatar src={getWuWaCharacterImage(char)} alt={getWuWaCharacterName(char, locale)} element={char.element} className="h-14 w-14 rounded-xl object-cover ring-2 ring-game-primary/30" />
                  <span className="mt-2 text-xs font-medium text-game-text text-center">{getWuWaCharacterName(char, locale)}</span>
                  <div className="mt-1 flex items-center gap-1">
                    <span className="rounded-full px-1.5 py-0.5 text-[10px] font-medium text-white" style={{ backgroundColor: WUWA_ELEMENT_COLORS[char.element] }}>
                      {WUWA_ELEMENT_NAMES[char.element]?.[locale] ?? char.element}
                    </span>
                    <span className="text-[10px] text-yellow-500">{char.rarity}★</span>
                  </div>
                  <div className="mt-2 flex flex-wrap justify-center gap-2">
                    <button aria-label={t(locale, `更换第${idx + 1}位角色`, `Replace slot ${idx + 1}`, `スロット${idx + 1}を変更`)} onClick={() => setEditingSlot(editingSlot === idx ? null : idx)} className="min-h-9 min-w-9 rounded-full bg-game-primary p-2 text-white hover:bg-game-primary/80">
                      <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M11 4H4a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2v-7" /><path d="M18.5 2.5a2.121 2.121 0 013 3L12 15l-4 1 1-4 9.5-9.5z" /></svg>
                    </button>
                    <button aria-label={t(locale, `移除第${idx + 1}位角色`, `Remove slot ${idx + 1}`, `スロット${idx + 1}を外す`)} onClick={() => { const nt: WuWaTeam = [...team]; nt[idx] = null; setTeam(nt); if (editingSlot === idx) setEditingSlot(null); }} className="min-h-9 min-w-9 rounded-full bg-red-500 p-2 text-white hover:bg-red-600">
                      <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" /></svg>
                    </button>
                  </div>
                </div>
              ) : (
                <button aria-label={t(locale, `选择第${idx + 1}位角色`, `Select slot ${idx + 1}`, `スロット${idx + 1}を選択`)} onClick={() => setEditingSlot(editingSlot === idx ? null : idx)}
                  className={`flex h-full w-full flex-col items-center justify-center rounded-xl border-2 border-dashed p-3 transition-all ${editingSlot === idx ? 'border-game-primary bg-game-primary/10 text-game-primary' : 'border-game-border text-game-text-muted hover:border-game-primary/50'}`}>
                  <span className="text-2xl">+</span>
                  <span className="mt-1 text-[10px]">{t(locale, '选择角色', 'Select', '選択')}</span>
                </button>
              )}
            </div>
          ))}
        </div>
      </div>

      {editingSlot !== null && (
        <div className="mb-6 rounded-xl border border-game-primary/30 bg-game-surface p-4">
          <div className="mb-3 flex items-center justify-between">
            <h3 className="text-sm font-semibold text-game-primary">{t(locale, `选择第 ${editingSlot + 1} 位角色`, `Select Slot ${editingSlot + 1}`, `スロット${editingSlot + 1}を選択`)}</h3>
            <button aria-label={t(locale, '关闭角色选择', 'Close character picker', 'キャラ選択を閉じる')} onClick={() => setEditingSlot(null)} className="min-h-9 min-w-9 text-xs text-game-text-muted hover:text-game-text">✕</button>
          </div>
          <input aria-label={t(locale, '搜索角色', 'Search characters', 'キャラを検索')} type="text" value={search} onChange={(e) => setSearch(e.target.value)}
            placeholder={t(locale, '搜索角色...', 'Search character...', 'キャラを検索...')}
            className="mb-3 w-full rounded-lg border border-game-border bg-game-surface-alt px-4 py-2.5 text-sm text-game-text placeholder-game-text-muted/50 outline-none focus:border-game-primary transition-colors" />
          <div className="mb-3 flex flex-wrap gap-1.5">
            <button onClick={() => setFilterElement('all')} className={`rounded-full px-3 py-1 text-xs font-medium transition-colors ${filterElement === 'all' ? 'bg-game-primary text-white' : 'bg-game-surface-alt text-game-text-muted hover:text-game-text'}`}>
              {t(locale, '全部', 'All', '全')}
            </button>
            {WUWA_ELEMENTS.map((el) => (
              <button key={el} onClick={() => setFilterElement(el)}
                className={`rounded-full px-3 py-1 text-xs font-medium transition-colors ${filterElement === el ? 'text-white' : 'bg-game-surface-alt text-game-text-muted hover:text-game-text'}`}
                style={filterElement === el ? { backgroundColor: WUWA_ELEMENT_COLORS[el] } : {}}>
                {WUWA_ELEMENT_NAMES[el]?.[locale] ?? el}
              </button>
            ))}
          </div>
          {filtered.length === 0 && <p className="py-4 text-sm text-game-text-muted">{t(locale, '没有匹配角色，试试其他名称或属性。', 'No matching characters. Try another name or attribute.', '該当するキャラがいません。名前や属性を変更してください。')}</p>}
          <div className="grid grid-cols-3 gap-2 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-6 xl:grid-cols-8 max-h-72 overflow-y-auto">
            {filtered.map((c) => {
              const isBlocked = !canSelectWuWaCharacter(team, editingSlot, c);
              return (
                <button key={c.id} aria-label={getWuWaCharacterName(c, locale)} onClick={() => selectChar(c)} disabled={isBlocked}
                  className={`group flex flex-col items-center gap-1 rounded-lg border p-2 transition-all ${isBlocked ? 'border-game-border bg-game-surface-alt opacity-40 cursor-not-allowed' : 'border-game-border bg-game-surface-alt hover:border-game-primary/50'}`}>
                  <CharacterAvatar src={getWuWaCharacterImage(c)} alt={getWuWaCharacterName(c, locale)} element={c.element} className="h-10 w-10 rounded-lg object-cover" />
                  <span className="text-center text-[11px] leading-tight text-game-text-muted group-hover:text-game-text">{getWuWaCharacterName(c, locale)}</span>
                  <span className="text-[10px] text-yellow-500">{c.rarity}★</span>
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
