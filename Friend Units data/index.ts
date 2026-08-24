import type {
  CharacterAreaConfig,
  UnitCombatStats,
  UnitKind,
} from "./types";
import towerPortraitUrl from "../Art Materials/Friend Units/tower/magnetic storm coil.png?url";
import soyoPortraitUrl from "../Art Materials/Friend Units/soyo/soyo.png?url";
import soyoDirectionSpriteUrl from "../Art Materials/Friend Units/soyo/soyo sprite.png?url";
import elfPortraitUrl from "../Art Materials/Friend Units/elf/elf.png?url";
import elfLeftViewUrl from "../Art Materials/Friend Units/elf/elf_left_view.png?url";
import elfRightViewUrl from "../Art Materials/Friend Units/elf/elf_right_view.png?url";
import elfBackViewUrl from "../Art Materials/Friend Units/elf/elf_back_view.png?url";
import koreaArmyFrontUrl from "../Art Materials/Friend Units/korea_army/ks_front.png?url";
import koreaArmyBackUrl from "../Art Materials/Friend Units/korea_army/ks_back.png?url";
import koreaArmyLeftUrl from "../Art Materials/Friend Units/korea_army/ks_left.png?url";
import koreaArmyRightUrl from "../Art Materials/Friend Units/korea_army/ks_right.png?url";
import penguinFrontUrl from "../Art Materials/Friend Units/penguin/penguin_front.png?url";
import penguinBackUrl from "../Art Materials/Friend Units/penguin/penguin_back.png?url";
import penguinLeftUrl from "../Art Materials/Friend Units/penguin/penguin_left.png?url";
import penguinRightUrl from "../Art Materials/Friend Units/penguin/penguin_right.png?url";
import catFrontUrl from "../Art Materials/Friend Units/cat/cat_front.png?url";
import catBackUrl from "../Art Materials/Friend Units/cat/cat_back.png?url";
import catLeftUrl from "../Art Materials/Friend Units/cat/cat_left.png?url";
import catRightUrl from "../Art Materials/Friend Units/cat/cat_right.png?url";
import cowFrontUrl from "../Art Materials/Friend Units/lajie/lajie_front.png?url";
import cowBackUrl from "../Art Materials/Friend Units/lajie/lajie_back.png?url";
import cowLeftUrl from "../Art Materials/Friend Units/lajie/lajie_left.png?url";
import cowRightUrl from "../Art Materials/Friend Units/lajie/lajie_right.png?url";
import naiwuFrontUrl from "../Art Materials/Friend Units/naiwu/naiwu_front.png?url";
import naiwuBackUrl from "../Art Materials/Friend Units/naiwu/naiwu_back.png?url";
import naiwuLeftUrl from "../Art Materials/Friend Units/naiwu/naiwu_left.png?url";
import naiwuRightUrl from "../Art Materials/Friend Units/naiwu/naiwu_right.png?url";
import dafeiyuFrontUrl from "../Art Materials/Friend Units/dafeiyu/ds_f.png?url";
import dafeiyuBackUrl from "../Art Materials/Friend Units/dafeiyu/ds_b.png?url";
import dafeiyuLeftUrl from "../Art Materials/Friend Units/dafeiyu/ds_l.png?url";
import dafeiyuRightUrl from "../Art Materials/Friend Units/dafeiyu/ds_r.png?url";
import towerSkillIconUrl from "../Art Materials/skills/lightening.png?url";
import koreaArmySkillIconUrl from "../Art Materials/skills/diangun.png?url";
import soyoWatchingIconUrl from "../Art Materials/skills/soyo_watching.png?url";
import healingDefenceIconUrl from "../Art Materials/skills/healing_defence.png?url";
import iceballThrowIconUrl from "../Art Materials/skills/iceball_throw.png?url";
import machaParfaitIconUrl from "../Art Materials/skills/macha_parfait.png?url";
import braveCowIconUrl from "../Art Materials/skills/brave_cow.png?url";
import naiwuKachousenIconUrl from "../Art Materials/skills/kachousen.png?url";
// 大肥鱼技能图标暂未制作，先用一空输电棍图标占位，后续用户提供正式图标后替换。
import dafeiyuSkillIconUrl from "../Art Materials/skills/diangun.png?url";
import { TOWER_LEVEL_STATS } from "./tower";
import { SOYO_LEVEL_STATS } from "./soyo";
import { KOREA_ARMY_LEVEL_STATS } from "./korea_army";
import { ELF_DUAL_HEAL_DESCRIPTION, ELF_LEVEL_STATS } from "./elf";
import { PENGUIN_LEVEL_STATS } from "./penguin";
import { CAT_LEVEL_STATS } from "./cat";
import { COW_LEVEL_STATS } from "./cow";
import { NAIWU_LEVEL_STATS } from "./naiwu";
import { DAFEIYU_LEVEL_STATS } from "./dafeiyu";

