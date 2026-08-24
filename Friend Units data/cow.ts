import type { UnitCombatStats, UnitLevel } from "./types";

// 勇敢牛牛：数值暂时照抄 soyo（字面量复制，勿改成 spread/import 关联），后续再独立调整。
export const COW_LEVEL_STATS: Record<UnitLevel, UnitCombatStats> = {
  1: { maxHp: 654, damage: 25, range: 2, interval: 0.5, block: 2, def: 5, upgradeCost: 40 },
  2: { maxHp: 810, damage: 30, range: 2, interval: 0.5, block: 3, def: 10, upgradeCost: 80 },
  3: { maxHp: 1014, damage: 35, range: 2, interval: 0.5, block: 3, def: 15, upgradeCost: null },
};

// 基础朝向为左：自身脚下 + 面前 2 格（直线），共 3 格；战场按部署方向统一旋转。
export const COW_ATTACK_RANGE: ReadonlyArray<readonly [number, number]> = [
  [0, 0],
  [-1, 0],
  [-2, 0],
];

// 技能【勇敢牛牛tm是个啥啊？】：每 4 次普通攻击充能，下一次攻击对攻击范围（自身+面前 2 格）释放
// 250% ATK 的 AOE 伤害，并将稳重度低于 3 的敌人眩晕 1 秒；释放后自身防御力 +10，持续 3 秒。
export const COW_SKILL = {
  /** 每多少次普通攻击后下一次为强化攻击（AOE） */
  attacksPerCharge: 4,
  /** 强化攻击 AOE 伤害倍率（250%） */
  aoeDamageMultiplier: 2.5,
  /** 眩晕判定的稳重度阈值：稳重度低于该值的敌人被眩晕 */
  stabilityThreshold: 3,
  /** 眩晕持续时长（秒） */
  stunDuration: 1,
  /** 释放强化攻击后自身防御力加成 */
  defBonus: 10,
  /** 释放强化攻击后 DEF 加成持续时长（秒） */
  defBonusDuration: 3,
  /** 释放强化攻击时的锤子砸击动画时长（秒） */
  hammerDuration: 0.8,
} as const;
