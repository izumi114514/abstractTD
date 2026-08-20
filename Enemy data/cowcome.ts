import type { EnemyBlueprint, EnemyStats } from "./types";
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
  baseSpeed: 1,
  speedPerMapLevel: 0.04,
  attackInterval: 0.92,
  attackAnimationDuration: 0.3,
  reward: 10,
  skillEveryAttacks: 0,
  skillDamageMultiplier: 1,
  skillAnimationDuration: 0,
  portrait: cowcomePortraitUrl,
} satisfies EnemyStats;

export const COWCOME_BLUEPRINT: EnemyBlueprint = {
  id: "scout",
  kind: "cowcome",
  name: "牛来",
  role: "基础单位",
  icon: "牛",
  skillName: null,
  skillDescription: null,
  trait: "基础敌军，移动轻快，生命与攻击较低。",
};
