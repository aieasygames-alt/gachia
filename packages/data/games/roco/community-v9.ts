// Immutable batch-nine intake; public pages consume formal Payload readbacks.
export const rocoCommunityProfiles = [
  {
    "id": "sparka",
    "scope": "cn-reference",
    "version": "CN S3 铅字幻梦 · 2026-08-18",
    "checkedAt": "2026-12-02",
    "source": "https://wiki.biligame.com/rocom/火花",
    "sourceRevision": 39096,
    "translatedSource": "https://rocokingdomworld.org/pokedex/huohua/",
    "rankingSource": "https://rocokingdomworld.org/tier-list",
    "versionNote": {
      "zh": "技能与进化引用国服 BiliWiki，页面数据标记为 S3 铅字幻梦（2026-08-18）。国际服测试是否采用相同数值尚未交叉核实；获取说明及英文名另引未标注客户端版本的社区数据库。核对日期不等于游戏版本日期。",
      "en": "Skills and evolution refer to the CN BiliWiki dataset labelled S3 (18 August 2026). Matching global-test values have not been cross-checked. Acquisition and English terminology also use a fan database that does not identify a client build. The check date is not a game-version date.",
      "ja": "スキルと進化は中国版BiliWikiのS3（2026-08-18）表記を参照。国際版テストとの数値一致は未確認です。入手情報・英語表記はクライアント版を明記しないファンDBも参照。確認日はゲーム版の日付ではありません。"
    },
    "trait": {
      "zh": "助燃 / Fuel the Flames：使用火系技能后，物攻和魔攻提高20%。",
      "en": "Fuel the Flames: using a Fire skill increases physical and magic attack by 20%.",
      "ja": "助燃 / Fuel the Flames：火属性スキル使用後、物理・魔法攻撃が20%上昇。"
    },
    "acquisition": {
      "zh": "社区数据库将 Sparka 列为初始伙伴选择。该页没有给出国际服版本、任务节点或野外坐标，因此目前只作为选择来源的参考，不承诺当前可领取或可捕捉。",
      "en": "The fan database lists Sparka as a starter choice. It supplies no global build, quest step or wild coordinates; this is a source reference, not a promise of current availability.",
      "ja": "ファンDBは初期パートナーの選択肢として掲載。国際版の版番号、クエスト段階、野生の座標は示されておらず、現在の入手可否は確定しません。"
    },
    "evolution": {
      "zh": "火花 Sparka → Lv.16 焰火 Flarya → Lv.36 火神 Pyreon。BiliWiki还列出首领化烈火战神，社区英文为Blazion；当前两页没有完整操作条件，不将它写成普通升级进化。",
      "en": "Sparka → Flarya at Lv.16 → Pyreon at Lv.36. BiliWiki also lists a boss transformation, translated as Blazion by the fan database. Complete unlock steps are not supplied by these pages.",
      "ja": "Sparka → Lv.16でFlarya → Lv.36でPyreon。さらに首領化（ファンDB英名Blazion）を掲載していますが、解放手順の全条件は確認できていません。"
    },
    "assessment": {
      "zh": "编辑分析（依据上述国服机制）：助燃与火苗的回能、吹火的逐次增威力适合持续使用火系物理招式；力量增效可提供物攻强化。可作为物理进攻培养方向，是否适合国际服当前对局需再核技能与环境。",
      "en": "Editorial analysis of the cited CN mechanics: Fuel the Flames pairs with Sparkflame energy recovery and Fire Puff scaling for repeated physical Fire attacks; Power Surge adds physical setup. This suggests an offensive role, subject to global moves and matchup checks.",
      "ja": "上記中国版データに基づく編集部考察：火属性の反復使用、Sparkflameのエネルギー回復、Fire Puffの威力上昇が物理攻撃向き。国際版の技と対戦環境を確認してから育成判断してください。"
    },
    "ranking": {
      "zh": "该站把基础形态 Sparka 的种族值总和368自动分为D档。方法只看种族值总和，混列不同进化阶段，不能据此断言“火花弱”或给国际服PvP排位。当前不提供国际服实战名次。",
      "en": "The database places base-form Sparka (stat total 368) in D by an automatic stat-total rule. It mixes evolution stages and does not measure PvP results. No global competitive rank is assigned here.",
      "ja": "同DBは基礎能力合計368の基本形態を自動D分類。進化段階が混在する能力合計順であり、PvP実績ではありません。国際版の実戦順位は付与していません。"
    },
    "skills": [
      {
        "level": 1,
        "nameEn": "Sparkflame",
        "nameZh": "火苗",
        "power": 30,
        "energy": 0,
        "effect": {
          "zh": "火系物理攻击，回复1能量。",
          "en": "Fire physical attack; restores 1 energy.",
          "ja": "火属性の物理攻撃。エネルギーを1回復。"
        }
      },
      {
        "level": 6,
        "nameEn": "Power Surge",
        "nameZh": "力量增效",
        "power": null,
        "energy": 1,
        "effect": {
          "zh": "物攻提高100%。",
          "en": "Physical attack +100%.",
          "ja": "物理攻撃+100%。"
        }
      },
      {
        "level": 8,
        "nameEn": "Blazing Slash",
        "nameZh": "火焰切割",
        "power": 100,
        "energy": 3,
        "effect": {
          "zh": "火系物理攻击。",
          "en": "Fire physical attack.",
          "ja": "火属性の物理攻撃。"
        }
      },
      {
        "level": 12,
        "nameEn": "Fire Puff",
        "nameZh": "吹火",
        "power": 50,
        "energy": 1,
        "effect": {
          "zh": "每次使用后，该技能威力永久增加20。",
          "en": "Each use permanently adds 20 to this skill’s power.",
          "ja": "使用ごとに、この技の威力が永続的に20上昇。"
        }
      }
    ]
  },
  {
    "id": "cerulla",
    "scope": "cn-reference",
    "version": "CN S3 铅字幻梦 · 2026-08-18",
    "checkedAt": "2026-12-02",
    "source": "https://wiki.biligame.com/rocom/水蓝蓝",
    "sourceRevision": 39064,
    "translatedSource": "https://rocokingdomworld.org/pokedex/shuilanlan/",
    "rankingSource": "https://rocokingdomworld.org/tier-list",
    "versionNote": {
      "zh": "技能与进化引用国服 BiliWiki，页面数据标记为 S3 铅字幻梦（2026-08-18）。国际服测试是否采用相同数值尚未交叉核实；获取说明及英文名另引未标注客户端版本的社区数据库。核对日期不等于游戏版本日期。",
      "en": "Skills and evolution refer to the CN BiliWiki dataset labelled S3 (18 August 2026). Matching global-test values have not been cross-checked. Acquisition and English terminology also use a fan database that does not identify a client build. The check date is not a game-version date.",
      "ja": "スキルと進化は中国版BiliWikiのS3（2026-08-18）表記を参照。国際版テストとの数値一致は未確認です。入手情報・英語表記はクライアント版を明記しないファンDBも参照。確認日はゲーム版の日付ではありません。"
    },
    "trait": {
      "zh": "浸润 / Saturation：使用水系技能后，全部技能能耗降低1。",
      "en": "Saturation: using a Water skill reduces the energy cost of all skills by 1.",
      "ja": "浸润 / Saturation：水属性スキル使用後、全スキルのエネルギー消費が1減少。"
    },
    "acquisition": {
      "zh": "社区数据库将 Cerulla 列为初始伙伴选择。页面未注明国际服客户端版本，也没有可复现的领取任务或野外位置；不能外推为正式上线后的固定获取规则。",
      "en": "The fan database lists Cerulla as a starter choice. It does not identify a global client version or a reproducible quest or wild location, so launch acquisition rules remain unverified.",
      "ja": "ファンDBは初期パートナーの選択肢として掲載。国際版の版番号や具体的なクエスト・野生位置はなく、正式版の入手ルールは未確認です。"
    },
    "evolution": {
      "zh": "水蓝蓝 Cerulla → Lv.16 波波拉 Popora → Lv.36 水灵 Sharlene。另有首领化圣水守护，社区英文为Mariselle；两页未给出完整解锁操作，不能理解为到级自动获得。",
      "en": "Cerulla → Popora at Lv.16 → Sharlene at Lv.36. A boss transformation is also listed, translated as Mariselle by the fan database; these pages do not establish a complete unlock procedure.",
      "ja": "Cerulla → Lv.16でPopora → Lv.36でSharlene。さらに首領化（ファンDB英名Mariselle）を掲載。全解放条件は示されておらず、レベル到達で自動入手とは扱いません。"
    },
    "assessment": {
      "zh": "编辑分析（依据上述国服机制）：浸润降低能耗，甩水回能，水泡盾在应对攻击时兼顾减伤与魔攻强化，适合围绕水系魔法技能形成持续输出。防御效果有触发条件，不能直接称为无条件减伤或国际服最强初始。",
      "en": "Editorial analysis of the cited CN mechanics: Saturation reduces costs, Aqua Lash recovers energy, and Bubble Shield combines mitigation with magic-attack setup when countering attacks. This supports sustained Water magic; its conditional effects do not prove a best-starter ranking.",
      "ja": "上記中国版データに基づく編集部考察：消費軽減、Aqua Lashの回復、攻撃への対応時に強化するBubble Shieldを軸にした水属性魔法の継続攻撃向き。条件付き効果であり、最強初期パートナーという結論ではありません。"
    },
    "ranking": {
      "zh": "该站将基础形态 Cerulla 的种族值总和372自动归入D档；这是能力总和分档，未计入浸润、配招、进化和对战环境。不能拿它代替国际服实战强度榜，当前不提供实战名次。",
      "en": "The database automatically assigns base-form Cerulla (stat total 372) to D. This omits Saturation, movesets, evolution and matchups; it is not a global competitive tier. No battle rank is assigned here.",
      "ja": "同DBは基本形態の能力合計372を自動D分類。特性、技構成、進化、対戦環境を考慮しないため国際版の実戦Tierとは区別します。"
    },
    "skills": [
      {
        "level": 6,
        "nameEn": "Aqua Lash",
        "nameZh": "甩水",
        "power": 30,
        "energy": 0,
        "effect": {
          "zh": "水系魔法攻击，回复1能量。",
          "en": "Water magic attack; restores 1 energy.",
          "ja": "水属性の魔法攻撃。エネルギーを1回復。"
        }
      },
      {
        "level": 8,
        "nameEn": "Bloop",
        "nameZh": "气泡",
        "power": 100,
        "energy": 3,
        "effect": {
          "zh": "水系魔法攻击。",
          "en": "Water magic attack.",
          "ja": "水属性の魔法攻撃。"
        }
      },
      {
        "level": 10,
        "nameEn": "Magic Boost",
        "nameZh": "魔法增效",
        "power": null,
        "energy": 0,
        "effect": {
          "zh": "魔攻提高70%。",
          "en": "Magic attack +70%.",
          "ja": "魔法攻撃+70%。"
        }
      },
      {
        "level": 12,
        "nameEn": "Bubble Shield",
        "nameZh": "水泡盾",
        "power": null,
        "energy": 2,
        "effect": {
          "zh": "减伤80%；应对攻击时，魔攻提高70%。",
          "en": "Damage taken -80%; countering an attack grants magic attack +70%.",
          "ja": "被ダメージを80%軽減。攻撃への対応時、魔法攻撃+70%。"
        }
      }
    ]
  }
];
