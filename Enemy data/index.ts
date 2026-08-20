import { COWCOME_BLUEPRINT, COWCOME_STATS } from "./cowcome";
import { DAGOU_BLUEPRINT, DAGOU_STATS } from "./dagou";
import { DINGDONG_BLUEPRINT, DINGDONG_STATS } from "./dingdong";
import { LANLAO_BLUEPRINT, LANLAO_STATS } from "./lanlao";
import { SHUODEDAOLI_BLUEPRINT, SHUODEDAOLI_STATS } from "./shuodedaoli";
import { SHUODEDAOLI_STONE_BLUEPRINT, SHUODEDAOLI_STONE_STATS } from "./shuodedaoli-stone";
import { VIOLA_BLUEPRINT, VIOLA_STATS } from "./viola";
import type { EnemyBlueprint, EnemyKind, EnemyStats } from "./types";

export const ENEMY_STATS: Readonly<Record<EnemyKind, EnemyStats>> = {
  cowcome: COWCOME_STATS,
  dingdong: DINGDONG_STATS,
  shuodedaoli: SHUODEDAOLI_STATS,
  shuodedaoli_stone: SHUODEDAOLI_STONE_STATS,
  viola: VIOLA_STATS,
  dagou: DAGOU_STATS,
  lanlao: LANLAO_STATS,
};

// 敌军档案（图鉴/情报文字）：定义在各怪物数据文件中，供 Game.tsx 组装资料库。
export const ENEMY_BLUEPRINTS: readonly EnemyBlueprint[] = [
  COWCOME_BLUEPRINT,
  DINGDONG_BLUEPRINT,
  SHUODEDAOLI_BLUEPRINT,
  SHUODEDAOLI_STONE_BLUEPRINT,
  VIOLA_BLUEPRINT,
  DAGOU_BLUEPRINT,
  LANLAO_BLUEPRINT,
];

export type { EnemyBlueprint, EnemyKind, EnemyStats } from "./types";
export { VIOLA_MOLOTOV, VIOLA_PHASE2 } from "./viola";
