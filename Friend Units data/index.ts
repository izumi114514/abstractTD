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
import towerSkillIconUrl from "../Art Materials/skills/lightening.png?url";
import koreaArmySkillIconUrl from "../Art Materials/skills/diangun.png?url";
import soyoBlackteaIconUrl from "../Art Materials/skills/soyo_blacktea.png?url";
import healingDefenceIconUrl from "../Art Materials/skills/healing_defence.png?url";
import { TOWER_LEVEL_STATS } from "./tower";
import { SOYO_LEVEL_STATS } from "./soyo";
import { KOREA_ARMY_LEVEL_STATS } from "./korea_army";
import { ELF_DUAL_HEAL_DESCRIPTION, ELF_LEVEL_STATS } from "./elf";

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
    cost: 25,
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
    name: "soyo",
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
    trait: "低地阻挡单位，攻击自身脚下与部署朝向正前方 1 格；可以拦住多名敌人并持续反击，拥有自然回血，适合长期站场。技能【RiNG红茶】开启后持续回复自身生命。",
    skill: {
      name: "RiNG红茶",
      atk_type: "melee",
      icon: soyoBlackteaIconUrl,
      description: "开启后每 0.5 秒回复自身 20 点生命，持续 8 秒（共回复 320 HP）；开启时身体泛起淡绿色呼吸辉光。",
      duration: 8,
      healInterval: 0.5,
      healAmount: 20,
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
    cost: 28,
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
} as const satisfies Record<UnitKind, CharacterAreaConfig & Record<string, unknown>>;

export const UNIT_LEVEL_STATS: Record<UnitKind, readonly UnitCombatStats[]> = {
  tower: [TOWER_LEVEL_STATS[1], TOWER_LEVEL_STATS[2], TOWER_LEVEL_STATS[3]],
  soyo: [SOYO_LEVEL_STATS[1], SOYO_LEVEL_STATS[2], SOYO_LEVEL_STATS[3]],
  korea_army: [KOREA_ARMY_LEVEL_STATS[1], KOREA_ARMY_LEVEL_STATS[2], KOREA_ARMY_LEVEL_STATS[3]],
  elf: [ELF_LEVEL_STATS[1], ELF_LEVEL_STATS[2], ELF_LEVEL_STATS[3]],
};
