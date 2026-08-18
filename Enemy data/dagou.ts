import type { EnemyStats } from "./types";

export const DAGOU_STATS = {
  variant: 0,
  baseHp: 148,
  hpPerMapLevel: 20,
  attack: 34,
  baseSpeed: 1.209,
  speedPerMapLevel: 0.039,
  attackInterval: 0.78,
  attackAnimationDuration: 0.3,
  reward: 16,
  skillEveryAttacks: 0,
  skillDamageMultiplier: 1,
  skillAnimationDuration: 0,
} satisfies EnemyStats;
