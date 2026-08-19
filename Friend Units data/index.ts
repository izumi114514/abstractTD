import type { UnitCombatStats, UnitDirection, UnitKind, UnitLevel } from "./types";
import towerPortraitUrl from "../Art Materials/Friend Units/magnetic storm coil.png?url";
import soyoPortraitUrl from "../Art Materials/Friend Units/soyo.png?url";
import elfPortraitUrl from "../Art Materials/Friend Units/elf.png?url";
import elfLeftViewUrl from "../Art Materials/Friend Units/elf_left_view.png?url";
import elfRightViewUrl from "../Art Materials/Friend Units/elf_right_view.png?url";
import elfBackViewUrl from "../Art Materials/Friend Units/elf_back_view.png?url";
import towerSkillIconUrl from "../Art Materials/skills/lightening.png?url";
import { TOWER_LEVEL_STATS } from "./tower";
import { SOYO_LEVEL_STATS } from "./soyo";
import { ELF_LEVEL_STATS } from "./elf";

export type { UnitCombatStats, UnitDirection, UnitKind, UnitLevel };
export { ELF_HEAL_RANGE } from "./elf";

// 我方防御力：敌方对我方造成伤害时按 ATK - DEF 结算（下限 5）
export const FRIENDLY_DEF = 5;

// 友方单位自然回血（HP/s），战斗进行时每秒恢复，最高不超过最大生命
export const FRIENDLY_HP_REGEN = 5;

export const UNIT_DATA = {
  tower: {
    name: "磁暴线圈",
    role: "高台 · 电击",
    cost: 20,
    icon: "⚡",
    main_tachie: towerPortraitUrl,
    tachie_left: null,
    tachie_right: null,
    tachie_back: null,
    trait: "高台电击单位，攻击范围内自动锁定最近敌人。Lv.2 解锁电弧溅射，可同时电击第二名敌人；Lv.3 升级为大雷暴。",
    skill: {
      name: "闪电风暴",
      icon: towerSkillIconUrl,
      description:
        "对攻击范围内最近的敌军发动 5 道从天而降的雷暴闪电：锁定施法时该敌军坐标，每 0.2 秒落下一道，每道造成 45% ATK 的范围伤害（半径 1 格）。",
      hits: 5,
      strikeInterval: 0.2,
      damageMultiplier: 0.45,
      radius: 1,
      maxCharges: 2,
      chargeInterval: 10,
    },
  },
  soyo: {
    name: "soyo",
    role: "低地 · 阻挡",
    cost: 15,
    icon: "S",
    main_tachie: soyoPortraitUrl,
    tachie_left: null,
    tachie_right: null,
    tachie_back: null,
    trait: "低地阻挡单位，可以拦住多名敌人并持续反击，是防线上最坚实的盾牌；拥有自然回血，适合长期站场。",
    skill: null,
  },
  elf: {
    name: "精灵奶妈",
    role: "高台/低地 · 治疗",
    cost: 18,
    icon: "奶",
    main_tachie: elfPortraitUrl,
    tachie_left: elfLeftViewUrl,
    tachie_right: elfRightViewUrl,
    tachie_back: elfBackViewUrl,
    trait: "治疗单位，不攻击敌人。按形状范围治疗我方单位：发射淡绿色光球，回复等同于 ATK 的生命值；优先治疗血量比例最低的友方。可部署在高台或低地，并阻挡 1 名敌人。",
    skill: null,
  },
} as const;

export const UNIT_LEVEL_STATS: Record<UnitKind, readonly UnitCombatStats[]> = {
  tower: [TOWER_LEVEL_STATS[1], TOWER_LEVEL_STATS[2], TOWER_LEVEL_STATS[3]],
  soyo: [SOYO_LEVEL_STATS[1], SOYO_LEVEL_STATS[2], SOYO_LEVEL_STATS[3]],
  elf: [ELF_LEVEL_STATS[1], ELF_LEVEL_STATS[2], ELF_LEVEL_STATS[3]],
};
