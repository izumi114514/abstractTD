import type { UnitCombatStats, UnitLevel } from "./types";

// 奶舞：高台范围攻击单位，不阻挡敌人，攻击投掷虾，可对空对地。
// HP 300/350/400、DEF 5/10/10、ATK 30/35/45、攻速 2 次/秒（interval 0.5），升级费用统一 40/80。
export const NAIWU_LEVEL_STATS: Record<UnitLevel, UnitCombatStats> = {
  1: { maxHp: 300, damage: 30, range: 3, interval: 0.5, block: 0, def: 5, upgradeCost: 40 },
  2: { maxHp: 350, damage: 35, range: 3, interval: 0.5, block: 0, def: 10, upgradeCost: 80 },
  3: { maxHp: 400, damage: 45, range: 3, interval: 0.5, block: 0, def: 10, upgradeCost: null },
};

// 面前的九宫格 + 自身脚下：基础朝向为左，面前即 -x 方向延伸 3 列、上下各 1 行，再加脚下 1 格，共 10 格。
export const NAIWU_ATTACK_RANGE: ReadonlyArray<readonly [number, number]> = [
  [-1, -1],
  [-1, 0],
  [-1, 1],
  [-2, -1],
  [-2, 0],
  [-2, 1],
  [-3, -1],
  [-3, 0],
  [-3, 1],
  [0, 0],
];

// 嘎JO扇：普通攻击每命中 4 次，下一次攻击改掷扇子，对落点 1.5×1.5 格范围造成 250% ATK 的 AOE 伤害。
export const NAIWU_SKILL = {
  /** 每多少次普通攻击后下一次为扇子强化攻击 */
  attacksPerCharge: 4,
  /** 扇子 AOE 半边长（格）：1.5×1.5 格方形，以落点为中心 */
  aoeHalfSize: 0.75,
  /** 扇子 AOE 伤害倍率（250%） */
  aoeDamageMultiplier: 2.5,
  /** 投掷物飞行时长（秒） */
  throwDuration: 0.45,
} as const;

// 被动【打飞机专精】：对空中目标造成的伤害提升至 300%（×3）。
export const NAIWU_AIR_DAMAGE_MULTIPLIER = 3.0;
