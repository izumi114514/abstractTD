import type { EnemyKind, EnemyTier } from "../Enemy data/types";

/** 左下角为原点的 [x, y] 坐标；X 向右、Y 向上，每格逻辑长度为 1。 */
export type MapPoint = readonly [number, number];

export type EnemySpawn = {
  /** 本波路线预览结束后的相对出场时间（秒）。 */
  at: number;
  enemy: EnemyKind;
  /** 本次出怪使用的全局路线 id（引用 MapConfig.routes）。 */
  route: string;
  /** 可选：强制指定本只敌人的等阶（杂兵/精英/BOSS）；缺省则用敌人种类默认。仅程序判定用，不对外显示。 */
  tier?: EnemyTier;
};

export type MapRoute = {
  /** 地图内唯一且稳定的路线标识，供 EnemySpawn.route 引用。 */
  id: string;
  path: readonly MapPoint[];
};

export type MapWave = {
  /** 波次名称，仅用于界面显示。 */
  name: string;
  /** 本波全部敌人被消灭后，进入下一波路线预告前的整备时间（秒）。 */
  breakAfter: number;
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
  /** 全局路线表：所有波次共享，spawn 通过 id 引用。 */
  routes: readonly MapRoute[];
  waves: readonly MapWave[];
};

export type Level = Omit<MapConfig, "highTiles" | "seaTiles" | "redGates" | "blueGates"> & {
  enemyCount: number;
  high: ReadonlySet<string>;
  sea: ReadonlySet<string>;
  red: ReadonlySet<string>;
  blue: ReadonlySet<string>;
};
