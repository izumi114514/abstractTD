import type { EnemyStats } from "./types";

export const COWCOME_STATS = {
  variant: 0,
  baseHp: 92,
  hpPerMapLevel: 16,
  attack: 22,
  baseSpeed: 0.82,
  speedPerMapLevel: 0.04,
  attackInterval: 0.92,
  attackAnimationDuration: 0.3,
  reward: 10,
  skillEveryAttacks: 0,
  skillDamageMultiplier: 1,
  skillAnimationDuration: 0,
} satisfies EnemyStats;
