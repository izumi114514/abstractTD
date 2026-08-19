import { COWCOME_STATS } from "./cowcome";
import { DAGOU_STATS } from "./dagou";
import { DINGDONG_STATS } from "./dingdong";
import { LANLAO_STATS } from "./lanlao";
import { SHUODEDAOLI_STATS } from "./shuodedaoli";
import { SHUODEDAOLI_STONE_STATS } from "./shuodedaoli-stone";
import { VIOLA_STATS } from "./viola";
import type { EnemyKind, EnemyStats } from "./types";

export const ENEMY_STATS: Readonly<Record<EnemyKind, EnemyStats>> = {
  cowcome: COWCOME_STATS,
  dingdong: DINGDONG_STATS,
  shuodedaoli: SHUODEDAOLI_STATS,
  shuodedaoli_stone: SHUODEDAOLI_STONE_STATS,
  viola: VIOLA_STATS,
  dagou: DAGOU_STATS,
  lanlao: LANLAO_STATS,
};

export type { EnemyKind, EnemyStats } from "./types";
export { VIOLA_MOLOTOV, VIOLA_PHASE2 } from "./viola";
