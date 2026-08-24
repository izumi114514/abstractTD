import type { UnitCombatStats, UnitLevel } from "./types";

// 神秘野猫：快速复活辅助单位。登场后 2 秒自动死亡，投掷抹茶巴菲强化周围友方。
// HP 100/100/100、DEF 20、阻挡 0、费用 10；不参与普通攻击（无攻击范围）。
export const CAT_LEVEL_STATS: Record<UnitLevel, UnitCombatStats> = {
  1: { maxHp: 100, damage: 0, range: 0, interval: 1, block: 0, def: 20, upgradeCost: null },
  2: { maxHp: 100, damage: 0, range: 0, interval: 1, block: 0, def: 20, upgradeCost: null },
  3: { maxHp: 100, damage: 0, range: 0, interval: 1, block: 0, def: 20, upgradeCost: null },
};

// 抹茶巴菲：野猫死亡时给以自身为中心的 3×3 九宫格内所有友方施加。
export const CAT_MACHA_SKILL = {
  /** 登场后自动释放的充能时长（秒） */
  chargeDuration: 2,
  /** 技能槽分段数（每秒 1/2） */
  hudSegments: 2,
  /** 抹茶巴菲强化：下 3 次攻击，攻击力 +100%（×2） */
  empoweredAttacks: 3,
  damageMultiplier: 2,
  /** 投掷物飞行时间（秒） */
  throwDuration: 0.4,
} as const;

// 野猫投掷抹茶巴菲的作用范围：以自身为中心的 3×3 九宫格（含脚下）。
export const CAT_MACHA_RANGE: ReadonlyArray<readonly [number, number]> = [
  [0, 0],
  [1, 0],
  [-1, 0],
  [0, 1],
  [0, -1],
  [1, 1],
  [1, -1],
  [-1, 1],
  [-1, -1],
];
