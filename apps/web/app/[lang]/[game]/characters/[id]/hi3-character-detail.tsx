import { Hi3FenghuangSources } from '@/components/wiki/hi3-fenghuang-sources';
import { Hi3CN92Source } from '@/components/wiki/hi3-cn92-source';
import { Hi3EntrySources } from '@/components/wiki/hi3-entry-sources';
import { GAMES, CATEGORY_LABELS } from '@gachia/core';
import type { SupportedLocale } from '@gachia/core';
import { notFound } from 'next/navigation';
import { Link } from '@/lib/i18n/navigation';
import { CharacterAvatar } from '@/components/wiki/character-avatar';
import { getHi3CharacterById, getHi3CharacterDescription, getHi3CharacterImage, getHi3CharacterName } from '@gachia/data/games/hi3/characters';
import type { Hi3Character } from '@gachia/data/games/hi3/types';
import { CharacterJsonLd, NextStepSection, Section } from './character-detail-shared';

function t(locale: SupportedLocale, zh: string, en: string, ja: string) {
  return locale === 'en' ? en : locale === 'ja' ? ja : zh;
}

function RelatedArchive({ character, locale }: { character: Hi3Character; locale: SupportedLocale }) {
  const isVita = character.id === 'vita-astralop';
  const isFenghuang = character.id === 'fenghuang-of-vicissitude';
  const entries = isVita ? [
    { href: '/hi3/weapons/fuyu-terminal', zh: '覆羽终端', en: '覆羽终端 (CN name)', ja: '覆羽终端（中国版名称）', detailZh: '孑遗千星9.2推荐神之键；薇塔是协同者，不使用该武器出战。', detailEn: 'CN9.2 Divine Key for 孑遗千星. Vita is an AstralOp, not its weapon user.', detailJa: '中国9.2の孑遗千星用神の鍵。薇塔は協同者で、この武器の使用キャラではありません。' },
    { href: '/hi3/version', zh: '国服9.2协同资料', en: 'CN v9.2 support records', ja: '中国9.2協同資料', detailZh: '核对无存之仪与孑遗千星队长条件。', detailEn: 'Check CN team and leader conditions.', detailJa: '中国版の編成・リーダー条件を確認。' },
    { href: '/hi3/guides/v9-0-resource-returnee-checklist', zh: '国服9.2资源与奖励', en: 'CN v9.2 resources and rewards', ja: '中国9.2資源・報酬', detailZh: '返卡、试玩与养成奖励分别核条件。', detailEn: 'Separate card returns, trial rewards and growth conditions.', detailJa: 'カード返還・体験・育成報酬の条件を区別。' },
  ] : isFenghuang
    ? [
      { href: '/hi3/weapons/vermillion-liuli', zh: '琉璃朱燧', en: 'Vermillion Liuli', ja: '琉璃朱燧（中国版名称）', detailZh: '9.0 公开的新拳套。', detailEn: 'The v9.0 announced fist weapon.', detailJa: 'Ver.9.0で公開された新拳套。' },
      { href: '/hi3/weapons/vermillion-liuli-full-burn', zh: '琉璃朱燧·开', en: 'Vermillion Liuli: Full Burn', ja: '琉璃朱燧·开（中国版名称）', detailZh: '琉璃朱燧对应的超限神之键，条件以客户端为准。', detailEn: 'Vermillion Liuli’s PRI-ARM; verify requirements in the client.', detailJa: '琉璃朱燧の超限神の鍵。条件はクライアントで確認。' },
      { href: '/hi3/version#stigma-weeping-philosopher', zh: '赫拉克利特（泣之哲人）圣痕', en: 'Weeping Philosopher stigma set', ja: '赫拉克利特／泣之哲人（中国版名称）', detailZh: '进入版本档案核对套装与锻造参考。', detailEn: 'Open the archive for the set and crafting reference.', detailJa: 'セットと鍛造参考はアーカイブで確認。' },
    ]
    : [
      { href: '/hi3/version', zh: '希娜狄雅协同资料', en: 'Senadina synergy archive', ja: 'Senadina連携資料', detailZh: '命运之轮协同者定位与9.1队长条件。', detailEn: 'Wheel of Destiny AstralOp role and the v9.1 leader condition.', detailJa: 'Wheel of Destiny向けAstralOpと9.1リーダー条件。' },
      { href: '/hi3/guides/v9-0-resource-returnee-checklist', zh: '协同者补给核对', en: 'AstralOp supply checks', ja: 'AstralOp補給の確認', detailZh: '先确认当前池子、期限、保底与队伍缺口。', detailEn: 'Confirm the live pool, end time, pity text, and team gap first.', detailJa: '現在の補給、終了時刻、天井、編成不足を先に確認。' },
      { href: '/hi3/items/ether-fuel', zh: '以太燃素与锻造', en: 'Ether Fuel and crafting', ja: 'エーテル燃料と鍛造', detailZh: '查看与圣痕锻造有关的官方公告参考。', detailEn: 'Review the official-announcement reference for stigma crafting.', detailJa: '聖痕鍛造に関する公式告知の参考を確認。' },
    ];

  return (
    <Section title={isVita ? t(locale, '国服9.2关联资料', 'Related CN v9.2 records', '中国版9.2関連資料') : isFenghuang ? t(locale, '9.0 关联档案', 'Related v9.0 archive', 'Ver.9.0 関連アーカイブ') : t(locale, '9.0 / 9.1 关联资料', 'Related v9.0 / v9.1 records', 'Ver.9.0 / 9.1 関連資料')}>
      <div className="grid gap-3 md:grid-cols-3">
        {entries.map((entry) => (
          <Link key={entry.href} href={entry.href} className="rounded-lg border border-game-border bg-game-surface p-4 hover:border-game-primary">
            <h2 className="font-semibold text-game-text">{t(locale, entry.zh, entry.en, entry.ja)}</h2>
            <p className="mt-2 text-sm leading-6 text-game-text-muted">{t(locale, entry.detailZh, entry.detailEn, entry.detailJa)}</p>
          </Link>
        ))}
      </div>
    </Section>
  );
}

