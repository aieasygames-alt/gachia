'use client';
import { useEffect, useMemo, useState } from 'react';
import type { SupportedLocale } from '@gachia/core';
import { calculateWuWaProfile, type WuWaCharacterProfile } from '@gachia/data/games/wuwa/profiles';

export function WuWaProfileCalculator({ profile, locale }: { profile: WuWaCharacterProfile; locale: SupportedLocale }) {
  const en = locale !== 'zh';
  const [fromCap, setFromCap] = useState(20), [toCap, setToCap] = useState(90);
  const [skills, setSkills] = useState(() => Object.fromEntries(profile.cultivation.skills.map(skill => [skill.key, {from: 1, to: 10}])));
  const [nodes, setNodes] = useState<string[]>([]), [owned, setOwned] = useState<Record<string, number>>({});
  useEffect(() => { try { setOwned(JSON.parse(localStorage.getItem('gachia-owned-materials-wuwa') ?? '{}')); } catch {} }, []);
  const totals = useMemo(() => calculateWuWaProfile(profile.id, {fromCap, toCap, skills, nodes})!, [profile.id, fromCap, toCap, skills, nodes]);
  const inputClass = 'rounded border border-game-border bg-game-surface-alt p-2 text-game-text';
  const levelOptions = Array.from({length: 10}, (_, i) => i + 1);
  return <section data-wuwa-profile-calculator className="space-y-5 rounded-xl border border-game-primary/30 bg-game-surface p-4">
    <h3 className="font-semibold text-game-primary">{en ? 'Lily · detailed cultivation calculator' : '莉莉 · 分项培养计算'}</h3>
    <p className="text-sm leading-relaxed text-game-text-muted">{en ? 'Encore 3.8 community data · ascensions, five separate skill upgrades and selected nodes. EXP, leveling credits, weapons and Echoes are excluded. A new character starts with level cap 20. Select only nodes you still need to unlock.' : 'Encore 3.8社区数据：计算突破、五项技能与所选节点；不含经验、经验升级贝币、武器和声骸。初始等级上限为20；节点仅勾选尚未解锁的项目。'}</p>
    <div className="flex flex-wrap gap-4">
      <label className="space-x-2 text-sm">{en ? 'Current unlocked cap' : '当前已解锁上限'}<select aria-label={en ? 'Current unlocked cap' : '当前已解锁上限'} value={fromCap} onChange={e => {const n=Number(e.target.value);setFromCap(n);setToCap(Math.max(n,toCap));}} className={inputClass}>{[20,40,50,60,70,80,90].map(n => <option key={n}>{n}</option>)}</select></label>
      <label className="space-x-2 text-sm">{en ? 'Target cap' : '目标等级上限'}<select aria-label={en ? 'Target cap' : '目标等级上限'} value={toCap} onChange={e => setToCap(Number(e.target.value))} className={inputClass}>{[20,40,50,60,70,80,90].filter(n => n>=fromCap).map(n => <option key={n}>{n}</option>)}</select></label>
    </div>
    <div className="space-y-2">{profile.cultivation.skills.map(skill => <div key={skill.key} className="flex flex-wrap items-center gap-2 text-sm">
      <span className="w-40">{en ? skill.nameEn : skill.name}</span>
      <select aria-label={`${en ? skill.nameEn : skill.name} ${en ? 'from' : '起始'}`} className={inputClass} value={skills[skill.key]!.from} onChange={e => {const from=Number(e.target.value);setSkills({...skills,[skill.key]:{from,to:Math.max(from,skills[skill.key]!.to)}});}}>{levelOptions.map(n => <option key={n}>{n}</option>)}</select><span>→</span>
      <select aria-label={`${en ? skill.nameEn : skill.name} ${en ? 'target' : '目标'}`} className={inputClass} value={skills[skill.key]!.to} onChange={e => setSkills({...skills,[skill.key]:{...skills[skill.key]!,to:Number(e.target.value)}})}>{levelOptions.filter(n=>n>=skills[skill.key]!.from).map(n => <option key={n}>{n}</option>)}</select>
    </div>)}</div>
    <div className="space-y-2"><div className="flex flex-wrap items-center gap-3 text-sm"><strong>{en ? 'Additional nodes' : '额外节点'}</strong><button type="button" className="text-game-primary underline" onClick={() => setNodes(nodes.length === profile.cultivation.nodes.length ? [] : profile.cultivation.nodes.map(n=>n.id))}>{en ? 'Select / clear all nodes' : '全选／清空节点'}</button></div><div className="grid gap-2 sm:grid-cols-2">{profile.cultivation.nodes.map((node,i) => <label key={node.id} className="flex items-center gap-2 text-sm"><input type="checkbox" checked={nodes.includes(node.id)} onChange={e=>setNodes(e.target.checked?[...nodes,node.id]:nodes.filter(id=>id!==node.id))} />{i+1}. {en ? node.nameEn : node.name}</label>)}</div></div>
    <div className="overflow-x-auto"><table className="w-full text-left text-sm"><caption className="mb-2 text-left font-semibold">{en ? 'Required materials for the selected scope' : '所选范围材料合计'}</caption><thead><tr>{(en ? ['Material','Required','Owned','Remaining'] : ['材料','需要','已有','缺口']).map(label=><th className="p-2" key={label}>{label}</th>)}</tr></thead><tbody>{Object.entries(totals).map(([id,qty])=>{
      const item=profile.cultivation.items.find(item=>item.id===id)!;
      const have=Math.max(0,Number(owned[id])||0);
      return <tr key={id} className="border-t border-game-border"><th className="p-2 font-normal">{en ? item.nameEn : item.name}</th><td className="p-2 tabular-nums">{qty.toLocaleString('en-US')}</td><td className="p-2"><input type="number" min={0} aria-label={`${en ? item.nameEn : item.name} ${en ? 'owned' : '已有'}`} className={`${inputClass} w-24`} value={have} onChange={e=>{const next={...owned,[id]:Math.max(0,Math.floor(Number(e.target.value)||0))};setOwned(next);try{localStorage.setItem('gachia-owned-materials-wuwa',JSON.stringify(next));}catch{}}} /></td><td className="p-2 tabular-nums">{Math.max(0,qty-have).toLocaleString('en-US')}</td></tr>;
    })}</tbody></table>{Object.keys(totals).length===0 && <p className="p-2 text-sm text-game-text-muted">{en ? 'No materials needed in the selected scope.' : '所选范围无需额外材料。'}</p>}</div>
  </section>;
}
