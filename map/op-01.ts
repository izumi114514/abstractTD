import type { MapConfig } from "./types";

export const OP_01_CONFIG = {
  id: 1,
  code: "FBFQ-01",
  name: "FBFQ-01",
  subtitle: "单线推进 / 基础防守",
  difficulty: "训练",
  cols: 12,
  rows: 12,
  lives: 5,
  maxDeployments: 9,
  // 高地：只可部署高台单位；地面敌人不可通行
  highTiles: [
    [2, 10], [11, 9], [2, 8], [8, 8], [9, 8], [11, 8], [8, 6],
    [1, 5], [2, 5], [4, 5], [5, 5], [7, 5], [8, 5], [10, 5],
    [4, 2], [5, 2], [8, 2], [9, 2],
    [1, 1], [2, 1], [7, 1], [8, 1], [9, 1], [10, 1],
  ],
  seaTiles: [
    [5, 10], [6, 9], [7, 8], [9, 3],
  ],
  // 红门（敌人出生入口）：下红门 (0,3) 与上红门 (0,9)
  redGates: [
    [0, 3], [0, 9],
  ],
  // 蓝门（终点）：(11,3)
  blueGates: [
    [11, 3],
  ],
  waves: [
    {
      name: "第一波",
      breakAfter: 2.4,
      routes: [
        {
          id: "route1",
          // 下红门 (0,3) → 蓝门 (11,3)：y=3 直路至 (8,3)，绕行 (8,4)/(9,4)/(10,4) 后经 (10,3) 进蓝门
          path: [
            [0, 3], [1, 3], [2, 3], [3, 3], [4, 3], [5, 3], [6, 3], [7, 3], [8, 3],
            [8, 4], [9, 4], [10, 4], [10, 3], [11, 3],
          ],
        },
      ],
      spawns: [
        { at: 0.35, enemy: "cowcome", route: "route1" },
        { at: 0.5, enemy: "dagou", route: "route1" },
        { at: 1.95, enemy: "dingdong", route: "route1" },
        { at: 2.45, enemy: "dingdong", route: "route1" },
        { at: 5, enemy: "dingdong", route: "route1" },
        { at: 6, enemy: "dagou", route: "route1" },
        { at: 7, enemy: "dagou", route: "route1" },
        { at: 8, enemy: "viola", route: "route1" },
      ],
    },
    {
      name: "第二波",
      breakAfter: 2.8,
      routes: [
        {
          id: "route2",
          // 下红门 (0,3) → 蓝门 (11,3)：绕行地图底部 y=0 行，经右侧 x=11 列上行
          path: [
            [0, 3], [1, 3], [2, 3], [3, 3], [3, 2], [3, 1], [3, 0],
            [4, 0], [5, 0], [6, 0], [7, 0], [8, 0], [9, 0], [10, 0], [11, 0],
            [11, 1], [11, 2], [11, 3],
          ],
        },
        {
          id: "route3",
          // 上红门 (0,9) → 蓝门 (11,3)：绕左侧与顶边，经 y=7 通道后走右侧 x=11 列下行
          path: [
            [0, 9], [0, 10], [0, 11], [1, 11], [2, 11], [3, 11],
            [3, 10], [3, 9], [3, 8], [3, 7], [4, 7], [5, 7], [6, 7],
            [7, 7], [8, 7], [9, 7], [10, 7], [11, 7], [11, 6], [11, 5],
            [11, 4], [11, 3],
          ],
        },
        {
          id: "route4",
          // 上红门 (0,9) → 蓝门 (11,3)：空中直飞，无视海面与高地
          path: [
            [0, 9], [1, 9], [2, 9], [3, 9], [4, 9], [5, 9],
            [6, 9], [7, 9], [8, 9], [9, 9], [10, 9], [11, 9],
            [11, 8], [11, 7], [11, 6], [11, 5], [11, 4], [11, 3],
          ],
        },
      ],
      spawns: [
        { at: 0.35, enemy: "shuodedaoli", route: "route3" },
        { at: 1.35, enemy: "shuodedaoli", route: "route3" },
        { at: 2, enemy: "dingdong", route: "route3" },
        { at: 3, enemy: "dagou", route: "route3" },
        { at: 5, enemy: "dagou", route: "route3" },
        { at: 5.2, enemy: "dagou", route: "route3" },
        { at: 5.4, enemy: "dagou", route: "route3" },
        { at: 5.6, enemy: "dagou", route: "route3" },
        { at: 5.8, enemy: "dagou", route: "route3" },
        { at: 2.0, enemy: "lanlao", route: "route4" },
        { at: 2.10, enemy: "cowcome", route: "route2" },
        { at: 3.85, enemy: "dagou", route: "route2" },
        { at: 4.0, enemy: "cowcome", route: "route2" },
        { at: 4.3, enemy: "cowcome", route: "route2" },
      ],
    },
    {
      name: "第三波",
      breakAfter: 2.4,
      routes: [
        {
          id: "route5",
          // 下红门 (0,3) → 蓝门 (11,3)：底部绕行；右侧 (9,1)(9,2) 已为高地，仅 x=11 列可上行
          path: [
            [0, 3], [1, 3], [2, 3], [3, 3], [3, 2], [3, 1], [3, 0],
            [4, 0], [5, 0], [6, 0], [7, 0], [8, 0], [9, 0], [10, 0], [11, 0],
            [11, 1], [11, 2], [11, 3],
          ],
        },
        {
          id: "route6",
          // 上红门 (0,9) → 蓝门 (11,3)：沿用第二波上方地面路线
          path: [
            [0, 9], [0, 10], [0, 11], [1, 11], [2, 11], [3, 11],
            [3, 10], [3, 9], [3, 8], [3, 7], [4, 7], [5, 7], [6, 7],
            [7, 7], [8, 7], [9, 7], [10, 7], [11, 7], [11, 6], [11, 5],
            [11, 4], [11, 3],
          ],
        },
        {
          id: "route7",
          // 上方路线B：上红门 (0,9) → (0,6) → (6,6) → (6,4) → (11,4) → 蓝门 (11,3)
          path: [
            [0, 9], [0, 8], [0, 7], [0, 6],
            [1, 6], [2, 6], [3, 6], [4, 6], [5, 6], [6, 6],
            [6, 5], [6, 4],
            [7, 4], [8, 4], [9, 4], [10, 4], [11, 4],
            [11, 3],
          ],
        },
      ],
      spawns: [
        { at: 0.5, enemy: "shuodedaoli", route: "route5" },
        { at: 0.8, enemy: "shuodedaoli", route: "route5" },
        { at: 1, enemy: "dagou", route: "route6" },
        { at: 1, enemy: "shuodedaoli_stone", route: "route7" },
        { at: 1.1, enemy: "shuodedaoli", route: "route5" },
        { at: 1.2, enemy: "dagou", route: "route6" },
        { at: 1.4, enemy: "shuodedaoli_stone", route: "route5" },
        { at: 1.7, enemy: "shuodedaoli_stone", route: "route5" },
        { at: 2, enemy: "shuodedaoli_stone", route: "route6" },
        { at: 2, enemy: "cowcome", route: "route7" },
        { at: 2.5, enemy: "dagou", route: "route5" },
        { at: 2.5, enemy: "cowcome", route: "route7" },
        { at: 3.0, enemy: "dagou", route: "route5" },
        { at: 3.0, enemy: "cowcome", route: "route7" },
        { at: 3.2, enemy: "dagou", route: "route5" },
        { at: 3.5, enemy: "cowcome", route: "route7" },
        { at: 5, enemy: "cowcome", route: "route5" },
        { at: 5.3, enemy: "cowcome", route: "route5" },
      ],
    },
    {
      name: "第四波",
      breakAfter: 0,
      routes: [
        {
          id: "route8",
          // 与第一波同线：y=3 直路至 (8,3)，绕 (8,4)/(9,4)/(10,4) 后经 (10,3) 进蓝门
          path: [
            [0, 3], [1, 3], [2, 3], [3, 3], [4, 3], [5, 3], [6, 3], [7, 3], [8, 3],
            [8, 4], [9, 4], [10, 4], [10, 3], [11, 3],
          ],
        },
      ],
      spawns: [
        { at: 0.2, enemy: "dagou", route: "route8" },
        { at: 0.5, enemy: "viola", route: "route8" },
        { at: 0.6, enemy: "shuodedaoli", route: "route8" },
        { at: 0.8, enemy: "shuodedaoli", route: "route8" },
        { at: 1, enemy: "lanlao", route: "route8" },
        { at: 2, enemy: "lanlao", route: "route8" },
      ],
    },
  ],
} satisfies MapConfig;
