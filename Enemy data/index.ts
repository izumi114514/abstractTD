import { COWCOME_STATS } from "./cowcome";
import { DAGOU_STATS } from "./dagou";
import { DINGDONG_STATS } from "./dingdong";
import { SHUODEDAOLI_STATS } from "./shuodedaoli";
import { VIOLA_STATS } from "./viola";
import type { EnemyKind, EnemyStats } from "./types";

export const ENEMY_STATS: Readonly<Record<EnemyKind, EnemyStats>> = {
  cowcome: COWCOME_STATS,
  dingdong: DINGDONG_STATS,
  shuodedaoli: SHUODEDAOLI_STATS,
  viola: VIOLA_STATS,
  dagou: DAGOU_STATS,
};

export type { EnemyKind, EnemyStats } from "./types";
export { VIOLA_MOLOTOV, VIOLA_PHASE2 } from "./viola";
