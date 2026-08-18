import type { UnitCombatStats, UnitKind, UnitLevel } from "./types";
import towerPortraitUrl from "../Art Materials/Friend Units/magnetic storm coil.png?url";
import soyoPortraitUrl from "../Art Materials/Friend Units/soyo.png?url";
import { TOWER_LEVEL_STATS } from "./tower";
import { SOYO_LEVEL_STATS } from "./soyo";

export type { UnitCombatStats, UnitKind, UnitLevel };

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
    portrait: towerPortraitUrl,
    trait: "高台电击单位，攻击范围内自动锁定最近敌人。Lv.2 解锁电弧溅射，可同时电击第二名敌人；Lv.3 升级为大雷暴。",
  },
  soyo: {
    name: "soyo",
    role: "低地 · 阻挡",
    cost: 15,
    icon: "S",
    portrait: soyoPortraitUrl,
    trait: "低地阻挡单位，可以拦住多名敌人并持续反击，是防线上最坚实的盾牌；拥有自然回血，适合长期站场。",
  },
} as const;

export const UNIT_LEVEL_STATS: Record<UnitKind, readonly UnitCombatStats[]> = {
  tower: [TOWER_LEVEL_STATS[1], TOWER_LEVEL_STATS[2], TOWER_LEVEL_STATS[3]],
  soyo: [SOYO_LEVEL_STATS[1], SOYO_LEVEL_STATS[2], SOYO_LEVEL_STATS[3]],
};
