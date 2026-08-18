import type { EnemyKind } from "../Enemy data/types";

export type MapPoint = readonly [number, number];

export type EnemySpawn = {
  /** 本波路线预览结束后的相对出场时间（秒）。 */
  at: number;
  enemy: EnemyKind;
};

export type MapWave = {
  /** 波次名称，仅用于界面显示。 */
  name: string;
  /** 本波全部敌人被消灭后，进入下一波路线预告前的整备时间（秒）。 */
  breakAfter: number;
  /** 本波敌人的独立行进路线。 */
  path: readonly MapPoint[];
  /** 本波的出怪顺序与相对时间。 */
  spawns: readonly EnemySpawn[];
};

export type MapConfig = {
  id: number;
  code: string;
  name: string;
  subtitle: string;
  difficulty: string;
  lives: number;
  highTiles: readonly MapPoint[];
  waves: readonly MapWave[];
};

export type Level = Omit<MapConfig, "highTiles"> & {
  enemyCount: number;
  high: ReadonlySet<string>;
};
