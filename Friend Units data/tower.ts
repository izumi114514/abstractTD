import type { UnitCombatStats, UnitLevel } from "./types";

// 磁暴线圈：高台电击单位，不阻挡敌人；攻击范围固定为以自身为中心的 13 格形状。
export const TOWER_LEVEL_STATS: Record<UnitLevel, UnitCombatStats> = {
  1: { maxHp: 260, damage: 32, range: 2, interval: 0.72, block: 0, def: 5, upgradeCost: 45 },
  2: { maxHp: 340, damage: 42, range: 2, interval: 0.64, block: 0, def: 5, upgradeCost: 85 },
  3: { maxHp: 450, damage: 56, range: 2, interval: 0.56, block: 0, def: 5, upgradeCost: null },
};

// 相对放置点的 [x, y] 偏移；左下原点、X 向右、Y 向上，形状不随朝向旋转。
export const TOWER_ATTACK_RANGE: ReadonlyArray<readonly [number, number]> = [
  [0, 0],
  [-2, 0],
  [-1, -1],
  [-1, 0],
  [-1, 1],
  [0, -2],
  [0, -1],
  [0, 1],
  [0, 2],
  [1, -1],
  [1, 0],
  [1, 1],
  [2, 0],
];
