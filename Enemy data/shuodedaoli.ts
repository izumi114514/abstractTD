import type { EnemyStats } from "./types";
import shuodedaoliPortraitUrl from "../Art Materials/enemy/shuodedaoli.png?url";

export const SHUODEDAOLI_STATS = {
  variant: 2,
  def: 20,
  baseHp: 175,
  hpPerMapLevel: 20,
  attack: 38,
  baseSpeed: 0.58,
  speedPerMapLevel: 0,
  attackInterval: 1.18,
  attackAnimationDuration: 0.3,
  reward: 24,
  skillEveryAttacks: 0,
  skillDamageMultiplier: 1,
  skillAnimationDuration: 0,
  portrait: shuodedaoliPortraitUrl,
} satisfies EnemyStats;
