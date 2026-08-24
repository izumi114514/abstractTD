import type { UnitCombatStats, UnitLevel } from "./types";

// 凑企鹅：海陆范围攻击单位，阻挡 1，攻速固定 1.2 次/秒（interval ≈ 0.833）。
// HP 250/300/350、DEF 5/5/10、ATK 25/35/45，升级费用统一 40/80。
export const PENGUIN_LEVEL_STATS: Record<UnitLevel, UnitCombatStats> = {
  1: { maxHp: 250, damage: 25, range: 2, interval: 0.833, block: 1, def: 5, upgradeCost: 40 },
  2: { maxHp: 300, damage: 35, range: 2, interval: 0.833, block: 1, def: 5, upgradeCost: 80 },
  3: { maxHp: 350, damage: 45, range: 2, interval: 0.833, block: 1, def: 10, upgradeCost: null },
};

// 面前 3×3 九宫格（含脚下）：基础朝向为左，面前即 -x 方向延伸 2 列、上下各 1 行。
export const PENGUIN_ATTACK_RANGE: ReadonlyArray<readonly [number, number]> = [
  [0, 0],
  [0, 1],
  [0, -1],
  [-1, 0],
  [-1, 1],
  [-1, -1],
  [-2, 0],
  [-2, 1],
  [-2, -1],
];

// 寒冰强化：每 3 次普通攻击后，下一次攻击投掷雪球。
export const PENGUIN_ICE_SKILL = {
  attacksPerCharge: 3,
  /** 寒冰地块持续秒数 */
  iceTileDuration: 2.5,
  /** 减速系数：0.5 = 减速 50% */
  slowMultiplier: 0.5,
  /** 对空强化攻击的伤害倍率（200%） */
  airAoeDamageMultiplier: 2,
  /** 对空 AOE 半径（格） */
  airAoeRadius: 1,
  /** 对空命中减速持续秒数 */
  airSlowDuration: 1,
} as const;

// 普通攻击减速：20%（速度 ×0.8），持续 1 秒。
export const PENGUIN_NORMAL_SLOW = {
  multiplier: 0.8,
  duration: 1,
} as const;

// 寒冰地块覆盖格：爆炸落点 + 上下左右（十字形 5 格，相对 [0,0] 的偏移）。
export const PENGUIN_ICE_CELLS: ReadonlyArray<readonly [number, number]> = [
  [0, 0],
  [1, 0],
  [-1, 0],
  [0, 1],
  [0, -1],
];