function Hi3CharacterDetail({ character, locale }: { character: Hi3Character; locale: SupportedLocale }) {
  const name = getHi3CharacterName(character, locale);
  const description = getHi3CharacterDescription(character, locale);
  const image = getHi3CharacterImage(character);

  return (
    <div>
      <CharacterJsonLd
        gameId="hi3"
        locale={locale}
        name={name}
        description={description}
        charId={character.id}
        image={image}
        tags={[character.typeEn, character.damageTypeEn, character.weaponTypeEn, `v${character.releaseVersion}`]}
      />
      <nav aria-label="Breadcrumb" className="mb-4 text-sm text-game-text-muted">
        <Link href="/hi3" className="hover:text-game-primary">{GAMES.hi3.name[locale]}</Link>
        <span className="px-1">/</span>
        <Link href="/hi3/characters" className="hover:text-game-primary">{CATEGORY_LABELS.characters?.[locale] ?? 'Characters'}</Link>
        <span className="px-1">/</span>
        <span className="text-game-text">{name}</span>
      </nav>

      <div className="mb-8 flex flex-col gap-6 md:flex-row">
        <div className="shrink-0 overflow-hidden rounded-lg border border-game-border bg-game-surface">
          <CharacterAvatar src={image} alt={name} element={character.damageType} className="h-56 w-56 object-cover" />
        </div>
        <div className="max-w-3xl">
          <p className="text-xs font-semibold uppercase tracking-wide text-game-primary">{t(locale, '官方已核验条目', 'Officially verified entry', '公式確認済みエントリー')}</p>
          <h1 className="mt-1 text-3xl font-bold text-game-text">{name}</h1>
          <div className="mt-3 flex flex-wrap gap-2 text-sm">
            <span className="rounded bg-game-primary/15 px-2 py-1 text-game-primary">{character.rank}{t(locale, '级', '-Rank', '級')}</span>
            <span className="rounded bg-game-surface-alt px-2 py-1 text-game-text-muted">{character.typeEn}</span>
            <span className="rounded bg-game-surface-alt px-2 py-1 text-game-text-muted">{character.damageTypeEn}</span>
            <span className="rounded bg-game-surface-alt px-2 py-1 text-game-text-muted">{character.weaponTypeEn}</span>
            <span className="rounded bg-game-surface-alt px-2 py-1 text-game-text-muted">v{character.releaseVersion}</span>
          </div>
          <p className="mt-4 text-sm leading-7 text-game-text-muted">{description}</p>
        </div>
      </div>

      <Section title={t(locale, '已公开定位', 'Published role', '公開済みの役割')}>
        <div className="grid gap-3 md:grid-cols-2">
          {character.skills.map((skill) => (
            <article key={skill.nameEn} className="rounded-lg border border-game-border bg-game-surface p-4">
              <h2 className="font-semibold text-game-text">{locale === 'en' ? skill.nameEn : locale === 'ja' ? skill.nameJa : skill.name}</h2>
              <p className="mt-2 text-sm leading-6 text-game-text-muted">{locale === 'en' ? skill.descriptionEn : locale === 'ja' ? skill.descriptionJa : skill.description}</p>
            </article>
          ))}
        </div>
      </Section>

      <Section title={t(locale, '资料边界', 'Data scope', '情報の範囲')}>
        <div className="rounded-lg border border-game-border bg-game-surface p-4 text-sm leading-6 text-game-text-muted">
          {t(locale, '本页只整理官方公告直接确认的定位。补给期限、完整技能数值、晋升材料和当前配队，请以客户端及最新官方公告为准。', 'This page records only positioning directly confirmed in official notices. Use the client and latest official notices for supply timing, full skill values, upgrade materials, and live teams.', '本ページは公式告知で直接確認できる役割のみを整理します。補給期間、全スキル数値、育成素材、現在の編成はクライアントと最新公式告知を確認してください。')}
        </div>
      </Section>

      {character.id === 'fenghuang-of-vicissitude' && <Hi3FenghuangSources locale={locale} current={character.id} />}
      {character.id === 'vita-astralop' && <Hi3CN92Source locale={locale} image={character.sourceImage} />}
      {character.id === 'senadina-astralop' && <Hi3EntrySources locale={locale} />}
      <RelatedArchive character={character} locale={locale} />

      <NextStepSection locale={locale} gameId="hi3" />
    </div>
  );
}

export function Hi3CharacterDetailPage({ id, locale }: { id: string; locale: SupportedLocale }) {
  const character = getHi3CharacterById(id);
  if (!character) notFound();
  return <Hi3CharacterDetail character={character} locale={locale} />;
}
