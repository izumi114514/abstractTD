import type { MapConfig } from "./types";

export const OP_02_CONFIG = {
  id: 2,
  code: "FBFQ-02",
  name: "FBFQ-02",
  subtitle: "复合路线 / 长线拦截",
  difficulty: "普通",
  cols: 12,
  rows: 7,
  lives: 4,
  maxDeployments: 9,
  highTiles: [
    [1, 3], [2, 3], [3, 3], [5, 5], [6, 5], [6, 3], [7, 3],
    [9, 2], [10, 2], [2, 1], [6, 0], [10, 0],
  ],
  seaTiles: [],
  waves: [
    {
      name: "第一波",
      breakAfter: 2.6,
      routes: [
        {
          id: "main",
          path: [
            [0, 5], [1, 5], [2, 5], [3, 5], [4, 5], [4, 4], [4, 3],
            [4, 2], [4, 1], [5, 1], [6, 1], [7, 1], [8, 1], [8, 2],
            [8, 3], [8, 4], [9, 4], [10, 4], [11, 4],
          ],
        },
      ],
      spawns: [
        { at: 0.35, enemy: "cowcome", route: "main" },
        { at: 1.75, enemy: "dingdong", route: "main" },
        { at: 3.20, enemy: "cowcome", route: "main" },
        { at: 4.75, enemy: "viola", route: "main" },
      ],
    },
    {
      name: "第二波",
      breakAfter: 3.0,
      routes: [
        {
          id: "main",
          path: [
            [0, 5], [1, 5], [2, 5], [3, 5], [3, 4], [4, 4], [5, 4],
            [6, 4], [7, 4], [8, 4], [9, 4], [10, 4], [11, 4],
          ],
        },
      ],
      spawns: [
        { at: 0.35, enemy: "dingdong", route: "main" },
        { at: 1.90, enemy: "shuodedaoli", route: "main" },
        { at: 3.55, enemy: "cowcome", route: "main" },
        { at: 5.20, enemy: "viola", route: "main" },
      ],
    },
    {
      name: "第三波",
      breakAfter: 0,
      routes: [
        {
          id: "main",
          path: [
            [0, 5], [0, 4], [0, 3], [0, 2], [1, 2], [2, 2], [3, 2],
            [4, 2], [5, 2], [5, 3], [5, 4], [6, 4], [7, 4], [8, 4],
            [9, 4], [10, 4], [11, 4],
          ],
        },
      ],
      spawns: [
        { at: 0.35, enemy: "dagou", route: "main" },
        { at: 1.90, enemy: "dingdong", route: "main" },
        { at: 3.55, enemy: "shuodedaoli", route: "main" },
        { at: 5.30, enemy: "viola", route: "main" },
      ],
    },
  ],
} satisfies MapConfig;
