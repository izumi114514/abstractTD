import type { EnemyStats } from "./types";
import dingdongPortraitUrl from "../Art Materials/enemy/dingdong_Chicken.png?url";

export const DINGDONG_STATS = {
  variant: 1,
  def: 10,
  baseHp: 250,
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
  portrait: dingdongPortraitUrl,
} satisfies EnemyStats;
