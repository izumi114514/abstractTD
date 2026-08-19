import type { EnemyStats } from "./types";
import dagouPortraitUrl from "../Art Materials/enemy/dagou-closed.png?url";

export const DAGOU_STATS = {
  variant: 0,
  atk_type: "melee",
  character_area: "ground",
  blockable: true,
  blockCost: 1,
  def: 10,
  baseHp: 148,
  hpPerMapLevel: 20,
  attack: 34,
  baseSpeed: 1.8,
  speedPerMapLevel: 0.039,
  attackInterval: 0.78,
  attackAnimationDuration: 0.3,
  reward: 16,
  skillEveryAttacks: 0,
  skillDamageMultiplier: 1,
  skillAnimationDuration: 0,
  portrait: dagouPortraitUrl,
} satisfies EnemyStats;
