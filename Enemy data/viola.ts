import type { EnemyBlueprint, EnemyStats } from "./types";
import violaPortraitUrl from "../Art Materials/enemy/viola-walk.png?url";

export const VIOLA_STATS = {
  variant: 2,
  atk_type: "melee",
  character_area: "ground",
  blockable: true,
  blockCost: 1,
  def: 10,
  baseHp: 800,
  hpPerMapLevel: 32,
  attack: 29,
  baseSpeed: 0.65,
  speedPerMapLevel: 0.02,
  attackInterval: 1.05,
  attackAnimationDuration: 0.3,
  reward: 40,
  skillEveryAttacks: 0,
  skillDamageMultiplier: 1,
  skillAnimationDuration: 0,
  portrait: violaPortraitUrl,
} satisfies EnemyStats;

export const VIOLA_MOLOTOV = {
  name: "燃烧瓶",
  atk_type: "ranged",
  range: 4.5,
  interval: 4,
  initialCooldown: 1.4,
  projectileDuration: 0.65,
  throwAnimationDuration: 0.55,
  burnDuration: 3,
  burnDamagePerSecond: 40,
  impactDamage: 50,
} as const;

export const VIOLA_PHASE2 = {
  transformingDuration: 5,
  healDuration: 0.5,
  laughFrameInterval: 0.2,
  attackMultiplier: 2,
  hpBonus: 1000,
  attackInterval: 2,
  defBonus: 10,
} as const;

export const VIOLA_BLUEPRINT: EnemyBlueprint = {
  id: "viola",
  kind: "viola",
  name: "Viola",
  role: "BOSS单位",
  icon: "V",
  skillName: VIOLA_MOLOTOV.name,
  skillDescription: `向 ${VIOLA_MOLOTOV.range} 格内的我方单位投掷燃烧瓶，可锁定高台。落地时对落点格造成 ${VIOLA_MOLOTOV.impactDamage} 点冲击伤害，并使落点及上下左右共 5 格燃烧 ${VIOLA_MOLOTOV.burnDuration} 秒，每秒造成 ${VIOLA_MOLOTOV.burnDamagePerSecond} HP 伤害。`,
  trait: `一个平平无奇的坏女孩罢了。\n生命与赏金更高，并会优先威胁高台单位濒死后进入转阶段：生命上限 +${VIOLA_PHASE2.hpBonus} 并回满、不可选中 ${VIOLA_PHASE2.transformingDuration} 秒；随后进入二阶段：攻击 ×${VIOLA_PHASE2.attackMultiplier}、攻速 ${(1 / VIOLA_PHASE2.attackInterval).toFixed(2)}/s（${VIOLA_PHASE2.attackInterval} 秒一次），继续投掷燃烧瓶。`,
};
