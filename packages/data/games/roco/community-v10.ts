// Immutable batch-ten intake; public pages consume formal Payload readbacks.
export const rocoCommunityProfiles = [
  {
    "id": "meevy",
    "scope": "cn-reference",
    "version": "CN BiliWiki · 2026-12-02 snapshot",
    "checkedAt": "2026-12-02",
    "source": "https://wiki.biligame.com/nrc/喵喵",
    "sourceRevision": 7721,
    "translatedSource": "https://rocokingdomworld.org/pokedex/miaomiao/",
    "rankingSource": "https://rocokingdomworld.org/tier-list",
    "versionNote": {
      "zh": "技能、进化及道具引用新版国服 BiliWiki 的当前页面，2026-12-02为取证日期，并非客户端版号。旧版页面标为S3，新版已列后续赛季变动；所列机制尚未与国际服测试逐项交叉核实。英文名及部分获取记载另引未标客户端版本的社区数据库。",
      "en": "Skills, evolution and items use the current CN BiliWiki pages captured on 2 December 2026, not an identified client build. The old pages are labelled S3; the new wiki includes later-season changes. These mechanics have not been cross-checked against the global test. English terms and some acquisition notes also use a fan database without a build number.",
      "ja": "スキル・進化・道具は中国版BiliWiki新版の現行ページを参照。2026-12-02は確認日であり、クライアント版番号ではありません。旧版はS3表記、新版は後続シーズンの変更も掲載。国際版テストとの一致は未確認です。英語名と一部入手情報は版番号のないファンDBも参照。"
    },
    "trait": {
      "zh": "氧循环 / Oxygen Cycle：使用草系技能后回复10%生命。",
      "en": "Oxygen Cycle: using a Grass skill restores 10% health.",
      "ja": "酸素循環（氧循环）/ Oxygen Cycle：草属性スキル使用後、HPを10%回復。"
    },
    "acquisition": {
      "zh": "新版国服Wiki记载：完成风眠省魔法手册第一章必修课程，可获得喵喵的果实；另列限时回流活动蛋。社区英文数据库简写为初始伙伴选择。两者适用版本不同，不能据此承诺国际服当前领取路径，也不将“行踪神秘”写成野外捕捉坐标。",
      "en": "The current CN wiki lists Meevy’s fruit as a reward for completing the required courses in chapter 1 of the Fengmian Province magic handbook, plus limited returnee-event eggs. The English fan database instead summarizes it as a starter choice. Neither establishes the current global acquisition route or wild coordinates.",
      "ja": "中国版新版Wikiでは風眠省魔法手帳第1章の必修課程で喵喵の果実を入手でき、期間限定の復帰イベント卵も掲載。英語ファンDBは初期パートナー選択と要約しています。国際版の現行入手手順や野生位置は確定しません。"
    },
    "evolution": {
      "zh": "喵喵 Meevy → Lv.16 喵呜 Mintail → Lv.32 魔力猫 Meodow。新版国服Wiki列出：阳光罐头首领化为叶冕魔力猫（社区英文Meollow）；月光罐头首领化为武斗酷猫（Sylverox）。这里确认了道具名称，尚未核实国际服道具获取与完整使用条件。",
      "en": "Meevy → Mintail at Lv.16 → Meodow at Lv.32. The current CN wiki lists 阳光罐头 (sunlight can) for the boss form 叶冕魔力猫 (fan name Meollow), and 月光罐头 (moonlight can) for 武斗酷猫 (Sylverox). Global item acquisition and full use requirements remain unverified.",
      "ja": "Meevy → Lv.16でMintail → Lv.32でMeodow。中国版新版Wikiでは陽光缶詰（阳光罐头）で葉冕魔力猫（ファン英名Meollow）、月光缶詰（月光罐头）で武闘酷猫（Sylverox）へ首領化。国際版の道具入手先・全使用条件は未確認です。"
    },
    "assessment": {
      "zh": "编辑分析：氧循环让草系技能兼顾回血；藤绞和徒长补充能量，酶浓度调整在应对攻击时提供额外恢复。可以围绕续航与资源循环培养，但抓挠为普通系，不能触发草系特性；表中6招是不同等级的候选，不是可同时携带的完整配招。",
      "en": "Editorial analysis: Grass moves pair healing from Oxygen Cycle with energy recovery from Vine Strangle and Etiolation; Enzyme Tuning adds healing when countering attacks. This suggests sustain and resource cycling. Normal-type Scratch does not trigger the Grass trait. The six moves are level-based candidates, not one simultaneous loadout.",
      "ja": "編集部考察：草技による特性回復、藤绞・徒长によるエネルギー確保、攻撃対応時の酶浓度调整を軸に継戦を狙えます。普通属性の抓挠では草技特性は発動しません。6技は各レベルの候補であり、全て同時装備する構成ではありません。"
    },
    "ranking": {
      "zh": "社区榜将基础形态喵喵的种族值总和370自动分为D档，只衡量能力合计，且混列进化阶段；它没有衡量氧循环、配招与实战胜率，不能解释为国际服PvP排名。当前培养建议是机制分析。",
      "en": "The fan tier list automatically assigns base-form Meevy (stat total 370) to D. It mixes evolution stages and omits Oxygen Cycle, movesets and battle results, so it is not a global PvP rank. The training advice here is an editorial mechanics analysis.",
      "ja": "ファン榜は基本形態の能力合計370を自動D分類。進化段階が混在し、特性・技構成・実戦成績を考慮しないため、国際版PvP順位とは扱いません。育成方針は編集部による機構分析です。"
    },
    "skills": [
      {
        "level": 1,
        "nameEn": "Scratch",
        "nameZh": "抓挠",
        "power": 35,
        "energy": 0,
        "effect": {
          "zh": "普通系物理攻击，回复1能量。",
          "en": "Normal physical attack; restores 1 energy.",
          "ja": "普通属性の物理攻撃。エネルギーを1回復。"
        }
      },
      {
        "level": 1,
        "nameEn": "Rejuvenate",
        "nameZh": "休息回复",
        "power": null,
        "energy": 2,
        "effect": {
          "zh": "回复30%生命。",
          "en": "Restores 30% health.",
          "ja": "HPを30%回復。"
        }
      },
      {
        "level": 6,
        "nameEn": "Thornspike",
        "nameZh": "棘突",
        "power": 100,
        "energy": 3,
        "effect": {
          "zh": "草系魔法攻击。",
          "en": "Grass magic attack.",
          "ja": "草属性の魔法攻撃。"
        }
      },
      {
        "level": 8,
        "nameEn": "Vine Strangle",
        "nameZh": "藤绞",
        "power": 80,
        "energy": 4,
        "effect": {
          "zh": "草系物理攻击，回复5能量。",
          "en": "Grass physical attack; restores 5 energy.",
          "ja": "草属性の物理攻撃。エネルギーを5回復。"
        }
      },
      {
        "level": 12,
        "nameEn": "Etiolation",
        "nameZh": "徒长",
        "power": null,
        "energy": 2,
        "effect": {
          "zh": "回复10能量。",
          "en": "Restores 10 energy.",
          "ja": "エネルギーを10回復。"
        }
      },
      {
        "level": 21,
        "nameEn": "Enzyme Tuning",
        "nameZh": "酶浓度调整",
        "power": null,
        "energy": 3,
        "effect": {
          "zh": "减伤80%；应对攻击时回复20%生命。",
          "en": "Damage taken -80%; restores 20% health when countering an attack.",
          "ja": "被ダメージを80%軽減。攻撃への対応時、HPを20%回復。"
        }
      }
    ]
  },
  {
    "id": "dimo",
    "scope": "cn-reference",
    "version": "CN BiliWiki · 2026-12-02 snapshot",
    "checkedAt": "2026-12-02",
    "source": "https://wiki.biligame.com/nrc/迪莫",
    "sourceRevision": 8186,
    "translatedSource": "https://rocokingdomworld.org/pokedex/dimo/",
    "rankingSource": "https://rocokingdomworld.org/tier-list",
    "versionNote": {
      "zh": "技能、进化及道具引用新版国服 BiliWiki 的当前页面，2026-12-02为取证日期，并非客户端版号。旧版页面标为S3，新版已列后续赛季变动；所列机制尚未与国际服测试逐项交叉核实。英文名及部分获取记载另引未标客户端版本的社区数据库。",
      "en": "Skills, evolution and items use the current CN BiliWiki pages captured on 2 December 2026, not an identified client build. The old pages are labelled S3; the new wiki includes later-season changes. These mechanics have not been cross-checked against the global test. English terms and some acquisition notes also use a fan database without a build number.",
      "ja": "スキル・進化・道具は中国版BiliWiki新版の現行ページを参照。2026-12-02は確認日であり、クライアント版番号ではありません。旧版はS3表記、新版は後続シーズンの変更も掲載。国際版テストとの一致は未確認です。英語名と一部入手情報は版番号のないファンDBも参照。"
    },
    "trait": {
      "zh": "最好的伙伴 / The Best Partner：造成克制伤害后，获得攻防速+20%，并回复2能量。",
      "en": "The Best Partner: dealing super-effective damage grants attack, defense and speed +20% and restores 2 energy.",
      "ja": "最好的伙伴 / The Best Partner：相性有利のダメージを与えた後、攻撃・防御・速度+20%、エネルギーを2回復。"
    },
    "acquisition": {
      "zh": "社区英文数据库仅记载“通过剧情获得”；新版国服Wiki未给出可复现的剧情领取节点。当前不补写任务名、野外坐标或国际服领取承诺。亲密度5级及“命定勇者”奖牌出现在图鉴课题中，不能直接当作完整领取或首领化条件。",
      "en": "The English fan database only says “obtained through the story”; the current CN wiki does not identify a reproducible claim step. No quest name, wild location or global availability is asserted. Friendship Lv.5 and the Destined Hero medal are research tasks, not an established complete acquisition or boss-unlock procedure.",
      "ja": "英語ファンDBは「ストーリーで入手」とのみ記載。中国版新版Wikiにも具体的な受取段階はありません。親密度Lv.5と「命定勇者」メダルは図鑑課題であり、入手・首領化の全条件とは断定しません。"
    },
    "evolution": {
      "zh": "新版国服Wiki列出四种首领化：至尊光戒→圣光迪莫 Divimo；原初之草→圣草迪莫 Verdimo；原初之火→圣火迪莫 Ardimo；原初之水→圣水迪莫 Hydimo。未列普通等级进化；这些道具在国际服的来源与完整使用前提尚未核实。",
      "en": "The current CN wiki lists four boss transformations: 至尊光戒 → 圣光迪莫 (Divimo), 原初之草 → 圣草迪莫 (Verdimo), 原初之火 → 圣火迪莫 (Ardimo), and 原初之水 → 圣水迪莫 (Hydimo). It lists no ordinary level evolution. Global sources and full prerequisites for these items remain unverified.",
      "ja": "中国版新版Wikiでは至尊光戒→聖光ディモ（Divimo）、原初之草→聖草ディモ（Verdimo）、原初之火→聖火ディモ（Ardimo）、原初之水→聖水ディモ（Hydimo）の4首領化を掲載。通常のレベル進化は掲載されていません。国際版の道具入手先・全使用条件は未確認です。"
    },
    "assessment": {
      "zh": "编辑分析：特性依赖打出克制伤害，多系别技能可扩大打击面；魔法增效配合光球或棘突适合魔法路线，火焰箭、潮涌则是物理招式，不能享受魔攻强化。漫反射按系别增加至多一个技能的威力，选招应先看对手属性与输出类型。表中7招是候选，不是一套同时携带的配招。",
      "en": "Editorial analysis: the trait rewards super-effective hits, so multiple elements can broaden coverage. Magic Boost supports Light Orb or Thornspike; physical Flame Arrow and Tidal Surge do not benefit from magic-attack setup. Diffuse Reflection boosts at most one move of each element. These seven candidates are not a simultaneous loadout.",
      "ja": "編集部考察：特性は有利相性の攻撃で発動するため、多属性技で対応範囲を広げられます。魔法増強は光球・棘突と組み合わせ、物理技の火焰箭・潮涌は魔攻強化の対象外です。漫反射は各属性につき最大1技を強化。7技は候補であり同時装備構成ではありません。"
    },
    "ranking": {
      "zh": "社区榜把基础迪莫种族值总和582自动分为A档；该榜混列不同进化阶段，只计算基础能力总和，没有验证国际服对局、配队和胜率。A档不等于“国际服最强”，这里不赋予实战名次。",
      "en": "The fan tier list automatically places base Dimo (stat total 582) in A. It mixes evolution stages and uses stat totals without global matchups, teams or win rates. A does not establish “best in global”; no competitive rank is assigned here.",
      "ja": "ファン榜は基本形態の能力合計582を自動A分類。進化段階が混在し、国際版の対戦環境・編成・勝率は未評価です。Aを国際版最強という意味では使わず、実戦順位は付与しません。"
    },
    "skills": [
      {
        "level": 1,
        "nameEn": "Flash",
        "nameZh": "闪光",
        "power": 60,
        "energy": 1,
        "effect": {
          "zh": "光系魔法攻击。",
          "en": "Light magic attack.",
          "ja": "光属性の魔法攻撃。"
        }
      },
      {
        "level": 7,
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
        "level": 9,
        "nameEn": "Light Orb",
        "nameZh": "光球",
        "power": 80,
        "energy": 2,
        "effect": {
          "zh": "光系魔法攻击。",
          "en": "Light magic attack.",
          "ja": "光属性の魔法攻撃。"
        }
      },
      {
        "level": 11,
        "nameEn": "Flame Arrow",
        "nameZh": "火焰箭",
        "power": 80,
        "energy": 2,
        "effect": {
          "zh": "火系物理攻击。",
          "en": "Fire physical attack.",
          "ja": "火属性の物理攻撃。"
        }
      },
      {
        "level": 16,
        "nameEn": "Thornspike",
        "nameZh": "棘突",
        "power": 100,
        "energy": 3,
        "effect": {
          "zh": "草系魔法攻击。",
          "en": "Grass magic attack.",
          "ja": "草属性の魔法攻撃。"
        }
      },
      {
        "level": 19,
        "nameEn": "Tidal Surge",
        "nameZh": "潮涌",
        "power": 80,
        "energy": 2,
        "effect": {
          "zh": "水系物理攻击。",
          "en": "Water physical attack.",
          "ja": "水属性の物理攻撃。"
        }
      },
      {
        "level": 30,
        "nameEn": "Diffuse Reflection",
        "nameZh": "漫反射",
        "power": null,
        "energy": 1,
        "effect": {
          "zh": "每种系别中至多1个技能获得威力+35。",
          "en": "At most one move of each element gains 35 power.",
          "ja": "各属性につき最大1技の威力+35。"
        }
      }
    ]
  }
];
