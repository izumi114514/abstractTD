import type { EnemyStats } from "./types";
import lanlaoPortraitUrl from "../Art Materials/enemy/lanlao_front.png?url";

/** 揽佬：飞行敌人。真实坐标与碰撞中心仍在路径上，只有立绘在渲染时抬高。 */
export const LANLAO_STATS = {
  variant: 3,
  atk_type: null,
  character_area: "air",
  blockable: false,
  blockCost: 0,
  def: 5,
  baseHp: 250,
  hpPerMapLevel: 0,
  attack: 0,
  baseSpeed: 1.5,
  speedPerMapLevel: 0.039,
  attackInterval: 0,
  attackAnimationDuration: 0,
  reward: 20,
  skillEveryAttacks: 0,
  skillDamageMultiplier: 1,
  skillAnimationDuration: 0,
  portrait: lanlaoPortraitUrl,
} satisfies EnemyStats;
