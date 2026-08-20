import type { AttackType, CharacterAttackArea } from "../combat/types";

export type EnemyKind =
  | "shuodedaoli"
  | "shuodedaoli_stone"
  | "cowcome"
  | "dingdong"
  | "viola"
  | "dagou"
  | "lanlao";

export type EnemyStats = {
  variant: number;
  /** 普通攻击类别；不攻击的单位为 null。 */
  atk_type: AttackType | null;
  /** 敌人所在的目标空间分类，必须与我方 character_atk_area 使用同一套标识。 */
  character_area: CharacterAttackArea;
  /** 是否可以进入友方单位的阻挡分配；飞行单位应显式设为 false。 */
  blockable: boolean;
  /** 被友方单位阻挡时占用的阻挡点数；普通敌人统一为 1。 */
  blockCost: number;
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

/** 敌军档案（图鉴/情报展示用文字）：与数值分离，定义在各怪物数据文件中。 */
export type EnemyBlueprint = {
  /** 档案分类 id（图鉴/情报面板使用） */
  id: string;
  /** 对应 EnemyKind，供索引与筛选 */
  kind: EnemyKind;
  name: string;
  role: string;
  icon: string;
  skillName: string | null;
  skillDescription: string | null;
  trait: string;
};
