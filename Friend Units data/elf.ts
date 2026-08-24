import type { UnitCombatStats, UnitLevel } from "./types";

// 精灵奶妈：治疗单位，不攻击敌人，按当前生命绝对值从低到高选择目标；阻挡 1，可部署高台/低地
export const ELF_LEVEL_STATS: Record<UnitLevel, UnitCombatStats> = {
  1: { maxHp: 350, damage: 36, range: 0, interval: 1.0, block: 1, def: 5, upgradeCost: 40, healTargetCount: 1 },
  2: { maxHp: 460, damage: 46, range: 0, interval: 1.0, block: 1, def: 5, upgradeCost: 80, healTargetCount: 1 },
  3: { maxHp: 590, damage: 60, range: 0, interval: 1.0, block: 1, def: 5, upgradeCost: null, healTargetCount: 2 },
};

export const ELF_DUAL_HEAL_DESCRIPTION =
  "每次治疗同时锁定范围内当前生命绝对值最低的两名不同友方，并分别发射治疗光球。";

// 治疗范围形状：相对放置点的 [x, y] 偏移，左下原点、X 向右、Y 向上。
export const ELF_HEAL_RANGE: ReadonlyArray<readonly [number, number]> = [
  [0, 0],
  [-2, 2],
  [-1, 2],
  [-3, 1],
  [-2, 1],
  [-1, 1],
  [0, 1],
  [-3, 0],
  [-2, 0],
  [-1, 0],
  [1, 0],
  [-3, -1],
  [-2, -1],
  [-1, -1],
  [0, -1],
  [-2, -2],
  [-1, -2],
];
