import { rocoJinieMetadata } from '@/components/wiki/roco-jinie-profiles';
import { ROCO_PROFILE_PUBLICATION } from '@gachia/data/cms/roco-profiles';
import { anantaCharacterMetadata } from '@/components/wiki/ananta-character-review';
import { getAnantaCharacterById, isAnantaProfileReviewed } from '@gachia/data/games/ananta/characters';
import { GAMES, LOCALES, CATEGORY_LABELS } from '@gachia/core';

import { ChevronRight } from 'lucide-react';

import type { GameId, SupportedLocale } from '@gachia/core';

import { notFound } from 'next/navigation';

import { buildCharacterJsonLd } from '@/lib/jsonld';

import { getCharacterMetaData, getCharactersForStaticParams } from '@/lib/game-data/characters';

import { Link } from '@/lib/i18n/navigation';

import { CharacterAvatar } from '@/components/wiki/character-avatar';

import { CHARACTER_META_OVERRIDES } from './character-detail-shared';
import { ensureMetaLength, isAniimoCharacterIndexable, isContentUnderReview } from '@/lib/seo-metadata';
import { getAniimoCharacterById } from '@gachia/data/games/aniimo/characters';
import { STARRAIL_CMS_CHARACTERS } from '@gachia/data/cms/starrail-character';
import { ZZZ_PROFILE_REVIEWS } from '@gachia/data/cms/zzz-profiles';
import { StarRailCmsCharacter, starRailCharacterMetadata } from '@/components/wiki/starrail-cms-character';

export const dynamicParams = false;


type Props = {
  params: Promise<{ lang: string; game: string; id: string }>;
};

function validateGameId(game: string): GameId {
  if (game in GAMES) return game as GameId;
  notFound();
}

function validateLocale(lang: string): SupportedLocale {
  if (LOCALES.includes(lang as SupportedLocale)) return lang as SupportedLocale;
  return 'zh';
}

