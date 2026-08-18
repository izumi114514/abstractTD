import type { UnitCombatStats, UnitLevel } from "./types";

// 磁暴线圈：高台电击单位，不阻挡敌人；DEF 恒定 5（全局默认）
export const TOWER_LEVEL_STATS: Record<UnitLevel, UnitCombatStats> = {
  1: { maxHp: 260, damage: 32, range: 2.65, interval: 0.72, block: 0, def: 5, upgradeCost: 45 },
  2: { maxHp: 340, damage: 42, range: 2.85, interval: 0.64, block: 0, def: 5, upgradeCost: 85 },
  3: { maxHp: 450, damage: 56, range: 3.1, interval: 0.56, block: 0, def: 5, upgradeCost: null },
};
