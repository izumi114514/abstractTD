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
  // 红门（敌人出生入口）：(0,5)
  redGates: [
    [0, 5],
  ],
  // 蓝门（终点）：(11,4)
  blueGates: [
    [11, 4],
  ],
  waves: [
    {
      name: "第一波",
      breakAfter: 2.6,
      routes: [
        {
          id: "route1",
          path: [
            [0, 5], [1, 5], [2, 5], [3, 5], [4, 5], [4, 4], [4, 3],
            [4, 2], [4, 1], [5, 1], [6, 1], [7, 1], [8, 1], [8, 2],
            [8, 3], [8, 4], [9, 4], [10, 4], [11, 4],
          ],
        },
      ],
      spawns: [
        { at: 0.35, enemy: "cowcome", route: "route1" },
        { at: 1.75, enemy: "dingdong", route: "route1" },
        { at: 3.20, enemy: "cowcome", route: "route1" },
        { at: 4.75, enemy: "viola", route: "route1" },
      ],
    },
    {
      name: "第二波",
      breakAfter: 3.0,
      routes: [
        {
          id: "route2",
          path: [
            [0, 5], [1, 5], [2, 5], [3, 5], [3, 4], [4, 4], [5, 4],
            [6, 4], [7, 4], [8, 4], [9, 4], [10, 4], [11, 4],
          ],
        },
      ],
      spawns: [
        { at: 0.35, enemy: "dingdong", route: "route2" },
        { at: 1.90, enemy: "shuodedaoli", route: "route2" },
        { at: 3.55, enemy: "cowcome", route: "route2" },
        { at: 5.20, enemy: "viola", route: "route2" },
      ],
    },
    {
      name: "第三波",
      breakAfter: 0,
      routes: [
        {
          id: "route3",
          path: [
            [0, 5], [0, 4], [0, 3], [0, 2], [1, 2], [2, 2], [3, 2],
            [4, 2], [5, 2], [5, 3], [5, 4], [6, 4], [7, 4], [8, 4],
            [9, 4], [10, 4], [11, 4],
          ],
        },
      ],
      spawns: [
        { at: 0.35, enemy: "dagou", route: "route3" },
        { at: 1.90, enemy: "dingdong", route: "route3" },
        { at: 3.55, enemy: "shuodedaoli", route: "route3" },
        { at: 5.30, enemy: "viola", route: "route3" },
      ],
    },
  ],
} satisfies MapConfig;
