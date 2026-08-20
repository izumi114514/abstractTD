import type { EnemyBlueprint, EnemyStats } from "./types";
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

export const DAGOU_BLUEPRINT: EnemyBlueprint = {
  id: "dagou",
  kind: "dagou",
  name: "大狗",
  role: "高速猛攻",
  icon: "犬",
  skillName: null,
  skillDescription: null,
  trait: "高速接近阻挡单位，张嘴后发动连续咬击。\n“——不叫！”",
};
