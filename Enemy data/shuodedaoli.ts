import type { EnemyStats } from "./types";
import shuodedaoliPortraitUrl from "../Art Materials/enemy/shuodedaoli.png?url";

export const SHUODEDAOLI_STATS = {
  variant: 2,
  atk_type: "melee",
  character_area: "ground",
  blockable: true,
  blockCost: 1,
  def: 20,
  baseHp: 175,
  hpPerMapLevel: 20,
  attack: 38,
  baseSpeed: 0.58,
  speedPerMapLevel: 0,
  attackInterval: 1.18,
  attackAnimationDuration: 0.3,
  reward: 10,
  skillEveryAttacks: 0,
  skillDamageMultiplier: 1,
  skillAnimationDuration: 0,
  portrait: shuodedaoliPortraitUrl,
} satisfies EnemyStats;
