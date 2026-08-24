import type { AttackType, CharacterAttackArea } from "../combat/types";

export type { AttackType, CharacterAttackArea } from "../combat/types";

export type UnitKind = "tower" | "soyo" | "korea_army" | "elf" | "penguin" | "cat" | "cow" | "naiwu" | "dafeiyu";

export type UnitDirection = "left" | "right" | "front" | "back";

export type UnitLevel = 1 | 2 | 3;

/** 角色允许部署的地块分类；后续新增地块时在此扩展稳定标识。 */
export type CharacterDeployArea = "high" | "low" | "sea";

export type CharacterAreaConfig = {
  character_dep_area: readonly CharacterDeployArea[];
  /** 普通攻击类别；ranged 会在配置目标空间之外自动获得对空能力。 */
  atk_type: AttackType;
  /** 可作用的目标空间，数组从左到右同时表示选敌优先级。 */
  character_atk_area: readonly CharacterAttackArea[];
};

export type UnitCombatStats = {
  maxHp: number;
  damage: number;
  range: number;
  interval: number;
  block: number;
  def: number;
  upgradeCost: number | null;
  /** 单次治疗可同时锁定的不同友军数量；非治疗单位省略。 */
  healTargetCount?: number;
};
