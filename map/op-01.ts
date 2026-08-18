import type { MapConfig } from "./types";

export const OP_01_CONFIG = {
  id: 1,
  code: "FBFQ-01",
  name: "FBFQ-01",
  subtitle: "单线推进 / 基础防守",
  difficulty: "训练",
  lives: 5,
  highTiles: [
    [1, 1], [2, 1], [4, 1], [5, 1], [7, 1], [8, 1], [10, 1],
    [1, 5], [2, 5], [4, 4], [5, 4], [7, 5], [8, 5], [10, 5],
  ],
  waves: [
    {
      name: "第一波",
      breakAfter: 2.4,
      path: [
        [0, 3], [1, 3], [2, 3], [3, 3], [4, 3], [5, 3],
        [6, 3], [7, 3], [8, 3], [9, 3], [10, 3], [11, 3],
      ],
      spawns: [
        { at: 0.35, enemy: "cowcome" },
        { at: 0.5, enemy: "dagou" },
        { at: 1.95, enemy: "dingdong" },
        { at: 2.45, enemy: "dingdong" },
        { at: 3.65, enemy: "viola" },
      ],
    },
    {
      name: "第二波",
      breakAfter: 2.8,
      path: [
        [0, 3], [1, 3], [2, 3], [3, 3], [3, 2], [4, 2], [5, 2],
        [6, 2], [6, 3], [7, 3], [8, 3], [9, 3], [10, 3], [11, 3],
      ],
      spawns: [
        { at: 0.35, enemy: "shuodedaoli" },
        { at: 2.10, enemy: "cowcome" },
        { at: 3.85, enemy: "dagou" },
        { at: 4.0, enemy: "cowcome" },
        { at: 4.3, enemy: "cowcome" },
      ],
    },
    {
      name: "第三波",
      breakAfter: 2.4,
      path: [
        [0, 3], [1, 3], [2, 3], [3, 3], [3, 4], [3, 5], [3, 6],
        [4, 6], [5, 6], [6, 6], [7, 6], [8, 6], [9, 6], [9, 5],
        [9, 4], [9, 3], [10, 3], [11, 3],
      ],
      spawns: [
        { at: 0.5, enemy: "shuodedaoli" },
        { at: 0.8, enemy: "shuodedaoli" },
        { at: 1.1, enemy: "shuodedaoli" },
        { at: 1.4, enemy: "shuodedaoli_stone" },
        { at: 1.7, enemy: "shuodedaoli_stone" },
        { at: 2.5, enemy: "dagou" },
        { at: 3.0, enemy: "dagou" },
        { at: 3.2, enemy: "dagou" },
      ],
    },
    {
      name: "第四波",
      breakAfter: 0,
      path: [
        [0, 3], [1, 3], [2, 3], [3, 3], [4, 3], [5, 3],
        [6, 3], [7, 3], [8, 3], [9, 3], [10, 3], [11, 3],
      ],
      spawns: [
        { at: 0.2, enemy: "dagou" },
        { at: 0.5, enemy: "viola" },
        { at: 0.6, enemy: "shuodedaoli" },
        { at: 0.8, enemy: "shuodedaoli" },
      ],
    },
  ],
} satisfies MapConfig;
