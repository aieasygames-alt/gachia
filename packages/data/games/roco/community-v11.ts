// Immutable replacement provenance for batch eleven; web reads formal Payload snapshots.
export const rocoCommunityProfiles = [
  {
    "id": "sparka",
    "scope": "cn-reference",
    "trait": {
      "en": "Fuel the Flames: using a Fire skill increases physical and magic attack by 20%.",
      "ja": "助燃 / Fuel the Flames：火属性スキル使用後、物理・魔法攻撃が20%上昇。",
      "zh": "助燃 / Fuel the Flames：使用火系技能后，物攻和魔攻提高20%。"
    },
    "skills": [
      {
        "level": 1,
        "power": 30,
        "effect": {
          "en": "Fire physical attack; restores 1 energy.",
          "ja": "火属性の物理攻撃。エネルギーを1回復。",
          "zh": "火系物理攻击，回复1能量。"
        },
        "energy": 0,
        "nameEn": "Sparkflame",
        "nameZh": "火苗"
      },
      {
        "level": 6,
        "power": null,
        "effect": {
          "en": "Physical attack +100%.",
          "ja": "物理攻撃+100%。",
          "zh": "物攻提高100%。"
        },
        "energy": 1,
        "nameEn": "Power Surge",
        "nameZh": "力量增效"
      },
      {
        "level": 8,
        "power": 100,
        "effect": {
          "en": "Fire physical attack.",
          "ja": "火属性の物理攻撃。",
          "zh": "火系物理攻击。"
        },
        "energy": 3,
        "nameEn": "Blazing Slash",
        "nameZh": "火焰切割"
      },
      {
        "level": 12,
        "power": 50,
        "effect": {
          "zh": "火系物理攻击；每次使用后，该技能威力永久增加20。",
          "en": "Fire physical attack; each use permanently adds 20 to this skill’s power.",
          "ja": "火属性の物理攻撃。使用ごとに、この技の威力が永続的に20上昇。"
        },
        "energy": 1,
        "nameEn": "Fire Puff",
        "nameZh": "吹火"
      }
    ],
    "source": "https://wiki.biligame.com/nrc/火花",
    "ranking": {
      "en": "The database places base-form Sparka (stat total 368) in D by an automatic stat-total rule. It mixes evolution stages and does not measure PvP results. No global competitive rank is assigned here.",
      "ja": "同DBは基礎能力合計368の基本形態を自動D分類。進化段階が混在する能力合計順であり、PvP実績ではありません。国際版の実戦順位は付与していません。",
      "zh": "该站把基础形态 Sparka 的种族值总和368自动分为D档。方法只看种族值总和，混列不同进化阶段，不能据此断言“火花弱”或给国际服PvP排位。当前不提供国际服实战名次。"
    },
    "version": "CN BiliWiki · 2026-12-02 snapshot",
    "checkedAt": "2026-12-02",
    "evolution": {
      "zh": "火花 Sparka → Lv.16 焰火 Flarya → Lv.36 火神 Pyreon。新版国服Wiki明确列出：使用熔炼之火首领化为烈火战神（社区英文Blazion）。该道具的国际服获取来源、完整使用前提与首领化规则尚未核实，不把它写成到级自动进化。",
      "en": "Sparka → Flarya at Lv.16 → Pyreon at Lv.36. The current CN wiki identifies 熔炼之火 as the item for the boss transformation 烈火战神 (fan name Blazion). Its global acquisition, full prerequisites and transformation rules remain unverified; this is not listed as an automatic level evolution.",
      "ja": "Sparka → Lv.16でFlarya → Lv.36でPyreon。中国版新版Wikiは熔炼之火による烈火戦神（ファン英名Blazion）への首領化を掲載。国際版の道具入手先・全使用条件・首領化規則は未確認で、レベル到達の自動進化とは扱いません。"
    },
    "assessment": {
      "zh": "编辑分析（依据新版国服机制）：助燃与火苗回能、吹火逐次增威力，适合围绕火系物理招式形成持续进攻；力量增效提供物攻强化，但它本身是普通系状态技，不能凭强化动作触发火系特性。表中4招是关键技能节选，实际选招仍需看对手属性与能量；这不是国际服实战验证的最优配招。",
      "en": "Editorial analysis of the current CN mechanics: Fuel the Flames, Sparkflame energy recovery and Fire Puff scaling support repeated physical Fire attacks. Power Surge adds physical setup, but it is a Normal status move and does not itself trigger the Fire trait. These four selected moves are not a globally tested optimal loadout; matchups and energy still matter.",
      "ja": "中国版新版データに基づく編集部考察：火技の反復、火苗の回復、吹火の威力上昇が物理攻撃向き。力量增效は普通属性の状態技なので、その使用自体では火技特性は発動しません。4技は抜粋であり、国際版で実証した最適構成ではありません。"
    },
    "acquisition": {
      "zh": "新版国服Wiki记载：完成风眠省魔法手册第一章必修课程，可获得火花的果实；另列“重逢契约”限时回流活动蛋。社区英文数据库将 Sparka 简写为初始伙伴选择。这些是各来源的区服与版本记载，尚不能合成为国际服当前领取步骤；页面“行踪神秘”不提供野外捕捉坐标。",
      "en": "The current CN wiki lists Sparka’s fruit as a reward for completing the required courses in chapter 1 of the Fengmian Province magic handbook, plus limited returnee-event eggs. The English fan database summarizes Sparka as a starter choice. These source-specific records do not establish a current global claim route or wild coordinates.",
      "ja": "中国版新版Wikiは風眠省魔法手帳第1章の必修課程で火花の果実を入手でき、期間限定の復帰イベント卵も掲載。英語ファンDBはSparkaを初期パートナー選択と要約。国際版の現行受取手順・野生位置は確定しません。"
    },
    "versionNote": {
      "zh": "技能、进化与道具改引新版国服 BiliWiki 当前页面，2026-12-02为资料取证日期，并非客户端版号。页面也收录后续赛季的获取记录；所列机制尚未与国际服测试逐项交叉核实。英文术语和初始选择记载另引未标客户端版本的社区数据库。",
      "en": "Skills, evolution and items now use the current CN BiliWiki pages captured on 2 December 2026, not an identified client build. The pages also include later-season acquisition records. These mechanics have not been cross-checked against the global test. English terms and starter-choice notes also use a fan database without a client build.",
      "ja": "スキル・進化・道具は中国版BiliWiki新版の現行ページを参照。2026-12-02は確認日で、クライアント版番号ではありません。後続シーズンの入手記録も含まれます。国際版テストとの一致は未確認です。英語表記と初期選択の記載は版番号のないファンDBも参照。"
    },
    "rankingSource": "https://rocokingdomworld.org/tier-list",
    "sourceRevision": 8132,
    "translatedSource": "https://rocokingdomworld.org/pokedex/huohua/"
  },
  {
    "id": "cerulla",
    "scope": "cn-reference",
    "trait": {
      "en": "Saturation: using a Water skill reduces the energy cost of all skills by 1.",
      "ja": "浸润 / Saturation：水属性スキル使用後、全スキルのエネルギー消費が1減少。",
      "zh": "浸润 / Saturation：使用水系技能后，全部技能能耗降低1。"
    },
    "skills": [
      {
        "level": 6,
        "power": 30,
        "effect": {
          "en": "Water magic attack; restores 1 energy.",
          "ja": "水属性の魔法攻撃。エネルギーを1回復。",
          "zh": "水系魔法攻击，回复1能量。"
        },
        "energy": 0,
        "nameEn": "Aqua Lash",
        "nameZh": "甩水"
      },
      {
        "level": 8,
        "power": 100,
        "effect": {
          "en": "Water magic attack.",
          "ja": "水属性の魔法攻撃。",
          "zh": "水系魔法攻击。"
        },
        "energy": 3,
        "nameEn": "Bloop",
        "nameZh": "气泡"
      },
      {
        "level": 10,
        "power": null,
        "effect": {
          "en": "Magic attack +70%.",
          "ja": "魔法攻撃+70%。",
          "zh": "魔攻提高70%。"
        },
        "energy": 0,
        "nameEn": "Magic Boost",
        "nameZh": "魔法增效"
      },
      {
        "level": 12,
        "power": null,
        "effect": {
          "en": "Damage taken -80%; countering an attack grants magic attack +70%.",
          "ja": "被ダメージを80%軽減。攻撃への対応時、魔法攻撃+70%。",
          "zh": "减伤80%；应对攻击时，魔攻提高70%。"
        },
        "energy": 2,
        "nameEn": "Bubble Shield",
        "nameZh": "水泡盾"
      }
    ],
    "source": "https://wiki.biligame.com/nrc/水蓝蓝",
    "ranking": {
      "en": "The database automatically assigns base-form Cerulla (stat total 372) to D. This omits Saturation, movesets, evolution and matchups; it is not a global competitive tier. No battle rank is assigned here.",
      "ja": "同DBは基本形態の能力合計372を自動D分類。特性、技構成、進化、対戦環境を考慮しないため国際版の実戦Tierとは区別します。",
      "zh": "该站将基础形态 Cerulla 的种族值总和372自动归入D档；这是能力总和分档，未计入浸润、配招、进化和对战环境。不能拿它代替国际服实战强度榜，当前不提供实战名次。"
    },
    "version": "CN BiliWiki · 2026-12-02 snapshot",
    "checkedAt": "2026-12-02",
    "evolution": {
      "zh": "水蓝蓝 Cerulla → Lv.16 波波拉 Popora → Lv.36 水灵 Sharlene。新版国服Wiki明确列出：使用命运钥匙首领化为圣水守护（社区英文Mariselle）。国际服该道具的获取来源与完整使用前提尚未核实；不是到36级即可自动获得首领形态。",
      "en": "Cerulla → Popora at Lv.16 → Sharlene at Lv.36. The current CN wiki identifies 命运钥匙 as the item for the boss transformation 圣水守护 (fan name Mariselle). Global item acquisition and full prerequisites remain unverified; reaching Lv.36 does not establish automatic access to the boss form.",
      "ja": "Cerulla → Lv.16でPopora → Lv.36でSharlene。中国版新版Wikiは命运钥匙による聖水守護（ファン英名Mariselle）への首領化を掲載。国際版の道具入手先・全使用条件は未確認で、Lv.36の自動入手とは扱いません。"
    },
    "assessment": {
      "zh": "编辑分析（依据新版国服机制）：浸润与甩水的回能适合水系魔法持续输出，水泡盾在应对攻击时提供额外魔攻强化；魔法增效为普通系状态技，本身不触发浸润。水泡盾的应对强化有触发条件，不能当作每次使用都获得强化。表中4招是候选，国际服当前数值、能耗下限与最优配招仍需客户端验证。",
      "en": "Editorial analysis of the current CN mechanics: Saturation and Aqua Lash energy recovery support sustained Water magic, while Bubble Shield adds magic-attack setup when countering an attack. Magic Boost is a Normal status move and does not itself trigger Saturation. Counter setup is conditional. These four candidates do not establish global cost floors or an optimal loadout.",
      "ja": "中国版新版データに基づく編集部考察：浸润と甩水の回復が水魔法の継続攻撃を支え、水泡盾は攻撃対応時に魔攻を強化。魔法增效は普通属性の状態技なので浸润は発動しません。対応強化は条件付きです。4技は候補であり、国際版の消費下限・最適構成は未検証です。"
    },
    "acquisition": {
      "zh": "新版国服Wiki记载：完成风眠省魔法手册第一章必修课程，可获得水蓝蓝的果实；另列“重逢契约”限时回流活动蛋。社区英文数据库将 Cerulla 简写为初始伙伴选择。这些是各来源的区服与版本记载，尚不能合成为国际服当前领取步骤；页面“行踪神秘”不提供野外捕捉坐标。",
      "en": "The current CN wiki lists Cerulla’s fruit as a reward for completing the required courses in chapter 1 of the Fengmian Province magic handbook, plus limited returnee-event eggs. The English fan database summarizes Cerulla as a starter choice. These source-specific records do not establish a current global claim route or wild coordinates.",
      "ja": "中国版新版Wikiは風眠省魔法手帳第1章の必修課程で水蓝蓝の果実を入手でき、期間限定の復帰イベント卵も掲載。英語ファンDBはCerullaを初期パートナー選択と要約。国際版の現行受取手順・野生位置は確定しません。"
    },
    "versionNote": {
      "zh": "技能、进化与道具改引新版国服 BiliWiki 当前页面，2026-12-02为资料取证日期，并非客户端版号。页面也收录后续赛季的获取记录；所列机制尚未与国际服测试逐项交叉核实。英文术语和初始选择记载另引未标客户端版本的社区数据库。",
      "en": "Skills, evolution and items now use the current CN BiliWiki pages captured on 2 December 2026, not an identified client build. The pages also include later-season acquisition records. These mechanics have not been cross-checked against the global test. English terms and starter-choice notes also use a fan database without a client build.",
      "ja": "スキル・進化・道具は中国版BiliWiki新版の現行ページを参照。2026-12-02は確認日で、クライアント版番号ではありません。後続シーズンの入手記録も含まれます。国際版テストとの一致は未確認です。英語表記と初期選択の記載は版番号のないファンDBも参照。"
    },
    "rankingSource": "https://rocokingdomworld.org/tier-list",
    "sourceRevision": 8092,
    "translatedSource": "https://rocokingdomworld.org/pokedex/shuilanlan/"
  }
];
