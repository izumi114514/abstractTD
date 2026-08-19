import type { UnitCombatStats, UnitLevel } from "./types";

// soyo：低地阻挡单位，负责拦住敌人；攻击范围固定为自身格与朝向正前方 1 格。
export const SOYO_LEVEL_STATS: Record<UnitLevel, UnitCombatStats> = {
  1: { maxHp: 654, damage: 25, range: 1, interval: 0.56, block: 2, def: 5, upgradeCost: 40 },
  2: { maxHp: 810, damage: 30, range: 1, interval: 0.5, block: 3, def: 10, upgradeCost: 75 },
  3: { maxHp: 1014, damage: 35, range: 1, interval: 0.44, block: 3, def: 15, upgradeCost: null },
};

// 基础朝向为左：相对放置点的 [x, y] 偏移，再由战场按部署方向旋转。
export const SOYO_ATTACK_RANGE: ReadonlyArray<readonly [number, number]> = [
  [0, 0],
  [-1, 0],
];
