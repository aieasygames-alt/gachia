// Immutable batch-thirteen provenance; web consumes formal Payload snapshots.
export const rocoCommunityProfiles = [
  {
    "id": "vargyr",
    "scope": "cn-reference",
    "version": "CN BiliWiki · 2026-12-02 snapshot",
    "checkedAt": "2026-12-02",
    "source": "https://wiki.biligame.com/nrc/恶魔狼",
    "sourceRevision": 7942,
    "translatedSource": "https://rocokingdomworld.org/pokedex/emolang/",
    "rankingSource": "https://rocokingdomworld.org/tier-list",
    "versionNote": {
      "zh": "依据新版国服BiliWiki于2026-12-02抓取的页面内容；此日期为取证日，并非客户端版号。页面修订号不锁定其嵌入模板，完整抓取及hash另存报告。英文技能名参考未标客户端版本的社区数据库，国际服当前机制尚未逐项验证。",
      "en": "Based on current CN BiliWiki content captured on 2 December 2026, not an identified client build. Page revisions do not freeze transcluded templates; the full capture and hash are archived. English move names use an unversioned fan database. Current global mechanics remain unverified.",
      "ja": "2026-12-02に取得した中国版BiliWikiの現行内容を参照。この日は確認日で、クライアント版番号ではありません。ページ改訂番号は埋め込みテンプレートを固定しないため全文とhashを保存。英語技名は版番号のないファンDBを参照し、国際版の現行仕様は未検証です。"
    },
    "trait": {
      "zh": "悲悯 / Compassion：己方队伍每有1只力竭精灵，自身物攻与魔攻提高30%。",
      "en": "Compassion: each exhausted ally in the team grants physical and magic attack +30%.",
      "ja": "悲悯 / Compassion：味方チームの力尽きた精霊1体につき、物理・魔法攻撃+30%。"
    },
    "skills": [
      {
        "level": 1,
        "nameEn": "Bat Strike",
        "nameZh": "蝙蝠",
        "power": 65,
        "energy": 2,
        "effect": {
          "zh": "物理伤害，吸血100%。",
          "en": "Physical damage; 100% lifesteal.",
          "ja": "物理ダメージ、吸収100%。"
        }
      },
      {
        "level": 1,
        "nameEn": "Crunch",
        "nameZh": "撕咬",
        "power": 20,
        "energy": 3,
        "effect": {
          "zh": "物理伤害，3连击；自身生命低于50%时，本次额外2连击。",
          "en": "Physical damage, 3 hits; below 50% health, adds 2 hits for this use.",
          "ja": "物理3回攻撃。自身HP50%未満なら今回さらに2回。"
        }
      },
      {
        "level": 3,
        "nameEn": "Power Surge",
        "nameZh": "力量增效",
        "power": null,
        "energy": 1,
        "effect": {
          "zh": "自身物攻提高100%。",
          "en": "Physical attack +100%.",
          "ja": "自身の物理攻撃+100%。"
        }
      },
      {
        "level": 12,
        "nameEn": "Initiative",
        "nameZh": "先发制人",
        "power": 55,
        "energy": 2,
        "effect": {
          "zh": "物理伤害，先手+1。",
          "en": "Physical damage; priority +1.",
          "ja": "物理ダメージ、先制+1。"
        }
      },
      {
        "level": 18,
        "nameEn": "Forged Bill",
        "nameZh": "伪造账单",
        "power": null,
        "energy": 1,
        "effect": {
          "zh": "敌方本回合回复生命改为失去2倍，含溢出的回复量；先手+1。",
          "en": "Enemy healing this turn becomes double health loss, including overflow healing; priority +1.",
          "ja": "このターンの敵の回復を、超過分も含め2倍のHP喪失に変更。先制+1。"
        }
      },
      {
        "level": 22,
        "nameEn": "Pillage",
        "nameZh": "趁火打劫",
        "power": 40,
        "energy": 3,
        "effect": {
          "zh": "物理伤害，2连击；击败敌方后，本技能连击数永久增加2。",
          "en": "Physical damage, 2 hits; defeating an enemy permanently adds 2 hits to this skill.",
          "ja": "物理2回攻撃。敵を倒すと、この技の連撃数が永続的に2増加。"
        }
      },
      {
        "level": 26,
        "nameEn": "Stealth Strike",
        "nameZh": "暗突袭",
        "power": 70,
        "energy": 4,
        "effect": {
          "zh": "物理伤害，吸血50%；应对状态时，本次威力翻倍。",
          "en": "Physical damage; 50% lifesteal. Countering a status move doubles power for this use.",
          "ja": "物理ダメージ、吸収50%。状態技への対応時、今回の威力が2倍。"
        }
      },
      {
        "level": 35,
        "nameEn": "Hand from Beyond",
        "nameZh": "彼岸之手",
        "power": 150,
        "energy": 10,
        "effect": {
          "zh": "自身每失去10%生命，本技能能耗降低1。",
          "en": "For each 10% health lost, this skill costs 1 less energy.",
          "ja": "自身のHPを10%失うごとに、この技の消費が1減少。"
        }
      }
    ],
    "evolution": {
      "zh": "新版国服Wiki列出：通过“恶魔狼的信物”首领化为恶魔狼王（社区英名Vargheim），没有列普通等级进化。英文数据库“Obtain”段称无进化，但同页进化链列出首领进化，本页采用有明确道具的国服记录；国际服道具来源与完整使用前提待核。",
      "en": "The current CN wiki lists 恶魔狼的信物 for the boss transformation 恶魔狼王 (fan name Vargheim), with no ordinary level evolution listed. The English database contradicts itself between Obtain and its boss-evolution chain; we use the explicit CN item record. Global item access and full prerequisites remain unverified.",
      "ja": "中国版新版Wikiは悪魔狼の信物による悪魔狼王（ファン英名Vargheim）への首領化を掲載。通常のレベル進化は未掲載。英語DBの入手欄と進化図は矛盾するため、道具が明記された中国版記録を採用。国際版の入手・全条件は未確認です。"
    },
    "acquisition": {
      "zh": "国服来源记载“偶见于山地”，列圣羽祭台、星霜崖地、巨人裂谷等区域；完成图鉴课题可得恶魔狼的果实，恶魔狼王首领挑战/掉落记录含普通蛋与异色蛋。未取得概率、当前刷新条件或国际服坐标，不据此承诺国际服可领取。",
      "en": "CN records say occasionally found in mountains, including 圣羽祭台, 星霜崖地 and 巨人裂谷. Codex tasks reward its fruit; Vargheim boss records list normal and shiny eggs. Drop rates, current spawns and global coordinates or availability are unverified.",
      "ja": "中国版資料は山地でまれに出現とし、聖羽祭台・星霜崖地・巨人裂谷などを掲載。図鑑課題で果実、首領悪魔狼王の挑戦・ドロップで通常卵や色違い卵を記録。確率・現行出現条件・国際版の位置や入手可否は未確認です。"
    },
    "assessment": {
      "zh": "编辑分析（国服机制）：悲悯适合队友力竭后的收尾定位；物攻114、速度120，配合力量增效、先发制人可考虑物理进攻。蝙蝠和暗突袭提供吸血，伪造账单针对回复，趁火打劫需先击败目标才累计连击。不要主动牺牲队友当成通用最优策略。表中8招为选择池，需按能量、血线和对手取舍，尚非国际服实测最优配招。",
      "en": "Editorial CN-mechanics analysis: Compassion suggests a late cleaner after allies fall. ATK 114 and speed 120 support physical setup and priority. Lifesteal offers sustain, Forged Bill targets healing, and Pillage needs a knockout to scale. This does not justify deliberately sacrificing allies as a universal strategy. These eight candidates require energy, health and matchup choices; no global optimal set is claimed.",
      "ja": "中国版仕様に基づく編集部考察：悲悯は味方が倒れた後の締め役向き。物攻114・速度120を軸に強化と先制を検討。吸収で継戦、伪造账单で回復対策、趁火打劫は撃破後に連撃増加。味方を意図的に倒させる万能戦法ではありません。8技は候補で、国際版の最適構成は未実証です。"
    },
    "ranking": {
      "zh": "社区数据库种族值总和548，按490–549区间自动分为B档。此榜只按种族值总和分档，不计特性、能量、配招与对战胜率，不能作为国际服PvP排名。",
      "en": "The fan database assigns stat total 548 to B under its automatic 490–549 band. It ignores traits, energy, movesets and win rates; this is not a global PvP rank.",
      "ja": "ファンDBは能力合計548を490–549の自動B枠に分類。特性・消費・構成・勝率を考慮せず、国際版PvP順位ではありません。"
    }
  },
  {
    "id": "duckiji",
    "scope": "cn-reference",
    "version": "CN BiliWiki · 2026-12-02 snapshot",
    "checkedAt": "2026-12-02",
    "source": "https://wiki.biligame.com/nrc/鸭吉吉（蓬松的样子）",
    "sourceRevision": 8476,
    "translatedSource": "https://rocokingdomworld.org/pokedex/yajiji-pengsongdeyangzi/",
    "rankingSource": "https://rocokingdomworld.org/tier-list",
    "versionNote": {
      "zh": "本栏只引用蓬松形态：其0.65–0.94m、14.6–17.6kg及简介与国际官网Duckiji对应；社区默认yajiji页面是“燃了鸭”，不混用。机制取自2026-12-02国服Wiki抓取，修订号不冻结嵌入模板，全文与hash另存；国际服机制待核，日期不是客户端版号。",
      "en": "This section uses Fluffy Form only: its 0.65–0.94 m, 14.6–17.6 kg and description match official global Duckiji. The default yajiji fan page is Quackaboom and is excluded. CN wiki mechanics were captured on 2 December 2026; revisions do not freeze templates, so full captures and hashes are archived. Global mechanics are unverified; the date is not a client build.",
      "ja": "本欄は蓬松形態のみ。身長0.65–0.94m・体重14.6–17.6kg・説明が国際公式Duckijiと一致。ファンDB既定のyajijiは燃了鸭なので除外。2026-12-02取得の中国版仕様で、改訂番号はテンプレートを固定しないため全文とhashを保存。国際版仕様は未確認で、確認日は版番号ではありません。"
    },
    "trait": {
      "zh": "挺起胸脯 / Stand Tall：携带的能耗为1的技能，威力提高50%。",
      "en": "Stand Tall: carried skills with an energy cost of 1 gain 50% power.",
      "ja": "挺起胸脯 / Stand Tall：装備した消費1の技の威力+50%。"
    },
    "skills": [
      {
        "level": 1,
        "nameEn": "Fierce Crash",
        "nameZh": "猛烈撞击",
        "power": 65,
        "energy": 1,
        "effect": {
          "zh": "普通系物理伤害。表列基础威力，未预乘特性。",
          "en": "Normal physical damage. Listed power is base power before the trait.",
          "ja": "普通属性の物理ダメージ。表は特性適用前の基本威力。"
        }
      },
      {
        "level": 1,
        "nameEn": "Power Surge",
        "nameZh": "力量增效",
        "power": null,
        "energy": 1,
        "effect": {
          "zh": "自身物攻提高100%。",
          "en": "Physical attack +100%.",
          "ja": "自身の物理攻撃+100%。"
        }
      },
      {
        "level": 8,
        "nameEn": "Defense",
        "nameZh": "防御",
        "power": null,
        "energy": 1,
        "effect": {
          "zh": "减伤70%，应对攻击。",
          "en": "Damage taken -70%; counters attacks.",
          "ja": "被ダメージ70%軽減、攻撃への対応。"
        }
      },
      {
        "level": 10,
        "nameEn": "Rejuvenate",
        "nameZh": "休息回复",
        "power": null,
        "energy": 2,
        "effect": {
          "zh": "自身回复30%生命。",
          "en": "Restores 30% health.",
          "ja": "自身のHPを30%回復。"
        }
      },
      {
        "level": 21,
        "nameEn": "Roar",
        "nameZh": "咆哮",
        "power": null,
        "energy": 1,
        "effect": {
          "zh": "敌方物攻降低60%，速度降低60。",
          "en": "Enemy physical attack -60% and speed -60.",
          "ja": "敵の物理攻撃-60%、速度-60。"
        }
      },
      {
        "level": 25,
        "nameEn": "Scare Off",
        "nameZh": "吓退",
        "power": null,
        "energy": 2,
        "effect": {
          "zh": "减伤60%；应对攻击时，令敌方脱离。",
          "en": "Damage taken -60%; countering an attack makes the enemy retreat.",
          "ja": "被ダメージ60%軽減。攻撃対応時、敵を退場させる。"
        }
      },
      {
        "level": 28,
        "nameEn": "Reactive Strike",
        "nameZh": "见招拆招",
        "power": 65,
        "energy": 2,
        "effect": {
          "zh": "物理伤害；上回合使用状态技能时，本次威力增加55。",
          "en": "Physical damage; after using a status skill last turn, power +55 for this use.",
          "ja": "物理ダメージ。前ターンに状態技を使った場合、今回の威力+55。"
        }
      },
      {
        "level": 34,
        "nameEn": "Preparation",
        "nameZh": "伺机而动",
        "power": null,
        "energy": 1,
        "effect": {
          "zh": "下一次攻击时，技能威力增加70。",
          "en": "Next attack gains 70 skill power.",
          "ja": "次の攻撃時、技威力+70。"
        }
      }
    ],
    "evolution": {
      "zh": "国服Wiki列出：通过“金色传说”首领化为鸭吉吉国王，没有列普通等级进化。英文蓬松形态页的进化图却从“燃了鸭”开始，存在形态串页，本页采用国服蓬松形态的明确记录。国际服道具来源、完整前提与其他形态切换条件均未核实。",
      "en": "The CN Fluffy Form page lists 金色传说 for the King Duckiji boss transformation, with no ordinary level evolution. The English Fluffy page’s chain starts with Quackaboom, a form mismatch; we use the explicit CN Fluffy record. Global item access, full prerequisites and form-changing conditions remain unverified.",
      "ja": "中国版の蓬松形態ページは金色传说による鸭吉吉国王への首領化を掲載し、通常レベル進化は未掲載。英語の同形態ページの進化図は燃了鸭から始まるため採用せず、中国版の明記を使用。国際版の道具・全条件・形態変更条件は未確認です。"
    },
    "acquisition": {
      "zh": "国服蓬松形态来源记载“常见于山林、河岸”，列旧飞艇航道、风眠圣所、甜水农庄、咕嘟咕嘟浅滩；完成鸭吉吉图鉴课题可得果实，炫彩蛋另记为运营活动获得。未取得国际服坐标、当前活动入口或概率，不能把国服记录写成国际服现行领取攻略。",
      "en": "The CN Fluffy source lists forests and riverbanks, including 旧飞艇航道, 风眠圣所, 甜水农庄 and 咕嘟咕嘟浅滩. Codex tasks reward fruit; a colorful egg is listed as an event reward. Global coordinates, current event access and rates are unverified.",
      "ja": "中国版の蓬松資料は山林・河岸と、旧飞艇航道・风眠圣所・甜水农庄・咕嘟咕嘟浅滩を掲載。図鑑課題で果実、炫彩卵は運営イベント報酬と記録。国際版の位置・現行イベント入口・確率は未確認です。"
    },
    "assessment": {
      "zh": "编辑分析（蓬松形态国服机制）：猛烈撞击基础能耗1，可围绕特性与力量增效走低耗物理进攻；状态或防御技虽有1能耗，也不能据此当作伤害技增加50%输出。咆哮提供物攻/速度干扰，休息回复维持血线；见招拆招要求上回合使用状态技，防御技不应直接等同状态技。8招为候选池，未推断能耗变化后特性如何重算，也不跨形态推荐。",
      "en": "Editorial CN Fluffy analysis: Fierce Crash’s base cost of 1 supports low-cost physical attacks with Stand Tall and Power Surge. A cost-1 status or defense move does not become a damaging attack. Roar disrupts, Rejuvenate sustains, and Reactive Strike needs a previous-turn status move; defense is a separate category. These eight candidates do not establish trait recalculation after cost changes or a cross-form optimal set.",
      "ja": "中国版蓬松形態の編集部考察：基本消費1の猛烈撞击を特性・物攻強化と組み合わせる低消費物理型を検討。消費1の状態・防御技をダメージ技として扱わないこと。咆哮で妨害、回復で継戦。见招拆招は前ターンの状態技が条件で、防御技とは区別。8技は候補で、消費変更後の再計算や他形態への最適化は未検証です。"
    },
    "ranking": {
      "zh": "蓬松形态种族值总和471，社区自动榜按430–489区间归入C档；这与燃了鸭475的具体数值不同。只按种族值总和分档，不计挺起胸脯与低耗配招，也不是国际服实战排名。",
      "en": "Fluffy Form has stat total 471, in the fan site’s automatic C band of 430–489; Quackaboom instead has 475. This stat-total rule ignores Stand Tall and low-cost sets and is not a global battle rank.",
      "ja": "蓬松形態の能力合計471はファン自動榜の430–489のC枠。燃了鸭の475とは異なります。合計値のみの分類で、特性・低消費構成を考慮せず国際版実戦順位ではありません。"
    }
  }
];
