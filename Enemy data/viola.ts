import type { EnemyStats } from "./types";
import violaPortraitUrl from "../Art Materials/enemy/viola-walk.png?url";

export const VIOLA_STATS = {
  variant: 2,
  atk_type: "melee",
  character_area: "ground",
  blockable: true,
  blockCost: 1,
  def: 10,
  baseHp: 800,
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
  portrait: violaPortraitUrl,
} satisfies EnemyStats;

export const VIOLA_MOLOTOV = {
  name: "燃烧瓶",
  atk_type: "ranged",
  range: 4.5,
  interval: 4,
  initialCooldown: 1.4,
  projectileDuration: 0.65,
  throwAnimationDuration: 0.55,
  burnDuration: 3,
  burnDamagePerSecond: 40,
  impactDamage: 50,
} as const;

export const VIOLA_PHASE2 = {
  transformingDuration: 5,
  healDuration: 0.5,
  laughFrameInterval: 0.2,
  attackMultiplier: 2,
  hpBonus: 1000,
  attackInterval: 2,
  defBonus: 10,
} as const;
