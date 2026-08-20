import type { EnemyBlueprint, EnemyStats } from "./types";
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
  baseSpeed: 0.7,
  speedPerMapLevel: 0,
  attackInterval: 1.18,
  attackAnimationDuration: 0.3,
  reward: 10,
  skillEveryAttacks: 0,
  skillDamageMultiplier: 1,
  skillAnimationDuration: 0,
  portrait: shuodedaoliPortraitUrl,
} satisfies EnemyStats;

export const SHUODEDAOLI_BLUEPRINT: EnemyBlueprint = {
  id: "shuodedaoli",
  kind: "shuodedaoli",
  name: "说的道理",
  role: "重型扭行单位",
  icon: "理",
  skillName: null,
  skillDescription: null,
  trait: "体型沉重，以左右扭动的姿态推进，拥有更高生命和单次攻击力。",
};
