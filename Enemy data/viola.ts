import type { EnemyStats } from "./types";

export const VIOLA_STATS = {
  variant: 2,
  baseHp: 287,
  hpPerMapLevel: 32,
  attack: 29,
  baseSpeed: 0.65,
  speedPerMapLevel: 0.02,
  attackInterval: 1.05,
  attackAnimationDuration: 0.3,
  reward: 40,
  skillEveryAttacks: 0,
  skillDamageMultiplier: 1,
  skillAnimationDuration: 0,
} satisfies EnemyStats;

export const VIOLA_MOLOTOV = {
  name: "燃烧瓶",
  range: 4.5,
  interval: 4,
  initialCooldown: 1.4,
  projectileDuration: 0.65,
  throwAnimationDuration: 0.55,
  burnDuration: 3,
  burnDamagePerSecond: 10,
  impactDamage: 50,
} as const;
