import type { EnemyStats } from "./types";

export const DINGDONG_STATS = {
  variant: 1,
  baseHp: 143,
  hpPerMapLevel: 25,
  attack: 14,
  baseSpeed: 0.82,
  speedPerMapLevel: 0.04,
  attackInterval: 0.82 / 1.2,
  attackAnimationDuration: 0.3,
  reward: 12,
  skillEveryAttacks: 3,
  skillDamageMultiplier: 1.5,
  skillAnimationDuration: 0.6,
} satisfies EnemyStats;
