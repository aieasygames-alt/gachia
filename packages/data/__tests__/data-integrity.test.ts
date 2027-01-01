import { describe, it, expect } from 'vitest';
import { readFileSync } from 'node:fs';
import { existsSync } from 'node:fs';
import { join } from 'node:path';
import { genshinCharacters, getGenshinCharacterById, getGenshinCharacterImage } from '../games/genshin/characters';
import { starrailCharacters, getStarRailCharacterById, getStarRailCharacterImage } from '../games/starrail/characters';
import { wuwaCharacters, getWuWaCharacterById, getWuWaCharacterImage } from '../games/wuwa/characters';
import { nteCharacters, getNteCharacterById, getNteCharacterImage } from '../games/nte/characters';
import { zzzCharacters, getZzzCharacterById, getZzzCharacterImage } from '../games/zzz/characters';
import { guihuanCharacters, getGuihuanCharacterById, getGuihuanCharacterImage } from '../games/guihuan/characters';
import { aniimoCharacters, getAniimoCharacterById, getAniimoCharacterEvolution, getAniimoCharacterImage } from '../games/aniimo/characters';
import { genshinGuides } from '../games/genshin/guides';
import { starrailGuides } from '../games/starrail/guides';
import { wuwaGuides } from '../games/wuwa/guides';
import { guides as nteGuides } from '../games/nte/guides';
import { zzzGuides } from '../games/zzz/guides';
import { aniimoGuides } from '../games/aniimo/guides';
import { aniimoRegions } from '../games/aniimo/regions';

describe('Genshin Impact', () => {
  it('all characters have required fields', () => {
    genshinCharacters.forEach((c) => {
      expect(c.id, `character missing id`).toBeTruthy();
      expect(c.name, `${c.id} missing name`).toBeTruthy();
      expect(c.element, `${c.id} missing element`).toBeTruthy();
      expect(c.rarity, `${c.id} missing rarity`).toBeGreaterThanOrEqual(4);
      expect(c.weaponType, `${c.id} missing weaponType`).toBeTruthy();
    });
  });

  it('all characters are findable by id', () => {
    genshinCharacters.forEach((c) => {
      expect(getGenshinCharacterById(c.id)).toBeDefined();
    });
  });

  it('all characters have image paths', () => {
    genshinCharacters.forEach((c) => {
      expect(getGenshinCharacterImage(c)).toContain('.webp');
    });
  });

  it('no duplicate ids', () => {
    const ids = genshinCharacters.map((c) => c.id);
    expect(new Set(ids).size).toBe(ids.length);
  });
});

describe('Cloudflare data assets', () => {
  const guideDatasets = [
    { game: 'genshin', guides: genshinGuides },
    { game: 'starrail', guides: starrailGuides },
    { game: 'wuwa', guides: wuwaGuides },
    { game: 'nte', guides: nteGuides },
    { game: 'zzz', guides: zzzGuides },
    { game: 'aniimo', guides: aniimoGuides },
  ];

  it.each(guideDatasets)('keeps the $game guide asset synchronized with the source data', ({ game, guides }) => {
    const assetPath = join(process.cwd(), `../../apps/web/public/data/${game}/raw-guides.json`);
    const publicGuides = JSON.parse(readFileSync(assetPath, 'utf8'));

    expect(publicGuides).toEqual(guides);
  });

  it.each(guideDatasets)('provides string tags for $game related-guide scoring', ({ guides }) => {
    expect(guides.length).toBeGreaterThan(0);

    for (const guide of guides) {
      expect(Array.isArray(guide.tags), `${guide.id} tags should be an array`).toBe(true);
      // Approved CMS-created Genshin guides intentionally begin without tags.
      // Keep legacy tag coverage and validate the scoring input for both forms.
      if (!guide.id.startsWith('cms-')) expect(guide.tags.length, `${guide.id} should have tags`).toBeGreaterThan(0);
      expect(guide.tags.every((tag) => typeof tag === 'string'), `${guide.id} tags should be strings`).toBe(true);
    }
  });
});

describe('Aniimo', () => {
  it('all characters have required fields', () => {
    aniimoCharacters.forEach((c) => {
      expect(c.id).toBeTruthy();
      expect(c.name).toBeTruthy();
      expect(c.element).toBeTruthy();
      expect(c.role).toBeTruthy();
      expect(c.stage).toBeTruthy();
    });
  });

  it('all characters are findable by id', () => {
    aniimoCharacters.forEach((c) => {
      expect(getAniimoCharacterById(c.id)).toBeDefined();
    });
  });

  it('normalizes optional evolution data for every detail page', () => {
    for (const character of aniimoCharacters) {
      expect(Array.isArray(getAniimoCharacterEvolution(character)), `${character.id} evolution should be safe to render`).toBe(true);
    }
  });

  it('all characters have image paths', () => {
    aniimoCharacters.forEach((c) => {
      expect(getAniimoCharacterImage(c)).toContain('/images/aniimo/characters/');
      expect(getAniimoCharacterImage(c)).toContain('.webp');
    });
  });

  it('all public image references exist', () => {
    for (const c of aniimoCharacters) {
      expect(existsSync(join(process.cwd(), `../../apps/web/public${c.image}`)), `${c.id} image should exist`).toBe(true);
    }
    for (const region of aniimoRegions) {
      expect(existsSync(join(process.cwd(), `../../apps/web/public${region.image}`)), `${region.id} image should exist`).toBe(true);
    }
  });

  it('no duplicate ids', () => {
    const ids = aniimoCharacters.map((c) => c.id);
    expect(new Set(ids).size).toBe(ids.length);
  });
});

