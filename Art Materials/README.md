# Art Materials

游戏美术资源统一放在此目录，按用途分类。游戏样式直接引用这里的文件，不在 `public` 中保留重复副本。

## 目录

- `enemy/`：敌军图片、动画帧和敌军造型样式。
  - `CowCome.png`：基础敌军“牛来”透明立绘，用于替换侦察机。
  - `viola-walk.png`：Viola 四帧走路图。
  - `dagou-closed.png`：大狗移动、待机时使用的闭嘴素材。
  - `dagou-open.png`：大狗咬击时使用的张嘴素材。
  - `enemy.css`：机器人敌军、Viola、大狗、敌军血条与动画样式。
  - `references/`：角色参考图，不直接进入游戏。
- `environment/`：地图、地块和场景资源。
  - `high_block_3d.png`：游戏用高地地块（替换原 `tile-high-metal.png`）。
  - `sea_main.png`：不可部署、地面敌军不可进入但空中敌军可飞越的海面障碍地块。
  - `low_earth_block_3d.png`：游戏用低地土块地块（替换原 `earth_low_2.png`）。
  - `environment.css`：高台、低地和路线地块样式。
  - `source/`：高分辨率原始素材，用于以后重新裁切和导出。
- `Friend Units/`：我方单位资源。
  - `anon_sugar_laugh.png`：蓝门防守员“爱音唐笑”互动头像。
  - `magnetic storm coil.png`：磁暴线圈防御塔透明立绘。
  - `soyo.png`：低地阻挡单位 soyo 的透明立绘。
  - `ks_front.png` / `ks_back.png` / `ks_left.png` / `ks_right.png`：低地阻挡单位“一空输”的正、背、左、右四方向透明立绘。
  - `friend-units.css`：磁暴线圈、Soyo、一空输、精灵奶妈、血条及友方攻击/受击特效样式。
- `skills/`：我方单位技能图标。
  - `lightening.png`：磁暴线圈“闪电风暴”图标。
  - `diangun.png`：一空输“电棍过载”图标。
  - `healing_defence.png`：精灵奶妈“坚毅祝福”图标。
- `ui/`：界面图标。
  - `coin.png`：部署费用金币图标。
  - `monkey_stone.png`：商店“猿石”图标。
  - `wand.png`：单位技能条前置的法杖图标（10px）。
  - `Red_Crossing.png`：单位血条前置的红十字图标（10px）。

## 后续约定

1. 新敌军放入 `enemy/`，我方单位放入 `Friend Units/`，地图和场景放入 `environment/`。
2. 可直接运行的图片放在分类根目录；高分辨率原图或工程源文件放在该分类的 `source/`。
3. 文件名使用小写英文与连字符；角色参考图放入对应分类的 `references/`。
4. 新资源应从分类 CSS 或游戏组件中直接引用，避免复制到多个目录。

## Effects

- `effects/`：战斗投射物、命中特效与持续场地特效；样式和对应图片必须保存在同一分类中。
  - `paocai.png`：一空输远程普通攻击的泡菜投射物。
  - `buduiguo.png`、`wallet.png`：一空输远程普通攻击投掷物的循环变体（泡菜 → 部队锅 → 钱包）。
