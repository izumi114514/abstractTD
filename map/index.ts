import { OP_01_CONFIG } from "./op-01";
import { OP_02_CONFIG } from "./op-02";
import { OP_03_CONFIG } from "./op-03";
import type { Level, MapConfig, MapPoint } from "./types";

const tileKey = ([x, y]: readonly [number, number]) => `${x},${y}`;

function assertMapPoint(point: MapPoint, label: string, cols: number, rows: number) {
  const [x, y] = point;
  if (!Number.isInteger(x) || !Number.isInteger(y)) {
    throw new Error(`${label} 必须使用整数格坐标，收到 (${x}, ${y})`);
  }
  if (x < 0 || x >= cols || y < 0 || y >= rows) {
    throw new Error(`${label} 越出 ${cols}×${rows} 战场，收到 (${x}, ${y})`);
  }
}

function validateMap(config: MapConfig) {
  if (!Number.isInteger(config.cols) || !Number.isInteger(config.rows) || config.cols <= 0 || config.rows <= 0) {
    throw new Error(`${config.code} 的 cols/rows 必须为正整数`);
  }
  if (!Number.isInteger(config.maxDeployments) || config.maxDeployments <= 0) {
    throw new Error(`${config.code} 的 maxDeployments 必须为正整数`);
  }
  config.highTiles.forEach((point, index) =>
    assertMapPoint(point, `${config.code}.highTiles[${index}]`, config.cols, config.rows),
  );
  config.seaTiles.forEach((point, index) =>
    assertMapPoint(point, `${config.code}.seaTiles[${index}]`, config.cols, config.rows),
  );
  config.redGates.forEach((point, index) =>
    assertMapPoint(point, `${config.code}.redGates[${index}]`, config.cols, config.rows),
  );
  config.blueGates.forEach((point, index) =>
    assertMapPoint(point, `${config.code}.blueGates[${index}]`, config.cols, config.rows),
  );
  const highTileKeys = new Set(config.highTiles.map(tileKey));
  const overlappingTerrain = config.seaTiles.find((point) => highTileKeys.has(tileKey(point)));
  if (overlappingTerrain) {
    throw new Error(
      `${config.code} 的高台与海面不能重叠，收到 (${overlappingTerrain[0]}, ${overlappingTerrain[1]})`,
    );
  }
  const blockedKeys = new Set([...config.highTiles.map(tileKey), ...config.seaTiles.map(tileKey)]);
  const gateOnBlocked = [...config.redGates, ...config.blueGates].find((point) =>
    blockedKeys.has(tileKey(point)),
  );
  if (gateOnBlocked) {
    throw new Error(
      `${config.code} 的红门/蓝门不能放在高台或海面上，收到 (${gateOnBlocked[0]}, ${gateOnBlocked[1]})`,
    );
  }
  config.waves.forEach((wave, waveIndex) => {
    if (wave.routes.length === 0) {
      throw new Error(`${config.code}.waves[${waveIndex}] 至少需要一条路线`);
    }
    const routeIds = new Set<string>();
    wave.routes.forEach((route, routeIndex) => {
      if (!route.id || routeIds.has(route.id)) {
        throw new Error(`${config.code}.waves[${waveIndex}] 的路线 id 必须非空且唯一，收到 ${route.id}`);
      }
      routeIds.add(route.id);
      if (route.path.length === 0) {
        throw new Error(`${config.code}.waves[${waveIndex}].routes[${routeIndex}] 路线不能为空`);
      }
      route.path.forEach((point, pathIndex) => {
        assertMapPoint(
          point,
          `${config.code}.waves[${waveIndex}].routes[${routeIndex}].path[${pathIndex}]`,
          config.cols,
          config.rows,
        );
        if (pathIndex === 0) return;
        const previous = route.path[pathIndex - 1];
        const stepLength = Math.abs(point[0] - previous[0]) + Math.abs(point[1] - previous[1]);
        if (stepLength !== 1) {
          throw new Error(
            `${config.code}.waves[${waveIndex}].routes[${routeIndex}].path 必须按每格长度 1 正交相邻，` +
            `收到 (${previous[0]}, ${previous[1]}) → (${point[0]}, ${point[1]})`,
          );
        }
      });
    });
    wave.spawns.forEach((spawn, spawnIndex) => {
      if (!routeIds.has(spawn.route)) {
        throw new Error(
          `${config.code}.waves[${waveIndex}].spawns[${spawnIndex}] 引用了不存在的路线 ${spawn.route}`,
        );
      }
    });
  });
}

function prepareMap(config: MapConfig): Level {
  validateMap(config);
  const { highTiles, seaTiles, redGates, blueGates, ...level } = config;
  return {
    ...level,
    enemyCount: level.waves.reduce((total, wave) => total + wave.spawns.length, 0),
    high: new Set(highTiles.map(tileKey)),
    sea: new Set(seaTiles.map(tileKey)),
    red: new Set(redGates.map(tileKey)),
    blue: new Set(blueGates.map(tileKey)),
  };
}

export const LEVELS: Level[] = [OP_01_CONFIG, OP_02_CONFIG, OP_03_CONFIG].map(prepareMap);

export type { Level } from "./types";