describe('Honkai: Star Rail', () => {
  it('all characters have required fields', () => {
    starrailCharacters.forEach((c) => {
      expect(c.id).toBeTruthy();
      expect(c.name).toBeTruthy();
      expect(c.element).toBeTruthy();
      expect(c.rarity).toBeGreaterThanOrEqual(4);
    });
  });

  it('all characters are findable by id', () => {
    starrailCharacters.forEach((c) => {
      expect(getStarRailCharacterById(c.id)).toBeDefined();
    });
  });

  it('all characters have image paths', () => {
    starrailCharacters.forEach((c) => {
      expect(getStarRailCharacterImage(c)).toContain('.webp');
    });
  });

  it('no duplicate ids', () => {
    const ids = starrailCharacters.map((c) => c.id);
    expect(new Set(ids).size).toBe(ids.length);
  });
});

describe('Wuthering Waves', () => {
  it('all characters have required fields', () => {
    wuwaCharacters.forEach((c) => {
      expect(c.id).toBeTruthy();
      expect(c.name).toBeTruthy();
      expect(c.element).toBeTruthy();
      expect(c.rarity).toBeGreaterThanOrEqual(4);
    });
  });

  it('all characters are findable by id', () => {
    wuwaCharacters.forEach((c) => {
      expect(getWuWaCharacterById(c.id)).toBeDefined();
    });
  });

  it('all characters have image paths', () => {
    wuwaCharacters.forEach((c) => {
      expect(getWuWaCharacterImage(c)).toContain('.webp');
    });
  });

  it('no duplicate ids', () => {
    const ids = wuwaCharacters.map((c) => c.id);
    expect(new Set(ids).size).toBe(ids.length);
  });
});

describe('Infinity Nikki (NTE)', () => {
  it('all characters have required fields', () => {
    nteCharacters.forEach((c) => {
      expect(c.id).toBeTruthy();
      expect(c.name).toBeTruthy();
      expect(c.attribute).toBeTruthy();
    });
  });

  it('all characters are findable by id', () => {
    nteCharacters.forEach((c) => {
      expect(getNteCharacterById(c.id)).toBeDefined();
    });
  });

  it('all characters have image paths', () => {
    nteCharacters.forEach((c) => {
      expect(getNteCharacterImage(c)).toContain('.webp');
    });
  });

  it('no duplicate ids', () => {
    const ids = nteCharacters.map((c) => c.id);
    expect(new Set(ids).size).toBe(ids.length);
  });
});

describe('Zenless Zone Zero', () => {
  it('all characters have required fields', () => {
    zzzCharacters.forEach((c) => {
      expect(c.id).toBeTruthy();
      expect(c.name).toBeTruthy();
      expect(c.attribute).toBeTruthy();
      expect(c.rank).toMatch(/^(?:[SA]|独立)$/);
    });
  });

  it('all characters are findable by id', () => {
    zzzCharacters.forEach((c) => {
      expect(getZzzCharacterById(c.id)).toBeDefined();
    });
  });

  it('all characters have image paths', () => {
    zzzCharacters.forEach((c) => {
      expect(getZzzCharacterImage(c)).toContain('.webp');
    });
  });

  it('no duplicate ids', () => {
    const ids = zzzCharacters.map((c) => c.id);
    expect(new Set(ids).size).toBe(ids.length);
  });
});

describe('Guihun (归环)', () => {
  it('all characters have required fields', () => {
    guihuanCharacters.forEach((c) => {
      expect(c.id).toBeTruthy();
      expect(c.name).toBeTruthy();
      expect(c.element).toBeTruthy();
      expect(c.rarity).toBeGreaterThanOrEqual(3);
      expect(c.role).toBeTruthy();
    });
  });

  it('all characters have skills', () => {
    guihuanCharacters.forEach((c) => {
      expect(c.skills.normalAttack).toBeTruthy();
      expect(c.skills.skill).toBeTruthy();
      expect(c.skills.ultimate).toBeTruthy();
    });
  });

  it('all characters have recommended builds', () => {
    guihuanCharacters.forEach((c) => {
      expect(c.recommendedBuild.bestWeapon).toBeTruthy();
      expect(c.recommendedBuild.bestWeaponEn).toBeTruthy();
    });
  });

  it('all characters are findable by id', () => {
    guihuanCharacters.forEach((c) => {
      expect(getGuihuanCharacterById(c.id)).toBeDefined();
    });
  });

  it('all characters have image paths', () => {
    guihuanCharacters.forEach((c) => {
      expect(getGuihuanCharacterImage(c)).toContain('.webp');
    });
  });

  it('no duplicate ids', () => {
    const ids = guihuanCharacters.map((c) => c.id);
    expect(new Set(ids).size).toBe(ids.length);
  });
});

describe('Cross-game', () => {
  it('no duplicate ids across all games', () => {
    const allIds = [
      ...genshinCharacters.map((c) => `genshin_${c.id}`),
      ...starrailCharacters.map((c) => `starrail_${c.id}`),
      ...wuwaCharacters.map((c) => `wuwa_${c.id}`),
      ...nteCharacters.map((c) => `nte_${c.id}`),
      ...zzzCharacters.map((c) => `zzz_${c.id}`),
      ...guihuanCharacters.map((c) => `guihuan_${c.id}`),
    ];
    expect(new Set(allIds).size).toBe(allIds.length);
  });

  it('image base URL is set', async () => {
    const { IMAGE_BASE } = await import('../image-base');
    expect(IMAGE_BASE).toBeTruthy();
    expect(IMAGE_BASE).toMatch(/^https?:\/\//);
  });
});
