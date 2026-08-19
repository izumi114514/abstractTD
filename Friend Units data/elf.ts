import type { UnitCombatStats, UnitLevel } from "./types";

// 精灵奶妈：治疗单位，不攻击敌人，仅治疗范围内的我方单位（光球回复等同于 ATK 的生命）；阻挡 1，可部署高台/低地
export const ELF_LEVEL_STATS: Record<UnitLevel, UnitCombatStats> = {
  1: { maxHp: 350, damage: 30, range: 0, interval: 1.0, block: 1, def: 5, upgradeCost: 45 },
  2: { maxHp: 460, damage: 40, range: 0, interval: 1.0, block: 1, def: 5, upgradeCost: 85 },
  3: { maxHp: 590, damage: 54, range: 0, interval: 1.0, block: 1, def: 5, upgradeCost: null },
};

// 治疗范围形状：相对放置点的（行偏移, 列偏移），(0,0) 为自身格子
export const ELF_HEAL_RANGE: ReadonlyArray<readonly [number, number]> = [
  [0, 0],
  [-2, -2],
  [-2, -1],
  [-1, -3],
  [-1, -2],
  [-1, -1],
  [-1, 0],
  [0, -3],
  [0, -2],
  [0, -1],
  [0, 1],
  [1, -3],
  [1, -2],
  [1, -1],
  [1, 0],
  [2, -2],
  [2, -1],
];
