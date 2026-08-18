import type { UnitCombatStats, UnitLevel } from "./types";

// soyo：低地阻挡单位，负责拦住敌人；DEF 随等级成长 5 → 10 → 15
export const SOYO_LEVEL_STATS: Record<UnitLevel, UnitCombatStats> = {
  1: { maxHp: 654, damage: 24, range: 1.28, interval: 0.56, block: 2, def: 5, upgradeCost: 40 },
  2: { maxHp: 810, damage: 30, range: 1.36, interval: 0.5, block: 3, def: 10, upgradeCost: 75 },
  3: { maxHp: 1014, damage: 38, range: 1.48, interval: 0.44, block: 3, def: 15, upgradeCost: null },
};
