import type { MapConfig } from "./types";

export const OP_02_CONFIG = {
  id: 2,
  code: "FBFQ-02",
  name: "FBFQ-02",
  subtitle: "复合路线 / 长线拦截",
  difficulty: "普通",
  lives: 4,
  highTiles: [
    [1, 3], [2, 3], [3, 3], [5, 1], [6, 1], [6, 3], [7, 3],
    [9, 4], [10, 4], [2, 5], [6, 6], [10, 6],
  ],
  waves: [
    {
      name: "第一波",
      breakAfter: 2.6,
      path: [
        [0, 1], [1, 1], [2, 1], [3, 1], [4, 1], [4, 2], [4, 3],
        [4, 4], [4, 5], [5, 5], [6, 5], [7, 5], [8, 5], [8, 4],
        [8, 3], [8, 2], [9, 2], [10, 2], [11, 2],
      ],
      spawns: [
        { at: 0.35, enemy: "cowcome" },
        { at: 1.75, enemy: "dingdong" },
        { at: 3.20, enemy: "cowcome" },
        { at: 4.75, enemy: "viola" },
      ],
    },
    {
      name: "第二波",
      breakAfter: 3.0,
      path: [
        [0, 1], [1, 1], [2, 1], [3, 1], [3, 2], [4, 2], [5, 2],
        [6, 2], [7, 2], [8, 2], [9, 2], [10, 2], [11, 2],
      ],
      spawns: [
        { at: 0.35, enemy: "dingdong" },
        { at: 1.90, enemy: "shuodedaoli" },
        { at: 3.55, enemy: "cowcome" },
        { at: 5.20, enemy: "viola" },
      ],
    },
    {
      name: "第三波",
      breakAfter: 0,
      path: [
        [0, 1], [0, 2], [0, 3], [0, 4], [1, 4], [2, 4], [3, 4],
        [4, 4], [5, 4], [5, 3], [5, 2], [6, 2], [7, 2], [8, 2],
        [9, 2], [10, 2], [11, 2],
      ],
      spawns: [
        { at: 0.35, enemy: "dagou" },
        { at: 1.90, enemy: "dingdong" },
        { at: 3.55, enemy: "shuodedaoli" },
        { at: 5.30, enemy: "viola" },
      ],
    },
  ],
} satisfies MapConfig;