export type {
  CharacterAreaConfig,
  AttackType,
  CharacterAttackArea,
  CharacterDeployArea,
  UnitCombatStats,
  UnitDirection,
  UnitKind,
  UnitLevel,
} from "./types";
export { ELF_DUAL_HEAL_DESCRIPTION, ELF_HEAL_RANGE } from "./elf";
export { KOREA_ARMY_ATTACK_RANGE } from "./korea_army";
export { SOYO_ATTACK_RANGE } from "./soyo";
export { TOWER_ATTACK_RANGE } from "./tower";
export { PENGUIN_ATTACK_RANGE, PENGUIN_ICE_CELLS, PENGUIN_ICE_SKILL, PENGUIN_NORMAL_SLOW } from "./penguin";
export { CAT_MACHA_RANGE, CAT_MACHA_SKILL } from "./cat";
export { COW_ATTACK_RANGE, COW_SKILL } from "./cow";
export { NAIWU_AIR_DAMAGE_MULTIPLIER, NAIWU_ATTACK_RANGE, NAIWU_SKILL } from "./naiwu";
export { DAFEIYU_ATTACK_RANGE, DAFEIYU_SKILL } from "./dafeiyu";

// soyo 四方向横排精灵图：正面、背面、朝左、朝右。
export const SOYO_DIRECTION_SPRITE = soyoDirectionSpriteUrl;

// 我方防御力：敌方对我方造成伤害时按 ATK - DEF 结算（下限 8）
export const FRIENDLY_DEF = 5;

// 友方单位自然回血（HP/s），战斗进行时每秒恢复，最高不超过最大生命
export const FRIENDLY_HP_REGEN = 5;

