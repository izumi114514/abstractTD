import { OP_01_CONFIG } from "./op-01";
import { OP_02_CONFIG } from "./op-02";
import type { Level, MapConfig } from "./types";

const tileKey = ([x, y]: readonly [number, number]) => `${x},${y}`;

function prepareMap(config: MapConfig): Level {
  const { highTiles, ...level } = config;
  return {
    ...level,
    enemyCount: level.waves.reduce((total, wave) => total + wave.spawns.length, 0),
    high: new Set(highTiles.map(tileKey)),
  };
}

export const LEVELS: Level[] = [OP_01_CONFIG, OP_02_CONFIG].map(prepareMap);

export type { Level } from "./types";
