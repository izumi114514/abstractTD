import type { UnitCombatStats, UnitLevel } from "./types";

// 一空输：独立数值（不再继承 soyo）。阻挡固定为 1，HP 150/200/250、DEF 5/10/10、ATK 30/50/70，
// 攻速沿用原设计 0.56/0.5/0.44，升级费用统一 40/80。
export const KOREA_ARMY_LEVEL_STATS: Record<UnitLevel, UnitCombatStats> = {
  1: { maxHp: 150, damage: 30, range: 3, interval: 0.56, block: 1, def: 5, upgradeCost: 40 },
  2: { maxHp: 200, damage: 50, range: 3, interval: 0.5, block: 1, def: 10, upgradeCost: 80 },
  3: { maxHp: 250, damage: 70, range: 3, interval: 0.44, block: 1, def: 10, upgradeCost: null },
};

// 基础朝向为左：自身格、面前 1～3 格；战场按部署方向统一旋转。
export const KOREA_ARMY_ATTACK_RANGE: ReadonlyArray<readonly [number, number]> = [
  [0, 0],
  [-1, 0],
  [-2, 0],
  [-3, 0],
];
