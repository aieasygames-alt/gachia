import type { SupportedLocale } from '@gachia/core';

export function ContentReviewNotice({ reviewedAt, locale, proposalArchive = false, sourceChecked = false, communityReference = false }: { reviewedAt: string; locale: SupportedLocale; proposalArchive?: boolean; sourceChecked?: boolean; communityReference?: boolean }) {
  if (sourceChecked && communityReference) return <aside data-content-review="official-and-cn-community" className="mb-6 rounded-lg border border-game-border bg-game-surface p-4 text-sm leading-relaxed text-game-text-muted">
    <p className="font-semibold text-game-text">{{ zh: '官网身份与国服社区参考', en: 'Official identities and CN community references', ja: '公式の同一性と中国版コミュニティ資料' }[locale]}</p>
    <p>{{
      zh: '英日名称与展示身份来自国际官网；进化和技能机制引用国服社区资料，培养方向为编辑分析。国际服当前机制、完整前提与可获得性尚未验证，不能把本页视为国际服实测攻略。本页继续保留不索引状态。',
      en: 'EN/JA names and showcase identities use the global official site. Evolution and skill mechanics use CN community references; training directions are editorial analysis. Current global mechanics, full prerequisites and availability remain unverified. This is not a globally tested guide; search indexing remains withheld.',
      ja: '英日名と展示の同一性は国際公式サイト、進化・技の仕様は中国版コミュニティ資料、育成方向は編集部考察に基づきます。国際版の現行仕様・全前提・入手可否は未検証で、国際版の実測攻略ではありません。検索索引は引き続き保留します。',
    }[locale]}</p>
    <p className="mt-2 text-xs">{{ zh: '来源核对日', en: 'Sources checked', ja: '出典確認日' }[locale]}: {reviewedAt}</p>
  </aside>;
  if (sourceChecked) return <aside data-content-review="official-source-update" className="mb-6 rounded-lg border border-game-border bg-game-surface p-4 text-sm leading-relaxed text-game-text-muted">
    <p className="font-semibold text-game-text">{{ zh: '本文已按官方来源更新', en: 'Updated from official sources', ja: '公式資料に基づいて更新' }[locale]}</p>
    <p>{{
      zh: '本次核对涵盖文中引用的官方介绍与适用条件，历史测试规则和正式版宣传分别说明。正式发售日、下一轮测试、完整角色和机制仍以后续公告与逐项核验为准；本页暂保留不索引状态。',
      en: 'This review covers the cited official descriptions and conditions, separating historical test rules from release descriptions. Final release timing, future tests, roster and full mechanics need later announcements and separate checks. Search indexing remains withheld for this page.',
      ja: '出典を示した公式紹介と適用条件を確認し、過去テストの規則と正式版の紹介を区別しています。正式配信日、次回テスト、全キャラ・機能は続報と個別確認が必要です。本ページの検索索引は引き続き保留します。',
    }[locale]}</p>
    <p className="mt-2 text-xs">{{ zh: '来源核对日', en: 'Sources checked', ja: '出典確認日' }[locale]}: {reviewedAt}</p>
  </aside>;
  if (proposalArchive) return <aside data-content-review="editorial_proposal_archive" className="mb-6 rounded-lg border border-game-border bg-game-surface p-4 text-sm leading-relaxed text-game-text-muted">
    <p className="font-semibold text-game-text">{{ zh: '非官方编辑设想归档', en: 'Unofficial editorial proposal archive', ja: '非公式の編集提案アーカイブ' }[locale]}</p>
    <p>{{
      zh: '旧文是面向游戏开发方的设计与运营建议，不是玩家攻略、官方路线图或本站已实施功能。原文已转入内部审查档案，本页只保留主题与适用边界。不应据此报名、付款、下载或决定培养；暂不提交搜索索引，归档也不表示游戏内容不存在或被取消。',
      en: 'The original was design and operations advice to a game developer, not a player guide, official roadmap or implemented site feature. Originals are retained in an internal review archive; this page preserves only the topic and limits. Do not use it for signup, payment, downloads or investment. Search submission is withheld; archival does not establish nonexistence or cancellation.',
      ja: '原文はゲーム開発者への設計・運営提案であり、プレイヤー攻略・公式計画・本站の実装済み機能ではありません。原文は内部審査記録に保存し、本ページは主題と適用範囲のみを残します。応募・支払い・DL・育成に使わないでください。検索提出を保留しますが、ゲーム内容の不存在や中止を意味しません。',
    }[locale]}</p>
    <p className="mt-2 text-xs">{{ zh: '编辑归类日（非游戏核验日）', en: 'Editorial classification (not game verification)', ja: '編集分類日（ゲームの検証日ではありません）' }[locale]}: {reviewedAt}</p>
  </aside>;
  return <aside data-content-review className="mb-6 rounded-lg border border-game-border bg-game-surface p-4 text-sm leading-relaxed text-game-text-muted">
    <p className="font-semibold text-game-text">{{ zh: '资料待核实', en: 'Information under review', ja: '資料確認中' }[locale]}</p>
    <p>{{
      zh: '缺乏独立依据的确定断言已撤回。保留页面和历史导航标签不代表官方确认；不应据此报名、付款、下载或决定培养。本页暂不提交搜索索引，也不表示测试取消或相关内容不存在。',
      en: 'Definite claims lacking independent support are withdrawn. Retained pages and legacy navigation labels are not official confirmation. Do not rely on them for signup, payment, downloads or investment. This page is withheld from search submission, not declared cancelled or nonexistent.',
      ja: '独立した根拠のない断定を撤回しました。ページや過去の分類を残すことは公式確認ではありません。応募・支払い・DL・育成判断の根拠にしないでください。検索提出を保留していますが、中止や不存在を意味しません。',
    }[locale]}</p>
    <p className="mt-2 text-xs">{{ zh: '编辑纠错日（非游戏核验日）', en: 'Editorial correction (not game verification)', ja: '編集訂正日（ゲームの検証日ではありません）' }[locale]}: {reviewedAt}</p>
  </aside>;
}
