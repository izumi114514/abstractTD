export type UnitKind = "tower" | "soyo" | "elf";

export type UnitLevel = 1 | 2 | 3;

export type UnitCombatStats = {
  maxHp: number;
  damage: number;
  range: number;
  interval: number;
  block: number;
  def: number;
  upgradeCost: number | null;
};
