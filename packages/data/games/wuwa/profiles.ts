import rawProfiles from './raw-character-profiles.json';
import type { WuWaCharacter, WuWaMaterial } from './types';

export interface ProfileCost { id: string; quantity: number }
export interface WuWaCharacterProfile {
  id: string;
  character: Pick<WuWaCharacter, 'stats' | 'skills' | 'inherentSkills' | 'sequences' | 'minorFortes'>;
  cultivation: {
    ascensions: { atLevel: number; maxLevel: number; materials: ProfileCost[] }[];
    skills: { key: string; name: string; nameEn: string; steps: { from: number; to: number; materials: ProfileCost[] }[] }[];
    nodes: { id: string; name: string; nameEn: string; materials: ProfileCost[] }[];
    items: WuWaMaterial[];
  };
  sourceReview: NonNullable<WuWaCharacter['profileSource']>;
}

export const wuwaProfiles = rawProfiles as unknown as WuWaCharacterProfile[];
export const getWuWaProfile = (id: string) => wuwaProfiles.find(profile => profile.id === id);

/** Levels mean current unlocked cap → target cap. EXP and leveling credits are excluded. */
export function calculateWuWaProfile(id: string, options: {
  fromCap: number; toCap: number;
  skills: Record<string, { from: number; to: number }>;
  nodes: string[];
}): Record<string, number> | null {
  const profile = getWuWaProfile(id);
  if (!profile) return null;
  const caps = [20, 40, 50, 60, 70, 80, 90];
  if (!caps.includes(options.fromCap) || !caps.includes(options.toCap) || options.fromCap > options.toCap) throw new Error('Invalid ascension caps');
  const keys = new Set(profile.cultivation.skills.map(skill => skill.key));
  if (Object.keys(options.skills).some(key => !keys.has(key))) throw new Error('Unknown skill');
  const nodes = new Set(profile.cultivation.nodes.map(node => node.id));
  if (options.nodes.some(id => !nodes.has(id)) || new Set(options.nodes).size !== options.nodes.length) throw new Error('Invalid skill-tree nodes');
  const result: Record<string, number> = {};
  const add = (materials: ProfileCost[]) => { for (const m of materials) result[m.id] = (result[m.id] ?? 0) + m.quantity; };
  for (const phase of profile.cultivation.ascensions) {
    if (phase.atLevel >= options.fromCap && phase.maxLevel <= options.toCap) add(phase.materials);
  }
  for (const skill of profile.cultivation.skills) {
    const range = options.skills[skill.key];
    if (!range) continue;
    if (![range.from, range.to].every(n => Number.isInteger(n) && n >= 1 && n <= 10) || range.from > range.to) throw new Error('Invalid skill levels');
    for (const step of skill.steps) if (step.from >= range.from && step.to <= range.to) add(step.materials);
  }
  for (const node of profile.cultivation.nodes) if (options.nodes.includes(node.id)) add(node.materials);
  return result;
}
