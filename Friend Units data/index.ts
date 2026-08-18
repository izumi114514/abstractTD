import type { UnitCombatStats, UnitKind, UnitLevel } from "./types";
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
  },
  soyo: {
    name: "soyo",
    role: "低地 · 阻挡",
    cost: 15,
    icon: "S",
  },
} as const;

export const UNIT_LEVEL_STATS: Record<UnitKind, readonly UnitCombatStats[]> = {
  tower: [TOWER_LEVEL_STATS[1], TOWER_LEVEL_STATS[2], TOWER_LEVEL_STATS[3]],
  soyo: [SOYO_LEVEL_STATS[1], SOYO_LEVEL_STATS[2], SOYO_LEVEL_STATS[3]],
};