export async function generateStaticParams() {
  const gameIds = ['nte', 'starrail', 'wuwa', 'zzz', 'hi3', 'guihuan', 'ananta', 'endfield', 'sea', 'roco', 'roco-cn', 'aniimo'] as const;
  const entries = await Promise.all(
    gameIds.map(async (gameId) => ({
      gameId,
      characters: await getCharactersForStaticParams(gameId),
    })),
  );

  const legacyRocoIDs = new Set(entries.find(entry => entry.gameId === 'roco')?.characters.map(character => character.id));
  const newRocoProfiles = ROCO_PROFILE_PUBLICATION?.records.filter(record => !legacyRocoIDs.has(record.structuredValue.id)) ?? [];
  return [...LOCALES.flatMap(lang => newRocoProfiles.map(record => ({ lang, game: 'roco', id: record.structuredValue.id }))), ...LOCALES.flatMap(lang => Object.keys(STARRAIL_CMS_CHARACTERS).map(id => ({ lang, game: 'starrail', id }))), ...entries.flatMap(({ gameId, characters }) =>
    LOCALES.flatMap((lang) => characters.map((char) => ({ lang, game: gameId, id: char.id }))),
  )];
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string; game: string; id: string }>;
}) {
  const { lang, game, id } = await params;
  const locale = lang as SupportedLocale;
  const gameId = game as GameId;
  if (gameId === 'starrail' && Object.hasOwn(STARRAIL_CMS_CHARACTERS, id)) return starRailCharacterMetadata(locale, id as keyof typeof STARRAIL_CMS_CHARACTERS);
  if (gameId === 'roco') {
    const profileMetadata = rocoJinieMetadata(locale, id);
    if (profileMetadata) return profileMetadata;
  }
  const meta = await getCharacterMetaData(gameId, id, locale);
  if (!meta) return {};
  if (gameId === 'ananta') {
    const character = getAnantaCharacterById(id);
    if (character && isAnantaProfileReviewed(character)) return anantaCharacterMetadata(locale, character);
  }

  if (gameId === 'aniimo') {
    const character = getAniimoCharacterById(id);
    if (!isAniimoCharacterIndexable(character, locale)) {
      return {
        robots: { index: false, follow: true },
      };
    }
  }

  const gameName = GAMES[gameId]?.name[locale] ?? gameId;
  const override = CHARACTER_META_OVERRIDES[`${gameId}/${id}`]?.[locale];
  const alternates = {
    canonical: `https://gachia.com/${locale}/${gameId}/characters/${id}`,
    languages: {
      'zh-Hans': `https://gachia.com/zh/${gameId}/characters/${id}`,
      en: `https://gachia.com/en/${gameId}/characters/${id}`,
      ja: `https://gachia.com/ja/${gameId}/characters/${id}`,
      'x-default': `https://gachia.com/zh/${gameId}/characters/${id}`,
    },
  };
  const openGraph = {
    title: meta.name,
    images: [{ url: `/images/og/${gameId}.webp`, width: 1200, height: 630, alt: meta.name }],
    locale: locale === 'zh' ? 'zh_CN' : locale === 'ja' ? 'ja_JP' : 'en_US',
  };

  if (gameId === 'hi3') {
    const title = locale === 'zh' ? `${meta.name}公告资料 — 崩坏3定位与条件` : locale === 'ja' ? `${meta.name} 告知資料 — 崩壊3rd` : `${meta.name} Notice Profile — Honkai Impact 3rd`;
    const description = locale === 'zh' ? '官方公告定位与已核条件，区服和版本以条目来源为准。完整技能倍率、材料与当前账号资格仍须在客户端核对。' : locale === 'ja' ? '公式告知の役割と条件。サーバーと版は各出典を確認。全倍率・素材・本人の資格はゲーム内で確認。未確認の訳名は中国語原名です。' : 'Notice roles and conditions; server scope follows each source. Check full multipliers, materials and eligibility in the client. Unchecked names stay in Chinese.';
    return { title, description, alternates, openGraph: { ...openGraph, title, description, images: [{ url: '/images/og/hi3.webp', width: 1024, height: 1024, alt: meta.name }] } };
  }

  if (gameId === 'wuwa' && meta.foundationSource) {
    const title = locale === 'zh' ? `${meta.name}基础资料 — 鸣潮国服角色图鉴`
      : locale === 'ja' ? `${meta.name} 基本情報 — 鳴潮・中国版` : `${meta.name} Basic Profile — Wuthering Waves CN`;
    const description = locale === 'zh' ? `${meta.description} 国服基础资料与官方获取途径；技能、面板、材料与配装尚未补齐。`
      : locale === 'ja' ? '中国版の公式資料に基づく基本情報。未確認の訳名・紹介文は中国語で表示。スキル、素材、ビルドは未収録です。'
      : 'Basic profile from official CN sources. Unverified names and descriptions use Chinese. Skills, stats, materials and builds are not yet available.';
    return { title, description, robots: { index: Boolean(meta.localizedFoundation), follow: true },
      alternates: { canonical: alternates.canonical }, openGraph: { ...openGraph, title, description } };
  }

  if (gameId === 'zzz' && ZZZ_PROFILE_REVIEWS[id]) {
    const title = locale === 'zh'
      ? `${meta.name}角色资料 — ${gameName}基础资料核验`
      : locale === 'ja'
        ? `${meta.name}キャラ情報 — ${gameName}基本情報確認`
        : `${meta.name} Profile — ${gameName} Basic Information`;
    const description = ensureMetaLength(meta.description, locale);
    return { title, description, alternates, openGraph: { ...openGraph, title, description } };
  }

  if (isContentUnderReview(meta)) return {
    title: `${meta.name} — ${locale === 'zh' ? '资料待核实' : locale === 'ja' ? '資料確認中' : 'Information Under Review'}`,
    description: ensureMetaLength(meta.description, locale),
    robots: { index: false, follow: true },
    alternates: { canonical: alternates.canonical },
    openGraph: { title: meta.name, description: meta.description, url: alternates.canonical },
  };
  if (override) return { ...override, openGraph, alternates };

  const roleParts = [meta.elementLabel, meta.weaponLabel, meta.pathLabel, meta.specialtyLabel].filter(Boolean).join(' ');
  const title = locale === 'zh'
    ? `${meta.name}配装攻略 — ${gameName}角色、武器与配队推荐`
    : locale === 'ja'
      ? `${meta.name}ビルド攻略 — ${gameName}キャラ・武器・編成`
      : `${meta.name} Build Guide — ${gameName} Character, Weapons & Teams`;
  const baseDescription = locale === 'zh'
    ? `${meta.name}${roleParts ? `（${roleParts}）` : ''}配装攻略：角色定位、推荐武器、套装、材料、技能、配队和培养优先级。${meta.tierRank ? `${meta.tierRank} Tier。` : ''}`
    : locale === 'ja'
      ? `${meta.name}${roleParts ? ` (${roleParts})` : ''} のビルド攻略。役割、武器、セット、素材、スキル、編成、育成優先度を整理。${meta.tierRank ? `${meta.tierRank} Tier.` : ''}`
      : `${meta.name}${roleParts ? ` (${roleParts})` : ''} build guide for ${gameName}: role, best weapons, sets, materials, skills, teams, and investment priority. ${meta.tierRank ? `${meta.tierRank} tier.` : ''}`;
  const description = ensureMetaLength(
    baseDescription.length >= 120 ? baseDescription : `${baseDescription} ${meta.description}`,
    locale,
  );

  return { title, description, openGraph, alternates };
}
export default async function CharacterDetailPage({ params }: Props) {
  const { lang, game, id } = await params;
  const gameId = validateGameId(game);
  const locale = validateLocale(lang);

  switch (gameId) {
    case 'starrail': {
      if (Object.hasOwn(STARRAIL_CMS_CHARACTERS, id)) return <StarRailCmsCharacter id={id as keyof typeof STARRAIL_CMS_CHARACTERS} locale={locale} />;
      const mod = await import('./starrail-character-detail');
      return <mod.StarRailCharacterDetailPage id={id} locale={locale} />;
    }
    case 'nte': {
      const mod = await import('./nte-character-detail');
      return <mod.NteCharacterDetailPage id={id} locale={locale} />;
    }
    case 'wuwa': {
      const mod = await import('./wuwa-character-detail');
      return <mod.WuWaCharacterDetailPage id={id} locale={locale} />;
    }
    case 'zzz': {
      const mod = await import('./zzz-character-detail');
      return <mod.ZzzCharacterDetailPage id={id} locale={locale} />;
    }
    case 'hi3': {
      const mod = await import('./hi3-character-detail');
      return <mod.Hi3CharacterDetailPage id={id} locale={locale} />;
    }
    case 'guihuan': {
      const mod = await import('./guihuan-character-detail');
      return <mod.GuihuanCharacterDetailPage id={id} locale={locale} />;
    }
    case 'ananta': {
      const mod = await import('./ananta-character-detail');
      return <mod.AnantaCharacterDetailPage id={id} locale={locale} />;
    }
    case 'endfield': {
      const mod = await import('./endfield-character-detail');
      return <mod.EndfieldCharacterDetailPage id={id} locale={locale} />;
    }
    case 'sea': {
      const mod = await import('./sea-character-detail');
      return <mod.SeaCharacterDetailPage id={id} locale={locale} />;
    }
    case 'roco':
    case 'roco-cn': {
      const mod = await import('./roco-character-detail');
      return gameId === 'roco'
        ? <mod.RocoCharacterDetailPage id={id} locale={locale} />
        : <mod.RocoCnCharacterDetailPage id={id} locale={locale} />;
    }
    case 'aniimo': {
      const mod = await import('./aniimo-character-detail');
      return <mod.AniimoCharacterDetailPage id={id} locale={locale} />;
    }
    default:
      notFound();
  }
}
