import type { EnemyKind } from "../Enemy data/types";

/** 左下角为原点的 [x, y] 坐标；X 向右、Y 向上，每格逻辑长度为 1。 */
export type MapPoint = readonly [number, number];

export type EnemySpawn = {
  /** 本波路线预览结束后的相对出场时间（秒）。 */
  at: number;
  enemy: EnemyKind;
  /** 本次出怪使用当前波次 routes 中的哪条具名路线。 */
  route: string;
};

export type MapRoute = {
  /** 波次内唯一且稳定的路线标识，供 EnemySpawn.route 引用。 */
  id: string;
  path: readonly MapPoint[];
};

export type MapWave = {
  /** 波次名称，仅用于界面显示。 */
  name: string;
  /** 本波全部敌人被消灭后，进入下一波路线预告前的整备时间（秒）。 */
  breakAfter: number;
  /** 本波可用的具名路线；允许同一波敌人从不同入口、按不同路径推进。 */
  routes: readonly MapRoute[];
  /** 本波的出怪顺序、相对时间与路线分配。 */
  spawns: readonly EnemySpawn[];
};

export type MapConfig = {
  id: number;
  code: string;
  name: string;
  subtitle: string;
  difficulty: string;
  /** 地图横向与纵向格数；每张地图可独立扩展。 */
  cols: number;
  rows: number;
  lives: number;
  /** 战场上允许同时存在的友军数量上限。 */
  maxDeployments: number;
  highTiles: readonly MapPoint[];
  /** 不可部署且地面敌军不可进入的纯障碍地块；空中敌军可飞越。 */
  seaTiles: readonly MapPoint[];
  /** 红门地块：敌人出生入口（路线起点）。 */
  redGates: readonly MapPoint[];
  /** 蓝门地块：敌人终点（路线终点），到达扣除生命。 */
  blueGates: readonly MapPoint[];
  waves: readonly MapWave[];
};

export type Level = Omit<MapConfig, "highTiles" | "seaTiles" | "redGates" | "blueGates"> & {
  enemyCount: number;
  high: ReadonlySet<string>;
  sea: ReadonlySet<string>;
  red: ReadonlySet<string>;
  blue: ReadonlySet<string>;
};
