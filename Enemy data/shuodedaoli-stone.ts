import type { EnemyBlueprint, EnemyStats } from "./types";
import shuodedaoliStonePortraitUrl from "../Art Materials/enemy/shuodedaoli-stone1.png?url";

// 说的道理-石：数值照抄说的道理，生命 +300，防御额外 +5（个体 DEF 25）
export const SHUODEDAOLI_STONE_STATS = {
  variant: 2,
  atk_type: "melee",
  character_area: "ground",
  blockable: true,
  blockCost: 2,
  def: 25,
  baseHp: 475,
  hpPerMapLevel: 20,
  attack: 38,
  baseSpeed: 0.7,
  speedPerMapLevel: 0,
  attackInterval: 1.18,
  attackAnimationDuration: 0.3,
  reward: 25,
  skillEveryAttacks: 0,
  skillDamageMultiplier: 1,
  skillAnimationDuration: 0,
  portrait: shuodedaoliStonePortraitUrl,
} satisfies EnemyStats;

export const SHUODEDAOLI_STONE_BLUEPRINT: EnemyBlueprint = {
  id: "shuodedaoli_stone",
  kind: "shuodedaoli_stone",
  name: "说的道理-石",
  role: "重型单位",
  icon: "石",
  skillName: null,
  skillDescription: null,
  trait: "石化形态的说的道理，行动沉重，生命更高且更加坚硬。\n「……怎么有一坨石？」",
};
