export type EnemyKind =
  | "shuodedaoli"
  | "shuodedaoli_stone"
  | "cowcome"
  | "dingdong"
  | "viola"
  | "dagou";

export type EnemyStats = {
  variant: number;
  def: number;
  baseHp: number;
  hpPerMapLevel: number;
  attack: number;
  baseSpeed: number;
  speedPerMapLevel: number;
  attackInterval: number;
  attackAnimationDuration: number;
  reward: number;
  skillEveryAttacks: number;
  skillDamageMultiplier: number;
  skillAnimationDuration: number;
  portrait: string;
};
