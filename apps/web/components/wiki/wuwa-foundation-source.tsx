import type { SupportedLocale } from '@gachia/core';
import type { WuWaCharacter } from '@gachia/data/games/wuwa/types';
import { wuwaCharacterMedia } from '@gachia/data/games/wuwa/character-media';

export function WuWaFoundationSource({ character, locale }: { character: WuWaCharacter; locale: SupportedLocale }) {
  const source = character.foundationSource;
  if (!source) return null;
  const missingName = locale === 'en' ? !character.nameEn : locale === 'ja' ? !character.nameJa : false;
  // The existing Japanese description helper falls back to English, then Chinese.
  const chineseDescription = locale !== 'zh' && !character.descriptionEn;
  const media = wuwaCharacterMedia[character.id];
  return <aside data-wuwa-foundation-source className="mt-4 space-y-2 rounded-md border border-game-border bg-game-surface px-3 py-3 text-xs leading-relaxed text-game-text-muted">
    <p><strong className="text-game-text">{locale === 'zh' ? '国服基础资料' : locale === 'ja' ? '中国版の基本情報' : 'CN basic profile'}</strong>
      {' · '}{source.checkedOn}</p>
    <p>{character.profileSource
      ? locale === 'zh' ? '身份信息依据国服官方资料；技能、Lv.90裸装面板、突破与技能材料已按Encore 3.8社区数据库补齐（2026-11-28）。数值尚无官方文本交叉确认；配装与强度排名仍待评估。' : locale === 'ja' ? '基本情報は中国版公式資料に基づきます。スキル・Lv.90基礎値・素材はEncore 3.8コミュニティデータで補完（2026-11-28）。数値は公式テキスト未照合。ビルドとTier評価は準備中です。' : 'Identity follows official CN sources. Skills, naked Lv.90 stats, ascension and skill materials use Encore 3.8 community data, checked November 28. Numerical values lack official text cross-checks; builds and tier ratings remain pending.'
      : locale === 'zh' ? '依据国服官方资料整理。技能、Lv.90面板、材料、配装和强度排名尚未补齐；请勿据此预刷材料。' : locale === 'ja' ? '中国版の公式資料に基づく基本情報です。スキル、Lv.90ステータス、素材、ビルド、Tier評価は未収録です。素材の事前収集には使わないでください。' : 'Based on official CN sources. Skills, Lv.90 stats, materials, builds and tier ratings are not yet available. Verify materials in the game before farming.'}</p>
    {(missingName || chineseDescription) && <p data-source-language="zh-Hans">{locale === 'ja' ? '未確認の訳名・紹介文は中国語原文を表示しています。中国版の情報であり、日本版の名称や提供状況を確認したものではありません。' : 'Unverified localized names and descriptions are shown in the original Chinese. CN information does not confirm global names or availability.'}</p>}
    {character.acquisition && <p>{locale === 'zh' ? '官方获取途径：' : locale === 'ja' ? '中国版での入手方法：' : 'Acquisition (CN): '}<span lang="zh-Hans">{character.acquisition}</span></p>}
    <ul className="flex flex-wrap gap-x-4 gap-y-1">
      {source.sources.map((url, i) => <li key={url}><a href={url} target="_blank" rel="noopener noreferrer" className="text-game-primary underline">{locale === 'zh' ? '官方资料' : locale === 'ja' ? '中国版公式資料' : 'Official CN source'} {i + 1}</a></li>)}
      {media && <li><a href={media.source} target="_blank" rel="noopener noreferrer" className="text-game-primary underline">{locale === 'zh' ? '官网角色立绘' : locale === 'ja' ? '公式キャラクター画像' : 'Official character artwork'}</a></li>}
      {character.profileSource?.sources.map((url, i) => <li key={url}><a href={url} target="_blank" rel="noopener noreferrer" className="text-game-primary underline">{locale === 'zh' ? 'Encore社区数据' : 'Encore community data'} {i + 1}</a></li>)}
    </ul>
  </aside>;
}
