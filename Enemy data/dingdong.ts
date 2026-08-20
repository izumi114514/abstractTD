import type { EnemyBlueprint, EnemyStats } from "./types";
import dingdongPortraitUrl from "../Art Materials/enemy/dingdong_Chicken.png?url";

export const DINGDONG_STATS = {
  variant: 1,
  // 袋鼠头槌是普通近战攻击的强化版本，沿用本字段。
  atk_type: "melee",
  character_area: "ground",
  blockable: true,
  blockCost: 1,
  def: 10,
  baseHp: 250,
  hpPerMapLevel: 25,
  attack: 14,
  baseSpeed: 1,
  speedPerMapLevel: 0.04,
  // 攻速 1.6/s（interval = 1 / 1.6）
  attackInterval: 0.625,
  attackAnimationDuration: 0.3,
  reward: 12,
  skillEveryAttacks: 3,
  skillDamageMultiplier: 3,
  skillAnimationDuration: 0.6,
  portrait: dingdongPortraitUrl,
} satisfies EnemyStats;

export const DINGDONG_BLUEPRINT: EnemyBlueprint = {
  id: "raider",
  kind: "dingdong",
  name: "叮咚鸡",
  role: "强化单位",
  icon: "鸡",
  skillName: "袋鼠击",
  skillDescription: `每第 ${DINGDONG_STATS.skillEveryAttacks} 次攻击召唤袋鼠虚影发动头槌，造成普通攻击 ${DINGDONG_STATS.skillDamageMultiplier} 倍伤害（${Math.round(
    DINGDONG_STATS.attack * DINGDONG_STATS.skillDamageMultiplier
  )} ATK）。`,
  trait: "普通攻击较轻但出手更快；通过连续攻击积蓄强化头槌。\n“叮咚鸡叮咚鸡，大狗大狗嚼嚼嚼！🎶”",
};
