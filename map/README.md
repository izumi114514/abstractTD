# 地图配置

每张地图使用一份独立的 TypeScript 配置文件。新增地图后，在 `index.ts` 中导入并加入 `LEVELS` 即可。

- `path`：敌军路线，坐标格式为 `[横坐标, 纵坐标]`，从 `0` 开始。
- `highTiles`：允许部署高台单位的格子。
- `lives`：蓝门初始耐久。
- `waves`：本图完整出兵表；`at` 是路线预览结束后的战斗时间（秒），`enemy` 是敌军类型。
- 可用敌军类型：`cowcome`、`dingdong`、`dagou`、`viola`、`shuodedaoli`、`shuodedaoli_stone`。

敌军总数由 `waves` 条目数量自动计算，不需要重复填写。
