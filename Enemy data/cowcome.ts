import type { EnemyStats } from "./types";
import cowcomePortraitUrl from "../Art Materials/enemy/CowCome.png?url";

export const COWCOME_STATS = {
  variant: 0,
  atk_type: "melee",
  character_area: "ground",
  blockable: true,
  blockCost: 1,
  def: 10,
  baseHp: 100,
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
  portrait: cowcomePortraitUrl,
} satisfies EnemyStats;
