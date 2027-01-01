import type { SupportedLocale } from '@gachia/core';
import { getRocoCommunityProfile } from '@gachia/data/cms/roco-community';

const COPY = {
  zh: { title: '技能、进化与培养：社区资料参考', checked: '资料核对', trait: '特性', skills: '关键技能节选', level: '等级', name: '技能', power: '威力', energy: '能耗', effect: '效果', evolution: '进化路线', acquisition: '获取方式与技能学习（来源记载）', assessment: '培养方向（编辑分析）', ranking: '强度排名：来源方法与局限', sources: '查看原始资料', primary: 'BiliWiki 原始数据', translated: '社区英文图鉴与获取说明', tiers: '社区种族值分档', note: '中文技能名沿用国服；英文名为社区用语，日文效果为编辑翻译。此处为关键技能节选，不是完整技能表；“永久”沿用来源措辞，不表示跨对局或账号永久保存。' },
  en: { title: 'Skills, Evolution and Training: Community References', checked: 'Sources checked', trait: 'Trait', skills: 'Selected key skills', level: 'Level', name: 'Skill', power: 'Power', energy: 'Energy', effect: 'Effect', evolution: 'Evolution path', acquisition: 'Acquisition and skill learning — source notes', assessment: 'Training direction — editorial analysis', ranking: 'Rankings: methodology and limits', sources: 'Read the original sources', primary: 'BiliWiki source dataset', translated: 'Fan English dex and acquisition notes', tiers: 'Fan stat-total tiers', note: 'Chinese skill names follow the CN dataset; English names are community terminology and Japanese effects are editorial translations. This is a selection, not a full movepool. “Permanent” follows the source wording and does not establish persistence between battles or on the account.' },
  ja: { title: 'スキル・進化・育成：コミュニティ資料', checked: '出典確認', trait: '特性', skills: '主なスキル抜粋', level: 'Lv', name: 'スキル', power: '威力', energy: '消費', effect: '効果', evolution: '進化ルート', acquisition: '入手方法と技の習得（出典記載）', assessment: '育成方向（編集部考察）', ranking: '強さの順位：評価方法と限界', sources: '原資料を見る', primary: 'BiliWiki原データ', translated: '英語ファン図鑑・入手情報', tiers: '能力合計によるファン分類', note: '中国語の技名は中国版、英語名はコミュニティ表記、効果の日本語は編集翻訳です。全技一覧ではありません。「永続」は出典の表記で、対戦間・アカウントへの永続保存を意味しません。' },
};
export function RocoCommunityProfile({ id, locale }: { id: string; locale: SupportedLocale }) {
  const p = getRocoCommunityProfile(id);
  if (!p) return null;
  const copy = COPY[locale];
  return <section data-roco-community-profile={p.id} className="mb-8 rounded-md border border-game-border bg-game-surface p-5">
    <h2 className="mb-2 text-lg font-semibold text-game-text">{copy.title}</h2>
    <p className="mb-3 text-xs text-game-text-muted">{p.version} · {copy.checked}: <time dateTime={p.checkedAt}>{p.checkedAt}</time></p>
    <p data-community-scope={p.scope} className="mb-5 text-sm leading-relaxed text-game-text-muted">{p.versionNote[locale]}</p>
    <h3 className="mb-2 font-semibold text-game-text">{copy.trait}</h3><p className="mb-5 text-sm leading-relaxed text-game-text-muted">{p.trait[locale]}</p>
    <h3 className="mb-3 font-semibold text-game-text">{copy.skills}</h3>
    <div className="mb-3 overflow-x-auto"><table className="w-full min-w-[620px] text-left text-sm"><thead><tr>{[copy.level, copy.name, copy.power, copy.energy, copy.effect].map(label => <th key={label} scope="col" className="border-b border-game-border px-2 py-2 text-game-text">{label}</th>)}</tr></thead>
      <tbody>{p.skills.map(skill => <tr key={skill.nameEn}><td className="border-b border-game-border px-2 py-3 text-game-text-muted">{skill.level}</td><th scope="row" className="border-b border-game-border px-2 py-3 font-medium text-game-text">{skill.nameEn}<span className="block text-xs text-game-text-muted">{skill.nameZh}</span></th><td className="border-b border-game-border px-2 py-3 text-game-text-muted">{skill.power ?? '—'}</td><td className="border-b border-game-border px-2 py-3 text-game-text-muted">{skill.energy}</td><td className="border-b border-game-border px-2 py-3 leading-relaxed text-game-text-muted">{skill.effect[locale]}</td></tr>)}</tbody></table></div>
    <p className="mb-5 text-xs leading-relaxed text-game-text-muted">{copy.note}</p>
    {(['evolution', 'acquisition', 'assessment', 'ranking'] as const).map(key => <div key={key} data-community-section={key} className="mb-5"><h3 className="mb-2 font-semibold text-game-text">{copy[key]}</h3>{(key === 'assessment' || key === 'acquisition' ? p[key][locale].split(/\n\s*\n/) : [p[key][locale]]).map((paragraph, index) => <p key={index} className="mb-3 text-sm leading-relaxed text-game-text-muted">{paragraph}</p>)}</div>)}
    <h3 className="mb-2 font-semibold text-game-text">{copy.sources}</h3><ul className="space-y-2 text-sm text-game-primary underline">
      <li><a href={p.source} target="_blank" rel="noopener noreferrer">{copy.primary}</a> · <a href={`${p.source}?oldid=${p.sourceRevision}`} target="_blank" rel="noopener noreferrer">revision {p.sourceRevision}</a></li>
      <li><a href={p.translatedSource} target="_blank" rel="noopener noreferrer">{copy.translated}</a></li>
      <li><a href={p.rankingSource} target="_blank" rel="noopener noreferrer">{copy.tiers}</a></li>
    </ul>
  </section>;
}