export const UNIT_DATA = {
  tower: {
    name: "磁暴线圈",
    role: "高台 · 对空电击",
    character_dep_area: ["high"],
    atk_type: "ranged",
    character_atk_area: ["air", "ground"],
    cost: 22,
    icon: "⚡",
    main_tachie: towerPortraitUrl,
    tachie_left: null,
    tachie_right: null,
    tachie_back: null,
    trait: "高台对空电击单位，可攻击地面与空中敌人；范围内有空中目标时优先锁定空中，同类目标再按原有规则选择。使用以自身为原点的固定 13 格攻击范围，始终使用主图，不需要部署朝向。Lv.2 解锁电弧溅射；Lv.3 升级为大雷暴。",
    skill: {
      name: "闪电风暴",
      atk_type: "ranged",
      icon: towerSkillIconUrl,
      description:
        "优先选取攻击范围内最近的空中敌军；范围内无空中目标时再选最近地面敌军。锁定施法瞬间的精确地面坐标，生成持续 5 秒的雷电区域；每 0.2 秒对锁定点 1 格内可攻击敌军造成 40% ATK 的范围伤害，释放后不再追踪目标。",
      duration: 5,
      strikeInterval: 0.2,
      damageMultiplier: 0.4,
      radius: 1,
      maxCharges: 2,
      initialCharges: 2,
      chargeMode: "time",
      chargeInterval: 10,
    },
  },
  soyo: {
    name: "长期爽食",
    role: "低地 · 阻挡",
    character_dep_area: ["low"],
    atk_type: "melee",
    character_atk_area: ["ground"],
    cost: 10,
    icon: "S",
    main_tachie: soyoPortraitUrl,
    tachie_left: soyoDirectionSpriteUrl,
    tachie_right: soyoDirectionSpriteUrl,
    tachie_back: soyoDirectionSpriteUrl,
    trait: "低地阻挡单位，攻击自身脚下与部署朝向正前方 1 格；可以拦住多名敌人并持续反击，拥有自然回血，适合长期站场。技能【苦来兮苦的守望者】开启后持续回复自身生命。",
    skill: {
      name: "苦来兮苦的守望者",
      atk_type: "melee",
      icon: soyoWatchingIconUrl,
      description: "手动开启：每 20 秒充能 1 次（开局自带 1 次）；开启后每 0.5 秒回复自身 40 点生命，持续 8 秒（共回复 640 HP）。",
      duration: 8,
      healInterval: 0.5,
      healAmount: 40,
      maxCharges: 1,
      initialCharges: 1,
      chargeMode: "time",
      chargeInterval: 20,
    },
  },
  korea_army: {
    name: "一空输",
    role: "低地 · 阻挡",
    character_dep_area: ["low"],
    atk_type: "ranged",
    character_atk_area: ["ground"],
    cost: 25,
    icon: "空",
    main_tachie: koreaArmyFrontUrl,
    tachie_left: koreaArmyLeftUrl,
    tachie_right: koreaArmyRightUrl,
    tachie_back: koreaArmyBackUrl,
    trait: "我方地面阻挡单位，攻击自身脚下及部署朝向正前方 1～3 格；普通攻击类型为远程，因此能以泡菜攻击地面与飞行敌人，但飞行敌人不可被阻挡。只有攻击被自己阻挡的地面敌人时才使用近战撞击表现。攻速与升级费用沿用 Soyo，阻挡固定为 1，HP、DEF 与 ATK 独立成长（DEF 5/10/10）。每次普通攻击为技能积攒1点进度，10次攻击后可开启10秒攻速翻倍，开启期间技能槽每秒减少1点。",
    skill: {
      name: "电棍过载",
      atk_type: "ranged",
      icon: koreaArmySkillIconUrl,
      description: "普通攻击每次积攒1点进度，10次攻击充满；开启后持续10秒，攻击速度提升至原来的2倍。技能生效期间停止积攒充能。",
      duration: 10,
      attackSpeedMultiplier: 2,
      attacksPerCharge: 10,
      hudSegments: 10,
      maxCharges: 1,
      initialCharges: 0,
      chargeMode: "attack",
    },
  },
  elf: {
    name: "精灵奶妈",
    role: "高台/低地 · 治疗",
    character_dep_area: ["high", "low"],
    atk_type: "ranged",
    character_atk_area: ["ground"],
    cost: 16,
    icon: "奶",
    main_tachie: elfPortraitUrl,
    tachie_left: elfLeftViewUrl,
    tachie_right: elfRightViewUrl,
    tachie_back: elfBackViewUrl,
    trait: `治疗单位，不攻击敌人。按形状范围治疗我方单位：发射淡绿色光球，回复等同于 ATK 的生命值；优先治疗当前生命绝对值最低的友方。Lv.3 解锁双重治疗：${ELF_DUAL_HEAL_DESCRIPTION}可部署在高台或低地，并阻挡 1 名敌人。`,
    skill: {
      name: "坚毅祝福",
      atk_type: "ranged",
      icon: healingDefenceIconUrl,
      description: "自动开启：充能 15 秒后持续 10 秒，期间治疗量翻倍（ATK +100%）；被治疗单位获得【坚毅】，5 秒内防御力 +5。",
      duration: 10,
      maxCharges: 1,
      initialCharges: 0,
      chargeMode: "time",
      chargeInterval: 15,
    },
  },
  penguin: {
    name: "凑企鹅",
    role: "海陆 · 范围攻击",
    character_dep_area: ["high", "low", "sea"],
    atk_type: "ranged",
    character_atk_area: ["air", "ground"],
    cost: 20,
    icon: "企",
    main_tachie: penguinFrontUrl,
    tachie_left: penguinLeftUrl,
    tachie_right: penguinRightUrl,
    tachie_back: penguinBackUrl,
    trait: "可部署在高台、低地与海面的范围攻击单位，阻挡 1 名敌人；攻击面前 3×3 九宫格（含脚下），投掷雪球攻击，命中附带减速。普通攻击每命中 3 次，下一次攻击投掷强化雪球：命中地面目标在落点及上下左右留下寒冰地块减速敌人，命中空中目标则造成对空范围伤害并减速。",
    skill: {
      name: "咕咕嘎嘎",
      atk_type: "ranged",
      icon: iceballThrowIconUrl,
      description: "普通攻击命中使目标减速 20% 持续 1 秒；每命中 3 次，下一次攻击投掷强化雪球：命中地面目标时在落点及上下左右共 5 格留下寒冰地块，持续 2.5 秒，敌人经过减速 50%；命中空中目标时不产生地块，改为造成 200% ATK 的对空范围伤害，并使其减速 50% 持续 1 秒。",
      chargeMode: "empower",
      attacksPerCharge: 3,
      hudSegments: 10,
      maxCharges: 1,
      initialCharges: 0,
    },
  },
  cat: {
    name: "神秘野猫",
    role: "快速复活 · 增益",
    character_dep_area: ["low"],
    atk_type: "melee",
    character_atk_area: ["ground"],
    cost: 8,
    icon: "猫",
    main_tachie: catFrontUrl,
    tachie_left: catLeftUrl,
    tachie_right: catRightUrl,
    tachie_back: catBackUrl,
    trait: "快速复活的增益单位，不攻击敌人、不阻挡，登场 2 秒后自动献身：给以自身为中心的 3×3 九宫格内所有友方投掷抹茶巴菲，使其下 3 次攻击攻击力 +100%。死亡后待部署区进入复活冷却，冷却结束可重新部署。",
    skill: {
      name: "抹茶巴菲",
      atk_type: "ranged",
      icon: machaParfaitIconUrl,
      description: "登场 2 秒后自动释放：向以自身为中心的 3×3 九宫格内所有友方投掷抹茶巴菲，命中的友方下 3 次攻击攻击力 +100%。释放完成后自身死亡。",
      chargeMode: "auto",
      chargeInterval: 2,
      maxCharges: 1,
      initialCharges: 0,
    },
  },
  cow: {
    name: "勇敢牛牛",
    role: "低地 · 阻挡",
    character_dep_area: ["low"],
    atk_type: "melee",
    character_atk_area: ["ground"],
    cost: 10,
    icon: "牛",
    main_tachie: cowFrontUrl,
    tachie_left: cowLeftUrl,
    tachie_right: cowRightUrl,
    tachie_back: cowBackUrl,
    trait: "低地阻挡单位，攻击自身脚下与面前 2 格；可以拦住多名敌人并持续反击。技能【勇敢牛牛tm是个啥啊？】普通攻击每命中 3 次，下一次攻击对攻击范围内所有敌人造成 250% ATK 的 AOE 伤害，将稳重度低于 3 的敌人眩晕 1 秒，并使自己获得防御力 +10 持续 3 秒。",
    skill: {
      name: "勇敢牛牛tm是个啥啊？",
      atk_type: "melee",
      icon: braveCowIconUrl,
      description: "自动开启：普通攻击每次积攒 1 点进度，3 次攻击充满；下一次攻击对攻击范围（自身格与面前 2 格）内所有敌人造成 250% ATK 的 AOE 伤害，并将稳重度低于 3 的敌人眩晕 1 秒；释放后自身防御力 +10，持续 3 秒。",
      chargeMode: "empower",
      attacksPerCharge: 3,
      hudSegments: 10,
      maxCharges: 1,
      initialCharges: 0,
    },
  },
  naiwu: {
    name: "奶舞",
    role: "高台 · 范围攻击",
    character_dep_area: ["high"],
    atk_type: "ranged",
    character_atk_area: ["air", "ground"],
    cost: 18,
    icon: "奶",
    main_tachie: naiwuFrontUrl,
    tachie_left: naiwuLeftUrl,
    tachie_right: naiwuRightUrl,
    tachie_back: naiwuBackUrl,
    trait: "高台范围攻击单位，不阻挡敌人；攻击面前三列三行的九宫格及自身脚下，投掷虾攻击，可攻击地面与空中目标，范围中有空中目标时优先锁定空中。被动【打飞机专精】：对空中目标造成的伤害提升至 300%。普通攻击每命中 4 次，下一次攻击改掷扇子，对落点 1.5×1.5 格范围造成 250% ATK 的 AOE 伤害。",
    skill: {
      name: "嘎JO扇",
      atk_type: "ranged",
      icon: naiwuKachousenIconUrl,
      description: "自动开启：普通攻击每次积攒 1 点进度，4 次攻击充满；下一次攻击改掷扇子，对落点 1.5×1.5 格范围内所有敌人造成 250% ATK 的 AOE 伤害。被动【打飞机专精】：对空中目标造成的伤害提升至 300%。",
      chargeMode: "empower",
      attacksPerCharge: 4,
      hudSegments: 10,
      maxCharges: 1,
      initialCharges: 0,
    },
  },
  dafeiyu: {
    name: "大肥鱼",
    role: "海陆 · 阻挡",
    character_dep_area: ["low", "sea"],
    atk_type: "melee",
    character_atk_area: ["ground"],
    cost: 10,
    icon: "鱼",
    main_tachie: dafeiyuFrontUrl,
    tachie_left: dafeiyuLeftUrl,
    tachie_right: dafeiyuRightUrl,
    tachie_back: dafeiyuBackUrl,
    trait: "海陆阻挡单位，仅对地，攻击自身脚下与面前 1 格；可以拦住敌人并持续反击。技能【我才没吃白饭】手动开启：立即回复 20 DP，并持续 10 秒获得防御力 +10。",
    skill: {
      name: "我才没吃白饭",
      atk_type: "melee",
      icon: dafeiyuSkillIconUrl,
      description: "手动开启：初始充能 5 秒，之后每 20 秒回满；开启后立即回复 20 DP，并持续 10 秒获得防御力 +10。",
      duration: 10,
      defBonus: 10,
      dpGain: 20,
      chargeInterval: 20,
      initialChargeInterval: 5,
      maxCharges: 1,
      initialCharges: 0,
      chargeMode: "time",
    },
  },
} as const satisfies Record<UnitKind, CharacterAreaConfig & Record<string, unknown>>;

