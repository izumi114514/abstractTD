import type { UnitCombatStats, UnitLevel } from "./types";
import { SOYO_LEVEL_STATS } from "./soyo";

// 一空输：保留 Soyo 的攻速与升级费用；阻挡固定为 1，HP、DEF 与攻击力独立成长。
// HP 独立成长为 150/200/250，DEF 独立为 5/10/10，ATK 保留一空输原本的每级 +20（30/50/70）。
export const KOREA_ARMY_LEVEL_STATS: Record<UnitLevel, UnitCombatStats> = {
  1: { ...SOYO_LEVEL_STATS[1], maxHp: 150, damage: 30, range: 3, def: 5, block: 1 },
  2: { ...SOYO_LEVEL_STATS[2], maxHp: 200, damage: 50, range: 3, def: 10, block: 1 },
  3: { ...SOYO_LEVEL_STATS[3], maxHp: 250, damage: 70, range: 3, def: 10, block: 1 },
};

// 基础朝向为左：自身格、面前 1～3 格；战场按部署方向统一旋转。
export const KOREA_ARMY_ATTACK_RANGE: ReadonlyArray<readonly [number, number]> = [
  [0, 0],
  [-1, 0],
  [-2, 0],
  [-3, 0],
];
