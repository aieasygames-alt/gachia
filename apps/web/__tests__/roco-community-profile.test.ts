import { renderToStaticMarkup } from 'react-dom/server';
import { createElement } from 'react';
import { describe, expect, it } from 'vitest';
import { RocoCommunityProfile } from '../components/wiki/roco-community-profile';

describe('Roco community source boundary', () => {
  it.each(['zh', 'en', 'ja'] as const)('renders version, sources, mechanics and evaluation limits in %s', locale => {
    for (const id of ['sparka', 'cerulla', 'meevy', 'dimo', 'vargyr', 'duckiji']) {
      const html = renderToStaticMarkup(createElement(RocoCommunityProfile, { id, locale }));
      expect(html).toContain('data-community-scope="cn-reference"');
      expect(html).toContain('2026-12-02 snapshot');
      expect(html).toContain('wiki.biligame.com');
      expect(html).toMatch(/href="https:\/\/wiki\.biligame\.com\/nrc\/[^"?]+"/);
      expect(html).toMatch(/\?oldid=\d+/);
      expect(html).toContain('rocokingdomworld.org/tier-list');
      expect(html).toContain('<table');
      expect(html).toContain('scope="col"');
      expect(html).toContain('scope="row"');
      expect(html).toContain(locale === 'zh' ? '国际服' : locale === 'ja' ? '国際版' : 'global');
    }
  });
  it('does not fabricate community mechanics for the other profiles or legacy identities', () => {
    for (const id of ['meewee', 'blazehound', 'catapawn', 'dustler']) expect(renderToStaticMarkup(createElement(RocoCommunityProfile, { id, locale: 'zh' }))).toBe('');
  });
  it.each(['zh', 'en', 'ja'] as const)('keeps situational training examples readable and inside editorial scope in %s', locale => {
    for (const id of ['sparka', 'cerulla', 'meevy', 'dimo'] as const) {
      const html = renderToStaticMarkup(createElement(RocoCommunityProfile, { id, locale }));
      const assessment = /data-community-section="assessment"[^>]*>([\s\S]*?)<\/div>/.exec(html)?.[1] ?? '';
      expect(assessment.match(/<p\b/g)).toHaveLength(({ sparka: 13, cerulla: 13, meevy: 14, dimo: 16 })[id]);
      const acquisition = /data-community-section="acquisition"[^>]*>([\s\S]*?)<\/div>/.exec(html)?.[1] ?? '';
      expect(acquisition.match(/<p\b/g)).toHaveLength(({ sparka: 17, cerulla: 17, meevy: 21, dimo: 19 })[id]);
      const learningMoves = {
        sparka: ['Wind Arrow', 'Gust', 'Maelstrom', 'Wind Strider', 'Slander', 'Stealth Strike', 'Power Devour', 'Dragon Rend', 'Squash', 'Intercept', 'Piercing Gaze', 'Rewrite', 'Mind Jolt', 'Forged Bill', '火焰箭', '火血脉'],
        cerulla: ['Frostwind', 'Chilling Wind', 'Instant Freeze', 'Frozen World', 'Ice Wall', 'Dimensional Strike', 'Mana Burst', 'Blitz', 'Skill Roulette', 'Preemptive Guard', 'Wavecraft', 'Painseeker', 'Scare Off', 'Moistening Grace', '蜡质膜', '草血脉'],
        meevy: ['Poison Swamp', 'Corrosive Acid', 'Miasma Spray', 'Poison Spore', 'Corrosion', 'Venom', 'Piercing Shot', 'Skylight', 'Sunbask', 'Heavy Strike', 'Transplant', 'Skill Roulette', 'Stress Response', 'Lullaby', 'Mind Jolt', 'Fiberization', 'Severing Blow', '维管束重构', '蓄水', '水血脉'],
        dimo: ['Bloop', 'Skyflood', 'Moistening Grace', 'Blazing Blow', 'Scorch Assault', 'Rage', 'Vine Strangle', 'Sproutstrike', 'Oxygen Infusion', 'Electric Arc', 'Stomp', 'Implosion', 'Frostwind', 'Skill Roulette', 'Preemptive Guard', 'Menace', '折线冲击', '光血脉'],
      } as const;
      for (const name of learningMoves[id]) expect(acquisition).toContain(name);
      expect(acquisition).toContain('Lv.15');
      expect(acquisition).toContain(locale === 'zh' ? '不是全体到15级自动学' : locale === 'ja' ? '全精霊の自動習得ではありません' : 'not every spirit');
      expect(acquisition).toContain(locale === 'zh' ? '国际服实装均未核' : locale === 'ja' ? '国際版実装は未確認' : 'global availability unverified');
      const newMoves = {
        sparka: ['Ablaze Chariot', 'Warm Up', 'Scorch Assault', 'Mountain Fire'],
        cerulla: ['Spring Gush', 'Rainfall', 'Tide', 'Skyflood'],
        meevy: ['Spore', 'Cactus Spike', 'Abundance', 'Photosynthesis', 'Converging Beam'],
        dimo: ['Frostclaw', 'Hot Sand', 'Telekinetic Burst', 'Clear Sky', 'Overexposure', 'Light Blade', 'Refraction'],
      } as const;
      for (const name of newMoves[id]) expect(assessment).toContain(name);
      expect(assessment).toContain(({ sparka: '13/13', cerulla: '13/13', meevy: '16/16', dimo: '19/19' })[id]);
      expect(assessment).toContain(locale === 'zh' ? '补充技能5' : locale === 'ja' ? '追加技5' : 'Extra skill 5');
      expect(assessment).toContain(locale === 'zh' ? '情境三' : locale === 'ja' ? '状況3' : 'Situation 3');
      expect(assessment).toContain(locale === 'zh' ? '编辑分析' : locale === 'ja' ? '編集部考察' : 'editorial analysis');
      expect(assessment).toContain(locale === 'zh' ? '国际服' : locale === 'ja' ? '国際版' : 'global');
    }
    for (const id of ['vargyr', 'duckiji']) {
      const html = renderToStaticMarkup(createElement(RocoCommunityProfile, { id, locale }));
      const assessment = /data-community-section="assessment"[^>]*>([\s\S]*?)<\/div>/.exec(html)?.[1] ?? '';
      expect(assessment.match(/<p\b/g)).toHaveLength(9);
      const acquisition = /data-community-section="acquisition"[^>]*>([\s\S]*?)<\/div>/.exec(html)?.[1] ?? '';
      expect(acquisition.match(/<p\b/g)).toHaveLength(1);
      expect(assessment).toContain(locale === 'zh' ? '补充技能5' : locale === 'ja' ? '追加技5' : 'Extra skill 5');
      expect(assessment).toContain(locale === 'zh' ? '国际服' : locale === 'ja' ? '国際版' : 'global');
      expect(html.match(/<tr\b/g)).toHaveLength(9); // Eight selected moves and the header row.
      for (const name of id === 'vargyr' ? ['Greed', 'Defense', 'Power Devour', 'Malicious Escape', 'Rend'] : ['Tail Sweep', 'Spinning Strike', 'Warm-Up', 'Mass Crush', 'Swiftstride']) expect(assessment).toContain(name);
      if (id === 'vargyr') expect(html).toContain(locale === 'ja' ? '悪魔狼王の信物' : '恶魔狼王的信物');
    }
  });
});