export const UNIT_LEVEL_STATS: Record<UnitKind, readonly UnitCombatStats[]> = {
  tower: [TOWER_LEVEL_STATS[1], TOWER_LEVEL_STATS[2], TOWER_LEVEL_STATS[3]],
  soyo: [SOYO_LEVEL_STATS[1], SOYO_LEVEL_STATS[2], SOYO_LEVEL_STATS[3]],
  korea_army: [KOREA_ARMY_LEVEL_STATS[1], KOREA_ARMY_LEVEL_STATS[2], KOREA_ARMY_LEVEL_STATS[3]],
  elf: [ELF_LEVEL_STATS[1], ELF_LEVEL_STATS[2], ELF_LEVEL_STATS[3]],
  penguin: [PENGUIN_LEVEL_STATS[1], PENGUIN_LEVEL_STATS[2], PENGUIN_LEVEL_STATS[3]],
  cat: [CAT_LEVEL_STATS[1], CAT_LEVEL_STATS[2], CAT_LEVEL_STATS[3]],
  cow: [COW_LEVEL_STATS[1], COW_LEVEL_STATS[2], COW_LEVEL_STATS[3]],
  naiwu: [NAIWU_LEVEL_STATS[1], NAIWU_LEVEL_STATS[2], NAIWU_LEVEL_STATS[3]],
  dafeiyu: [DAFEIYU_LEVEL_STATS[1], DAFEIYU_LEVEL_STATS[2], DAFEIYU_LEVEL_STATS[3]],
};
