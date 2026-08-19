/** 敌我双方共用的目标空间分类；角色攻击范围与目标标签必须使用同一套稳定标识。 */
export type CharacterAttackArea = "ground" | "air";

/** 所有普通攻击与伤害技能共用的攻击类别。远程攻击可额外选中飞行目标。 */
export type AttackType = "melee" | "ranged";
