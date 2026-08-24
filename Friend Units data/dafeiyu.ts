import type { UnitCombatStats, UnitLevel } from "./types";

// 大肥鱼：海陆阻挡单位，仅对地，攻击自身脚下与面前 1 格。
// HP 250/300/350、DEF 5/10/10、ATK 20/25/30、攻速 1.5 次/秒（interval ≈ 0.667）、阻挡 1，升级费用统一 40/80。
export const DAFEIYU_LEVEL_STATS: Record<UnitLevel, UnitCombatStats> = {
  1: { maxHp: 250, damage: 20, range: 1, interval: 0.667, block: 1, def: 5, upgradeCost: 40 },
  2: { maxHp: 300, damage: 25, range: 1, interval: 0.667, block: 1, def: 10, upgradeCost: 80 },
  3: { maxHp: 350, damage: 30, range: 1, interval: 0.667, block: 1, def: 10, upgradeCost: null },
};

// 基础朝向为左：自身脚下 + 面前 1 格；战场按部署方向统一旋转。
export const DAFEIYU_ATTACK_RANGE: ReadonlyArray<readonly [number, number]> = [
  [0, 0],
  [-1, 0],
];

// 技能【我才没吃白饭】：手动开启，立即回复 20 DP，并获得 10 秒防御力 +10。
// 初始充能 5 秒（部署后首次），使用后每 20 秒回满。
export const DAFEIYU_SKILL = {
  /** 技能生效时长（秒）：DEF +10 的持续时间 */
  duration: 10,
  /** 开启期间自身防御力加成 */
  defBonus: 10,
  /** 开启时立即回复的 DP */
  dpGain: 20,
  /** 首次充能时长（秒）：部署后需先充能 5 秒 */
  initialChargeInterval: 5,
  /** 使用后的充能时长（秒） */
  chargeInterval: 20,
} as const;
