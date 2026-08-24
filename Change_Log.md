# 抽象塔防开发日志

本文件用于记录项目的功能、数值、美术、音频、配置、修复与构建相关改动。

记录规则：

- 时间统一使用北京时间（UTC+8），格式为 `YYYY-MM-DD HH:mm:ss`。
- **任何代码、资源、配置或交互行为的新增、删除、修复和重构，都必须在同一次改动中新增日志记录**；不得以“改动较小”为由省略，也不得只修改代码后补记。
- 每条记录注明涉及范围、实际改动和验证结果。
- 美术与音频素材需同时注明保存目录及代码引用变化。
- 默认由开发助手完成源码检查、自动测试、Lint、生产构建和差异检查；**游戏视觉效果由用户手动启动游戏验收**。除非用户明确要求，不再把调用内置浏览器或自动截图作为每次改动的必做步骤。
- 本日志创建前没有逐次记录，因此旧改动只能依据现有项目、Git 初始提交和会话顺序整理，无法还原每项改动的准确时刻。

## 2026-08-25

### 03:43:00｜修复一空输音量越界、圣盾假伤害与野猫冷却绕过

- 一空输【电棍过载】继续保留 120% 独立音量倍率，但所有混音结果在写入浏览器前统一限制到 0–1，避免主音量与角色音量均为 100% 时向 `HTMLAudioElement.volume` 写入 1.2。
- 圣盾仍只抵挡一次伤害，不抵挡减速/眩晕；伤害飘字统一由 `applyHit` 按实际扣血生成，被圣盾抵挡时不再显示虚假伤害数字，耗尽的零层圣盾在状态更新时移除。
- 神秘野猫复活冷却期间禁止启动部署拖拽；单击卡片提示剩余秒数并播放费用不足同款错误音效；最终部署校验同步拦截，主动撤退也进入 10 秒复活冷却。
- 涉及：`app/Game.tsx`、`tests/rendered-html.test.mjs`、`Change_Log.md`；未新增或移动素材。
- 验证：ESLint 通过；`node --test tests/rendered-html.test.mjs` 2/2 通过；`vinext build` 与桌面端 Vite 生产构建通过。

### 03:33:00｜版本升级 1.4 → 1.5 并打包 Windows 便携版

- `package.json` version 1.4.0 → 1.5.0；productName / artifactName 同步为「抽象塔防demo v1.5」；`desktop/electron-main.cjs` 窗口标题 `APP_TITLE` 同步 v1.5。
- 执行 `npm run pack:win`（`build:desktop-web` + electron-builder portable x64）产出 v1.5 便携版。
- 涉及：`package.json`、`desktop/electron-main.cjs`、`Change_Log.md`；未新增或移动素材。
- 验证：打包结果见任务输出。

### 03:25:00｜大肥鱼技能图标替换为 eat_rice.png

- 大肥鱼技能【我才没吃白饭】图标由一空输电棍占位图 `Art Materials/skills/diangun.png` 替换为用户提供的 `Art Materials/skills/eat_rice.png`（`dafeiyuSkillIconUrl` 引用更新）。
- 涉及：`Friend Units data/index.ts`、`tests/rendered-html.test.mjs`、`Change_Log.md`；引用新素材 `Art Materials/skills/eat_rice.png`（用户提供）。
- 验证：ESLint 通过；`node --test tests/rendered-html.test.mjs` 与 `vinext build` 见测试结果。

### 03:22:00｜牛牛技能充能次数 3→4，技能音效音量 30%→25%

- 勇敢牛牛技能【勇敢牛牛tm是个啥啊？】充能次数由 3 次普攻调整为 4 次普攻（`COW_SKILL.attacksPerCharge` 3→4，index.ts 技能对象同步；trait 与 description 文案"每命中 3 次/3 次攻击充满"改为 4 次）。
- 牛牛技能释放音效【勇敢牛牛】单独音量倍率由 0.3 调为 0.25（角色音量的 25%）；按默认音量设置（主音量 30%、角色音量 100%）实际振幅约 0.075，相对满音量约 -22.5 dB（较之前再低约 1.9 dB）。
- 涉及：`Friend Units data/cow.ts`、`Friend Units data/index.ts`、`app/Game.tsx`、`tests/rendered-html.test.mjs`、`Change_Log.md`；未新增或移动素材。
- 验证：ESLint 通过；`node --test tests/rendered-html.test.mjs` 与 `vinext build` 见测试结果。

### 03:12:00｜一空输技能音效音量调大（100% → 120%）

- 一空输【电棍过载】循环技能音效【一秒6棍】单独音量倍率由默认 1.0 调为 `KOREA_ARMY_SKILL_VOLUME_SCALE = 1.2`（角色音量的 120%）；按默认音量设置（主音量 30%、角色音量 100%）实际振幅约 0.36，相对满音量约 -8.9 dB（较之前高约 1.6 dB），跟随主音量/角色音量设置调整。
- 涉及：`app/Game.tsx`、`Change_Log.md`；未新增或移动素材。
- 验证：ESLint 通过；`node --test tests/rendered-html.test.mjs` 与 `vinext build` 见测试结果。

### 03:11:00｜勇敢牛牛技能音效音量再次调小（50% → 30%）

- 牛牛技能释放音效【勇敢牛牛】单独音量倍率由 `COW_SKILL_VOLUME_SCALE = 0.5` 调为 `0.3`（角色音量的 30%）；按默认音量设置（主音量 30%、角色音量 100%）实际振幅约 0.09，相对满音量约 -21 dB，相对普通角色音效低约 10.5 dB。
- 涉及：`app/Game.tsx`、`Change_Log.md`；未新增或移动素材。
- 验证：ESLint 通过；`node --test tests/rendered-html.test.mjs` 与 `vinext build` 见测试结果。

### 03:09:00｜长期爽食技能开启音效

- 新增 soyo（长期爽食）技能开启音效 `Sound Materials/春日影.MP3`：手动点击开启【苦来兮苦的守望者】时通过 `soyoSkillCue` 触发播放一次（仅实际开启成功时触发）。
- 沿用 `useBattleEventAudio` cue 机制（暂停/恢复/音量/自动播放拦截提示）；`activateSkill` 的 soyo 分支在 `setBattle` 回调内按是否开启成功累加 `soyoSkillCue`，返回对象携带 `soyoSkillCue`。
- 涉及：`app/Game.tsx`、`tests/rendered-html.test.mjs`、`Change_Log.md`；引用新音频 `Sound Materials/春日影.MP3`（用户提供）。
- 验证：ESLint 通过；测试计数更新（`useBattleEventAudio(` 18 → 19）；`node --test tests/rendered-html.test.mjs` 与 `vinext build` 见测试结果。

### 03:02:00｜勇敢牛牛技能音效音量降低一半

- 牛牛技能释放音效【勇敢牛牛】音量降为角色音量的 50%（新增 `COW_SKILL_VOLUME_SCALE = 0.5`，按 `mixedAudioVolume(character, master, 0.5)` 计算），创建时与音量设置变化时均生效；跟随主音量/角色音量设置调整。
- 涉及：`app/Game.tsx`、`Change_Log.md`；未新增或移动素材。
- 验证：ESLint 通过；`node --test tests/rendered-html.test.mjs` 与 `vinext build` 见测试结果。

### 02:59:00｜勇敢牛牛技能释放音效

- 新增牛牛技能释放音效 `Sound Materials/勇敢牛牛.MP3`：牛牛充能满后的强化 AOE 攻击（锤子砸击 + 自身 DEF+10 buff 生效的同一时刻）通过 `cowSkillCue` 触发播放一次。
- 沿用 `useBattleEventAudio` cue 机制（暂停/恢复/音量/自动播放拦截提示）；updater 内 `cowEmpowered` 分支触发 `cowSkillCue += 1`，返回对象携带 `cowSkillCue`。
- 涉及：`app/Game.tsx`、`tests/rendered-html.test.mjs`、`Change_Log.md`；引用新音频 `Sound Materials/勇敢牛牛.MP3`（用户提供）。
- 验证：ESLint 通过；测试计数更新（`useBattleEventAudio(` 17 → 18）；`node --test tests/rendered-html.test.mjs` 与 `vinext build` 见测试结果。


### 02:50:00｜长期爽食技能每跳回复 20 → 40，并重写技能说明

- 【苦来兮苦的守望者】每跳回复由 20 提升至 40 HP（`healAmount`），持续 8 秒（共回复 640 HP）。
- 技能说明按大肥鱼风格重写（写明充能方式 + 开启效果）：「手动开启：每 20 秒充能 1 次（开局自带 1 次）；开启后每 0.5 秒回复自身 40 点生命，持续 8 秒（共回复 640 HP）。」
- 涉及：`Friend Units data/index.ts`、`tests/rendered-html.test.mjs`、`Change_Log.md`；未新增或移动素材。
- 验证：ESLint 通过；`node --test tests/rendered-html.test.mjs` 2/2 通过；`vinext build` 生产构建通过。

### 02:49:00｜长期爽食技能更名【苦来兮苦的守望者】并替换图标

- soyo（长期爽食）技能名由【RiNG红茶】改为【苦来兮苦的守望者】；技能图标由 `soyo_blacktea.png` 替换为 `Art Materials/skills/soyo_watching.png`（用户提供）；特性文案同步；机制/数值不变。
- 涉及：`Friend Units data/index.ts`、`tests/rendered-html.test.mjs`、`Change_Log.md`；引用新素材 `Art Materials/skills/soyo_watching.png`（用户提供）。
- 验证：ESLint 通过；`node --test tests/rendered-html.test.mjs` 2/2 通过；`vinext build` 生产构建通过。

### 02:47:00｜圣盾破碎（buff 结束事件）音效 + 伤害结算统一入口重构

- 新增圣盾破碎音效 `Sound Materials/破碎.MP3`：圣盾抵挡伤害（buff 结束事件）时通过 `shieldBreakCue` 触发播放。
- 按「buff 结束事件」思路重构伤害结算：`damageEnemy` 改为返回 `{ damage, blocked }`（blocked=本次伤害被圣盾抵挡），updater 内新增统一入口 `applyHit(enemy, damage)`（结算伤害 + blocked 时触发盾碎音效 cue）；10 处敌方伤害入口全部改为 `applyHit(...)`。
- 沿用 `useBattleEventAudio` cue 机制（暂停/恢复/音量/自动播放拦截提示）。
- 涉及：`app/Game.tsx`、`tests/rendered-html.test.mjs`、`Change_Log.md`；引用新音频 `Sound Materials/破碎.MP3`（用户提供）。
- 验证：ESLint 通过；`node --test tests/rendered-html.test.mjs` 2/2 通过；`vinext build` 生产构建通过。

### 02:35:00｜项目规则：新增「战斗伤害结算」规则（伤害统一经 damageEnemy 拦截圣盾）

- `AGENTS.md` 新增「战斗伤害结算」小节：所有对敌方造成伤害的入口必须统一经 `damageEnemy(enemy, damage)` 结算（拦截圣盾等格挡 buff），新增伤害来源时扣血一律走该函数，已存在的直接扣血写法在改动时同步收敛，避免圣盾被绕过。
- 涉及：`AGENTS.md`、`Change_Log.md`；未新增或移动素材。

### 02:34:00｜高地/低地地块素材替换为 3D 版

- 高地贴图由 `tile-high-metal.png` 替换为 `Art Materials/environment/high_block_3d.png`；低地贴图由 `earth_low_2.png` 替换为 `Art Materials/environment/low_earth_block_3d.png`（用户提供）；`Game.tsx` 中 `highTileArtUrl`/`lowTileArtUrl` import 同步更新，CSS 变量引用不变。
- 同步更新 `Art Materials/README.md` 素材清单。
- 涉及：`app/Game.tsx`、`tests/rendered-html.test.mjs`、`Art Materials/README.md`、`Change_Log.md`；旧素材保留未删除。
- 验证：ESLint 通过；`node --test tests/rendered-html.test.mjs` 2/2 通过；`vinext build` 生产构建通过。

### 02:33:00｜敌人等阶调整（仅 viola 为 BOSS）+ BOSS 出场自带一次圣盾

- 等阶调整：除 viola（boss）外，说的道理/说的道理-石/叮咚鸡由 elite 改回 grunt（现全员 grunt，仅 viola boss）。
- 圣盾 buff：`StatusEffectId` 新增 `shield`（次数型，charges=1）；等阶为 boss 的敌人出场自动带一次圣盾，抵挡受到的第一次伤害。
- 统一拦截：新增 `damageEnemy(enemy, damage)` 辅助函数（有圣盾则消耗并返回 0），10 处敌方伤害入口（普攻/牛牛 AOE/投射物/溅射/糖果/雷区等）全部改走该函数。
- 特效：敌人带圣盾时渲染金色半透明护罩 `.enemy-shield`（CSS 呼吸脉冲，临时，后续可换）。
- 涉及：`Enemy data/{shuodedaoli,shuodedaoli-stone,dingdong}.ts`、`app/Game.tsx`、`Art Materials/enemy/enemy.css`、`tests/rendered-html.test.mjs`、`Change_Log.md`；未新增或移动素材。
- 验证：ESLint 通过；`node --test tests/rendered-html.test.mjs` 2/2 通过；`vinext build` 生产构建通过。

### 02:27:00｜野猫立绘放大约 30%

- `.cat-sprite` 定位盒：`left/right -6%` → `-23%`、`top -62%` → `-102%`（宽度约 +30%、高度约 +30%），`bottom 30%` 保持脚踩格底。
- 涉及：`Art Materials/Friend Units/friend-units.css`、`tests/rendered-html.test.mjs`、`Change_Log.md`；未新增或移动素材。
- 验证：ESLint 通过；`node --test tests/rendered-html.test.mjs` 2/2 通过；`vinext build` 生产构建通过。

### 02:26:00｜地图编辑器出怪新增「怪物等阶」菜单

- `便利小工具/地图编辑器.html`：出怪行在敌人/路线之间新增「等阶」下拉（默认/杂兵/精英/BOSS）；选择后写入 `spawn.tier`，导出 TS 时输出 `tier: "xx"`（未选则不输出），导入时读回。
- `map/types.ts`：`EnemySpawn` 新增可选 `tier?: EnemyTier`（缺省用敌人种类默认；仅程序判定用，不对外显示）。
- `app/Game.tsx`：`Enemy` 新增 `tier` 字段，出怪时 `tier: scheduledSpawn.tier ?? ENEMY_STATS[kind].tier`（出怪可覆盖默认等阶，供程序判定）。
- 涉及：`便利小工具/地图编辑器.html`、`map/types.ts`、`app/Game.tsx`、`tests/rendered-html.test.mjs`、`Change_Log.md`；未新增或移动素材。
- 验证：ESLint 通过；`node --test tests/rendered-html.test.mjs` 2/2 通过；`vinext build` 生产构建通过。

### 02:23:00｜移除 viola 头顶 BOSS 标签 + 敌人新增等阶字段

- 移除 viola 头顶的 CSS「BOSS」标签（删除 `.enemy-kind-viola::before`），不再通过敌人种类硬编码显示。
- 敌人新增等阶字段 `tier`（`EnemyTier = "grunt" | "elite" | "boss"`，杂兵/精英/BOSS），仅程序判定用、不对外显示（情报/图鉴不展示）：viola=boss；说的道理/说的道理-石/叮咚鸡=elite；牛来/大狗/揽佬=grunt。
- 涉及：`Art Materials/enemy/enemy.css`、`Enemy data/types.ts`、`Enemy data/{viola,shuodedaoli-stone,shuodedaoli,dingdong,cowcome,dagou,lanlao}.ts`、`tests/rendered-html.test.mjs`、`Change_Log.md`；未新增或移动素材。
- 验证：ESLint 通过；`node --test tests/rendered-html.test.mjs` 2/2 通过；`vinext build` 生产构建通过。

### 02:15:00｜新增大肥鱼技能释放语音

- 大肥鱼【我才没吃白饭】释放语音 `Sound Materials/你才是大肥鱼1.MP3`：在自动开启（执行 `castDafeiyuSkill` 开启动作）时通过 `dafeiyuSkillCue` 触发播放；沿用 `useBattleEventAudio` cue 机制。
- 涉及：`app/Game.tsx`、`tests/rendered-html.test.mjs`、`Change_Log.md`；引用新音频 `Sound Materials/你才是大肥鱼1.MP3`（用户提供）。
- 验证：ESLint 通过；`node --test tests/rendered-html.test.mjs` 2/2 通过；`vinext build` 生产构建通过。

### 02:08:00｜新增奶舞普通攻击音效（每 10 次普攻触发一次）

- 奶舞普通攻击音效 `Sound Materials/嘎嘎滴辣虾.MP3`：新增 `naiwuAttackCounter` 计数器（Unit 字段），每次普通攻击（投虾，不含强化扇子）计数 +1，累计 10 次触发一次 `naiwuAttackCue` 播放，随后重置；强化攻击仍走嘎JO扇音效，两者独立。
- 沿用 `useBattleEventAudio` cue 机制（暂停/恢复/音量/自动播放拦截提示）。
- 涉及：`app/Game.tsx`、`tests/rendered-html.test.mjs`、`Change_Log.md`；引用新音频 `Sound Materials/嘎嘎滴辣虾.MP3`（用户提供）。
- 验证：ESLint 通过；`node --test tests/rendered-html.test.mjs` 2/2 通过；`vinext build` 生产构建通过。

### 02:05:00｜胜利结算节奏调整：延迟 1s 出现 + 滑入动画加长至 1.2s

- 全部敌人清空后不再立即弹结算：新增 `victoryDelayTimer` 倒计时（`VICTORY_DELAY = 1` 秒），满足胜利条件后停留 1 秒再切 `victory`，让玩家看清战场收尾；失败/波间休息/战斗中不触发延迟。
- mission completed 面板滑入动画由 760ms 加长至 **1200ms**（`mission-completed-slide-in`）。
- 涉及：`app/Game.tsx`、`Art Materials/effects/effects.css`、`tests/rendered-html.test.mjs`、`Change_Log.md`；未新增或移动素材。
- 验证：ESLint 通过；`node --test tests/rendered-html.test.mjs` 2/2 通过；`vinext build` 生产构建通过。

### 01:54:00｜牛牛锤子动画时长 0.5s → 0.8s

- `.cow-hammer` 动画与 `COW_SKILL.hammerDuration` 同步由 0.5 秒改为 0.8 秒。
- 涉及：`Art Materials/Friend Units/friend-units.css`、`Friend Units data/cow.ts`、`tests/rendered-html.test.mjs`、`Change_Log.md`；未新增或移动素材。
- 验证：ESLint 通过；`node --test tests/rendered-html.test.mjs` 2/2 通过；`vinext build` 生产构建通过。

### 01:53:00｜牛牛锤子动画改为连续旋转（0°→±90°）

- 原 `steps(4, end)` 5 帧跳变观感像只有一帧；改为连续旋转：`cow-hammer-swing 500ms cubic-bezier(.25,.6,.3,1)`，锤子从正位（0°）一路连续转到 `--hammer-dir`（±90°，底边中点为轴），同时从头上抬起位置砸向前下方，全程 70% 不透明度。
- 涉及：`Art Materials/Friend Units/friend-units.css`、`tests/rendered-html.test.mjs`、`Change_Log.md`；未新增或移动素材。
- 验证：ESLint 通过；`node --test tests/rendered-html.test.mjs` 2/2 通过；`vinext build` 生产构建通过。

### 01:50:00｜牛牛锤子特效：旋转轴改为底边中点 + 尺寸加大 50%

- `.cow-hammer`：`transform-origin` 由默认中心改为 `50% 100%`（图片底边中点为旋转轴，顺/逆时针 90° 以底边为支点转动）；尺寸 46px → 69px（加大约 50%）。
- 涉及：`Art Materials/Friend Units/friend-units.css`、`Change_Log.md`；未新增或移动素材。
- 验证：ESLint 通过；`node --test tests/rendered-html.test.mjs` 2/2 通过；`vinext build` 生产构建通过。

### 01:47:00｜项目规则：新增「角色动画特效」检查规则（特效打架须向用户确认）

- `AGENTS.md` 新增「角色动画特效」小节：新增/修改角色动画特效时必须检查是否存在"特效打架"（同一元素多个 animation 规则互相覆盖，如 buff 辉光覆盖攻击动作）；发现打架先向用户确认共存（逗号分隔多动画，各管不同属性）或优先级（谁覆盖谁），不得擅自选择。
- 涉及：`AGENTS.md`、`Change_Log.md`；未新增或移动素材。

### 01:47:00｜牛牛强化攻击新增锤子砸击特效

- 牛牛释放强化攻击（AOE）时，头上出现半透明锤子（70% 不透明度，`Art Materials/effects/hammer.png`）往前砸下。
- 方向：朝左逆时针 90°、朝右顺时针 90°；攻击上方/下方（front/back）固定逆时针 90°（`--hammer-dir` 变量 + `data-dir` 属性）。
- 动画：0.5s 共 5 帧（`steps(4, end)`，关键帧 0/25/50/75/100），从头上抬起位置砸向前下方，砸完淡出。
- 实现：`Unit` 新增 `cowHammerTimer`（释放强化攻击时置 0.5s，逐帧递减），渲染时 `cowHammerTimer > 0` 显示 `.cow-hammer`；`COW_SKILL.hammerDuration = 0.5`。
- 涉及：`Friend Units data/cow.ts`、`app/Game.tsx`、`Art Materials/Friend Units/friend-units.css`、`tests/rendered-html.test.mjs`、`Change_Log.md`；引用新素材 `Art Materials/effects/hammer.png`（用户提供）。
- 验证：ESLint 通过；`node --test tests/rendered-html.test.mjs` 2/2 通过；`vinext build` 生产构建通过。

### 01:42:00｜排查并修复大肥鱼 buff 期间攻击动作被辉光覆盖

- 全面排查各友方单位 sprite 动画覆盖关系：发现大肥鱼与牛牛存在完全相同的同类问题——技能 buff（10s DEF+10）期间 `.unit-dafeiyu.unit-skill-active .dafeiyu-sprite` 的呼吸辉光动画与攻击动画同特异性且后声明，覆盖了「往前震」攻击动作。
- 修复：新增 `.unit-dafeiyu.unit-skill-active.unit-melee-firing .dafeiyu-sprite`，攻击时 `friendly-melee-strike` 与 `dafeiyu-skill-breathe` 逗号分隔同时播放（transform 攻击 + filter 辉光）。
- 其余单位核对结论：soyo 攻击帧自带 `--attack-glow` 辉光（buff 期间攻击辉光不丢）、korea 通过 `--melee-skill-glow` 变量注入（攻击时 glow 保留）、tower/elf/penguin/cat/naiwu 均为单动画无冲突。
- 涉及：`Art Materials/Friend Units/friend-units.css`、`Change_Log.md`；未新增或移动素材。
- 验证：ESLint 通过；`node --test tests/rendered-html.test.mjs` 2/2 通过；`vinext build` 生产构建通过。

### 01:40:00｜牛牛 buff 期间攻击动作与呼吸辉光同时播放

- 上一版让 buff 期间攻击优先播放攻击动作（丢弃辉光）；改为 `animation: friendly-melee-strike 280ms, cow-skill-breathe 1.4s infinite` 逗号分隔同时播放——攻击动画驱动 transform（往前震）、辉光动画驱动 filter（绿色呼吸），互不覆盖。
- 涉及：`Art Materials/Friend Units/friend-units.css`、`Change_Log.md`；未新增或移动素材。
- 验证：ESLint 通过；`node --test tests/rendered-html.test.mjs` 2/2 通过；`vinext build` 生产构建通过。

### 01:38:00｜修复：牛牛技能 buff 期间攻击动作被呼吸辉光覆盖

- 问题：牛牛每 3 次普攻释放强化攻击后进入 3 秒 DEF buff（`skillActiveTimer > 0`），`.unit-cow.unit-skill-active .cow-sprite` 的呼吸辉光动画与攻击动画特异性相同且后声明，覆盖了 `friendly-melee-strike`（往前震），导致 buff 期间（覆盖率约 67%）牛牛攻击没有攻击动作。
- 修复：新增 `.unit-cow.unit-skill-active.unit-melee-firing .cow-sprite` 规则，攻击时优先播放攻击动作（往前震），非攻击时仍显示呼吸辉光。
- 涉及：`Art Materials/Friend Units/friend-units.css`、`Change_Log.md`；未新增或移动素材。
- 验证：ESLint 通过；`node --test tests/rendered-html.test.mjs` 2/2 通过；`vinext build` 生产构建通过。

### 01:25:00｜新增凑企鹅技能【咕咕嘎嘎】释放音效

- 凑企鹅技能音效 `Sound Materials/凑企鹅呃啊.MP3`：投掷强化雪球（每 3 次普攻后下一次强化攻击）时通过 `penguinSkillCue` 触发播放；沿用 `useBattleEventAudio` cue 机制（暂停/恢复/音量/自动播放拦截提示）。
- 涉及：`app/Game.tsx`、`tests/rendered-html.test.mjs`、`Change_Log.md`；引用新音频 `Sound Materials/凑企鹅呃啊.MP3`（用户提供）。
- 验证：ESLint 通过；`node --test tests/rendered-html.test.mjs` 2/2 通过；`vinext build` 生产构建通过。

### 01:22:00｜奶妈治疗绿色特效时长改为 0.5s

- 被治疗者的绿色治愈闪光由 350ms 延长至 500ms：`target.healTimer = 0.5`，CSS `friendly-heal-flash 500ms`。
- 涉及：`app/Game.tsx`、`Art Materials/Friend Units/friend-units.css`、`Change_Log.md`；未新增或移动素材。
- 验证：ESLint 通过；`node --test tests/rendered-html.test.mjs` 2/2 通过；`vinext build` 生产构建通过。

### 01:21:00｜修正图层：地块类持续特效（寒冰/燃烧地块）不遮挡立绘

- 问题：企鹅寒冰地块、Viola 燃烧火焰等地面持续特效此前走 `battleEffectLayer(行, position)`，front 特效层 zIndex 高于该行实体，会盖住角色立绘。
- 修复：燃烧/寒冰地块的 zIndex 固定为 `BATTLE_LAYERS.entityBase - 1`（地块层之上、所有实体立绘之下），仅遮挡地面、不再遮挡任何角色。
- 涉及：`app/Game.tsx`、`tests/rendered-html.test.mjs`、`Change_Log.md`；未新增或移动素材。
- 验证：ESLint 通过；`node --test tests/rendered-html.test.mjs` 2/2 通过；`vinext build` 生产构建通过。

### 01:16:00｜大肥鱼自动开启改为执行统一【开启技能】动作（DP 为开启结果）

- 重构：抽出 `castDafeiyuSkill(unit)` 作为大肥鱼【我才没吃白饭】的「开启技能」唯一执行函数（消耗充能、进入 10 秒生效期、头顶浮现技能名）；自动开启（充能满自动触发）与手动开启共用同一动作，DP 增加是开启动作之后的结果（`autoDpGain` 统一并入）。
- 收益：后续调整充能速度（如高难本充能变慢）或开启效果只改 `castDafeiyuSkill`/技能配置一处，自动与手动不会逻辑分叉。
- 涉及：`app/Game.tsx`、`tests/rendered-html.test.mjs`、`Change_Log.md`；未新增或移动素材。
- 验证：ESLint 通过；`node --test tests/rendered-html.test.mjs` 2/2 通过；`vinext build` 生产构建通过。

### 01:14:00｜奶舞 ATK 调整为 30/35/45 + 大肥鱼技能改为自动开启

- 奶舞 ATK 由三级统一 30 调整为 30/35/45（Lv1/2/3），攻速 2/s 不变。
- 大肥鱼【我才没吃白饭】由手动开启改为自动开启：充能满且未生效时自动释放（回复 20 DP + 10 秒 DEF+10，逻辑同奶妈【坚毅祝福】自动释放）；`activateSkill` 手动分支改为「充能满自动释放」提示，技能面板按钮禁用显示「自动释放」；自动回复的 DP 经 `autoDpGain` 累计、更新循环返回前统一并入 dp（避免在 map 回调内直接改 const dp）。
- 涉及：`Friend Units data/naiwu.ts`、`app/Game.tsx`、`tests/rendered-html.test.mjs`、`Change_Log.md`；未新增或移动素材。
- 验证：ESLint 通过；`node --test tests/rendered-html.test.mjs` 2/2 通过；`vinext build` 生产构建通过。

### 01:10:00｜奶舞调整：ATK=30、攻速 2/s、被动打飞机专精（对空 300%）

- 奶舞数值：ATK 40/45/50 → 30（三级相同）、攻速 1.0 → 2 次/秒（interval 0.5，三级相同）；HP/DEF/费用不变。
- 被动【打飞机专精】：对空中目标造成的伤害由 +30% 提升至 **300%**（`NAIWU_AIR_DAMAGE_MULTIPLIER` 1.3 → 3.0），虾单体与扇子 AOE 均生效。
- 被动说明写入特性（UNIT INFO）与技能描述（UNIT SKILL）：「被动【打飞机专精】：对空中目标造成的伤害提升至 300%」。
- 涉及：`Friend Units data/naiwu.ts`、`Friend Units data/index.ts`、`tests/rendered-html.test.mjs`、`Change_Log.md`；未新增或移动素材。
- 验证：ESLint 通过；`node --test tests/rendered-html.test.mjs` 2/2 通过；`vinext build` 生产构建通过。

### 01:07:00｜修复：牛牛释放技能后技能条消失

- 问题：牛牛释放强化攻击后设置 `skillActiveTimer = 3`（DEF+10 buff 计时），HUD 技能条第一个分支 `if (unit.skillActiveTimer > 0)` 命中，但 empower 单位无 `duration`，`activeProgress` 为 0，导致释放后 3 秒内技能条显示为空白（看不见充能进度）。
- 修复：该分支增加 `&& !empowerChargeSkill`，empower 单位即使有 `skillActiveTimer`（如牛牛 DEF buff）也优先显示攻击充能进度；time/attack 模式不受影响。
- 涉及：`app/Game.tsx`、`Change_Log.md`；未新增或移动素材。
- 验证：ESLint 通过；`node --test tests/rendered-html.test.mjs` 2/2 通过；`vinext build` 生产构建通过。

### 01:05:00｜修复：右侧单位详情面板超高溢出（加高度上限与内部滚动）

- 问题：战斗右侧详情面板（`.battle-unit-panel .unit-inspector`）无高度上限（仅 min-height 300px），内容（标题+7 项属性+技能说明+UNIT INFO 长文+升级/撤退按钮）堆叠后约 700~800px，超出可视区域。
- 修复：主面板加 `max-height: calc(100cqh - 320px)` + `overflow-y: auto`（面板内滚动，不遮部署区）；两处窄屏媒体查询同步加对应上限。
- 涉及：`app/globals.css`、`Change_Log.md`；未新增或移动素材。
- 验证：ESLint 通过；`node --test tests/rendered-html.test.mjs` 2/2 通过；`vinext build` 生产构建通过。

### 01:03:00｜牛牛攻击范围改脚下+面前2格、攻速提升至2/s、技能充能降至3次

- 勇敢牛牛调整：攻击范围由「自身格+面前一行3格」改为「自身脚下+面前 2 格」（`[[0,0],[-1,0],[-2,0]]`，直线 3 格）；攻速统一提升至 2 次/秒（interval 0.5，三级相同）；技能【勇敢牛牛tm是个啥啊？】充能次数由 5 次降至 3 次（`COW_SKILL.attacksPerCharge` 与描述文案同步）。
- 涉及：`Friend Units data/cow.ts`、`Friend Units data/index.ts`、`tests/rendered-html.test.mjs`、`Change_Log.md`；未新增或移动素材。
- 验证：ESLint 通过；`node --test tests/rendered-html.test.mjs` 2/2 通过；`vinext build` 生产构建通过。

### 00:59:00｜眩晕星星尺寸 50px、位置 -20%

- `.stun-star` 尺寸 46px → 50px；位置 `top: -26%` → `-20%`。
- 涉及：`Art Materials/enemy/enemy.css`、`Change_Log.md`；未新增或移动素材。
- 验证：ESLint 通过；`node --test tests/rendered-html.test.mjs` 2/2 通过；`vinext build` 生产构建通过。

### 00:58:00｜眩晕星星调大并降低位置

- `.stun-star` 尺寸 30px → 46px；位置 `top: -44%` → `-26%`（更贴近敌人头顶）。
- 涉及：`Art Materials/enemy/enemy.css`、`Change_Log.md`；未新增或移动素材。
- 验证：ESLint 通过；`node --test tests/rendered-html.test.mjs` 2/2 通过；`vinext build` 生产构建通过。

### 00:57:00｜眩晕 buff 头顶星星特效（dizzy.png 两帧摆动）

- 被眩晕的敌人头顶显示星星：渲染 `<i className="stun-star" />`（`Art Materials/effects/dizzy.png`，经 `--art-effect-dizzy` 注入），定位在敌人头顶上方。
- 动画：两帧来回播放，以星星中心为轴在 -30° ↔ +30° 间跳变（`steps(1, end)`，500ms 一周期）。
- 涉及：`app/Game.tsx`、`Art Materials/enemy/enemy.css`、`tests/rendered-html.test.mjs`、`Change_Log.md`；引用新素材 `Art Materials/effects/dizzy.png`（用户提供）。
- 验证：ESLint 通过；`node --test tests/rendered-html.test.mjs` 2/2 通过；`vinext build` 生产构建通过。

### 00:47:00｜修复：往怪物所在格放人不再把怪瞬移回身前

- 问题：上版对称化后，首次接住仍强制 `enemy.progress = stopProgress`（格中心-0.5），部署在怪物所在格/身后时敌人会被瞬间拉回最多 1 格，视觉突兀。
- 修复：阻挡移动逻辑改为「已过停点则就地阻挡、未到停点则推进到停点」——`enemy.progress < stopProgress` 时推进（`Math.min`），否则 `Math.max(stopProgress, enemy.progress)` 保持原位；newlyBlocked 不再强制回拉。往怪物所在格放人 → 怪物原地被挡，不再瞬移后退。
- 涉及：`app/Game.tsx`、`tests/rendered-html.test.mjs`、`Change_Log.md`；未新增或移动素材。
- 验证：ESLint 通过；`node --test tests/rendered-html.test.mjs` 2/2 通过；`vinext build` 生产构建通过。

### 00:44:00｜修复：阻挡碰撞体积改为前后对称（敌人过格中心后仍可被接住）

- 问题：阻挡筛选条件 `enemy.progress <= candidate.pathIndex` 只允许「尚未走过阻挡者格中心」的敌人触发阻挡，碰撞判定只有来路方向那一半；敌人一旦越过格中心（progress > pathIndex）便永远不触发阻挡，直接漏怪（如阻挡者撤走/部署在敌人已过位置时）。
- 修复：条件改为 `enemy.progress <= candidate.pathIndex + BLOCK_TRIGGER_DISTANCE`，配合既有 `centerDistance <= 0.5`，碰撞体积前后对称（[格中心-0.5, 格中心+0.5]）：敌人略过格中心最多一个阻挡距离时仍会被接住并拉回阻挡者面前。
- 顺带加固：阻挡停点 `stopProgress = Math.max(0, pathIndex - 0.5)`，避免出生点附近被挡时 progress 为负。
- 涉及：`app/Game.tsx`、`tests/rendered-html.test.mjs`、`Change_Log.md`；未新增或移动素材。
- 验证：ESLint 通过；`node --test tests/rendered-html.test.mjs` 2/2 通过；`vinext build` 生产构建通过。

### 00:36:00｜牛牛技能重做（5 攻充能 AOE + 眩晕）+ 信息面板补全攻速

- 勇敢牛牛【勇敢牛牛tm是个啥啊？】重做（原 25s 充能手动开启 + 击退）：
  - 改为 empower 自动充能：普通攻击每命中 5 次，下一次攻击对攻击范围（自身格 + 面前一行三格）内所有敌人造成 250% ATK 的 AOE 伤害；
  - 稳重度低于 3 的敌人被眩晕 1 秒（新增 `stun` 眩晕 buff：眩晕期间原地定身、不移动不攻击）；
  - 释放强化攻击后自身 DEF+10，持续 3 秒（复用 `skillActiveTimer` 驱动 `unitEffectiveDef`）。
- 新增眩晕状态：`StatusEffectId` 增加 `stun`（计时型），敌人移动循环中眩晕时跳过移动与攻击。
- 攻速显示：部署预览面板（PRE-DEPLOY）与资料库（我方单位）补上攻速（次/秒），与已部署检视面板一致。
- 涉及：`Friend Units data/cow.ts`、`Friend Units data/index.ts`、`app/Game.tsx`、`tests/rendered-html.test.mjs`、`Change_Log.md`；未新增或移动素材。
- 验证：ESLint 通过；`node --test tests/rendered-html.test.mjs` 2/2 通过；`vinext build` 生产构建通过。

### 00:28:00｜野猫技能释放改为登场 2 秒

- 神秘野猫【抹茶巴菲】释放时机由登场 3 秒改为登场 2 秒：`CAT_MACHA_SKILL.chargeDuration` 3→2、`hudSegments` 3→2（技能条每秒 1/2），`UNIT_DATA.cat.skill.chargeInterval` 3→2，特性/技能描述文案同步「3 秒」→「2 秒」。
- 涉及：`Friend Units data/cat.ts`、`Friend Units data/index.ts`、`tests/rendered-html.test.mjs`、`Change_Log.md`；未新增或移动素材。
- 验证：ESLint 通过；`node --test tests/rendered-html.test.mjs` 2/2 通过；`vinext build` 生产构建通过。

### 00:26:00｜新增奶舞嘎JO扇技能音效与凑企鹅死亡音效

- 奶舞【嘎JO扇】释放音效 `Sound Materials/嘎jo扇.MP3`：在投掷扇子的那一次攻击（empower 满后下一次攻击）通过 `naiwuFanCue` 触发播放。
- 凑企鹅死亡音效 `Sound Materials/咕咕嘎嘎失败.MP3`：企鹅（友方）死亡时通过 `penguinDeathCue` 触发播放。
- 均接入现有 `useBattleEventAudio` cue 机制（含暂停/恢复/音量/自动播放拦截提示），角色音量跟随「角色音效音量」设置。
- 涉及：`app/Game.tsx`、`tests/rendered-html.test.mjs`、`Change_Log.md`；引用新音频 `Sound Materials/嘎jo扇.MP3`、`Sound Materials/咕咕嘎嘎失败.MP3`（用户提供）。
- 验证：ESLint 通过；`node --test tests/rendered-html.test.mjs` 2/2 通过；`vinext build` 生产构建通过。

### 00:16:00｜soyo 更名【长期爽食】

- soyo 显示名由「soyo」改为「长期爽食」；代码标识（`UnitKind`/存档字段等）不变，技能【RiNG红茶】与数值不变。
- 涉及：`Friend Units data/index.ts`、`tests/rendered-html.test.mjs`、`Change_Log.md`；未新增或移动素材。
- 验证：ESLint 通过；`node --test tests/rendered-html.test.mjs` 2/2 通过；`vinext build` 生产构建通过。

### 00:15:00｜凑企鹅技能更名【寒冰投掷】→【咕咕嘎嘎】

- 凑企鹅技能名由「寒冰投掷」改为「咕咕嘎嘎」（与登场音效同名）；机制不变。
- 涉及：`Friend Units data/index.ts`、`tests/rendered-html.test.mjs`、`Change_Log.md`；未新增或移动素材。
- 验证：ESLint 通过；`node --test tests/rendered-html.test.mjs` 2/2 通过；`vinext build` 生产构建通过。

### 00:14:00｜部署预览与已部署检视面板补全技能说明（所有角色）

- 问题：右侧信息卡只在 tower（电弧溅射/大雷暴）与 elf（双重治疗）显示升级特性，其余角色的技能无说明。
- 修复：在「部署预览（PRE-DEPLOY）」与「已部署检视（SELECTED）」两个面板中统一追加 `unit-skill-note` 技能区（UNIT SKILL + 技能名 + 描述），所有角色显示；tower/elf 的升级特性区块保留不变。
- 涉及：`app/Game.tsx`、`tests/rendered-html.test.mjs`、`Change_Log.md`；未新增或移动素材。
- 验证：ESLint 通过；`node --test tests/rendered-html.test.mjs` 2/2 通过；`vinext build` 生产构建通过。

### 00:11:00｜修复：卡片缩小后拖拽部署失效（改为按拖动方向区分）

- 问题：上一版以「指针拖出 dock 上边界」作为启动部署的唯一条件，卡片缩小后拖动起点仍在 dock 内，向上拖被滚动分支拦截，部署拖拽无法触发。
- 修复：改为按拖动方向判定——`|dx| > 1.5×|dy| 且 |dx| > 8px`（横向明显占优）= 底部列表滚动；否则（纵向/斜向，即拖向战场）= 立即启动部署拖拽，不再要求拖出 dock。滚动中转为纵向时自动结束滚动、无缝切到部署。
- 涉及：`app/Game.tsx`、`tests/rendered-html.test.mjs`、`Change_Log.md`；未新增或移动素材。
- 验证：ESLint 通过；`node --test tests/rendered-html.test.mjs` 2/2 通过；`vinext build` 生产构建通过。

### 00:07:00｜待部署区卡片重新设计：仅立绘+名字+DP，宽度压至 176px

- 卡片改为紧凑样式：内容只保留 立绘 + 名字 + DP（费用），去掉角色描述与独立 DP 大标签（`unit-cost`）；布局 `grid-template-columns: 60px 1fr`，卡片宽度由 `min(240px, 23cqw)/min-width 190px` 压至固定 **176px**（`min-width 0`），立绘 60×64、名字省略号截断、DP 以酸绿色小字显示在名字下方。
- 9 张卡片 + 间距约 1.66m，1920 画布宽度一屏放下，不再依赖左右拖动；原有滚动容器/拖拽逻辑保留作为窄屏兜底。
- 同步更新窄屏媒体查询中的卡片宽度（205px → 176px）。
- 涉及：`app/Game.tsx`、`app/globals.css`、`Change_Log.md`；未新增或移动素材。
- 验证：ESLint 通过；`node --test tests/rendered-html.test.mjs` 2/2 通过；`vinext build` 生产构建通过。

## 2026-08-24

### 23:54:00｜修复：滚动切到部署后松手被拦截（无法向上拖拽部署）

- 问题：按住卡片在 dock 内滚动时会写入 `dockDragRef`，继续向上拖出 dock 启动部署拖拽后该滚动状态未清除，松手时 `onPointerUp` 命中滚动清理分支直接 return，部署落位被吞（表现为"能左右拖但不能往上"）。
- 修复：启动部署拖拽（已拖出 dock）时先 `dockDragRef.current = null` 清除滚动状态，再进入部署流程；滚动→部署切换后松手正常执行落位。
- 涉及：`app/Game.tsx`、`Change_Log.md`；未新增或移动素材。
- 验证：ESLint 通过；`node --test tests/rendered-html.test.mjs` 2/2 通过；`vinext build` 生产构建通过。

### 23:51:00｜待部署区滚动与部署拖拽按拖出方向区分（修复卡片无法滚动）

- 修复：按住角色卡片时默认进入部署拖拽，导致底部无法横向滑动。现改为按指针位置区分——
  - 按住卡片/空白但指针**未拖出待部署区（仍在 dock 内）**：视为横向滚动，随指针左右平滑滚动；
  - 按住卡片**向上拖出 dock 上边界**：才启动部署拖拽（拖到战场）；
  - 原地点击：仍为选中角色。
- 实现：拖拽判定（`onPointerMove`）在启动部署前检查 `event.clientY >= dock.getBoundingClientRect().top`，在 dock 内则初始化 `dockDragRef` 滚动并返回；滚动结束后同步清理 `dragOriginRef` 防止残留。
- 涉及：`app/Game.tsx`、`tests/rendered-html.test.mjs`、`Change_Log.md`；未新增或移动素材。
- 验证：ESLint 通过；`node --test tests/rendered-html.test.mjs` 2/2 通过；`vinext build` 生产构建通过。

### 23:48:00｜全部角色部署上限设为 1（不允许重复部署）

- 参考野猫的「同屏最多 1 只」规则，扩展到所有角色：`isValidPlacement` 增加 `battle.units.some((unit) => unit.kind === kind)` 检查，确认部署、点击格子、拖拽落位三条部署入口统一拒绝同种角色的重复部署；待部署区卡片该角色已在场时灰蒙禁用（原 `(kind === "cat" && catOnField)` 特例改为通用 `kindOnField`）。
- 提示文案：「该角色已在场上，无法重复部署」。
- 野猫复活冷却机制保留不变（猫死亡后 `catRespawnTimer` 冷却结束可重新部署）；其他角色死亡后单位即离场，可直接重新部署。
- 涉及：`app/Game.tsx`、`tests/rendered-html.test.mjs`、`Change_Log.md`；未新增或移动素材。
- 验证：ESLint 通过；`node --test tests/rendered-html.test.mjs` 2/2 通过；`vinext build` 生产构建通过。

### 23:45:00｜待部署区卡片按 DP 升序排列 + 支持按住左右拖动滚动

- 待部署区卡片排序：按 `UNIT_DATA[kind].cost` 升序排列（费用最小的在最左）；当前顺序为 野猫(8) → soyo/牛牛/大肥鱼(10) → 精灵奶妈(16) → 奶舞(18) → 凑企鹅(20) → 磁暴线圈(22) → 一空输(25)。
- 底部待部署区横向拖动滚动（单位增多放不下时）：`.deploy-dock` 改为可横向滚动容器（`justify-content: safe center`：内容不满时居中、溢出时靠左可滚；`overflow-x: auto`、隐藏滚动条、`touch-action: none`、`cursor: grab`），卡片 `flex: 0 0 auto` 不压缩；按住 dock 空白/卡片间隙左右拖动平滑滚动（`dockScrollRef`/`dockDragRef` + window pointermove 内联处理），按住卡片本体仍是原有部署拖拽，互不冲突。
- 涉及：`app/Game.tsx`、`app/globals.css`、`tests/rendered-html.test.mjs`、`Change_Log.md`；未新增或移动素材。
- 验证：ESLint 通过；`node --test tests/rendered-html.test.mjs` 2/2 通过；`vinext build` 生产构建通过。

### 23:40:00｜阻挡触发距离 0.4 → 0.5 格

- `BLOCK_TRIGGER_DISTANCE` 由 0.4 调整为 0.5（一格长度的 50%）：敌我中心距离进入 0.5 格即触发阻挡，被挡敌人停在阻挡者格中心后方 0.5 处（恰好一格边界）；相关注释同步更新。
- 说明：这是全局阻挡手感调整；撤走阻挡者后敌人已越过阻挡者所在格（不满足 `progress <= pathIndex`），接怪仍须把阻挡单位放在敌人行进方向前方。
- 涉及：`app/Game.tsx`、`tests/rendered-html.test.mjs`、`Change_Log.md`；未新增或移动素材。
- 验证：ESLint 通过；`node --test tests/rendered-html.test.mjs` 2/2 通过；`vinext build` 生产构建通过。

### 23:35:00｜战斗左侧「任务」模块改为「详细信息」+ 企鹅立绘放大 30% + soyo 立绘缩小 10%

- 左侧任务简报改造：标题由「任务」改为「详细信息」，展开内容由「阻止敌人进入蓝色防线」改为「点击场上的我方单位，查看该角色的详细属性与技能。」（展开/收起与进入战斗自动收纳机制保留；点击我方单位查看详情的 unit-inspector 功能不受影响）。
- 凑企鹅立绘放大约 30%：`.penguin-sprite` 定位盒由 `left/right 10%`、`top -52%` 调整为 `left/right -2%`、`top -93%`（宽度约 +30%、高度约 +30%），`bottom 16%` 保持。
- soyo 立绘缩小约 10%（含攻击动作）：`.soyo-sprite` 追加 `--melee-art-scale: 0.9`，经 `.friendly-melee-sprite` 基类统一缩放；右向攻击帧动画的 `transform: scaleX(-1)` 改为 `scaleX(-1) scale(var(--melee-art-scale, 1))`，保证镜像时同样缩小 10%。
- 涉及：`app/Game.tsx`、`Art Materials/Friend Units/friend-units.css`、`tests/rendered-html.test.mjs`、`Change_Log.md`；未新增或移动素材。
- 验证：ESLint 通过；`node --test tests/rendered-html.test.mjs` 2/2 通过；`vinext build` 生产构建通过。

### 23:30:00｜大肥鱼立绘接入「方图大盒子」基准（放大至约 115px）

- 排查立绘偏小根因：新单位立绘均为 1254×1254 方图（内容占图 35%～47%），但默认套用的是为一空输 36px 窄条立绘调优的 korea 盒子（`left/right 8%`、`top -55%`），宽度被锁死在约 88px 而显小；牛牛/奶舞此前已手动放大至约 115px，大肥鱼遗漏。
- 修复：`.dafeiyu-sprite` 改为与奶舞一致的「方图大盒子」基准（`left/right -5%`、`top -93%`、`bottom 16%`），战斗中显示宽度约 115px；CSS 内注释标明该基准，后续新增方图立绘默认沿用。
- 涉及：`Art Materials/Friend Units/friend-units.css`、`tests/rendered-html.test.mjs`、`Change_Log.md`；未新增或移动素材。
- 验证：ESLint 通过；`node --test tests/rendered-html.test.mjs` 2/2 通过；`vinext build` 生产构建通过。

### 23:24:00｜新增友方单位【大肥鱼】与 DP 回复技能【我才没吃白饭】

- 新增海陆阻挡单位【大肥鱼】：费用 10 DP、HP 250/300/350、DEF 5/10/10、ATK 20/25/30、攻速 1.5 次/秒（interval ≈ 0.667）、阻挡 1、升级费用 40/80；可部署低地与海面（`character_dep_area: ["low", "sea"]`），仅对地（`character_atk_area: ["ground"]`），近战表现。
- 攻击范围：自身脚下 + 面前 1 格（`[[0,0],[-1,0]]`，按部署方向旋转）。
- 技能【我才没吃白饭】（手动开启，time 充能）：初始充能 5 秒（部署后首次，`DAFEIYU_SKILL.initialChargeInterval`），使用后每 20 秒回满；开启瞬间回复 20 DP（`dp: Math.min(MAX_DP, current.dp + DAFEIYU_SKILL.dpGain)`），并持续 10 秒获得防御力 +10（`unitEffectiveDef` 增加大肥鱼技能加成）。
- 素材：四方向立绘 `Art Materials/Friend Units/dafeiyu/`（ds_f/b/l/r.png，用户提供）；技能图标暂复用 `Art Materials/skills/diangun.png` 占位（用户后续提供正式图标后替换）。
- 涉及：`Friend Units data/types.ts`、`Friend Units data/dafeiyu.ts`（新增）、`Friend Units data/index.ts`、`app/Game.tsx`、`Art Materials/Friend Units/friend-units.css`、`tests/rendered-html.test.mjs`、`Change_Log.md`；未新增音效。
- 备注：`数值表/敌我数值表.xlsx` 暂未同步大肥鱼行，待后续手动补充。
- 验证：ESLint 通过；`node --test tests/rendered-html.test.mjs` 2/2 通过；`vinext build` 生产构建通过。

### 22:14:00｜奶舞技能充能缩短为 4 次 + 新增被动「对空伤害 +30%」

- 奶舞【嘎JO扇】充能次数由 5 次普通攻击缩短为 4 次（`NAIWU_SKILL.attacksPerCharge` 与 `UNIT_DATA.naiwu.skill.attacksPerCharge` 同步改为 4；特性/技能描述文案「5 次」改为「4 次」）。
- 新增被动：奶舞对空中目标造成的伤害 +30%（`NAIWU_AIR_DAMAGE_MULTIPLIER = 1.3`）。虾单体命中按投掷物 `targetArea`、扇子 AOE 按敌人 `character_area` 判断是否空中，空中则伤害 ×1.3；特性文案补充「对空中目标造成的伤害 +30%」。
- 涉及：`Friend Units data/naiwu.ts`、`Friend Units data/index.ts`、`app/Game.tsx`、`tests/rendered-html.test.mjs`、`Change_Log.md`；未新增或移动素材。
- 验证：ESLint 通过；`node --test tests/rendered-html.test.mjs` 2/2 通过；`vinext build` 生产构建通过。

### 22:12:00｜低地地块素材替换为 earth_low_2.png

- 低地地块贴图由 `Art Materials/environment/tile-low-concrete.png` 替换为 `Art Materials/environment/earth_low_2.png`（用户提供）；`Game.tsx` 中 `lowTileArtUrl` 的 import 路径同步更新，`--art-environment-low` CSS 变量引用不变。
- 同步更新 `Art Materials/README.md` 素材清单描述。
- 涉及：`app/Game.tsx`、`tests/rendered-html.test.mjs`、`Art Materials/README.md`、`Change_Log.md`；旧素材 `tile-low-concrete.png` 保留未删除。
- 验证：ESLint 通过；`node --test tests/rendered-html.test.mjs` 2/2 通过；`vinext build` 生产构建通过。

### 22:08:00｜奶舞立绘整体放大约 30%

- 奶舞立绘偏小：`.naiwu-sprite` 定位盒由 `left/right 8%`、`top -52%` 调整为 `left/right -5%`、`top -93%`（宽度约 +31%、高度约 +30%），底部 `bottom 16%` 保持脚踩格底；不改变 `transform`，与投掷动画无冲突。
- 涉及：`Art Materials/Friend Units/friend-units.css`、`tests/rendered-html.test.mjs`、`Change_Log.md`；未新增或移动素材。
- 验证：ESLint 通过；`node --test tests/rendered-html.test.mjs` 2/2 通过；`vinext build` 生产构建通过。

### 22:07:00｜奶舞技能更名【嘎JO扇】并启用正式图标

- 奶舞技能名由占位「扇舞」改为【嘎JO扇】；技能图标由临时复用 `Art Materials/effects/shanzi.png` 改为正式图标 `Art Materials/skills/kachousen.png`（用户提供）。
- 扇子投掷物贴图仍使用 `Art Materials/effects/shanzi.png`，不受影响。
- 涉及：`Friend Units data/index.ts`、`tests/rendered-html.test.mjs`、`Change_Log.md`；未新增或移动素材（kachousen.png 为用户已放入）。
- 验证：ESLint 通过；`node --test tests/rendered-html.test.mjs` 2/2 通过；`vinext build` 生产构建通过。

### 22:04:00｜新增友方单位【奶舞】与虾/扇子投掷物机制

- 新增高台范围攻击单位【奶舞】：费用 18 DP、HP 300/350/400、DEF 5/10/10、ATK 40/45/50、攻速 1.0（interval 1.0）、阻挡 0、只能站高地（`character_dep_area: ["high"]`）；远程单位默认优先对空（`character_atk_area: ["air", "ground"]`）。
- 攻击范围：面前的九宫格（-x 方向延伸 3 列 × 上下各 1 行，共 9 格）+ 自身脚下 1 格，共 10 格；普通攻击投掷虾（`Art Materials/effects/spicy_shrimp.png`），命中单体造成 ATK 伤害。
- 技能【扇舞】：普通攻击每命中 5 次充能，自动开启（empower 模式，同企鹅雪球）；下一次攻击改掷扇子（`Art Materials/effects/shanzi.png`），对落点 1.5×1.5 格方形范围（半边长 0.75 格）内所有可攻击敌人（对空对地）造成 250% ATK 的 AOE 伤害。
- 机制：新增 `NaiwuProjectile` 投掷物类型（`empowered` 区分虾/扇子）与 `naiwuProjectiles` 状态、飞行/命中结算、渲染（虾/扇子两套贴图，`data-empowered` 切换）、效果 key 注册；奶舞接入方向性网格范围、远程弹道表现与 empower 技能条（5 攻充能 10 段 HUD），技能面板按钮同企鹅显示「自动释放」。
- 素材：四方向立绘 `Art Materials/Friend Units/naiwu/`（naiwu_front/back/left/right.png，用户提供）；虾投掷物 `spicy_shrimp.png`、扇子投掷物 `shanzi.png`、技能图标暂复用 `shanzi.png`（用户后续可换 skills/ 下专门图标）。
- 涉及：`Friend Units data/types.ts`、`Friend Units data/naiwu.ts`（新增）、`Friend Units data/index.ts`、`app/Game.tsx`、`Art Materials/Friend Units/friend-units.css`、`Art Materials/effects/effects.css`、`tests/rendered-html.test.mjs`、`Change_Log.md`；未新增音效。
- 备注：`数值表/敌我数值表.xlsx` 暂未同步奶舞行，待后续手动补充。
- 验证：ESLint 通过；`node --test tests/rendered-html.test.mjs` 2/2 通过；`vinext build` 生产构建通过。

### 01:48:00｜牛牛立绘放大 30%（宽高同比例）

- 勇敢牛牛立绘偏小：`.cow-sprite` 追加 `--melee-art-scale: 1.3`，经 `.friendly-melee-sprite` 的 `scale(var(--melee-art-scale, 1))` 统一放大，宽高同比 +30%；底部锚点（`transform-origin: 50% 88%`）保持脚踩格底，攻击/技能动画均沿用同一缩放变量，不会与撞击帧冲突。
- 涉及：`Art Materials/Friend Units/friend-units.css`、`tests/rendered-html.test.mjs`、`Change_Log.md`；未新增或移动素材。
- 验证：ESLint 通过；`node --test tests/rendered-html.test.mjs` 2/2 通过；`vinext build` 生产构建通过。

### 01:43:00｜新增友方单位【勇敢牛牛】与稳重度/击退机制

- 新增低地阻挡单位【勇敢牛牛】：费用 10 DP、HP/ATK/DEF/阻挡/攻速/升级费用数值暂时字面量照抄 soyo（未使用 spread/import 关联，后续再独立调整）；攻击范围为「自身格 + 面前一行 3 格（左中右）」共 4 格，仅对地，近战表现。
- 技能【勇敢牛牛tm是个啥啊？】：25 秒充能（部署后需先充能 25 秒，初始 0 层）、手动开启，持续 10 秒；开启期间自身防御力 +10（`unitEffectiveDef` 增加牛牛技能加成），且每次攻击对稳重度低于 3 的敌人沿来路击退 1 格（`target.progress -= 1`，向下夹紧到 0）。
- 新增敌军稳重度字段 `stability`：viola=4、说的道理-石=3、其余敌人（牛来/叮咚鸡/说的道理/大狗/揽佬）=2；击退仅作用于技能开启期间且稳重度 < 3 的目标。
- 声波击退特效：CSS 临时占位（`.cow-sound-wave` 扩散圆环，`@keyframes cow-sound-wave`），技能开启期间攻击时触发，后续替换正式素材。
- 素材：四方向立绘复用 `Art Materials/Friend Units/lajie/`（lajie_front/back/left/right.png）；技能图标 `Art Materials/skills/brave_cow.png`（用户已放入）。
- 涉及：`Friend Units data/types.ts`、`Friend Units data/cow.ts`（新增）、`Friend Units data/index.ts`、`Enemy data/types.ts`、`Enemy data/{cowcome,dingdong,shuodedaoli,shuodedaoli-stone,viola,dagou,lanlao}.ts`、`app/Game.tsx`、`Art Materials/Friend Units/friend-units.css`、`tests/rendered-html.test.mjs`、`Change_Log.md`；未新增音效。
- 备注：`数值表/敌我数值表.xlsx` 暂未同步牛牛行与稳重度列，待后续手动补充。
- 验证：ESLint 通过；`node --test tests/rendered-html.test.mjs` 2/2 通过；`vinext build` 生产构建通过。

### 00:52:00｜存档系统补充角色养成字段（EX_lv / skill_lv / Awakening_lv）

- 存档中角色养成字段具体化（扁平命名）：`rolesProgress` 类型为 `Partial<Record<RoleGrowthKey, number>>`，key 为「角色名_字段名」，每角色各存 `EX_lv`（角色局外等级）、`skill_lv`（技能等级）、`Awakening_lv`（觉醒等级，0 = 未觉醒），如 `soyo_EX_lv`、`soyo_Awakening_lv`；`RoleGrowthField = "EX_lv" | "skill_lv" | "Awakening_lv"`，`RoleGrowthKey = \`${UnitKind}_${RoleGrowthField}\``。
- 觉醒系统为后续开发预留（任务完成后获得加强版角色）。
- 涉及：`app/Game.tsx`、`tests/rendered-html.test.mjs`、`Change_Log.md`；未新增或移动素材。
- 验证：ESLint 通过；`node --test tests/rendered-html.test.mjs` 2/2 通过；`vinext build` 生产构建通过。

### 00:46:00｜存档系统：5 槽位、行动中心/首页双入口、二级页高斯模糊

- 存档框架落地（战斗中不存档，存档保存关卡进度 + 角色养成数值）：
  1. 数据层：`SaveSlotData`（version/savedAt/levelCode/rolesProgress）+ 5 个槽位 localStorage 读写（`abstract-tower-defence-save-0..4`）。
  2. 行动中心右上角原「CHAPTER 01 · 灰港」文本替换为「存档」按钮，点击弹出存档二级页（5 行槽位，下方行动中心高斯模糊）：空槽直接保存、已占用槽位弹确认覆盖。
  3. 首页「新游戏」下方新增「继续游戏」按钮（按钮序号顺延），进入读取页：点有存档的槽位弹确认「读取继续」，读取后进入该关卡战斗（按 levelCode 定位关卡；关卡不存在则提示并回选关页）。
  4. `SaveScreen` 组件：save/load 双模式、ESC 关闭、时间戳格式化展示、确认对话框。
- 涉及：`app/Game.tsx`、`app/globals.css`、`tests/rendered-html.test.mjs`、`Change_Log.md`；未新增或移动素材。
- 验证：ESLint 通过；`node --test tests/rendered-html.test.mjs` 2/2 通过；`vinext build` 生产构建通过。

## 2026-08-23

### 15:45:00｜野猫预部署技能范围预览 + DP 8 + 复活 10s

- 野猫预部署与选中时显示技能范围（3×3 九宫格）：新增 `catRangeAnchor`（同 elf 治疗范围的锚点机制），渲染 `CAT_MACHA_RANGE` 9 格预览；复用统一 `.skill-range-preview-cell` 绿色样式，无需新增 CSS。
- 数值调整：神秘野猫部署费用 10 → 8 DP；复活冷却 15s → 10s（`CAT_RESPAWN_DURATION`）。
- 数值表：`数值表/敌我数值表.xlsx` 野猫行部署费用改为 8，技能列复活冷却文案同步改为 10 秒。
- 涉及：`app/Game.tsx`、`Friend Units data/index.ts`、`tests/rendered-html.test.mjs`、`数值表/敌我数值表.xlsx`、`Change_Log.md`；未新增或移动素材。
- 验证：ESLint 通过；`node --test tests/rendered-html.test.mjs` 2/2 通过；`vinext build` 生产构建通过。

### 15:35:00｜企鹅登场音效 + 立绘渲染统一重构 + 野猫立绘放大

- 企鹅登场音效：新增 `penguinSpawnCue`（Battle 字段），部署凑企鹅时触发 `Sound Materials/咕咕嘎嘎.MP3`（用户已放入），复用 `useBattleEventAudio` 机制（含音量同步/暂停清理）。
- 立绘渲染统一重构（根治"预部署无立绘"类 bug）：新增单一来源函数 `friendlySpriteNode(kind, direction)`，战斗内渲染、预部署预览、死亡特效三处共用同一套 sprite class；删除 `globals.css` 中整串 `.pending-* i.pending-tachie` 平行定位规则（tower/soyo/korea_army/elf/penguin/cat）。以后新增单位只需在 `friendlySpriteNode` 加分支 + 写一个 sprite class，不再两处手动同步。
- 野猫立绘放大（方案 A，不改素材）：实测 cat 素材内容宽度占比仅 35%（左右大量透明边）；`.cat-sprite` 定位盒由 `left/right 12%` 放大为 `-6%`（盒宽 112%）、`top/bottom -48%/18%` 放大为 `-62%/30%`，补偿透明边导致的视觉偏小。
- 涉及：`app/Game.tsx`、`app/globals.css`、`Art Materials/Friend Units/friend-units.css`、`tests/rendered-html.test.mjs`、`Change_Log.md`；新增引用音效 `Sound Materials/咕咕嘎嘎.MP3`（用户提供）。
- 验证：ESLint 通过；`node --test tests/rendered-html.test.mjs` 2/2 通过；`vinext build` 生产构建通过。

### 15:18:00｜新增友方单位【神秘野猫】与复活机制

- 新增快速复活增益单位【神秘野猫】：费用 10 DP、HP 100/100/100、DEF 20、阻挡 0、不攻击；最大部署量 1（同时只能 1 只在场）；死亡后待部署区卡片进入 15 秒复活冷却，冷却结束可重新部署。
- 机制：登场 3 秒后自动献身——向以自身为中心的 3×3 九宫格内所有友方各投掷一个抹茶巴菲投掷物，命中后施加「抹茶巴菲」buff（下 3 次攻击攻击力 +100%）；投掷物全部命中后野猫才死亡。被敌人提前打死则不触发 buff（不自然释放）。
- 技能条：登场后每秒 +1/3（`autoDeathTimer` 3→0 倒计时，HUD 按 `1 - timer/3` 显示进度）；技能按钮同奶妈/企鹅禁用显示"自动释放"。
- 复活灰蒙版：野猫死亡后 `catRespawnTimer = 15`，待部署区野猫卡显示 `unit-card-respawn-veil`，灰蒙版从卡片顶部露出亮区、向下推进（`clip-path: inset(顶部裁切)`），满时全亮可重新部署；重新部署每次仍扣 10 DP。
- 统一状态效果扩展：`StatusEffectId` 加 `macha`，`StatusEffect` 加 `charges`（次数型）；`tickStatusEffects` 区分计时型/次数型；新增 `statusEffectCharges`/`consumeMachaCharge`；攻击结算读 macha 剩余次数，>0 时伤害 ×2 并每攻消耗 1 次（即时/投射/溅射均生效）。
- 素材：四视图立绘 `Art Materials/Friend Units/cat/`（cat_front/back/left/right.png）、技能图标 `Art Materials/skills/macha_parfait.png`、投掷物 `Art Materials/effects/macha_parfait_throw.png`；登场音效 `Sound Materials/抹茶巴菲.MP3`（用户待放入，代码已按约定文件名引用，`catSpawnCue` 触发）。
- 数值表：`数值表/敌我数值表.xlsx` 我方 Sheet 新增神秘野猫行。
- 涉及：`Friend Units data/types.ts`、`Friend Units data/cat.ts`（新增）、`Friend Units data/index.ts`、`app/Game.tsx`、`Art Materials/Friend Units/friend-units.css`、`Art Materials/effects/effects.css`、`tests/rendered-html.test.mjs`、`数值表/敌我数值表.xlsx`、`Change_Log.md`。
- 验证：ESLint 通过；`node --test tests/rendered-html.test.mjs` 2/2 通过；`vinext build` 生产构建通过。

### 04:11:00｜难度数值调整：一般 100% / 突袭 150% / 绝境 180%

- 调整 `DIFFICULTY_MULTIPLIER`：一般作战 0.8→1（100%）、突袭作战 1→1.5（150%）、绝境作战 1.3→1.8（180%），HP 与攻击倍率同步。
- 难度确认框描述由倍率动态生成，自动显示为 100%/150%/180%，无需额外改动；部署上限修正（一般 +1、突袭 0、绝境 -1）不变。
- 涉及：`app/Game.tsx`、`tests/rendered-html.test.mjs`（倍率断言同步）、`Change_Log.md`；未新增或移动素材。
- 验证：ESLint 通过；`node --test tests/rendered-html.test.mjs` 2/2 通过；`vinext build` 生产构建通过。

### 03:56:00｜统一状态效果（buff/debuff）架构 + 寒冰地块改 debuff 模式

- 用户要求：寒冰地块减速由"每帧判定是否踩地块"改为 debuff 模式（地块给人上 buff，buff 减速人），并建立统一的敌我 buff 架构方便后续扩展（如奶妈坚毅 DEF+5）。
- 改动（`app/Game.tsx`）：
  1. 新增通用 `StatusEffect` 类型（`id: "slow" | "tenacity"`、`timer`、`strength`）与 `StatusEffectId`；`Enemy`/`Unit` 均改用 `statusEffects: StatusEffect[]` 承载，替换原有 `Enemy.slowTimer/slowStrength` 与 `Unit.defBuffTimer`。
  2. 新增 `applyStatusEffect`（施加减速取更强：strength 越小越强，20% 不会覆盖 50%）、`statusEffectStrength`（查询强度）、`tickStatusEffects`（计时递减）。
  3. 寒冰地块改为 debuff 模式：移动前给踩在冰地块上的敌人刷新一个短时（0.25s）50% 减速 buff，离开地块后自然过期，不再每帧硬判位置减速。
  4. 敌人移动减速统一读 `statusEffectStrength(enemy.statusEffects, "slow", 1)`；普通攻击 20% 减速、强化对空 50% 减速均走 `applyStatusEffect`。
  5. 奶妈坚毅改为 `applyStatusEffect(target, {id:"tenacity", timer, strength: TENACITY_DEF_BONUS})`，`unitEffectiveDef` 读 `statusEffects` 中的 tenacity。
- 涉及：`app/Game.tsx`、`tests/rendered-html.test.mjs`（断言同步）、`Change_Log.md`；未新增或移动素材。
- 验证：ESLint 通过；`node --test tests/rendered-html.test.mjs` 2/2 通过；`vinext build` 生产构建通过。

### 03:49:00｜凑企鹅普通攻击附加 20% 减速（支持多强度减速）

- 用户要求：凑企鹅普通攻击命中目标造成 20% 减速，持续 1 秒（强化攻击地面为寒冰地块 50% 减速、空中为 50% 减速 1s，均不受影响）。
- 改动：
  1. `Enemy` 新增 `slowStrength` 字段（1=无减速、0.8=减速20%、0.5=减速50%）；此前 `slowTimer` 为布尔式（>0 即乘 0.5），现改为按强度缩放。
  2. 新增 `applyEnemySlow(enemy, strength, duration)`：仅当新减速更强（strength 更小）或当前无减速时覆盖，避免 20% 覆盖掉已有的 50%。
  3. 移动减速判定取更强一方：寒冰地块固定 50%，slowTimer 状态按 `slowStrength`。
  4. 凑企鹅普通攻击命中（`empowered=false`）施加 `PENGUIN_NORMAL_SLOW`（0.8 强度 / 1 秒）；新增常量 `PENGUIN_NORMAL_SLOW = { multiplier: 0.8, duration: 1 }`。
- 文案：企鹅 trait 与技能 description、数值表技能列补充"普通攻击命中减速 20% 持续 1 秒"。
- 涉及：`app/Game.tsx`、`Friend Units data/penguin.ts`、`Friend Units data/index.ts`、`tests/rendered-html.test.mjs`、`数值表/敌我数值表.xlsx`、`Change_Log.md`；未新增或移动素材。
- 验证：ESLint 通过；`node --test tests/rendered-html.test.mjs` 2/2 通过；`vinext build` 生产构建通过。

### 03:37:00｜凑企鹅寒冰地块改为十字 5 格 + ice_block_effect 贴图

- 用户要求：寒冰地块由 2×2 一片改为「爆炸落点 + 上下左右」共 5 个独立格子；特效改用 `Art Materials/effects/ice_block_effect.png`，半透明 70% 不透明度。
- 改动（`app/Game.tsx`、`Friend Units data/penguin.ts`）：
  1. `IceTile` 由 `{x,y,size}` 改为 `cells`（十字形 5 格坐标数组）；新增 `PENGUIN_ICE_CELLS` 常量（[0,0]/[1,0]/[-1,0]/[0,1]/[0,-1]），移除 `iceTileSize`。
  2. 落地时按落点展开 5 格并裁剪出界；减速判定改为 `cells` 精确包含判断；渲染改为每个格子独立画一个 `ice-tile-effect`。
  3. 特效素材注册为 `--art-effect-ice-block`；`.ice-tile-effect` 改为单格、`opacity: 0.7`、`background-size: 107% 107%` 放大裁掉素材四周约 3% 的透明边（素材实测内容约占 94%，边缘 28~41px 透明）。
- 文案：企鹅 trait 与技能 description、数值表技能列由「2×2 寒冰地块」改为「落点及上下左右共 5 格寒冰地块」。
- 涉及：`app/Game.tsx`、`Friend Units data/penguin.ts`、`Friend Units data/index.ts`、`Art Materials/effects/effects.css`、`tests/rendered-html.test.mjs`、`数值表/敌我数值表.xlsx`、`Change_Log.md`；素材 `ice_block_effect.png` 由用户放入 effects 目录。
- 验证：ESLint 通过；`node --test tests/rendered-html.test.mjs` 2/2 通过；`vinext build` 生产构建通过。

### 03:14:00｜修复凑企鹅预部署立绘缺失 + 雪球爆炸帧加速

- 修复：凑企鹅预部署拖到格子上无立绘——`.pending-tachie` 按单位 kind 各设定位，缺 `.pending-penguin`，导致企鹅预部署立绘落入默认尺寸异常；补充 `.pending-penguin i.pending-tachie`（left 10%/right 10%/top -52%/bottom 16%，与战斗内 `.penguin-sprite` 一致）。
- 调整：雪球命中爆炸特效每帧停留由 0.25s 改为 0.15s（3 帧共 0.45s），`SNOWBALL_BOOM_FRAME_DURATION` 0.25→0.15。
- 涉及：`app/globals.css`、`app/Game.tsx`、`Change_Log.md`；未新增或移动素材。
- 验证：ESLint 通过；`node --test tests/rendered-html.test.mjs` 2/2 通过；`vinext build` 生产构建通过。

### 03:08:00｜凑企鹅改用雪球投射物与爆炸特效、更新技能图标

- 技能图标：凑企鹅【寒冰投掷】由 healing_defence.png 顶替改为正式图标 `iceball_throw.png`。
- 攻击表现：凑企鹅普通攻击与强化攻击**均投掷雪球**（`snowball.png` 贴图），命中敌人时炸开——新增 `SnowballBoom` 特效，逐帧播放 `snowball_boom1/2/3` 三张贴图，每帧 0.25s（共 0.75s）；不再走即时伤害结算与 attack-trace 弹道。
- 强化攻击（empowered）在爆炸基础上保留原效果：命中地面额外生成 2×2 寒冰地块（2.5s 减速 50%），命中空中改为 200% ATK 对空 AOE（半径 1 格）+ 减速 50% 持续 1s；普通攻击仅单体 100% ATK + 爆炸。2×2 寒冰地块的 CSS 外观暂保留，待后续优化。
- 美术：新增素材由用户放入 `Art Materials/effects/`（snowball.png、snowball_boom1/2/3.png）与 `Art Materials/skills/`（iceball_throw.png）；`effects.css` 新增 `.snowball-boom` 三帧贴图切换、`.ice-projectile` 改为雪球贴图。
- 涉及：`Friend Units data/index.ts`（图标/文案"冰块"→"雪球"）、`app/Game.tsx`（SnowballBoom 类型/状态/渲染、雪球投射物 empower 化、shot 弹道排除 penguin）、`Art Materials/effects/effects.css`、`tests/rendered-html.test.mjs`、`Change_Log.md`。
- 验证：ESLint 通过；`node --test tests/rendered-html.test.mjs` 2/2 通过；`vinext build` 生产构建通过。

### 02:58:00｜凑企鹅改为优先对空 + 新增远程单位默认对空规则

- 用户指出凑企鹅此前为优先对地（`character_atk_area: ["ground"]`），与"远程单位默认优先对空"的期望不符。
- 改动：凑企鹅 `character_atk_area` 由 `["ground"]` 改为 `["air", "ground"]`（数组从左到右表示选敌优先级，同磁暴线圈）。
- 规则：`AGENTS.md` 新增「单位数值」章节——远程单位（`atk_type: "ranged"`）的 `character_atk_area` 默认优先对空（`["air", "ground"]`），除非用户明确要求优先对地。
- 涉及：`Friend Units data/index.ts`、`AGENTS.md`、`tests/rendered-html.test.mjs`（断言同步）、`Change_Log.md`；未新增或移动素材。
- 验证：ESLint 通过；`node --test tests/rendered-html.test.mjs` 2/2 通过；`vinext build` 生产构建通过。

### 02:45:00｜凑企鹅技能条修正：每下涨 1/3、3 下满格

- 用户指出凑企鹅 3 次普攻触发强化，技能条应每下涨 1/3（3 下满格），而非当前 30% 满格。
- 根因：技能条满格为 10 段（`segmentsPerCharge = 10`），渲染公式 `skillAttackProgress × (hudSegments / attacksPerCharge)`；凑企鹅误填 `hudSegments: 3`，导致满格只到 3 段（30%）。
- 修复：凑企鹅 `hudSegments` 由 3 改为 10（语义为满格段数，非攻击次数），渲染变为 `progress × (10/3)`，第 1 下约 3.33 段（1/3）、第 2 下 6.67 段（2/3）、第 3 下 10 段（满格）。
- 涉及：`Friend Units data/index.ts`、`Change_Log.md`；未新增或移动素材。
- 验证：ESLint 通过；`node --test tests/rendered-html.test.mjs` 2/2 通过；`vinext build` 生产构建通过。

### 02:40:00｜新增友方角色【凑企鹅】与可进入地块机制

- 新增海陆范围攻击单位【凑企鹅】：HP 250/300/350、DEF 5/5/10、ATK 25/35/45、攻速固定 1.2 次/秒（interval 0.833）、阻挡 1、部署费用 20、升级费统一 40/80；远程攻击，攻击范围为面前 3×3 九宫格（含脚下）。
- 可进入地块机制：`CharacterDeployArea` 由 `"high" | "low"` 扩展为 `"high" | "low" | "sea"`；`isValidPlacement` 移除"海面一律禁止部署"的硬编码，改为按格子地形分类（海面>高台>低地）+ 各单位 `character_dep_area` 判定。凑企鹅 `character_dep_area: ["high","low","sea"]` 可部署于高台/低地/海面；其余单位行为不变。
- 技能【寒冰投掷】（被动强化，图标暂用 healing_defence.png 顶替）：普通攻击每命中 3 次，下一次攻击投掷冰块（`chargeMode: "empower"`）；命中地面目标造成 100% ATK 并在落点留下 2×2 寒冰地块（持续 2.5 秒，敌人经过减速 50%）；命中空中目标不产生地块，改为 200% ATK 对空 AOE（半径 1 格）并使命中空中单位减速 50% 持续 1 秒。新增 `IceTile`/`IceProjectile` 状态、敌人 `slowTimer` 减速字段、移动减速判定。
- 美术：立绘四视图存放 `Art Materials/Friend Units/penguin/`（penguin_front/back/left/right.png）；寒冰地块与冰块投射物为 CSS 绘制（`friend-units.css`、`effects.css`），未新增贴图素材。
- 数值表：`数值表/敌我数值表.xlsx` 我方 Sheet 新增凑企鹅行。
- 涉及：`Friend Units data/types.ts`、`Friend Units data/penguin.ts`（新增）、`Friend Units data/index.ts`、`app/Game.tsx`、`Art Materials/Friend Units/friend-units.css`、`Art Materials/effects/effects.css`、`tests/rendered-html.test.mjs`、`数值表/敌我数值表.xlsx`、`Change_Log.md`。
- 验证：ESLint 通过；`node --test tests/rendered-html.test.mjs` 2/2 通过；`vinext build` 生产构建通过。

### 01:34:00｜燃烧瓶火焰改为每团独立存储与结算（同格可叠加）

- 用户反馈：两个 viola 同出时，两个燃烧瓶烧同一格应按叠加伤害计算，不能按格子合并存储。
- 改动（`app/Game.tsx`）：
  1. `BurningTile` 增加独立 `id` 字段，每团火焰一个对象。
  2. 燃烧瓶落地着火时不再 `find` 同格已有火焰刷新剩余时间，而是直接 `push` 新火焰（每团独立 `remaining`/`damageClock`）；同一格允许多团火焰并存。
  3. 结算循环本就逐团独立结算（每团每秒按 40 伤害 × damageClock 累积），同格两团即 80/秒、三团 120/秒；落地冲击（50 点）本就每次独立结算，不受影响。
  4. 特效渲染 key 由 `fire.x, fire.y` 改为 `fire.id`，避免同格多团火焰 key 冲突。
- 用户同时在地图编辑器完成图3 route3 续画并导出新配置：route3 延长至 19 格、route5 调整、波次扩为 4 波（第4波含双 viola 同出）；`tests/rendered-html.test.mjs` 同步更新 map03 断言（redGates/blueGates 新格式、route3 至 [9,5]、双 viola 断言）。
- 涉及：`app/Game.tsx`、`tests/rendered-html.test.mjs`、`Change_Log.md`；未新增或移动游戏素材。
- 验证：ESLint 通过；`node --test tests/rendered-html.test.mjs` 2/2 通过；`vinext build` 生产构建通过。

### 01:23:00｜地图编辑器修复：左侧路线筛选点击后无法继续绘制

- 用户反馈（图3）：点击左侧「路线筛选」里的 route3 后，准备继续绘制已画一半的路线时无法落笔。
- 根因：左侧筛选按钮点击只设置 `selectedRoute`（过滤显示），既不把该路线设为当前编辑路线（`activeRoute`），也不切换到「路线绘制」工具；此时点击格子仍走地形笔刷，路线无变化，用户误以为无法继续画。
- 修复：点击左侧某条路线筛选按钮时，同步查找该路线索引并设置 `state.activeRoute`、`setTool("route")` 进入绘制模式，可直接从路径末点继续追加/点击末点撤销；点击「全部路线」时若正处于绘制模式则退回低地笔刷，恢复显示全部路线。
- 涉及：`便利小工具/地图编辑器.html`（`renderRouteFilter`）；不参与 app 构建、未新增或移动游戏素材。
- 验证：内联脚本 UTF-8 提取后 `node --check` 语法通过；交互由用户在浏览器中验收。

## 2026-08-22

### 13:47:00｜版本升级 1.3 → 1.4 并打包 Windows portable

- package.json 版本号 1.3.0 → 1.4.0；electron-builder 的 productName / artifactName 同步更新为「抽象塔防demo v1.4」；`desktop/electron-main.cjs` 的 `APP_TITLE` 统一为 v1.4。
- 执行 `npm run pack:win` 打包 Windows x64 portable（产物在 `release/抽象塔防demo v1.4.exe`，159.7 MB）；上一版 v1.3.exe 保留未删。
- 涉及：`package.json`、`desktop/electron-main.cjs`、`Change_Log.md`；未新增或移动游戏素材。
- 验证：vite desktop 构建通过，electron-builder 打包完成（exit 0），产物生成成功。

### 01:21:00｜删除废弃的"图级成长"机制

- 用户确认图级成长是废弃机制，直接删除，不再保留属性：
  - `Enemy data/types.ts`：`EnemyStats` 移除 `hpPerMapLevel`、`speedPerMapLevel` 两个字段。
  - 七个敌人数据文件（cowcome/dingdong/dagou/shuodedaoli/shuodedaoli-stone/viola/lanlao）删除对应字段行；敌人 HP/移速仅由 `baseHp`/`baseSpeed` + 难度倍率（一般 0.8/突袭 1/绝境 1.3）决定。
  - `tests/rendered-html.test.mjs`：删除 4 条 `hpPerMapLevel`/`speedPerMapLevel` 断言（dagou、lanlao、viola、dingdong）。
  - `数值表/敌我数值表.xlsx`：敌方 Sheet 删除「HP/图级」「移速/图级」两列（14 列→12 列），列宽重排；我方 Sheet 无图级列，不变。
- 涉及：`Enemy data/*.ts`（7 个数据文件 + types.ts）、`tests/rendered-html.test.mjs`、`数值表/敌我数值表.xlsx`、`Change_Log.md`；未新增或移动游戏素材。
- 验证：全仓搜索 `hpPerMapLevel|speedPerMapLevel` 无代码残留；ESLint 与 `node --test` 见下。

### 01:18:00｜数值表 Excel 修正：攻速表头、数字类型、移速口径澄清

- 用户反馈三点并逐一处理：
  1. **攻速表头**：原「攻速(秒/次)」自相矛盾（攻速应为次/秒）。代码字段实为 `attackInterval`/`interval`（攻击间隔，单位秒/次），游戏 UI 中「攻速」显示为 `1/interval`。现改为「攻击间隔(s/次)」（敌方 1 列）与「攻击间隔1/2/3(s/次)」（我方 3 列），数值保持代码原值（如牛来 0.92s/次、磁暴 0.72s/次）。
  2. **文本格式**：原生成脚本把所有单元格写成字符串；现纯数字单元格转为数字类型（int/float），文本列（名称/类型/技能/备注及"0(不攻击)""0(不可阻挡)"等混合文本）保持文本，Excel 中可排序/求和。
  3. **说的道理移速 0**：核对代码 `shuodedaoli.ts`——基础移速 0.7（非 0），`speedPerMapLevel: 0` 表示不随图级成长（重型扭行单位设计），与牛来 0.04、大狗 0.039 等不同；表格无误，未改动数值。
- 涉及：更新 `数值表/敌我数值表.xlsx`、`Change_Log.md`；未新增或移动游戏素材，不参与 app 构建。
- 验证：openpyxl 读回核对表头、类型与内容；冻结首行/列宽/边框/表头样式保留。

### 01:12:00｜敌我数值表由 CSV 改为 Excel（双 Sheet）

- 应用户要求放弃 CSV（无格式），改用 Excel：删除 `数值表/敌方数值表.csv`、`数值表/我方数值表.csv`，生成 `数值表/敌我数值表.xlsx`。
- xlsx 内含两个 Sheet：「敌方」（牛来/叮咚鸡/大狗/说的道理/说的道理-石/Viola/揽佬，14 列）与「我方」（磁暴线圈/soyo/一空输/精灵奶妈，20 列），内容与原 CSV 完全一致（含最新数值：磁暴 22 费、一空输 25 费独立数值、奶妈 ATK 36/46/60、升级费 Lv2=40/Lv3=80）。
- 格式：表头加粗白字蓝底、全表细边框、列宽按内容自适应、冻结首行、末列技能/备注自动换行。
- 涉及：新增 `数值表/敌我数值表.xlsx`，删除 `数值表/敌方数值表.csv`、`数值表/我方数值表.csv`，更新 `Change_Log.md`；未新增或移动游戏素材，不参与 app 构建。
- 验证：用 openpyxl 读回核对两个 Sheet 的行列与单元格内容与 CSV 一致。

## 2026-08-21

### 09:15:00｜生成敌我数值表 CSV

- 在 `数值表/` 下生成两个 CSV（UTF-8 带 BOM，Excel 直接打开不乱码）：`敌方.csv`（牛来/叮咚鸡/大狗/说的道理/说的道理-石/Viola/揽佬 的 HP/ATK/DEF/移速/攻速/赏金/阻挡占用/技能）、`我方.csv`（磁暴线圈/soyo/一空输/精灵奶妈 的部署费用、Lv1~3 五维数值、升级费用、技能）。
- 数值来源：`Enemy data/*.ts` 与 `Friend Units data/*.ts`（含本次费用统一与一空输解绑后的最新值）。
- 涉及：新增 `数值表/敌方.csv`、`数值表/我方.csv`、`Change_Log.md`；未新增或移动游戏素材。
- 验证：文件已生成并核对内容与代码一致。

### 09:05:00｜一空输数值与 soyo 解绑

- 一空输 `KOREA_ARMY_LEVEL_STATS` 不再 `...SOYO_LEVEL_STATS` 展开继承，改为独立显式数值：HP 150/200/250、ATK 30/50/70、DEF 5/10/10、阻挡 1、攻速 0.56/0.5/0.44（沿用原设计）、升级费 40/80（统一价）。
- 涉及：`Friend Units data/korea_army.ts`（移除 soyo import）、`tests/rendered-html.test.mjs`（断言改为独立数值）、`Change_Log.md`；未新增或移动素材。
- 验证：ESLint 通过；`node --test tests/rendered-html.test.mjs` 2/2 通过；`vinext build` 生产构建通过。

### 08:58:00｜升级费用统一：Lv2 40 金币、Lv3 80 金币

- 四个我方单位升级费用统一：升级 Lv2 需 40 金币、升级 Lv3 需 80 金币（原各自不同：tower 45/85、soyo 40/75、korea 继承 soyo、elf 45/85）；一空输因 `...SOYO_LEVEL_STATS` 展开自动跟随 soyo。
- 涉及：`Friend Units data/tower.ts`、`soyo.ts`、`elf.ts`（korea_army 自动跟随）、`tests/rendered-html.test.mjs`（断言同步）、`Change_Log.md`；未新增或移动素材。
- 验证：ESLint 通过；`node --test tests/rendered-html.test.mjs` 2/2 通过；`vinext build` 生产构建通过。

### 08:50:00｜图1 更新为 12×8 配置（删越界地块）

- 按用户编辑器导出的 FBFQ-01 配置替换 `map/op-01.ts`：`rows` 改为 8（12×8），删除 10 个越界坐标——highTiles 6 个（y=8/9/10）、seaTiles 3 个（`[7,8]/[6,9]/[5,10]`）、redGates 1 个（`[0,9]`）；红门变更为 `[0,3]/[0,6]`（route3/route4 起点），seaTiles 仅剩 `[9,3]`。
- 4 条全局路线（route1~4）与 4 波出兵按用户配置保留；波次名沿用用户命名（第一波/第四波/第3波/第4波）。
- 涉及：`map/op-01.ts`、`tests/rendered-html.test.mjs`（rows/sea/redGates/高台/路线/波次断言全部同步）、`Change_Log.md`；未新增或移动素材。
- 验证：ESLint 通过；`node --test tests/rendered-html.test.mjs` 2/2 通过；`vinext build` 生产构建通过。

### 08:38:00｜技能说明规则：不写描述性视觉特效

- 约定技能 `description` 只写实际机制效果，不得写入描述性视觉特效（如"开启时泛起绿色辉光"），特效由 CSS/动画实现；规则已写入 `AGENTS.md`。
- 清理现有文案：soyo【RiNG红茶】描述移除"开启时身体泛起淡绿色呼吸辉光"，仅保留"每 0.5 秒回复 20 点生命，持续 8 秒（共回复 320 HP）"。
- 涉及：`AGENTS.md`、`Friend Units data/index.ts`、`Change_Log.md`；未新增或移动素材。
- 验证：ESLint 通过；`node --test tests/rendered-html.test.mjs` 2/2 通过；`vinext build` 生产构建通过。

### 08:30:00｜单位检视显示实时 DEF + 费用/奶妈ATK调整 + dev 监听修复

- 点击场上单位后的检视面板 DEF 由基础值改为实时值（`unitEffectiveDef`，含奶妈【坚毅祝福】的 +5 防御），被奶过的单位 DEF 会如实 +5 显示。
- 数值调整：磁暴线圈费用 25→22、一空输费用 28→25、精灵奶妈 ATK +6（Lv1 30→36、Lv2 40→46、Lv3 54→60）。
- `vite.config.ts` dev server 增加 `host: true`（同时监听 IPv4/IPv6），避免浏览器把 localhost 解析为 127.0.0.1 时连不上。
- 涉及：`app/Game.tsx`、`Friend Units data/index.ts`、`Friend Units data/elf.ts`、`vite.config.ts`、`tests/rendered-html.test.mjs`（DEF/elf 断言同步）、`Change_Log.md`；未新增或移动素材。
- 验证：ESLint 通过；`node --test tests/rendered-html.test.mjs` 2/2 通过；`vinext build` 生产构建通过。

### 07:55:00｜地图编辑器允许路线经过高台/海面

- 移除绘制路线时"不能经过高台或海面格"的硬限制：空中路线（lanlao）需要飞越海面/高台（如图1 route4 经过 `(6,9)` 海面与 `(11,8)` 高台），一刀切禁止属于 bug；现允许任意绘制，地面路线是否避开由用户自行保证（游戏内地面敌人撞障碍会停）。
- 涉及：`便利小工具/地图编辑器.html`、`Change_Log.md`；不参与 app 构建、未新增或移动游戏素材。
- 验证：内嵌脚本 `new Function` 语法检查通过；按约定未调用浏览器，交互由用户浏览器直接打开验收。

### 07:50:00｜用地图编辑器导出的 FBFQ-01 更新 OP-01

- 用 `便利小工具/Map_Edit_Draw/FBFQ-01_20260822_0012.txt`（编辑器导出）替换 `map/op-01.ts`：先脚本校验通过（坐标/地块无重叠/红蓝门不在障碍/5 条全局路线正交相邻/4 波 49 只 spawn 引用有效），再执行替换。
- 与旧版差异：第一波新增 `lanlao@3.45s（route1）`；第四波新增 `cowcome@0.5s`、`lanlao@0.5s（route2）`；其余波次一致（数值格式 2.0→2 等）。
- 涉及：`map/op-01.ts`、`tests/rendered-html.test.mjs`（lanlao 计数 3→5、seaTiles/redGates/blueGates 与路线路径断言适配编辑器导出格式）、`Change_Log.md`；未新增或移动素材。
- 验证：ESLint 通过；`node --test tests/rendered-html.test.mjs` 2/2 通过；`vinext build` 生产构建通过。

### 07:25:00｜路线重构为全局复用

- 路线由「波内局部」重构为「全局路线表」：`MapConfig.routes` 提升为地图级，所有波次共享；`MapWave` 去掉 `routes`，`spawn.route` 引用全局路线 id。`validateMap` 改为校验全局路线（id 唯一、path 非空/正交相邻）+ spawn 引用；`prepareMap` 保持不变。
- op-01 去重：8 条路线合并为 5 条（route1 直路、route2 底部绕行、route3 上方地面、route4 空中、route5 上方B），第一波/第四波复用 route1、第二波/第三波复用 route2/route3；op-02（3 条）、op-03（5 条）同步提升为全局。
- `app/Game.tsx` 所有 `wave.routes` 访问改为 `level.routes`；关卡预览路线按当前波 spawn 引用的路线过滤；糖果方向取当前波第一个 spawn 的路线；部署合法性改用 `level.red/blue` 判红蓝门。
- 地图编辑器适配全局路线：新增「路线（全局）」面板独立管理路线，波次面板只含出兵；导出/导入/路线筛选/波次筛选均按全局 routes 处理（导入兼容旧格式）。
- 涉及：`map/types.ts`、`map/index.ts`、`map/op-01.ts`、`map/op-02.ts`、`map/op-03.ts`、`app/Game.tsx`、`便利小工具/地图编辑器.html`、`map/README.md`、`tests/rendered-html.test.mjs`（断言同步）、`Change_Log.md`；未新增或移动素材。
- 验证：ESLint 通过；`node --test tests/rendered-html.test.mjs` 2/2 通过；`vinext build` 生产构建通过。

### 07:12:00｜地图编辑器路线筛选加宽 + 新增波次筛选

- 路线筛选容器宽度 200px → 400px；其下方新增等宽（400px）的「波次筛选」容器（同样固定左侧 30px），列出「全部波次」+ 各波次按钮，点按切换；路线与波次筛选可叠加（地图红线与右侧波次列表同时满足两个筛选）。
- 波次筛选选中值用波次索引，删除波次后自动重置失效选中。
- 涉及：`便利小工具/地图编辑器.html`、`Change_Log.md`；不参与 app 构建、未新增或移动游戏素材。
- 验证：内嵌脚本 `new Function` 语法检查通过；叠加筛选逻辑用 `map/op-01.ts` 数据验证（route+wave 组合、冲突组合返回空）。按约定未调用浏览器，交互由用户浏览器直接打开验收。

### 07:05:00｜地图编辑器新增路线筛选容器

- 页面左侧固定容器（`left: 30px`）新增「路线筛选」：列出地图中所有唯一路线 id + 「全部路线」按钮；点按某路线后，地图红线只显示该路线，右侧波次列表只显示包含该路线的波次（含跨波复用，如 route1 出现在多波时全部展示）；点「全部路线」恢复全量。
- 波次列表改用真实索引渲染，删除/编辑波次不受筛选影响；新增波次默认路线 id 修正为 route1。
- 涉及：`便利小工具/地图编辑器.html`、`Change_Log.md`；不参与 app 构建、未新增或移动游戏素材。
- 验证：内嵌脚本 `new Function` 语法检查通过；筛选逻辑用 `map/op-01.ts` 数据验证（route1~route8 唯一 id，选中路线只显示对应波次）。按约定未调用浏览器，交互由用户浏览器直接打开验收。

### 06:50:00｜版本升级 1.2 → 1.3 并打包 Windows portable

- package.json 版本号 1.2.0 → 1.3.0；electron-builder 的 productName / artifactName 同步更新为「抽象塔防demo v1.3」；`desktop/electron-main.cjs` 的 `APP_TITLE` 由 v1.1（此前遗留）统一为 v1.3。
- 执行 `npm run pack:win` 打包 Windows x64 portable（产物在 `release/抽象塔防demo v1.3.exe`）。
- 涉及：`package.json`、`desktop/electron-main.cjs`、`Change_Log.md`。
- 验证：打包结果见后台任务输出，产物由用户运行验收。

### 06:38:00｜BGM/音效不再参与倍速播放

- BGM 与音效类音频不再跟随游戏速度（0.5×/1×/1.5×）或战术检视慢动作调整播放速率，始终以 1× 播放：删除统一音频倍速 effect（原 `playbackRate = screen === "battle" ? speed : 1`），一空输技能音效改为 `setAudioPlaybackRateSafely(audio, 1)` 并从依赖中移除 `battlePlaybackRate`。战斗动画与逻辑倍速不受影响。
- 涉及：`app/Game.tsx`、`tests/rendered-html.test.mjs`（音频倍速断言同步）、`Change_Log.md`；未新增或移动素材。
- 验证：ESLint 通过；`node --test tests/rendered-html.test.mjs` 2/2 通过；`vinext build` 生产构建通过。

### 06:30:00｜修复空出兵地图无法打开关卡预览

- FBFQ-03 出兵表（spawns）为空，导致关卡预览的敌军情报列表为空、`selectedEnemyProfile` 为 undefined，而预览弹窗渲染条件为 `previewLevel && selectedEnemyProfile`，于是预览页（含选难度按钮）整体不渲染，表现为"点不进去"。
- 修复：预览弹窗条件改为仅 `previewLevel`；敌军情报为空时显示"本关尚未配置任何敌军"提示，选难度（一般/突袭/绝境）按钮始终可用。
- 涉及：`app/Game.tsx`、`Change_Log.md`；未新增或移动素材。
- 验证：ESLint 通过；`node --test tests/rendered-html.test.mjs` 2/2 通过；`vinext build` 生产构建通过。

### 06:22:00｜地图编辑器新增「生成文件」按钮

- 导出区新增「生成文件」按钮：生成完整 TS 内容并保存为 txt，文件名规则 `地图名_年月日_时分`（如 `FBFQ-03_20260821_1637.txt`）。浏览器安全限制下无法自动写入固定磁盘路径，故优先用 File System Access API（`showSaveFilePicker`）弹保存框（默认文件名已按规则），不支持时回退为下载并提示移动到 `便利小工具/Map_Edit_Draw`（目录已存在）。
- 涉及：`便利小工具/地图编辑器.html`、`Change_Log.md`；不参与 app 构建、未新增或移动游戏素材。
- 验证：内嵌脚本 `new Function` 语法检查通过；按约定未调用浏览器，保存交互由用户浏览器直接打开验收。

### 06:15:00｜新增地图 FBFQ-03（图3）

- 新增 `map/op-03.ts`（FBFQ-03，12×7，生命 5、部署上限 9）：15 高地、15 海面、红门 `[3,0]/[1,3]`、蓝门 `[9,1]/[9,5]`，第一波含 5 条路线（route1~route5），出兵表暂为空。
- `map/index.ts` 导入 `OP_03_CONFIG` 并加入 `LEVELS`。
- 涉及：新增 `map/op-03.ts`、修改 `map/index.ts`、`tests/rendered-html.test.mjs`（新增 map03 读取与 FBFQ-03/红蓝门/route5 断言）、`map/README.md`、`Change_Log.md`；未新增或移动素材。
- 验证：ESLint 通过；`node --test tests/rendered-html.test.mjs` 2/2 通过；`vinext build` 生产构建通过。

### 06:08:00｜地图编辑器新增「导入地图文件」

- 地图编辑器地块容器下新增同宽「导入地图文件」容器：粘贴现有 `map/op-XX.ts` 内容，点「导入」解析 `export const … satisfies MapConfig` 对象字面量，自动还原 id/code/name/尺寸/生命/部署上限、highTiles/seaTiles/redGates/blueGates 地块颜色，以及 waves 的路线与出兵，便于继续修改。
- 涉及：`便利小工具/地图编辑器.html`、`Change_Log.md`；不参与 app 构建、未新增或移动游戏素材。
- 验证：内嵌脚本 `new Function` 语法检查通过；解析逻辑用真实 `map/op-01.ts` 校验成功（12×12、high 24、sea 4、red 2、blue 1、4 波、8 条路线）。按约定未调用浏览器，交互由用户浏览器直接打开验收。

### 05:58:00｜地图编辑器导出按钮拆分

- 「生成代码」改名「生成全部」（导出完整 MapConfig，含波次/路线/出兵）；新增「仅生成地图块」按钮（只导出地形 + 红蓝门字段，waves 需自行补充）。生成逻辑抽成 `terrainBlock`/`wavesBlock` 复用，删除未使用的 `fmtPointsInline`。
- 涉及：`便利小工具/地图编辑器.html`、`Change_Log.md`；不参与 app 构建、未新增或移动游戏素材。
- 验证：内嵌脚本 `new Function` 语法检查通过；按约定未调用浏览器，交互由用户浏览器直接打开验收。

### 05:50:00｜路线 id 统一为 route1、route2、route3…

- 路线 id 由语义命名（main / upper-ground / upper-air / upper-b）统一改为纯序号：op-01 全局 route1~route8、op-02 全局 route1~route3，spawn 引用同步更正。
- 地图编辑器默认路线 id 改为 route1，新增/自动新建路线按 route2、route3… 递增（去掉连字符），spawn 默认路由 fallback 同步。
- 涉及：`map/op-01.ts`、`map/op-02.ts`、`便利小工具/地图编辑器.html`、`tests/rendered-html.test.mjs`（upper-* 断言改 route3/route4）、`Change_Log.md`；未新增或移动素材。
- 验证：ESLint 通过；`node --test tests/rendered-html.test.mjs` 2/2 通过；`vinext build` 生产构建通过。

### 05:40:00｜地图编辑器：画第二条路线自动新建

- 修复地图编辑器路线绘制：画完一条线后，点击与当前路线末点不相邻的格子会弹"正交相邻"错误。改为自动新建一条路线（id 自动去重 `route-N`）并以该点为起点，切到新路线继续绘制，不再需要手动点「添加路线」。
- 涉及：`便利小工具/地图编辑器.html`、`Change_Log.md`；不参与 app 构建、未新增或移动游戏素材。
- 验证：内嵌脚本 `new Function` 语法检查通过；按约定未调用浏览器，交互由用户浏览器直接打开验收。

### 05:30:00｜红门/蓝门改为地块属性

- 红门/蓝门由"从路线起终点推导"改为**地块数据**：`MapConfig` 新增 `redGates`/`blueGates`（MapPoint[]），`Level` 新增 `red`/`blue`（Set）；`map/index.ts` 校验坐标与"不得放在高台/海面"并生成 Set；`op-01` 配 redGates `[0,3]/[0,9]`、blueGates `[11,3]`，`op-02` 配 `[0,5]`/`[11,4]`。
- `app/Game.tsx` 主地图与小地图渲染红蓝门改用 `level.red`/`level.blue`，删除从路线汇总的 `startSet`/`endSet`；路线起点/终点由玩家手动画红→蓝路径决定，红蓝门不再随路线自动出现。
- 地图编辑器导出 `redGates`/`blueGates` 字段（替换原注释提示）。
- 涉及：`map/types.ts`、`map/index.ts`、`map/op-01.ts`、`map/op-02.ts`、`app/Game.tsx`、`便利小工具/地图编辑器.html`、`map/README.md`、`tests/rendered-html.test.mjs`（新增 redGates/blueGates/red/blue 断言）、`Change_Log.md`；未新增或移动素材。
- 验证：ESLint 通过；`node --test tests/rendered-html.test.mjs` 2/2 通过；`vinext build` 生产构建通过。

### 05:18:00｜地图编辑器地块绘制改按钮笔刷 + 红门/蓝门标记

- 地图编辑器地块交互由"点击循环切换"改为按钮笔刷：下方单独按钮 低地/高地/海/红门/蓝门（+ 路线绘制），选工具后点击格子批量标记（虚线高亮未提交），再按「✓ 确认绘制」提交到地块展示，「取消绘制」清除未提交标记；一格同一时间只保留一种地块/门标记。
- 新增红门（敌人入口/路线起点，红色）与蓝门（终点，蓝色）可视化标记，导出时以注释形式标注坐标（MapConfig 无独立门字段，门由路线起终点决定）。
- 涉及：`便利小工具/地图编辑器.html`、`Change_Log.md`；不参与 app 构建、未新增或移动游戏素材。
- 验证：内嵌脚本 `new Function` 语法检查通过；按约定未调用浏览器，交互由用户浏览器直接打开验收。

### 05:05:00｜地图编辑器：路线红线显示 + 界面右移

- 地图编辑器（`便利小工具/地图编辑器.html`）新增：地块视图下用红色折线（SVG overlay）连接所有已绘制路线，路线绘制视图下只显示当前编辑路线的红线；界面整体右移 500px（body 左 padding 加到 516px）。
- 涉及：`便利小工具/地图编辑器.html`、`Change_Log.md`；不参与 app 构建、未新增或移动游戏素材。
- 验证：内嵌脚本 `new Function` 语法检查通过；按约定未调用浏览器，交互由用户浏览器直接打开验收。

### 04:56:00｜新增便利小工具：塔防地图编辑器

- 在 `便利小工具/` 下新增单文件 HTML 工具 `地图编辑器.html`，可视化编辑地图配置并导出 TypeScript。
- 功能：地图尺寸/名称/难度/生命/部署上限设置；网格点选切换 空地→高台→海面（含清空按钮）；逐波编辑路线（多条具名路线，网格上逐格绘制、校验正交相邻、末点撤销、起点红门/终点蓝门高亮）与出兵表（时间/敌军/路线，敌军下拉含 7 类）；一键生成 `satisfies MapConfig` 的 TS 代码并复制到剪贴板，可直接粘贴进 `map/op-XX.ts`。
- 涉及：新增 `便利小工具/地图编辑器.html`（内嵌 JS 语法检查通过）、`Change_Log.md`；不参与 app 构建、未新增或移动游戏素材。
- 验证：内嵌脚本 `new Function` 语法检查通过；按约定未调用浏览器，可视化交互由用户在浏览器直接打开该 HTML 验收。

### 04:48:00｜揽佬出场音效

- 揽佬（lanlao）出场时播放 `Sound Materials/中国人能飞.MP3`：新增 import、`lanlaoSpawnAudioRef`/`lanlaoSpawnAudioCueStateRef`、初始化（character 通道音量、preload）、`Battle.lanlaoSpawnCue` 字段、敌人生成时 cue 递增、`useBattleEventAudio` 播放钩子，以及 cleanup/音量联动/播放速率/暂停重置全部同步接入。
- 涉及：`app/Game.tsx`、`tests/rendered-html.test.mjs`（新增断言、useBattleEventAudio 计数 8→9）、`Sound Materials/README.md`、`Change_Log.md`；音频 `中国人能飞.MP3` 已存于 `Sound Materials/`（voice 类）。
- 验证：ESLint 通过；`node --test tests/rendered-html.test.mjs` 2/2 通过；`vinext build` 生产构建通过。

### 04:40:00｜技能条三层颜色改蓝色系

- 技能充能条三层颜色由（橙/绿/紫）改为蓝色系：第 1 层浅蓝 `#e3f4ff → #8fcbff`、第 2 层中蓝 `#9ecaff → #4a90e2`、第 3 层深蓝 `#4a90e2 → #16327f`；对应辉光同步改为蓝色调。
- 涉及：`app/globals.css`、`tests/rendered-html.test.mjs`（三层渐变色断言同步）、`Change_Log.md`；未新增或移动素材。
- 验证：ESLint 通过；`node --test tests/rendered-html.test.mjs` 2/2 通过；`vinext build` 生产构建通过。

### 04:35:00｜奶妈自动技能「坚毅祝福」+ viola 阻挡改 1 + 等级标去描边

- 等级标去掉 `-webkit-text-stroke`/`paint-order` 描边（恢复纯深蓝灰底 + 浅灰白字）。
- Viola 阻挡占用 `blockCost` 由 2 改为 1。
- 精灵奶妈新增自动技能【坚毅祝福】（图标 `Art Materials/skills/healing_defence.png`）：time 型 15 秒充能、充能满自动释放（无需点击）、持续 10 秒；开启期间治疗量翻倍（ATK +100%，`ELF_SKILL_HEAL_MULTIPLIER=2`）；被治疗单位获得【坚毅】buff，5 秒内防御力 +5（`TENACITY_DEF_BONUS=5`/`TENACITY_BUFF_DURATION=5`）。
- 实现：`Unit` 新增 `defBuffTimer` 字段并随帧递减；tick 内 elf 充能满且未生效时自动激活；治疗光球落地时给目标上 buff；我方受击结算改用 `unitEffectiveDef`（含坚毅加成）；技能面板按钮对 elf 显示"自动释放"并禁用，`activateSkill` 对 elf 提示自动释放。
- 涉及：`Friend Units data/index.ts`、`app/Game.tsx`、`Enemy data/viola.ts`、`Art Materials/Friend Units/friend-units.css`、`tests/rendered-html.test.mjs`（断言同步）、`Art Materials/README.md`、`Change_Log.md`；素材 `healing_defence.png` 已存于 `Art Materials/skills/`。
- 验证：ESLint 通过；`node --test tests/rendered-html.test.mjs` 2/2 通过；`vinext build` 生产构建通过。

### 04:18:00｜等级标配色改深蓝灰底 + 浅灰白字

- 等级标底色由酸绿 `var(--acid)` 改为深蓝灰 `#3a4652`，字体颜色由黑 `#111` 改为浅灰近白 `#e8e8e8`；描边 1px `#ccc` 与白边框保持。
- 涉及：`Art Materials/Friend Units/friend-units.css`、`tests/rendered-html.test.mjs`（color/background 断言同步）、`Change_Log.md`；未新增或移动素材。
- 验证：ESLint 通过；`node --test tests/rendered-html.test.mjs` 2/2 通过；`vinext build` 生产构建通过。

### 04:13:00｜修复等级数字描边盖住黑字

- 等级标描边改为浅灰后，因 `-webkit-text-stroke` 默认绘制在填充之上，小字被描边盖住显灰；加 `paint-order: stroke fill` 让描边垫底、黑色填充字在上，恢复黑字 + 浅灰外圈。
- 涉及：`Art Materials/Friend Units/friend-units.css`、`tests/rendered-html.test.mjs`、`Change_Log.md`；未新增或移动素材。
- 验证：ESLint 通过；`node --test tests/rendered-html.test.mjs` 2/2 通过；`vinext build` 生产构建通过。

### 04:10:00｜等级数字描边改浅灰色

- 等级标数字描边颜色由 `#111` 改为浅灰 `#ccc`（1px 不变），深色字 + 浅灰描边在酸绿背景上更清晰。
- 涉及：`Art Materials/Friend Units/friend-units.css`、`tests/rendered-html.test.mjs`、`Change_Log.md`；未新增或移动素材。
- 验证：ESLint 通过；`node --test tests/rendered-html.test.mjs` 2/2 通过；`vinext build` 生产构建通过。

### 04:08:00｜等级数字描边 2px 降为 1px

- 等级标数字描边 `-webkit-text-stroke` 由 2px 降为 1px（仍与字体同色 #111），避免描边过粗糊字。
- 涉及：`Art Materials/Friend Units/friend-units.css`、`tests/rendered-html.test.mjs`、`Change_Log.md`；未新增或移动素材。
- 验证：ESLint 通过；`node --test tests/rendered-html.test.mjs` 2/2 通过；`vinext build` 生产构建通过。

### 04:06:00｜等级数字加同色 2px 描边

- 等级标数字加 `-webkit-text-stroke: 2px #111`（与字体颜色同色），让 12px 数字边缘外扩加粗、更清晰可辨。
- 涉及：`Art Materials/Friend Units/friend-units.css`、`tests/rendered-html.test.mjs`（新增描边断言）、`Change_Log.md`；未新增或移动素材。
- 验证：ESLint 通过；`node --test tests/rendered-html.test.mjs` 2/2 通过；`vinext build` 生产构建通过。

### 04:02:00｜等级标移至 HP 图标上方、边框对齐血条、字体加粗

- 等级标由技能条右端（`left: calc(50% + 48px)`）挪到 HP 红十字图标正上方、间隔 5px（`left: calc(50% - 65.5px)` 居中于图标、`bottom: calc(7% + 16.4px)`），消除与相邻单位技能标的水平重叠。
- 边框改为与血条一致的 `1px solid rgba(255,255,255,.72)`（原深色 `rgba(10,14,16,.72)`），仍 20×20 正方形。
- 等级字号由 10px 加粗至 12px（font-weight 保持 900）。
- 涉及：`Art Materials/Friend Units/friend-units.css`、`tests/rendered-html.test.mjs`（定位/字号断言同步）、`Change_Log.md`；未新增或移动素材。
- 验证：ESLint 通过；`node --test tests/rendered-html.test.mjs` 2/2 通过；`vinext build` 生产构建通过。

### 03:56:00｜敌人血条样式对齐我方（保留长度与颜色）

- 敌人血条边框/背景/高度/投影对齐我方：`border: 1px solid rgba(255,255,255,.72)`（原 .34 半透明显细）、背景 `rgba(5,8,9,.92)`、高度 6.5px→7.8px、新增 `box-sizing: border-box` + `padding: 1px` + 深色投影；光晕用红色调对应我方绿色光晕的位置（外框 `rgba(240,68,68,.18)`、填充 `rgba(240,68,68,.45)`）。
- 保留差异：长度 80px（`left: calc(50% - 40px)`）、垂直 `bottom: 2px`、填充红橙渐变（`var(--red) → #ff9a54`）。
- 涉及：`Art Materials/enemy/enemy.css`、`Change_Log.md`；未新增或移动素材。
- 验证：ESLint 通过；`node --test tests/rendered-html.test.mjs` 2/2 通过；`vinext build` 生产构建通过。

### 03:50:00｜升级单位时播放金币掉落音效

- 升级单位成功（花费金币）时播放 `Sound Materials/金币掉落.MP3`：新增 import、`coinDropAudioRef`、初始化（preload/音量走 system 通道）、音量随设置联动、cleanup 释放，以及 `playCoinDrop` 播放函数（pause + currentTime=0 + play）；在 `upgradeSelectedUnit` 扣费成功路径调用。
- 涉及：`app/Game.tsx`、`tests/rendered-html.test.mjs`（新增断言）、`Sound Materials/README.md`、`Change_Log.md`；音频 `金币掉落.MP3` 已存于 `Sound Materials/`（sfx 类）。
- 验证：ESLint 通过；`node --test tests/rendered-html.test.mjs` 2/2 通过；`vinext build` 生产构建通过。

### 03:42:00｜敌人血条统一：居中、80px、垂直2px

- 敌人血条由各体型百分比（left/right 5%~20%、bottom 2%~5%）统一为：水平居中、固定 80px 长（`left: calc(50% - 40px); width: 80px`）、垂直固定 `bottom: 2px`，高度 6.5px 与红橙填充不变。
- 删除 7 处 `.battle-hud-enemy-* .enemy-hp` 的 left/right/bottom 覆盖，全部回落统一基础规则。
- 涉及：`Art Materials/enemy/enemy.css`、`Change_Log.md`；未新增或移动素材。
- 验证：ESLint 通过；`node --test tests/rendered-html.test.mjs` 2/2 通过；`vinext build` 生产构建通过。

### 03:34:00｜投掷物旋转减半：全程半圈

- 一空输三种投掷物（泡菜/部队锅/钱包）飞行全程旋转由 360°（1 圈）减半为 180°（半圈），`rotate(${progress * 180}deg)`；飞行时长 0.42s、抛物线不变。
- 涉及：`app/Game.tsx`、`Change_Log.md`；未新增或移动素材。
- 验证：ESLint 通过；`node --test tests/rendered-html.test.mjs` 2/2 通过；`vinext build` 生产构建通过。

### 03:30:00｜缩窄大狗渲染盒至 90px

- 大狗立绘渲染盒宽度由 `1.15 × var(--battle-entity-cell)`（约 103.5px）缩窄为 `var(--battle-entity-cell)`（90px），左右各收约 6.75px；高度保持 0.98×（88.2px）不变。
- 涉及：`Art Materials/enemy/enemy.css`、`Change_Log.md`；未新增或移动素材。
- 验证：ESLint 通过；`node --test tests/rendered-html.test.mjs` 2/2 通过；`vinext build` 生产构建通过。

### 03:20:00｜放大 soyo 技能呼吸绿辉光

- soyo 技能【RiNG红茶】开启期间的呼吸绿辉光放大：峰值由 `brightness(1.12)` + 14px 辉光提升为 `brightness(1.25)` + 三层 drop-shadow（10/26/46px，透明度 .9/.75/.5），低谷由 3px 提升为 6/16px 双层；呼吸节奏（1.4s）不变。
- 涉及：`Art Materials/Friend Units/friend-units.css`、`Change_Log.md`；未新增或移动素材。
- 验证：ESLint 通过；`node --test tests/rendered-html.test.mjs` 2/2 通过；`vinext build` 生产构建通过。

### 03:16:00｜前置图标与条间距 8px 改为 4px

- 血条/技能条前置图标（法杖/红十字）右缘距条左缘由 8px 改为 4px（`left: calc(50% - 63px)`），15px 尺寸与垂直居中不变。
- 涉及：`Art Materials/Friend Units/friend-units.css`、`Change_Log.md`；未新增或移动素材。
- 验证：ESLint 通过；`node --test tests/rendered-html.test.mjs` 2/2 通过；`vinext build` 生产构建通过。

### 03:12:00｜图标放大至15px、血条/技能条缩至40%+40%

- 前置图标（法杖/红十字）由 10px 放大到 15px（`left: calc(50% - 67px)`，右缘距条左缘 8px 不变，垂直居中调整：血条图标 `bottom: calc(7% - 3.6px)`、技能条图标 `bottom: -11.6px`）。
- 血条与技能条由 45%+45%（99px）缩到 40%+40%（88px，`left: calc(50% - 44px)`）；等级标随技能条右端同步左移（`left: calc(50% + 48px)`，间距 4px 不变）。
- 涉及：`app/globals.css`、`Art Materials/Friend Units/friend-units.css`、`tests/rendered-html.test.mjs`（尺寸/定位断言同步）、`Change_Log.md`；未新增或移动素材。
- 验证：ESLint 通过；`node --test tests/rendered-html.test.mjs` 2/2 通过；`vinext build` 生产构建通过。

### 03:06:00｜血条/技能条前置图标（法杖+红十字）

- 接入用户放入 `Art Materials/ui/` 的 `wand.png`（法杖）、`Red_Crossing.png`（红十字）两张素材，缩为 10px 正方形。
- 红十字图标显示在血条前方、法杖图标显示在技能条前方，图标右缘距条左缘 8px（`left: calc(50% - 67.5px)`），并垂直居中于各自条（血条图标 `bottom: calc(7% - 1.1px)`、技能条图标 `bottom: -9.1px`）。
- 涉及：`app/Game.tsx`（import、`--art-ui-wand`/`--art-ui-red-cross` 变量、HUD 渲染）、`Art Materials/Friend Units/friend-units.css`（`.unit-hp-icon`/`.unit-skill-icon`）、`tests/rendered-html.test.mjs`（新增断言）、`Art Materials/README.md`、`Change_Log.md`；新增素材 `wand.png`、`Red_Crossing.png` 存于 `Art Materials/ui/`。
- 验证：ESLint 通过；`node --test tests/rendered-html.test.mjs` 2/2 通过；`vinext build` 生产构建通过。

### 02:58:00｜移除技能开启时技能条的不透明度削减

- 删除血条式技能条开启期间（`.skill-charge-active`）的 `opacity: .75` 削减（该效果为豆子版 `.skill-charge-segments.skill-charge-active { opacity: .7 }` 迁移遗留），开技能时技能条不再"边掉边变淡"，仅保留宽度平滑回落。
- 一并移除 Game.tsx 里无其他用途的 `skill-charge-active` class 生成。
- 涉及：`app/globals.css`、`app/Game.tsx`、`tests/rendered-html.test.mjs`（active 断言改 doesNotMatch、容器 className 断言改普通字符串）、`Change_Log.md`；未新增或移动素材。
- 验证：ESLint 通过；`node --test tests/rendered-html.test.mjs` 2/2 通过；`vinext build` 生产构建通过。

### 02:50:00｜一空输投掷物循环更替：泡菜→部队锅→钱包

- 接入用户放入 `Art Materials/effects/` 的 `buduiguo.png`（部队锅）、`wallet.png`（钱包）两张素材。
- 一空输远程普通攻击的投掷物按【泡菜→部队锅→钱包】顺序循环更替：新增 `KimchiProjectile.variant`（0/1/2）与 `kimchiVariantRef` 计数器，每次投掷取 `%3` 后自增；渲染时按 variant 追加 `paocai-projectile-buduiguo` / `paocai-projectile-wallet` 类。
- 变体类仅替换 `background-image`（`--art-effect-buduiguo` / `--art-effect-wallet`），尺寸、抛物线、旋转（progress*360°）、前后层透明度与光影完全继承泡菜参数。
- 涉及：`app/Game.tsx`（import、CSS 变量、类型、ref、创建、渲染）、`Art Materials/effects/effects.css`、`tests/rendered-html.test.mjs`（新增变体断言）、`Art Materials/effects/README.md`、`Art Materials/README.md`、`Change_Log.md`；新增素材 `buduiguo.png`、`wallet.png` 存于 `Art Materials/effects/`。
- 验证：ESLint 通过；`node --test tests/rendered-html.test.mjs` 2/2 通过；`vinext build` 生产构建通过。

### 02:38:00｜技能条由圆豆改为血条式进度条

- 圆豆方案反复出问题，改为与血条同构造的连续进度条：深色底 + 白描边 + 内填充条，宽 99px（中点居中、左右各 45%）、高 7.8px、bottom -8px，充能/开启时宽度平滑过渡（300ms linear）。
- 三层颜色设定保留：第 1 层橙色（`linear-gradient(90deg, #ffd18a, #ff8c2a)`）、第 2 层绿色（覆盖在橙上，`#b8ff8a → #4f9e35`）、第 3 层紫色预留（`#d8b4ff → #7a3fb8`）；time 型多段储存的 tier1/tier2 填充百分比逻辑沿用原豆子段数计算（×10 转百分比）。
- 移除废弃的 fullTier/isSkillFull 计算与 skill-charge-full 类、圆豆的 charge-filled/charge-tier 系列类。
- 涉及：`app/Game.tsx`、`app/globals.css`、`tests/rendered-html.test.mjs`（技能条断言全部重写为血条式）、`Change_Log.md`；未新增或移动素材。
- 验证：ESLint 通过；`node --test tests/rendered-html.test.mjs` 2/2 通过；`vinext build` 生产构建通过。

### 02:27:00｜彻底修复橙色豆子边框被旧规则污染（绿本体显小根因）

- 定位到真正根因：旧 11px 时代的 `.skill-charge-dots i.charge-filled` 规则残留 `border-color: #ffd18a`（亮橙黄），且无后续同/高特异性规则覆盖，导致橙色填充豆边框是亮橙黄、整个 6px 都发亮；绿/紫豆边框因 `.charge-tier2/tier3` 覆盖为深色，仅 4px 内芯亮——故绿色本体视觉上比橙小一圈。
- 清理双尺寸冗余：删除 `.skill-charge-dots i` 与 `.skill-charge-dots i.charge-filled` 两条旧规则，把 `box-sizing: border-box`、`border: 1px solid #b85012`、空豆淡橙背景并入 `.skill-charge-segments i`；橙填充豆显式 `border-color: #b85012`。三色现为完全对称的"深色描边 + 亮内芯"结构（橙 #b85012、绿 #36721f、紫 #5a2d8a，边框均比暗部深一档）。
- 涉及：`app/globals.css`、`tests/rendered-html.test.mjs`（两条断言从 `.skill-charge-dots i` 改为 `.skill-charge-segments i`）、`Change_Log.md`；未新增或移动素材。
- 验证：ESLint 通过；`node --test tests/rendered-html.test.mjs` 2/2 通过；`vinext build` 生产构建通过。

### 02:20:00｜统一技能条橙/绿/紫豆子视觉系统

- 修复绿色豆子比橙色豆子"视觉更小、像另一套"的问题：根因是 6px 豆子配 2px 边框（border-box，内芯仅 2px），且绿色边框 #4f9e35 与填充暗部 #57a83a 同色相明度、糊成一团，而橙色边框 #b85012 与暗部 #e36a1f 有明显对比。
- 边框 2px→1px，内芯增到 4px 显示径向渐变；三色统一为"深色边框描边 + 近白高光 + 主色 + 较亮暗部、边框比暗部深一档"的对称结构：绿边框 #36721f、暗部 #5db83c；紫边框 #5a2d8a、暗部 #8a56d8（橙不变）。
- 涉及：`app/globals.css`、`Change_Log.md`；未新增或移动素材。
- 验证：ESLint 通过；`node --test tests/rendered-html.test.mjs` 2/2 通过；`vinext build` 生产构建通过。

### 02:13:00｜移除技能充能满的呼吸灯辉光提示

- 删除充能满时的呼吸灯辉光（`.skill-charge-full` 及 tier2/tier3 的 `--charge-glow*` 变量、`skill-charge-breathe` keyframes、空格淡染 `.charge-empty` 背景/边框）；橙、绿、紫三层辉光全部移除。
- 满充状态改为仅靠 10 格圆豆全亮表示（填充橙/绿本态保留）；`skill-charge-full` class 仍在 Game.tsx 输出但无样式效果。
- 涉及：`app/globals.css`、`tests/rendered-html.test.mjs`（呼吸灯断言改 doesNotMatch）、`Change_Log.md`；未新增或移动素材。
- 验证：ESLint 通过；`node --test tests/rendered-html.test.mjs` 2/2 通过；`vinext build` 生产构建通过。

### 02:06:00｜技能条防拉伸、豆子半径4改3px、血条改中点居中

- 技能条"被往上拉伸"排查：744 行 `transform: perspective(700px) rotateX(14deg)` 属于 `.mini-map`（选地图页小地图），与战场 HUD 无关；战场 HUD 无 scale/perspective。保险修复：圆豆加 `flex: 0 0 auto`，杜绝 flex 容器对其宽度/高度的任何压缩或拉伸，保持正圆。
- 圆豆半径由 4px 改为 3px（直径 8px→6px）；等级标与技能条右端间距保持 4px 不变（`.unit-level` left 维持 `calc(50% + 53.5px)`）。
- 血条（`.friendly-hp`）由旧的左对齐（left:10%/right:28%）改为与技能条同构造：以格子中点为起点左右各延伸 45% 单格长度（`left: calc(50% - 49.5px); width: 99px; right: auto`），并加 `box-sizing: border-box` 保证总宽精确 99px。
- 涉及：`app/globals.css`、`Art Materials/Friend Units/friend-units.css`、`tests/rendered-html.test.mjs`（豆子尺寸/等级标断言同步）、`Change_Log.md`；未新增或移动素材。
- 验证：ESLint 通过；`node --test tests/rendered-html.test.mjs` 2/2 通过；`vinext build` 生产构建通过。按约定未调用浏览器，圆豆是否仍"拉伸"及整体布局由用户手动启动游戏验收；若仍非正圆请截图描述。

### 01:58:16｜技能条布局规范：中点居中、限长、等级标右移、豆子缩至8px

- 技能条以该格子中点为起点，左右各延伸 45% 单格长度（容器 99px，`left: 50% + translateX(-50%)` 居中于格子中点）。
- 圆豆由 10px 缩小为 8px（半径 4px），10 个豆 + 2px 间距恰好贴合限长。
- 等级标（`.unit-level`）由格子右下角移至技能条右端外侧 4px 处（`left: calc(50% + 53.5px)`），垂直与条中心对齐（bottom -14px）。
- 涉及：`app/globals.css`、`Art Materials/Friend Units/friend-units.css`、`tests/rendered-html.test.mjs`（两处断言同步）、`Change_Log.md`；未新增或移动素材。
- 验证：ESLint 通过；`node --test tests/rendered-html.test.mjs` 2/2 通过；`vinext build` 生产构建通过；`git diff --check` 通过。按约定未调用浏览器，布局由用户手动启动游戏验收。

### 01:43:01｜技能条由方块改为圆豆

- 技能条格子由 6×6 圆角方块改为 10px 圆形豆（border-radius 50%），填充由线性渐变改为径向渐变（立体圆豆感），边框 2px 深色保留；10 个圆豆一排（gap 2px）。
- 层色逻辑不变：第 1 层橙、第 2 层绿覆盖、第 3 层紫预留；充能/回落/满充呼吸灯（按层变色）均保留。
- 涉及：`app/globals.css`、`tests/rendered-html.test.mjs`（尺寸断言同步）、`Change_Log.md`；未新增或移动素材。
- 验证：ESLint 通过；`node --test tests/rendered-html.test.mjs` 2/2 通过；`vinext build` 生产构建通过；`git diff --check` 通过。按约定未调用浏览器，技能豆观感由用户手动启动游戏验收。

### 01:28:02｜soyo攻击动画叠加技能绿色辉光

- 攻击帧动画（soyo-left-strike）优先级高于辉光动画，导致技能开启期间攻击时辉光被覆盖。修复：攻击 keyframes 每帧加 `filter: var(--attack-glow, none)`；左/右向攻击规则在 `unit-skill-active` 时注入 `--attack-glow`（淡绿辉光 + 轻微提亮），纯攻击（未开技能）保持无辉光。
- 涉及：`Art Materials/Friend Units/friend-units.css`、`Change_Log.md`；未新增或移动素材。
- 验证：ESLint 通过；`node --test tests/rendered-html.test.mjs` 2/2 通过；`vinext build` 生产构建通过；`git diff --check` 通过。按约定未调用浏览器，攻击+技能辉光叠加由用户手动启动游戏验收。

### 01:24:29｜技能条绿层条件修复、边框加深、满充辉光按层变色

- 修复 soyo 显示绿格：tier2（绿层）只在 `maxCharges >= 2` 时出现（`hasTier2` 判断），soyo（1 层）永远只显示橙层。
- 充能格子边框加深：橙 `#b85012`、绿 `#4f9e35`、紫（预留）`#7a3fb8`（原为半透明浅色看不清）。
- 满充呼吸灯辉光按满层数变色：1 层橙、2 层绿、3 层紫——`skill-charge-full-tierN` class + CSS 变量（`--charge-glow*`）驱动辉光与空格点亮色。
- 涉及：`app/Game.tsx`、`app/globals.css`、`Change_Log.md`；未新增或移动素材。
- 验证：ESLint 通过；`node --test tests/rendered-html.test.mjs` 2/2 通过；`vinext build` 生产构建通过；`git diff --check` 通过。按约定未调用浏览器，技能条观感由用户手动启动游戏验收。

### 01:21:04｜技能条第二层改绿色、格子外框加粗

- 技能条第 2 层由黄色改为绿色（绿色渐变 `#eaffcf→#9fe870→#57a83a` + 绿光，与橙色第 1 层区分明显）；预留第 3 层紫色样式（`charge-tier3`，暂未有单位使用）。
- 充能格子 5×5 → 6×6，边框 1px → 2px（外圈框加粗 1px，内部保留 2px 填充）。
- 涉及：`app/globals.css`、`tests/rendered-html.test.mjs`（格子尺寸断言同步）、`Change_Log.md`；未新增或移动素材。
- 验证：ESLint 通过；`node --test tests/rendered-html.test.mjs` 2/2 通过；`vinext build` 生产构建通过；`git diff --check` 通过。按约定未调用浏览器，技能条观感由用户手动启动游戏验收。

### 01:16:58｜受击动画去除染红（全单位）

- `.unit-hit` 的受击 keyframes 移除父级 filter 染红（brightness 2.6 + 红色 drop-shadow），仅保留左右抖动（translateX ±4%）；白红冲击波（`::before` + `friendly-hit-impact`）保留。
- 目的：父级 filter 会把整层立绘（含技能辉光等子元素效果）染红 220ms，去掉后受击不再覆盖辉光，所有单位通用。
- 涉及：`Art Materials/Friend Units/friend-units.css`、`Change_Log.md`；未新增或移动素材。
- 验证：ESLint 通过；`node --test tests/rendered-html.test.mjs` 2/2 通过；`vinext build` 生产构建通过；`git diff --check` 通过。按约定未调用浏览器，受击反馈由用户手动启动游戏验收。

### 01:13:39｜技能条改10格单条、第二层黄色覆盖（DNF血条式）

- 修正上一版"20 格"方案：技能条固定 10 格一条，time 型多层充能改为**叠加覆盖**（类似 DNF BOSS 血条）——tier1 橙色（第 1 次充能进度），tier2 黄色（第 2 次充能进度）从头部覆盖在橙色上；满 2 次时整条为黄。
- 开启时消耗最新充好的一层（黄优先）：磁暴满 2 次开启 → 黄条 10 格自然回落到 0、露出下层橙色（剩余 1 次）；只剩 1 次时开启 → 橙条 10→0 回落。
- 满充呼吸灯判定：time 型按 `skillCharges >= maxCharges`（soyo 1 次、磁暴 2 次），attack 型按原进度。
- 涉及：`app/Game.tsx`、`Change_Log.md`；未新增或移动素材。
- 验证：ESLint 通过；`node --test tests/rendered-html.test.mjs` 2/2 通过；`vinext build` 生产构建通过；`git diff --check` 通过。按约定未调用浏览器，技能条展示由用户手动启动游戏验收。

### 01:11:38｜技能槽改为一空输式10格条（多段储存黄色展示）

- soyo 与磁暴线圈的技能槽由"充能豆"改为一空输式 10 格/次技能条：soyo 每储存一次 10 格（maxCharges 由 2 调整为 1），磁暴每次 10 格、可存 2 次共 20 格（`segmentsPerCharge = 10`）。
- 充能随时间逐格增加（chargeTimer 进度 ×10，已储存次数满格）；开启时本次按剩余时间回落（10 格→0），已储存的额外次数保持满格（磁暴剩 1 次时后 10 格保持）。
- 多段储存用颜色区分：第 2 次充能以黄色展示（`.charge-tier2`：黄色渐变填充 + 黄边框），第 1 次保持橙色；满充呼吸灯（skill-charge-full）对 10/10 与 20/20 均生效。
- 涉及：`app/Game.tsx`、`Friend Units data/index.ts`（soyo maxCharges 1）、`app/globals.css`、`Change_Log.md`；未新增或移动素材。
- 验证：ESLint 通过；`node --test tests/rendered-html.test.mjs` 2/2 通过；`vinext build` 生产构建通过；`git diff --check` 通过。按约定未调用浏览器，技能条展示由用户手动启动游戏验收。

### 00:59:05｜soyo新增主动技能"RiNG红茶"

- soyo 新增技能【RiNG红茶】（图标 `Art Materials/skills/soyo_blacktea.png`）：time 充能型，20s 充能/次，最多 2 豆（初始满 2，充能豆样式复用磁暴线圈）；开启后消耗 1 豆，每 0.5 秒回复自身 20 HP、持续 8 秒（共约 320 HP），开启时身体泛淡绿色呼吸辉光（`soyo-skill-breathe` 1.4s 循环，攻击动画优先覆盖）。
- 实现：`UNIT_DATA.soyo.skill` 新增数据（duration/healInterval/healAmount/maxCharges/chargeInterval）；Unit 新增 `skillHealClock` 字段，tick 中开启期间按间隔结算回复（与自然回血叠加、上限 maxHp）；activateSkill time 分支对 soyo 特判（无需选敌直接开启，设置倒计时与技能名浮现）；trait 文案补充技能说明。
- 涉及：`Friend Units data/index.ts`、`app/Game.tsx`、`Art Materials/Friend Units/friend-units.css`、`tests/rendered-html.test.mjs`、`Change_Log.md`；素材为已存在文件（soyo_blacktea.png）。
- 验证：ESLint 通过；`node --test tests/rendered-html.test.mjs` 2/2 通过；`vinext build` 生产构建通过；`git diff --check` 通过。按约定未调用浏览器，技能效果由用户手动启动游戏验收。

### 00:29:34｜soyo右视图攻击动画（镜像左攻击）

- 新增 `.unit-melee[data-facing="right"].unit-melee-firing .soyo-sprite` 规则：复用 `soyo-left-strike` 帧动画（同样拉大渲染盒、固定 187px 尺寸、脚踩格底），通过 `transform: scaleX(-1)` 水平镜像实现右向攻击立绘。
- 涉及：`Art Materials/Friend Units/friend-units.css`、`Change_Log.md`；未新增或移动素材。
- 验证：ESLint 通过；`node --test tests/rendered-html.test.mjs` 2/2 通过；`vinext build` 生产构建通过；`git diff --check` 通过。按约定未调用浏览器，右向攻击动画由用户手动启动游戏验收。

### 00:25:06｜soyo攻击立绘完整显示（拉大渲染盒+固定尺寸）

- 按用户要求不迁就框：攻击时 `.soyo-sprite` 渲染盒拉大（left/right -5%、top -70px、bottom -20px，约 99×180px）容纳完整立绘；背景改用固定像素 `auto 187px`（不受盒大小影响），人物与平时立绘等高（约 116px）、脚踩格底（position center 5px），溢出格子不裁剪正常显示。
- 涉及：`Art Materials/Friend Units/friend-units.css`、`Change_Log.md`；未新增或移动素材。
- 验证：ESLint 通过；`node --test tests/rendered-html.test.mjs` 2/2 通过；`vinext build` 生产构建通过；`git diff --check` 通过。按约定未调用浏览器，攻击立绘观感由用户手动启动游戏验收。

### 00:23:17｜soyo攻击立绘宽度对齐（消除左右超框）

- 根因：auto 160% 时整图宽约 93.5px，超过平时立绘宽度 58.5px（帧图人物占宽 69%，与平时精灵帧占满 100% 比例不同），人物横向变宽造成左右超框。
- 修复：background-size 调为 `auto 145%`（人物宽约 59px 对齐平时、高约 105px 略矮 10%），position 按新高度重算为 `center -15px`（脚踩格底）。
- 涉及：`Art Materials/Friend Units/friend-units.css`、`Change_Log.md`；未新增或移动素材。
- 验证：ESLint 通过；`node --test tests/rendered-html.test.mjs` 2/2 通过；`vinext build` 生产构建通过；`git diff --check` 通过。按约定未调用浏览器，攻击立绘观感由用户手动启动游戏验收。

### 00:21:46｜soyo攻击立绘站位对齐（不超框）

- 说明：渲染盒不裁剪背景图，拉大盒子不影响立绘显示；超框来自人物位置偏移（center 55% 使头部顶出格子）。
- 修复：攻击 keyframes 中 `background-position` 改为 `center -37px`（按帧图人物占比 19.2%~82.6% 反推），使人物脚踩格底、头部与平时立绘对齐，`auto 160%` 保持人物等大。
- 涉及：`Art Materials/Friend Units/friend-units.css`、`Change_Log.md`；未新增或移动素材。
- 验证：ESLint 通过；`node --test tests/rendered-html.test.mjs` 2/2 通过；`vinext build` 生产构建通过；`git diff --check` 通过。按约定未调用浏览器，攻击立绘站位由用户手动启动游戏验收。

### 00:19:25｜soyo攻击立绘放大至与平时等大

- 根因：攻击帧图人物内容仅占画布约 62% 高度（上下 38% 透明留白），按 `auto 100%` 缩放后人物主体约 72px，明显小于平时立绘（约 117px）。
- 修复：keyframes 中 `background-size` 调为 `auto 160%`（整图高约 187px，人物主体约 116px，与平时立绘等大）；position 保持 `center 55%`。
- 涉及：`Art Materials/Friend Units/friend-units.css`、`Change_Log.md`；未新增或移动素材。
- 验证：ESLint 通过；`node --test tests/rendered-html.test.mjs` 2/2 通过；`vinext build` 生产构建通过；`git diff --check` 通过。按约定未调用浏览器，攻击立绘观感由用户手动启动游戏验收。

### 00:17:22｜修复soyo攻击立绘被横向拉伸（keyframes覆盖inline尺寸）

- 根因：soyo 立绘的 `directionalTachieStyle` 返回 inline `backgroundSize: 400% 100%`（4 帧精灵图专用），inline 优先级高于 CSS 类规则，导致攻击帧图（单张）被横向放大 4 倍拉伸并溢出渲染盒。
- 修复：`background-size: auto 100%` 与 `background-position: center 55%` 移入 `soyo-left-strike` 的每个关键帧（CSS 动画属性优先级高于 inline 样式），攻击期间立绘高度对齐盒子、宽度按图比例、不再拉伸溢出。
- 涉及：`Art Materials/Friend Units/friend-units.css`、`Change_Log.md`；未新增或移动素材。
- 验证：ESLint 通过；`node --test tests/rendered-html.test.mjs` 2/2 通过；`vinext build` 生产构建通过；`git diff --check` 通过。按约定未调用浏览器，攻击立绘观感由用户手动启动游戏验收。

### 00:14:22｜修复soyo左视图攻击立绘超框

- 攻击帧图（887×1774 瘦高全身图）原用 `background-size: contain`，在单位立绘盒子（一地图格大小，不裁剪内容）内完整缩放后立绘过小且视觉偏位，像超出格子；改为 `auto 100%`（高度对齐盒子 100%，宽度按图比例 1:2 居中，不横向溢出）+ `background-position: center 55%`（主体略偏上，贴合站位）。
- 涉及：`Art Materials/Friend Units/friend-units.css`、`Change_Log.md`；未新增或移动素材。
- 验证：ESLint 通过；`node --test tests/rendered-html.test.mjs` 2/2 通过；`vinext build` 生产构建通过；`git diff --check` 通过。按约定未调用浏览器，攻击立绘观感由用户手动启动游戏验收。

### 00:10:12｜新增帧图拼GIF工具并生成soyo攻击GIF素材

- 新增无依赖 Node 工具 `便利小工具/帧图拼GIF.mjs`：PNG 解码（8bit RGB/RGBA/调色板/灰度）+ GIF89a 编码（256 色全局调色板、透明索引、每帧独立延迟、LZW 压缩、循环播放）。
- 用 soyo_fight_fixed_01~04.png（887×1774）生成 `Art Materials/Friend Units/soyo/Soyo_fight_attack.gif`：4 帧循环，帧延迟 0.2/0.2/0.1/0.1s（已解析验证），供后续 soyo 攻击动画调用（当前 CSS 帧动画实现暂不替换）。
- 涉及：`便利小工具/帧图拼GIF.mjs`、`Art Materials/Friend Units/soyo/Soyo_fight_attack.gif`（新素材）、`Change_Log.md`。
- 验证：工具运行并成功解析验证 GIF 帧结构与延迟；新增独立工具与素材，不影响构建与测试。

### 00:07:48｜soyo 左视图攻击帧动画

- soyo 左视图（data-facing="left"）攻击动画改用 `soyo_fight_fixed_01~04.png` 四帧立绘切换（替代原通用 melee 突进动画）：`soyo-left-strike` 600ms 硬切帧——帧1/帧2 各停留 0.2s（0~33.3%、33.3~66.7%），帧3→帧4 各停留 0.1s（66.7~83.3%、83.3~100%），结束后回正常立绘；期间背景图 contain 居中覆盖。
- 实现：4 帧图 `?url` import 注入战斗容器 CSS 变量 `--soyo-fight-1~4`；`friend-units.css` 新增 `.unit-melee[data-facing="left"].unit-melee-firing .soyo-sprite` 规则（更具体选择器覆盖通用突进动画），冲击特效（::after）保留。
- 涉及：`app/Game.tsx`、`Art Materials/Friend Units/friend-units.css`、`Change_Log.md`；素材为已存在文件（soyo_fight_fixed 系列），未新增或移动。
- 验证：ESLint 通过；`node --test tests/rendered-html.test.mjs` 2/2 通过；`vinext build` 生产构建通过；`git diff --check` 通过。按约定未调用浏览器，攻击动画由用户手动启动游戏验收。

## 2026-08-20

### 23:52:05｜新增素材路径追踪工具

- 新增自包含 Node 工具 `便利小工具/素材路径追踪.mjs`，实现素材引用自动追踪：
  - `scan`：扫描 app / Friend Units data / Enemy data / map / desktop / Art Materials / Sound Materials / tests 下代码对 Art/Sound Materials 的引用，按素材列出引用位置（文件:行 + 原文）。
  - `check`：校验所有引用路径对应素材是否存在，报告失效引用（可用于"挪完素材自查断引用"）。
  - `move 旧路径 新路径`：移动素材文件并自动更新项目内全部引用（保留 ../ 前缀与 ?url 后缀），报告改动文件与处数。
  - 支持相对前缀解析、双扩展名（如 sugar_pix.png.png）、自动跳过 node_modules/dist/release/.git 等。
- 验证：工具 `check` 对当前项目 45 个被引用素材全部有效（顺带验证了上一步素材收纳后的引用完整性）；`scan` 输出正常。新增独立工具文件，不影响构建与测试。
- 涉及：`便利小工具/素材路径追踪.mjs`、`Change_Log.md`。

### 23:50:18｜Friend Units 素材按角色收纳分类

- `Art Materials/Friend Units/` 按角色建立子文件夹收纳素材：
  - `soyo/`：soyo.png、soyo sprite.png、Soyo_fight_sprite_sample.png、Soyo_fight01~04.png、soyo_fight_fixed_01~04.png
  - `tower/`：magnetic storm coil.png（磁暴线圈）
  - `elf/`：elf.png、elf_left/right/back_view.png（精灵奶妈四视图）
  - `korea_army/`：ks_front/back/right/left.png（一空输四视图）
  - `anon/`：anon_sugar_laugh.png（爱音糖笑）
  - 样式文件 friend-units.css 保留在根目录。
- 引用修正：`Friend Units data/index.ts` 10 处 `?url` import 路径、`app/Game.tsx` 1 处（anon_sugar_laugh）同步改为子目录路径；friend-units.css 无直接图片路径（走 CSS 变量），测试断言 2 处路径同步更新。
- 涉及：`Art Materials/Friend Units/`（移动素材，无新增删除）、`Friend Units data/index.ts`、`app/Game.tsx`、`tests/rendered-html.test.mjs`、`Change_Log.md`。
- 验证：ESLint 通过；`node --test tests/rendered-html.test.mjs` 2/2 通过；`vinext build` 生产构建通过（校验全部资源路径有效）；`git diff --check` 通过。按约定未调用浏览器，游戏内立绘由用户手动启动验收。

### 23:32:35｜切分Soyo战斗精灵图为4帧素材

- 将 `Art Materials/Friend Units/Soyo_fight_sprite_sample.png`（2050×767）按 4 等分（每帧 512×767）切分为 `Soyo_fight01.png` ~ `Soyo_fight04.png`（同目录），其中第一帧做了水平左右翻转后保存。
- 素材：新增 `Art Materials/Friend Units/Soyo_fight01~04.png`（已确认 4 帧均有内容）；当前无代码引用，供后续战斗动画使用。
- 涉及：`Change_Log.md`；素材操作（系统绘图生成），无代码改动，未跑构建验证。

### 21:30:07｜商店娘头顶新增对话框气泡

- 商店娘立绘外包一层 `.shop-hime-wrap`（承接原绝对定位），立绘上方新增 `.shop-bubble` 对话框：圆角本体（12px 圆角、深色底、边框、投影），`::after` 绘制下方尖角（三角形）指向商店娘头顶，预设文本"要买点什么嘛？"。
- 涉及：`app/Game.tsx`、`app/globals.css`、`tests/rendered-html.test.mjs`、`Change_Log.md`；未新增或移动素材。
- 验证：ESLint 通过；`node --test tests/rendered-html.test.mjs` 2/2 通过；`vinext build` 生产构建通过；`git diff --check` 通过。按约定未调用浏览器，气泡外观由用户手动启动游戏验收。

### 21:19:44｜摇杆标签改"拖拽移图"、单位详情新增信息描述框

- 右上角地图摇杆标签由"MAP"改为"拖拽移图"。
- 战场单位详情面板（已部署）在升级/撤退按钮上方新增 `.inspector-info` 单位信息描述框：显示 `UNIT_DATA[kind].trait` 特性文案（含换行支持），面板 grid 由 4 行扩展为 5 行（info 占第 4 行、actions 移至第 5 行）。
- 涉及：`app/Game.tsx`、`app/globals.css`、`tests/rendered-html.test.mjs`、`Change_Log.md`；未新增或移动素材。
- 验证：ESLint 通过；`node --test tests/rendered-html.test.mjs` 2/2 通过；`vinext build` 生产构建通过；`git diff --check` 通过。按约定未调用浏览器，界面由用户手动启动游戏验收。

### 21:13:57｜商店金币图标改用专用类

- 金币图标不再复用 `i.currency-coin`（其 `background` 简写含 `var(--art-ui-coin)`，商店页无该变量时声明失效），改为专用类 `.shop-item-coin`：独立 background 长属性 + 内联背景图，15×15 带金色光晕。
- 涉及：`app/Game.tsx`、`app/globals.css`、`Change_Log.md`；未新增或移动素材。
- 验证：ESLint 通过；`node --test tests/rendered-html.test.mjs` 2/2 通过；`vinext build` 生产构建通过；`git diff --check` 通过。按约定未调用浏览器，图标显示由用户手动启动游戏验收。

### 21:12:42｜修复商店金币图标不显示

- 商店商品价格的金币 icon 原依赖 CSS 变量 `--art-ui-coin`，该变量只注入在战斗界面容器，商店页取不到导致图标缺失；改为 icon 上直接 inline `backgroundImage: url(coinArtUrl)`，不再依赖战斗容器变量。
- 涉及：`app/Game.tsx`、`Change_Log.md`；未新增或移动素材。
- 验证：ESLint 通过；`node --test tests/rendered-html.test.mjs` 2/2 通过；`vinext build` 生产构建通过；`git diff --check` 通过。按约定未调用浏览器，图标显示由用户手动启动游戏验收。

### 21:11:22｜商品价格改为金币显示

- 商店商品"猿石"价格由"道具 · 未定价"改为"100 金币"：左侧复用现有金币 icon（`i.currency-coin`，素材 `Art Materials/ui/coin.png`，`--art-ui-coin` 已注入），`.shop-item-cost` 改为 flex 排列（icon + 文字 5px 间距）。
- 涉及：`app/Game.tsx`、`app/globals.css`、`Change_Log.md`；未新增或移动素材。
- 验证：ESLint 通过；`node --test tests/rendered-html.test.mjs` 2/2 通过；`vinext build` 生产构建通过；`git diff --check` 通过。按约定未调用浏览器，视觉效果由用户手动启动游戏验收。

### 21:07:53｜商店商品网格与首个商品"猿石"

- 商店主框内容由占位按钮改为商品网格 `.shop-grid`（一行 5 列，内容宽约 860px，每格约 157px 正方形）：商品框 `.shop-item` 为 `aspect-ratio: 1/1` 正方形，内含素材图（62% 区域）+ 名称 + 价格标签，虚线边框悬停荧光绿高亮；`.shop-frame` 覆盖为 block 布局容纳网格。
- 首个商品"猿石"（素材 `Art Materials/ui/monkey_stone.png`），标注"道具 · 未定价"。
- 涉及：`app/Game.tsx`、`app/globals.css`、`tests/rendered-html.test.mjs`、`Change_Log.md`；素材为已存在文件，未新增或移动。
- 验证：ESLint 通过；`node --test tests/rendered-html.test.mjs` 2/2 通过；`vinext build` 生产构建通过；`git diff --check` 通过。按约定未调用浏览器，商品框观感由用户手动启动游戏验收。

### 21:03:28｜去掉商店娘框的背景与边框

- `.shop-hime` 移除边框、圆角、暗色背景底与投影，背景改为 `transparent center / contain no-repeat`（仅保留立绘本身，动画不变）。
- 涉及：`app/globals.css`、`Change_Log.md`；未新增或移动素材。
- 验证：ESLint 通过；`node --test tests/rendered-html.test.mjs` 2/2 通过；`vinext build` 生产构建通过；`git diff --check` 通过。按约定未调用浏览器，视觉效果由用户手动启动游戏验收。

### 21:00:50｜商店主框与分割线对齐、商店娘独立成框

- 商店主框 `.shop-layout` 宽度收窄为 min(980px, 100%) 并居中，左右端点与上方 header 分割线对齐；容器 `.hub-placeholder-wide` 加宽至 min(1360px, 100%) 为右侧留位。
- 商店娘移出主框：`.shop-hime` 独立成框（保留边框/阴影），绝对定位在主框右侧 24px 外、垂直居中（left: calc(100% + 24px) / top 50% / translateY(-50%)）；主框不再为看板娘预留 padding。
- 涉及：`app/globals.css`、`tests/rendered-html.test.mjs`、`Change_Log.md`；未新增或移动素材。
- 验证：ESLint 通过；`node --test tests/rendered-html.test.mjs` 2/2 通过；`vinext build` 生产构建通过；`git diff --check` 通过。按约定未调用浏览器，布局由用户手动启动游戏验收。

### 20:59:20｜商店看板娘改为SH-03/04两帧循环

- 看板娘动画由 5 帧双向循环改为两帧规则循环：`@keyframes shop-hime-frames` 以 4s 为一轮，0–75% 播放 SH-03（3s），75–100% 播放 SH-04（1s），循环往复；动画时长 1.8s → 4s（steps(1, end)）。
- 涉及：`app/globals.css`、`Change_Log.md`；未新增或移动素材。
- 验证：ESLint 通过；`node --test tests/rendered-html.test.mjs` 2/2 通过；`vinext build` 生产构建通过；`git diff --check` 通过。按约定未调用浏览器，看板娘动画由用户手动启动游戏验收。

### 20:56:55｜商店页布局细化：内容下移、高度缩减、看板娘独立定位

- 内容板块上移量 -100px 调整为 -50px（下调 50px）；主框高度 840px → 790px（底部减少 50px）。
- 看板娘改为独立容器：`.shop-hime` 绝对定位（right: 0 / top: 50% / translateY(-50%)）在商店区域右侧垂直居中，不再参与主框宽度计算；主框 `.shop-frame` 恢复满宽（width 100%），右侧 padding-right: 330px 为看板娘留位。
- 涉及：`app/globals.css`、`tests/rendered-html.test.mjs`、`Change_Log.md`；未新增或移动素材。
- 验证：ESLint 通过；`node --test tests/rendered-html.test.mjs` 2/2 通过；`vinext build` 生产构建通过；`git diff --check` 通过。按约定未调用浏览器，布局由用户手动启动游戏验收。

### 20:54:25｜商店页调整：看板娘缩小、主框恢复原宽

- 看板娘 `.shop-hime` 由 480×480 缩小为 300×300（原尺寸过大）。
- 商店容器新增 `.hub-placeholder-wide`（min(1200px, 100%)）：主框宽度从被看板娘挤占后的约 376px 恢复为约 876px（内容约 816px，与角色页原宽基本一致），高度 840px 保持。
- 涉及：`app/globals.css`、`app/Game.tsx`、`Change_Log.md`；未新增或移动素材。
- 验证：ESLint 通过；`node --test tests/rendered-html.test.mjs` 2/2 通过；`vinext build` 生产构建通过；`git diff --check` 通过。按约定未调用浏览器，布局由用户手动启动游戏验收。

### 20:50:58｜商店看板娘素材更换为SH01~SH05

- 看板娘 5 帧素材由 `shop hime01~05.png` 更换为 `Art Materials/Other Units/SH01~SH05.png`（import 与 CSS 变量注入同步，动画帧序不变）。
- 涉及：`app/Game.tsx`、`tests/rendered-html.test.mjs`、`Change_Log.md`；素材为已存在文件，未新增或移动。
- 验证：ESLint 通过；`node --test tests/rendered-html.test.mjs` 2/2 通过；`vinext build` 生产构建通过；`git diff --check` 通过。按约定未调用浏览器，看板娘外观由用户手动启动游戏验收。

### 20:49:53｜修复商店大框横向滚动（改为仅上下滚动）

- 商店大框 `.shop-frame` 因 flex 子项默认 `min-width: auto` 被 grid 内容撑宽，配合 overflow-y 触发横向滚动条；修复：增加 `min-width: 0` 允许收缩、显式 `overflow-x: hidden`，仅保留上下滚动。
- 涉及：`app/globals.css`、`Change_Log.md`；未新增或移动素材。
- 验证：ESLint 通过；`node --test tests/rendered-html.test.mjs` 2/2 通过；`vinext build` 生产构建通过；`git diff --check` 通过。按约定未调用浏览器，滚动方向由用户手动启动游戏验收。

### 20:48:03｜商店页内容板块上移100px并支持下拉滚动

- 商店页 `.shop-layout` 整体上移 100px（margin-top: -100px）；主板块 `.shop-frame` 由 min-height 改为固定 height 840px + `overflow-y: auto`，内容超出时可下拉滚动（含细滚动条样式：8px 半透明滑块）。
- 涉及：`app/globals.css`、`tests/rendered-html.test.mjs`、`Change_Log.md`；未新增或移动素材。
- 验证：ESLint 通过；`node --test tests/rendered-html.test.mjs` 2/2 通过；`vinext build` 生产构建通过；`git diff --check` 通过。按约定未调用浏览器，布局与滚动由用户手动启动游戏验收。

### 20:43:16｜商店占位页：主板块加高2倍并加入看板娘动态立绘

- 商店占位页布局改为左右分栏（`.shop-layout`）：主板块 `.shop-frame` 高度约为角色页大框的 2 倍（min-height 840px，含 3 个空按钮）；右侧新增看板娘动态立绘 `.shop-hime`（480×480 面板，读取 `Art Materials/Other Units/shop hime01~05.png`）。
- 看板娘动画：1→2→3→4→5→4→3→2→1 双向循环（`@keyframes shop-hime-frames`，steps 硬切），每秒 5 帧（每帧 0.2s，一轮 1.8s）；5 帧背景通过 `--shop-hime-1~5` CSS 变量注入。
- 涉及：`app/Game.tsx`、`app/globals.css`、`tests/rendered-html.test.mjs`、`Change_Log.md`；素材为已存在文件（Art Materials/Other Units），未新增或移动。
- 验证：ESLint 通过；`node --test tests/rendered-html.test.mjs` 2/2 通过；`vinext build` 生产构建通过；`git diff --check` 通过。按约定未调用浏览器，看板娘动画与布局由用户手动启动游戏验收。

### 18:57:04｜新增行动中心（新游戏入口：战斗/商店/角色）

- 主菜单"新游戏"不再直达选地图，改为进入"行动中心"（`hub` 界面，新增 `Screen` 值）：三个板块【战斗】【商店】【角色】，数据驱动于 `HUB_SECTIONS`（后续追加板块只需加一项）。
- 点【战斗】→ 跳转现有选地图页（levels）；【商店】【角色】→ 各自占位页：大框（`.hub-placeholder-frame`，类似战场面板的深色底+边框）内含 3 个空按钮（`hub-empty-slot`，disabled，编号+待定功能标签），占位页可返回行动中心。
- 涉及：`app/Game.tsx`、`app/globals.css`、`tests/rendered-html.test.mjs`、`Change_Log.md`；未新增或移动素材。
- 验证：ESLint 通过；`node --test tests/rendered-html.test.mjs` 2/2 通过；`vinext build` 生产构建通过；`git diff --check` 通过。按约定未调用浏览器，界面流转由用户手动启动游戏验收。

### 16:50:21｜死亡特效时长调整为0.5s

- 死亡闪烁特效时长 0.3s → 0.5s：`UNIT_DEATH_FLASH_DURATION` 与 `unit-death-flash` 动画（500ms）同步；占格时长随之延长。
- 涉及：`app/Game.tsx`、`Art Materials/effects/effects.css`、`tests/rendered-html.test.mjs`、`Change_Log.md`；未新增或移动素材。
- 验证：ESLint 通过；`node --test tests/rendered-html.test.mjs` 2/2 通过；`vinext build` 生产构建通过；`git diff --check` 通过。按约定未调用浏览器，特效观感由用户手动启动游戏验收。

### 16:49:31｜我方单位费用下调与一空输攻击调整

- soyo 部署费用 15 → 10 DP；精灵奶妈 18 → 16 DP；一空输 30 → 28 DP（`UNIT_DATA[].cost`）。
- 一空输各等级攻击力 -5：35/55/75 → 30/50/70（每级差值仍 +20），其他属性不变。
- 涉及：`Friend Units data/index.ts`、`Friend Units data/korea_army.ts`、`tests/rendered-html.test.mjs`、`Change_Log.md`；未新增或移动素材。
- 验证：ESLint 通过；`node --test tests/rendered-html.test.mjs` 2/2 通过；`vinext build` 生产构建通过；`git diff --check` 通过。按约定未调用浏览器，经济节奏由用户手动启动游戏验收。

### 16:46:40｜死亡动画期间单位暂占格子

- 按死亡语义补全：死亡瞬间即判定死亡（不可选中、不参与攻击/阻挡/互动，奖励与击杀计数立即结算），`dying` 仅为 0.3s 死亡动画的视觉数据；补充例外——死亡动画期间该单位仍**暂时占用原格子**：`isValidPlacement` 增加 `battle.dying` 占用判定，点击/拖拽部署与部署预览均不可落在死亡动画中的格子上（动画结束即释放）。
- 涉及：`app/Game.tsx`、`Change_Log.md`；未新增或移动素材。
- 验证：ESLint 通过；`node --test tests/rendered-html.test.mjs` 2/2 通过；`vinext build` 生产构建通过；`git diff --check` 通过。按约定未调用浏览器，部署占格行为由用户手动启动游戏验收。

### 16:45:10｜敌我单位新增死亡闪烁特效

- 新增死亡特效：敌我单位死亡时立绘不立即消失，在死亡位置保留 0.3s，快速闪两道白光后淡出消失（`UNIT_DEATH_FLASH_DURATION = 0.3`，keyframes `unit-death-flash`：12%/36% 亮度拉到 4.5 且去饱和成白光，随后淡出）。
- 实现：Battle 新增 `dying: DyingEntity[]`（记录死亡瞬间位置/朝向/variant/viola 阶段），战斗 tick 中敌人死亡（发奖/计数后）与我方单位死亡时入列并计时递减；GameMap 新增 `.dying-layer` 渲染，复用各单位立绘节点（`enemyDyingSprite`/`friendlyDyingSprite` 辅助函数，viola 按死亡阶段选图、我方含四视图朝向），层级与原单位一致（battleEntityLayer）。
- 死亡奖励/击杀计数/死亡语音仍在死亡瞬间结算，仅视觉延迟 0.3s；漏怪（走到终点）不触发特效。
- 涉及：`app/Game.tsx`、`Art Materials/effects/effects.css`、`tests/rendered-html.test.mjs`、`Change_Log.md`；未新增或移动素材。
- 验证：ESLint 通过；`node --test tests/rendered-html.test.mjs` 2/2 通过；`vinext build` 生产构建通过；`git diff --check` 通过。按约定未调用浏览器，死亡特效观感由用户手动启动游戏验收。

### 16:40:47｜我方单位技能说明独立板块

- 单位检视面板（预部署与已部署两处）新增技能说明板块 `.unit-skill-note`：样式与敌军档案的 `enemy-skill-note` 同构（左侧 3px 竖条 + 顶部小标签 + 技能名 + 说明），配色改为我方荧光绿（acid）；仅在有技能的单位（磁暴线圈·闪电风暴、一空输·电棍过载）显示，内容读取 `UNIT_DATA[kind].skill.name/description`，说明文字支持换行（pre-line）。
- 涉及：`app/Game.tsx`、`app/globals.css`、`tests/rendered-html.test.mjs`、`Change_Log.md`；未新增或移动素材。
- 验证：ESLint 通过；`node --test tests/rendered-html.test.mjs` 2/2 通过；`vinext build` 生产构建通过；`git diff --check` 通过。按约定未调用浏览器，视觉效果由用户手动启动游戏验收。

### 16:39:20｜加强满充能呼吸灯效果

- 一空输满充能呼吸灯加强：呼吸周期 1.6s → 1.2s；辉光由单层 3~11px 改为三重 drop-shadow（6px + 18px + 34px 橙色光晕）明暗呼吸；充满时未填充格也点亮为半透明橙（整条通亮），带 300ms 过渡。
- 涉及：`app/globals.css`、`Change_Log.md`；未新增或移动素材。
- 验证：ESLint 通过；`node --test tests/rendered-html.test.mjs` 2/2 通过；`vinext build` 生产构建通过；`git diff --check` 通过。按约定未调用浏览器，视觉效果由用户手动启动游戏验收。

### 16:37:00｜一空输技能充能格子改方形、深边框、满充呼吸灯

- 一空输技能充能格子（skill-charge-segments）：由 4×7 竖条改为 5×5 正方形；边框保留 1px 但颜色加深（`rgba(255,124,26,.8)`）；格子间距 1px → 2px。
- 新增满充能呼吸灯：充能满（10/10）时加 `skill-charge-full` 类，触发 1.6s 橙色背光呼吸动画（drop-shadow 3px→11px 明暗交替）；仅作用于攻击充能型（一空输），time 型充能豆不受影响。
- 涉及：`app/globals.css`、`app/Game.tsx`、`tests/rendered-html.test.mjs`、`Change_Log.md`；未新增或移动素材。
- 验证：ESLint 通过；`node --test tests/rendered-html.test.mjs` 2/2 通过；`vinext build` 生产构建通过；`git diff --check` 通过。按约定未调用浏览器，视觉效果由用户手动启动游戏验收。

### 05:20:32｜exe 更换应用图标并重新打包

- electron-builder `build.win.icon` 指向 `ICONs/Anon_MilkDragon_pix.png`（1254×1254，构建时自动转换嵌入）；重新打包生成 `release\抽象塔防demo v1.2.exe`（145.7MB，已确认 exe 图标可提取，非默认 Electron 图标）。
- 涉及：`package.json`、`Change_Log.md`；素材为已存在文件，未新增或移动。
- 验证：`npm run pack:win` 成功；图标嵌入以资源文件方式确认（ExtractAssociatedIcon 32×32 图标存在），视觉效果由用户查看 exe 图标验收。

### 05:12:05｜版本号升级至1.2并打包

- package.json 版本号 1.0.0 → 1.2.0；electron-builder 的 productName 与 artifactName 同步更新为"抽象塔防demo v1.2"，产物为 `release\抽象塔防demo v1.2.exe`（便携版 x64）。
- 涉及：`package.json`、`Change_Log.md`；未新增或移动素材。
- 验证：`npm run pack:win`（Vite 桌面构建 + electron-builder）成功产出 exe；ESLint 与测试不受版本号改动影响（此前已验证 2/2 通过）。桌面 exe 由用户启动验收。

### 05:07:07｜敌军档案文案支持换行

- 敌军档案文案（trait / skillDescription）展示处支持 `\n` 换行：新增 `.blueprint-text { white-space: pre-line }`，应用到资料库技能说明与特性、关卡预览敌军情报的技能说明与特性共 4 处 `<p>`；pre-line 同时保留手动换行与长文本自动折行。
- 涉及：`app/Game.tsx`、`app/globals.css`、`Change_Log.md`；未新增或移动素材。
- 验证：ESLint 通过；`node --test tests/rendered-html.test.mjs` 2/2 通过；`vinext build` 生产构建通过；`git diff --check` 通过。按约定未调用浏览器，换行效果由用户手动启动游戏验收。

### 05:04:08｜敌军档案文字迁入 Enemy data 各数据文件

- 敌军档案（图鉴/情报文字：id、name、role、icon、skillName、skillDescription、trait）从 `app/Game.tsx` 的 `ENEMY_BLUEPRINTS` 数组迁入各怪物数据文件：每个 `Enemy data/*.ts` 新增 `XXX_BLUEPRINT` 导出（新增 `EnemyBlueprint` 类型，含 `kind` 字段），`Enemy data/index.ts` 汇总导出 `ENEMY_BLUEPRINTS`。
- 数值引用保持数据驱动：叮咚鸡袋鼠击描述引用本文件 `DINGDONG_STATS`，viola 燃烧瓶/转阶段描述引用本文件 `VIOLA_MOLOTOV`/`VIOLA_PHASE2`，数值改动自动同步文案。
- `app/Game.tsx` 改为从 `../Enemy data` 导入 `ENEMY_BLUEPRINTS` 并删除本地定义；`enemyProfileFromBlueprint`、`enemyRosterForLevel`、`ALL_ENEMY_PROFILES` 逻辑不变（数组元素类型变为 `EnemyBlueprint`）。
- 涉及：`Enemy data/types.ts`、`Enemy data/cowcome.ts`、`Enemy data/dingdong.ts`、`Enemy data/shuodedaoli.ts`、`Enemy data/shuodedaoli-stone.ts`、`Enemy data/viola.ts`、`Enemy data/dagou.ts`、`Enemy data/lanlao.ts`、`Enemy data/index.ts`、`app/Game.tsx`、`tests/rendered-html.test.mjs`、`Change_Log.md`；未新增或移动素材。
- 验证：ESLint 通过；`node --test tests/rendered-html.test.mjs` 2/2 通过；`vinext build` 生产构建通过；`git diff --check` 通过。按约定未调用浏览器，图鉴/情报展示由用户手动启动游戏验收。

### 04:57:36｜viola 阻挡占用调整为2

- viola 阻挡占用 `blockCost` 1 → 2（与说的道理·石同级，作为 BOSS 单位占用 2 个阻挡位）。
- 涉及：`Enemy data/viola.ts`、`tests/rendered-html.test.mjs`、`Change_Log.md`；未新增或移动素材。
- 验证：ESLint 通过；`node --test tests/rendered-html.test.mjs` 2/2 通过；`vinext build` 生产构建通过；`git diff --check` 通过。按约定未调用浏览器，实际手感由用户手动启动游戏验收。

### 04:56:03｜调整四类敌人移速

- 说的道理与说的道理·石移速 0.58 → 0.7；牛来移速 0.82 → 1；叮咚鸡移速 0.82 → 1（各 `baseSpeed`，地图等级成长不变）。
- 涉及：`Enemy data/shuodedaoli.ts`、`Enemy data/shuodedaoli-stone.ts`、`Enemy data/cowcome.ts`、`Enemy data/dingdong.ts`、`Change_Log.md`；未新增或移动素材。
- 验证：ESLint 通过；`node --test tests/rendered-html.test.mjs` 2/2 通过；`vinext build` 生产构建通过；`git diff --check` 通过。按约定未调用浏览器，实际节奏由用户手动启动游戏验收。

### 04:54:38｜叮咚鸡强化平A三倍伤害、攻速上调至1.6/s

- 叮咚鸡袋鼠击（强化普通攻击，每 3 击一次）伤害倍率 2 → 3；普通攻击间隔 `0.82/1.2`（≈0.683s）调整为 0.625s（攻速 1.6/s）。
- 涉及：`Enemy data/dingdong.ts`、`tests/rendered-html.test.mjs`、`Change_Log.md`；未新增或移动素材。
- 验证：ESLint 通过；`node --test tests/rendered-html.test.mjs` 2/2 通过；`vinext build` 生产构建通过；`git diff --check` 通过。按约定未调用浏览器，实际强度由用户手动启动游戏验收。

### 04:50:14｜单位信息改生命恢复、默认音量30、叮咚鸡语音降为80%

- 我方单位信息列表（预部署与已部署详情）去掉"范围"项，改为"生命恢复"（显示 `FRIENDLY_HP_REGEN`=5/s，全体单位自然回血数值）；删除不再使用的 `unitRangeLabel` 辅助函数。
- 全局默认音量（无存档时的 `DEFAULT_AUDIO_SETTINGS.master`）由 100 调整为 30。
- 叮咚鸡语音单独音量倍率新增 `DINGDONG_VOLUME_SCALE = 0.8`：初始音频初始化与设置界面改音量两处均从统一角色音量中剔除，单独按 80% 应用（参照说到的理 0.6 的先例）。
- 涉及：`app/Game.tsx`、`tests/rendered-html.test.mjs`、`Change_Log.md`；未新增或移动素材。
- 验证：ESLint 通过；`node --test tests/rendered-html.test.mjs` 2/2 通过；`vinext build` 生产构建通过；`git diff --check` 通过。按约定未调用浏览器，界面与音量由用户手动启动游戏验收。

### 04:45:48｜修复点部署黑屏（maxDeployments 作用域错误）

- 修复"进入战斗后点击部署按钮黑屏"：上一轮把地图格子部署合法性判断改为 `isValidPlacement(..., maxDeployments)` 时，该处位于独立子组件 `GameMap` 内，而 `maxDeployments` 只定义在 `Game` 主组件作用域，`selectedKind` 置为有效值后渲染即抛 `maxDeployments is not defined` 导致 React 崩溃黑屏。
- 修复：`GameMap` 新增 `maxDeployments` prop（类型 `number`），调用处传入主组件的修正后上限；其他引用均在主组件作用域内，无需改动。
- 涉及：`app/Game.tsx`、`Change_Log.md`；未新增或移动素材。
- 验证：ESLint 通过；`node --test tests/rendered-html.test.mjs` 2/2 通过；`vinext build` 生产构建通过；`git diff --check` 通过。按约定未调用浏览器，修复后部署流程由用户启动游戏或新打包的 exe 验收。

### 04:33:29｜难度确认框加大并调大描述字号

- 难度确认框面板宽度 460px → 580px，内边距加大，标题微调至 36px；描述文本 15px → 20px。
- 涉及：`app/globals.css`、`Change_Log.md`；未新增或移动素材。
- 验证：ESLint 通过；`node --test tests/rendered-html.test.mjs` 2/2 通过；`vinext build` 生产构建通过；`git diff --check` 通过。按约定未调用浏览器，弹窗视觉效果由用户手动启动游戏验收。

### 04:32:32｜部署上限难度修正更正：-1 归属绝境

- 更正难度部署上限修正：一般作战 +1、突袭作战不变（仍为地图上限 9）、绝境作战 -1（修正表 `normal: 1, strike: 0, hopeless: -1`）。
- 难度确认框描述由数据驱动自动同步（突袭显示"部署人数上限不变"，绝境显示"部署人数上限 -1"）。
- 涉及：`app/Game.tsx`、`tests/rendered-html.test.mjs`、`Change_Log.md`；未新增或移动素材。
- 验证：ESLint 通过；`node --test tests/rendered-html.test.mjs` 2/2 通过；`vinext build` 生产构建通过；`git diff --check` 通过。按约定未调用浏览器，各难度部署数由用户手动启动游戏验收。

### 04:31:01｜新增难度确认弹窗

- 关卡预览中点击三个难度按钮后不再直接进图，改为先在画面中央弹出难度确认框：35% 半透明遮罩 + 背景 8px 高斯模糊，面板显示该难度信息（大字加粗标题如"一般作战" + 由数值倍率与部署上限修正动态生成的描述文本，如"该模式下，怪物数值为标准值的 80%，且部署人数上限 +1。"），底部"返回"与"进入战斗"两个按钮；点击遮罩空白处或 Esc 也可关闭。
- 新增 `difficultyDescription()` 数据驱动描述与 `difficulty-confirm-*` 样式；LevelSelect 增加 `confirmDifficulty` 状态，三个难度按钮改为先打开确认框，"进入战斗"才回调 `onSelect`。
- 涉及：`app/Game.tsx`、`app/globals.css`、`tests/rendered-html.test.mjs`、`Change_Log.md`；未新增或移动素材。
- 验证：ESLint 通过；`node --test tests/rendered-html.test.mjs` 2/2 通过；`vinext build` 生产构建通过；`git diff --check` 通过。按约定未调用浏览器，弹窗视觉与交互由用户手动启动游戏验收。

### 04:27:35｜难度部署上限修正与绝境数值下调

- 部署上限按难度修正（叠加在地图 maxDeployments 之上）：一般作战 +1、突袭作战 -1、绝境作战不变（新增 `DIFFICULTY_DEPLOYMENT_MODIFIER`）。`isValidPlacement` 增加 maxDeployments 参数，部署校验、拖拽部署、顶部部署量显示、部署按钮禁用全部按修正后上限执行。
- 绝境作战（hopeless）敌人数值倍率 1.5 → 1.3（HP 与攻击同降），一般/突袭不变。
- 涉及：`app/Game.tsx`、`tests/rendered-html.test.mjs`、`Change_Log.md`；未新增或移动素材。
- 验证：ESLint 通过；`node --test tests/rendered-html.test.mjs` 2/2 通过；`vinext build` 生产构建通过；`git diff --check` 通过。按约定未调用浏览器，各难度部署数与绝境强度由用户手动启动游戏验收。

### 04:17:27｜开启技能时单位头上浮现技能名3秒

- 开启主动技能（电棍过载/闪电风暴）时，单位头上 100px 处浮现技能名，持续 3 秒（`SKILL_NAME_LABEL_DURATION = 3`）；技能名直接读取 `UNIT_DATA[kind].skill.name`（data 库已有该字段，无需新增）。
- 样式：30px / 900 暗金色（#d4af37），四方向 2px 黑色包边，淡入淡出动画（浮现→保持→消失）；图层与受击红字相同（map-hud-world 内 z-index 100，高于立绘/特效、低于技能面板）。
- 实现：Unit 新增 `skillNameTimer` 字段，attack/time 两种主动技能开启时置 3s，更新循环递减，单位 HUD 内按 `skillNameTimer > 0` 渲染。
- 涉及：`app/Game.tsx`、`Art Materials/effects/effects.css`、`tests/rendered-html.test.mjs`、`Change_Log.md`；未新增或移动素材。
- 验证：ESLint 通过；`node --test tests/rendered-html.test.mjs` 2/2 通过；`vinext build` 生产构建通过；`git diff --check` 通过。按约定未调用浏览器，技能名浮现效果由用户手动启动游戏验收。

### 04:13:33｜受击红字调至30px、2px黑描边并移除底部投影

- 受击红字字号 26px → 30px；四方向黑色描边由 1px 加厚至 2px；移除底部 4px 投影，仅保留四方向描边。
- 涉及：`Art Materials/effects/effects.css`、`tests/rendered-html.test.mjs`、`Change_Log.md`；未新增或移动素材。
- 验证：ESLint 通过；`node --test tests/rendered-html.test.mjs` 2/2 通过；`vinext build` 生产构建通过；`git diff --check` 通过。按约定未调用浏览器，可读性由用户手动启动游戏验收。

### 04:11:46｜受击红字加大字号并加厚黑色描边

- 受击红字字号 22px → 26px（字重保持 900 上限），文字阴影由单方向 2px 模糊增强为四方向 1px 黑描边 + 底部 4px 投影，提升在亮色立绘/特效上的可读性。
- 涉及：`Art Materials/effects/effects.css`、`tests/rendered-html.test.mjs`、`Change_Log.md`；未新增或移动素材。
- 验证：ESLint 通过；`node --test tests/rendered-html.test.mjs` 2/2 通过；`vinext build` 生产构建通过；`git diff --check` 通过。按约定未调用浏览器，可读性由用户手动启动游戏验收。

### 04:05:52｜调慢泡菜旋转速度

- 一空输泡菜飞行 0.42s 内的旋转角度由 720°（约 4.8 圈/秒）减半至 360°（全程 1 圈，约 2.4 圈/秒），投射物飞行时长与抛物线不变。
- 涉及：`app/Game.tsx`、`Change_Log.md`；未新增或移动素材。
- 验证：ESLint 通过；`node --test tests/rendered-html.test.mjs` 2/2 通过；`vinext build` 生产构建通过；`git diff --check` 通过。按约定未调用浏览器，旋转观感由用户手动启动游戏验收。

### 04:04:45｜受击红字支持多数字显示、放大加粗并提升层级

- 敌人受击红字由"单个 hitDamage/hitDamageTimer 覆盖式"改为 `hitNumbers` 数组：每次受击（投射物/近战/溅射/糖果/雷暴共 5 处）向数组 push 一条 `{id, value, timer}`，同一敌人 1 秒内可同时显示多个红字，各自独立计时、上浮淡出（1s）；渲染改为 map 多条，按 `--hit-stack` 垂直错开（每条上移 16px 堆叠）。
- 红字字号由 16px 调大加粗至 22px 900。
- 层级：`.damage-number` 增加 `z-index: 100`，在其所在 map-hud-world 合成层（z-index 1000）内置于最顶层——高于地图立绘与特效层（map-world），且不盖过技能面板等界面层（map-ui-world 1001）。
- 涉及：`app/Game.tsx`、`Art Materials/effects/effects.css`、`tests/rendered-html.test.mjs`、`Change_Log.md`；未新增或移动素材。
- 验证：ESLint 通过；`node --test tests/rendered-html.test.mjs` 2/2 通过；`vinext build` 生产构建通过；`git diff --check` 通过。按约定未调用浏览器，红字多数字与层级效果由用户手动启动游戏验收。

### 03:59:13｜第三波新增上方路线B

- 第三波新增第三条路线 `upper-b`：上红门 (0,9) 沿左侧下至 (0,6)，横穿 y=6 行至 (6,6)，经 (6,5) 下到 (6,4)，横穿 y=4 行（(8,4) 已为平地）至 (11,4)，下行进蓝门 (11,3)；全程不经过高地与海面。
- 路线B出怪：1s 说到的理·石 1 只；2s 起每 0.5s 出 1 只牛来共 4 只（2.0/2.5/3.0/3.5s）。第三波现为 3 条路线（main / upper-ground / upper-b），总出怪 13 → 18 只。
- 涉及：`map/op-01.ts`、`Change_Log.md`；未新增或移动素材。
- 验证：ESLint 通过；`node --test tests/rendered-html.test.mjs` 2/2 通过；`vinext build` 生产构建通过（含地图校验）；`git diff --check` 通过。按约定未调用浏览器，路线与节奏由用户手动启动游戏验收。

### 03:56:22｜第三波新增上方路线、viola 加强

- 第三波新增 upper-ground 路线（沿用第二波上方地面路径，上红门 (0,9) → 蓝门 (11,3)），追加 3 个出怪：1s 打狗、1.2s 打狗、2s 说到的理·石；底部 main 路线原出怪不变，第三波共 13 只。
- viola 基础血量 487→800（二阶段 hpBonus 1000 不变，二阶段总血量约 1800）；燃烧瓶灼烧伤害 30→40 HP/秒（持续 3s，总灼烧 120）。
- 涉及：`map/op-01.ts`、`Enemy data/viola.ts`、`tests/rendered-html.test.mjs`（baseHp 与 burnDamagePerSecond 断言同步）、`Change_Log.md`；未新增或移动素材。
- 验证：ESLint 通过；`node --test tests/rendered-html.test.mjs` 2/2 通过；`vinext build` 生产构建通过（含地图校验）；`git diff --check` 通过。按约定未调用浏览器，实际强度由用户手动启动游戏验收。

### 03:55:39｜出兵表追加、一空输阻挡/技能槽倒计时、揽佬数值下调

- 第二波上红门路线（upper-ground）追加 5 只打狗：自波内 5s 起每 0.2s 一只（5.0/5.2/5.4/5.6/5.8s），与说到的理同路径。
- 第四波追加 1 只揽佬：2s 出（main 路线空中飞越），第四波现共 2 只揽佬；四波总出怪 30 → 36 只。
- 一空输阻挡数独立为 1（三档均覆盖 `block: 1`，不再沿用 Soyo 的 2/3/3）；资料库特性说明同步更新。
- 电棍过载技能槽倒计时：技能开启期间 HUD 技能槽由 10 段按剩余时间递减（每秒掉 1 段，10s 结束时归零），关闭/未开启时仍显示充能进度；`filledChargeSegments` 增加开启分支（`skillActiveTimer / duration × hudSegments`）。
- 揽佬数值下调：血量 300→250、移速 2.0→1.5（奖励与攻击仍为 0/20）。
- 涉及：`map/op-01.ts`、`Friend Units data/korea_army.ts`、`Friend Units data/index.ts`、`Enemy data/lanlao.ts`、`app/Game.tsx`、`tests/rendered-html.test.mjs`、`Change_Log.md`；未新增或移动素材。
- 验证：ESLint 通过；`node --test tests/rendered-html.test.mjs` 2/2 通过；`vinext build` 生产构建通过（含地图校验）；`git diff --check` 通过。按约定未调用浏览器，出兵节奏与技能槽倒计时由用户手动启动游戏验收。

### 03:44:24｜地图1出兵表增补

- 第一波新增 3 只：5s 叮咚鸡、6s 打狗、7s 打狗（main 路线，viola 保持 8s）。
- 第二波上红门地面路线（upper-ground）新增 2 只：2s 叮咚鸡、3s 打狗（空中揽佬仍为 2.0s upper-air）。
- 第三波底部路线新增 2 只牛来：5s、5.3s（main 路线）。
- 第四波新增 1 只揽佬：1s（main 路线，空中飞越短直路）。
- 四波总出怪 24 → 30 只。涉及：`map/op-01.ts`、`tests/rendered-html.test.mjs`（揽佬出现次数断言 1→2 同步）、`Change_Log.md`；未新增或移动素材。
- 验证：ESLint 通过；`node --test tests/rendered-html.test.mjs` 2/2 通过；`vinext build` 生产构建通过（含地图校验）；`git diff --check` 通过。按约定未调用浏览器，出兵节奏由用户手动启动游戏验收。

### 03:40:30｜地图1微调：海面右移、高地减少、第一/四波恢复短直路

- 海面 (8,3) 向右平移 1 格至 (9,3)，(8,3) 恢复为地面；高地移除 (8,4)（改回平地），高地由 25 格减为 24 格。
- 第一波与第四波 main 路线恢复为短直路：红门 (0,3) 沿 y=3 直行至 (8,3)，绕行 (8,4)→(9,4)→(10,4)→(10,3)，最后进蓝门 (11,3)，共 14 格；第二波与第三波仍走底部绕行路线不变。
- 涉及：`map/op-01.ts`、`tests/rendered-html.test.mjs`（seaTiles 断言同步）、`Change_Log.md`；未新增或移动素材。
- 验证：ESLint 通过；`node --test tests/rendered-html.test.mjs` 2/2 通过；`vinext build` 生产构建通过（含地图校验）；`git diff --check` 通过。按约定未调用浏览器，路线与地块效果由用户手动启动游戏验收。

### 03:37:16｜重构地图1（FBFQ-01）地块与路线

- 按新配色方案重构 FBFQ-01 地块：红色=红门（下红门 (0,3) 与上红门 (0,9) 不变）、蓝色=蓝门 (11,3) 不变；橙色=高地、深绿=海面，其余为地面。
- 高地更新为 25 格：新增 (11,9)、(11,8)、(9,2)，移除 (2,9)，其余沿用原高地（含 (8,6)、(8,8)、(9,8) 等）。
- 海面更新为 4 格：新增 (8,3)，移除 (4,11)，保留 (5,10)、(6,9)、(7,8)。
- 因 (8,3) 变海面截断 y=3 直路、(9,2) 变高地封堵右侧上行，地面敌人 main 路线重排：第一/四波沿 x=3 列上行经 y=8 通道绕至右侧下行；第二/三波绕行地图底部 y=0 行、经 x=11 列上行到蓝门；上红门路线（upper-ground/upper-air）保持原路径（空中路线无视地形）。所有 main 路线逐格验证不经过高地与海面，红蓝门与波次敌人配置不变。
- 涉及：`map/op-01.ts`、`tests/rendered-html.test.mjs`（seaTiles 断言同步）、`Change_Log.md`；未新增或移动素材。
- 验证：ESLint 通过；`node --test tests/rendered-html.test.mjs` 2/2 通过；`vinext build` 生产构建通过（含地图校验）；`git diff --check` 通过。按约定未调用浏览器，新地块与绕行路线由用户手动启动游戏验收。

### 03:29:58｜地图坐标工具新增分割线、棕色/深绿与画线功能

- 导出记录缩略图新增横竖分割线：canvas 每格填充后绘制 1px 深色格线（含四周边框），便于核对格位。
- 颜色扩充为六色：在原有红/蓝/绿/橙基础上新增棕色 `#b07a4f` 与深绿 `#3fa46a`（绿色原本已有，深绿用于与之区分）；主网格、导出筛选按钮、坐标文本、记录缩略图与计数全部同步支持新色。
- 新增画线功能：工具栏增加"画线：开/关"开关与"清线"按钮；画线为独立图层（SVG 覆盖层），开启后依次点击两个格子，用 Bresenham 直线算法在网格上绘制连接两格中心点的路线（带端点圆点，起点显示白色圆点提示），用于规划出兵路线，**不染色格子**；导出时路线单独输出（"路线n（色名）" + 经过格点坐标序列），记录缩略图同步叠加路线；右键仍可擦除格点标记，擦除起点时自动清除起点状态。
- 涉及：`便利小工具/地图坐标工具.html`（自包含工具，无其他引用）；未新增或移动素材。
- 验证：ESLint 通过；`node --test tests/rendered-html.test.mjs` 2/2 通过；`vinext build` 生产构建通过；`git diff --check` 通过。工具为浏览器打开使用的独立 HTML，交互效果由用户手动验收。

### 03:20:27｜地图坐标工具升级为12×12左下原点并新增导出记录图

- 工具地图由 15×15 改为 12×12（`SIZE = 12`，网格 CSS 同步改为 12 列/行），与游戏地图尺寸一致，方便按游戏格子作图。
- 坐标系改为与游戏一致的左下角原点 (0,0)：网格顶部新增 X 轴标签 0→11（向右）、左侧新增 Y 轴标签 11→0（自顶向下）；标记与导出均使用逻辑坐标，导出格式由（行,列）改为 `x,y`（列,行），Y 自底部向上递增。
- 点击导出后，除更新文本框坐标外，右侧新增"导出记录"面板：每次导出把当前标记渲染为一张 12×12 带路径颜色的 canvas 缩略图（最新置顶，最多保留 20 张），记录序号/时间/各色数量，并提供"清空"按钮。
- 涉及：`便利小工具/地图坐标工具.html`（自包含工具，无其他引用）；未新增或移动素材。
- 验证：ESLint 通过；`node --test tests/rendered-html.test.mjs` 2/2 通过；`vinext build` 生产构建通过；`git diff --check` 通过。工具为浏览器打开使用的独立 HTML，交互效果由用户手动验收。

### 03:15:28｜调整一空输血量/DEF/技能充能次数

- 一空输 HP 独立成长调整为 150/200/250（原 150/306/510），不再沿用 Soyo 的每级成长差值。
- 一空输 DEF 改为独立成长 5/10/10：Lv.3 不再沿用 Soyo 的 DEF 15，其余等级与 Soyo 一致；在 `KOREA_ARMY_LEVEL_STATS` 中三档显式声明 `def`，防止 Soyo 数值后续变更波及一空输。
- 电棍过载技能充能所需普通攻击次数由 5 次提升至 10 次（`attacksPerCharge` 5→10），技能持续与攻速倍率不变；资料库特性说明与技能面板描述同步更新。
- 涉及：`Friend Units data/korea_army.ts`、`Friend Units data/index.ts`、`tests/rendered-html.test.mjs`、`Change_Log.md`；未新增或移动素材。
- 验证：ESLint 通过；`node --test tests/rendered-html.test.mjs` 2/2 通过；`vinext build` 生产构建通过；`git diff --check` 通过。按约定未调用浏览器，战斗手感由用户手动启动游戏验收。

### 03:12:58｜延长敌人受击扣血提示至1秒并放大一空输泡菜尺寸

- 敌人受击红字 `DAMAGE_NUMBER_DURATION` 由 0.4s 延长至 1s，同时 `damage-number-fade` 淡出动画时长由 400ms 调整为 1000ms，红字在 1 秒内自受击点缓慢上浮并淡出（淡出动画原已存在，本次只改时长）。
- 一空输泡菜投射物 `paocai-projectile` 尺寸由 0.34 格放大 100% 至 0.68 格（宽高均为 `var(--battle-grid-*)` 比例计算）；飞行抛物线高度与旋转动画不变。
- 涉及：`app/Game.tsx`、`Art Materials/effects/effects.css`、`tests/rendered-html.test.mjs`、`Change_Log.md`；未新增或移动素材。
- 验证：ESLint 通过；`node --test tests/rendered-html.test.mjs` 2/2 通过；`vinext build` 生产构建通过；`git diff --check` 通过。按约定未调用浏览器，红字淡出节奏与泡菜大小由用户手动启动游戏验收。

### 03:10:14｜敌我数值平衡性调整（伤害触底、赏金、单位费用与血量）

- 伤害结算下限从 5 提升至 8：`applyEnemyDamage` 与 `applyFriendlyDamage` 两处 `Math.max(5, …)` 改为 `Math.max(8, …)`，避免低攻单位对高 DEF 敌人完全刮痧；同步更新 `app/Game.tsx` 与 `Friend Units data/index.ts` 中的防御说明注释。
- 说的道理系列赏金重排：普通版 `reward` 24→10，石头版 24→25，使 475HP / DEF25 / 占用2阻挡位的石头收益与其威胁匹配，普通版回归杂兵价位。
- Soyo 攻击成长由 24/30/38 调整为 25/30/35，强化其肉盾定位、压低后期输出；一空输 ATK 不受影响（35/55/75 独立成长）。
- op-01 第一波 viola 出场时间 3.65s→8s，缓解训练关初期压力（第四波 viola 仍为 0.5s 不变）。
- 磁暴线圈：闪电风暴每次结算伤害倍率 0.8→0.4（即 40% ATK，技能面板文案同步），部署费用 20→25 DP。
- 一空输：部署费用 15→30 DP，血量 350/506/710 下调为 150/306/510（保留原 +156/+204 每级成长差值），玻璃炮定位更极端。
- 涉及：`app/Game.tsx`、`Friend Units data/index.ts`、`Friend Units data/soyo.ts`、`Friend Units data/korea_army.ts`、`Enemy data/shuodedaoli.ts`、`Enemy data/shuodedaoli-stone.ts`、`map/op-01.ts`、`tests/rendered-html.test.mjs`、`Change_Log.md`；未新增或移动素材。
- 验证：ESLint 通过；`node --test tests/rendered-html.test.mjs` 2/2 通过；`vinext build` 生产构建通过；`git diff --check` 通过。按约定未调用浏览器，战斗手感由用户手动启动游戏验收。

### 02:50:16｜新增统一 `atk_type` 攻击类别并开放远程攻击对空

- 在敌我共用 `combat/types.ts` 新增 `AttackType = "melee" | "ranged"`。我方普通攻击 data 全部补齐 `atk_type`：磁暴线圈、一空输与奶妈投射治疗标记为 `ranged`，Soyo 标记为 `melee`；两个现有主动技能也各自在技能对象内声明 `atk_type: "ranged"`，技能伤害不再隐式借用普通攻击类别。
- 敌方普通攻击 data 同步补齐：所有现有地面攻击敌人标记为 `melee`，不进行攻击的揽佬使用 `null`；Viola 燃烧瓶技能独立标记为 `ranged`，叮咚鸡袋鼠击作为强化普通攻击继续继承其近战类别。糖果、泡菜、燃烧瓶/燃烧地块与雷暴运行时攻击实例也携带来源 `atk_type`，避免投射物落地或持续伤害阶段丢失攻击语义。
- 重写统一选敌判定：显式 `character_atk_area` 继续决定目标空间优先级；所有 `ranged` 攻击自动获得对 `air` 目标的合法性，未显式配置的空中目标排在角色原有显式目标之后。磁暴线圈仍按 `air → ground` 优先；一空输保持地面优先，但范围内无地面目标时可以锁定揽佬并发射泡菜。
- 一空输对揽佬的泡菜投射物继续追踪敌人真实坐标，并将视觉落点额外抬高0.6格至飞行立绘，而不是命中地面影子。阻挡系统保持独立：候选收集仍先读取敌人 `blockable`，揽佬为 `false`，因此一空输能够攻击但绝不会阻挡揽佬。
- 将原本同时包含 Soyo 与一空输的 `DirectionalMeleeKind` 重命名为 `DirectionalGridAttackKind`，明确该辅助类型只表示“随朝向旋转的格子范围”，不再错误暗示一空输的攻击类别是近战。预部署、场上详情、资料库及敌军情报新增“攻击类型”展示，统一从 data 读取。
- 涉及：`combat/types.ts`、`Friend Units data/types.ts`、`Friend Units data/index.ts`、全部 `Enemy data/*.ts` 攻击数据、`app/Game.tsx`、`tests/rendered-html.test.mjs`、`Change_Log.md`；未新增或移动素材。
- 验证：ESLint通过；`node --test tests/rendered-html.test.mjs` 2/2通过；`vinext build`生产构建通过；`git diff --check`通过（仅报告工作区既有 LF/CRLF 提示）。按约定未调用内置浏览器，一空输对揽佬的锁定、泡菜命中高度及不阻挡行为由用户手动启动游戏验收。

### 02:40:18｜下调一空输生存与攻击数值并延长攻击范围

- 一空输 Lv.1 HP 从 Soyo 模板的654降至350，Lv.1 ATK从50降至35；为避免升级后数值突然跳回 Soyo，HP沿用原模板的升级增量调整为350/506/710，ATK保留一空输每级+20的成长调整为35/55/75。攻速、阻挡数、DEF和升级费用继续读取各等级 Soyo 数据。
- 攻击范围由“自身格及正前方1～2格”延长为“自身格及正前方1～3格”，在 `KOREA_ARMY_ATTACK_RANGE` 中新增相对坐标 `(-3, 0)`；实际选敌、四方向旋转后的部署范围预览均读取该数组，详情范围同步显示“自身格 + 前方3格”。
- 更新一空输资料库特性说明与回归断言。涉及：`Friend Units data/korea_army.ts`、`Friend Units data/index.ts`、`app/Game.tsx`、`tests/rendered-html.test.mjs`、`Change_Log.md`；未新增或移动素材。
- 验证：ESLint通过；`node --test tests/rendered-html.test.mjs` 2/2通过；`vinext build`生产构建通过；`git diff --check`通过（仅报告工作区既有 LF/CRLF 提示）。按约定未调用内置浏览器，范围框和战场实战距离由用户手动启动游戏验收。

### 02:37:39｜一空输“电棍过载”接入技能持续音效

- 直接引用用户已放入规范目录的 `Sound Materials/一秒6棍.MP3`，作为一空输“电棍过载”的伴随音效：技能状态开始后立即从头播放并循环，`skillActiveTimer` 归零时同步停止、归零播放进度并释放实例，保证音效不会越过10秒技能状态继续播放。
- 音频按一空输场上单位ID分别维护独立实例，多名一空输同时开启技能时可各自播放和结束，不会因其中一人结束技能而截断其他人的音效；单位死亡/撤离、战斗胜负结算、重开关卡或离开战场时同样强制停止并清理。
- 音量统一读取“角色音量 × 全局音量”；播放速率读取战斗实际播放时钟，跟随0.5×/1×/1.5×及单位检视慢动作，暂停时保留当前位置并停止播放、继续战斗后恢复，避免音频独自按现实时间跑完而和技能状态错位。
- 更新音频目录说明和回归断言。涉及：`app/Game.tsx`、`Sound Materials/README.md`、`tests/rendered-html.test.mjs`、`Change_Log.md`；未移动或复制音频素材，代码通过 `?url` 资源导入，不含本机绝对路径。
- 验证：ESLint通过；`node --test tests/rendered-html.test.mjs` 2/2通过；`vinext build`生产构建通过；`git diff --check`通过（仅报告工作区既有 LF/CRLF 提示）。按约定未调用内置浏览器，技能音效的实际响度与循环衔接由用户手动启动游戏验收。

### 02:29:34｜修正一空输过载视觉并拆分泡菜远程/阻挡近战普攻

- 一空输“电棍过载”不复用磁暴线圈的线圈放电、闪电轨迹或雷区特效；攻击充能技能分支在写入自身10秒状态后直接返回，不会创建 `skillStrikes`。上一版橙色过载轮廓改为红色背光，技能生效时仅将一空输四方向立绘以脚点为原点放大至150%，技能状态结束后CSS变量自动恢复100%尺寸与普通阴影。
- 近战动画不再由“该角色正在攻击”笼统触发。友方单位新增最近一次攻击表现状态；一空输只有在目标的 `blockedByUnitId` 等于自身单位ID时，才播放原有朝向前顶、橙棕边缘光与撞击闪光。攻击未被自己阻挡的目标时不会前顶，也不会生成近战冲击环；Soyo继续保持原近战表现。
- 接入用户放入 `Art Materials/effects/paocai.png` 的透明泡菜素材。一空输对非自身阻挡目标发动普通攻击时创建独立泡菜投射物，沿小幅抛物线旋转飞向目标；每枚投射物拥有独立ID、目标ID、起终点、伤害和剩余时间，因此10秒过载期间可以同时存在多枚泡菜，不会被下一次高攻速攻击改写目标或瞬移。
- 泡菜按目标ID逐逻辑帧更新落点，敌人移动时继续追踪；抵达时才读取目标当前DEF结算伤害并显示受击数字。目标提前死亡或进入不可选中状态时投射物自然结束且不补伤害，避免画面尚未命中但红字提前出现。近战攻击仍在撞击时即时结算。
- 泡菜进入现有前后双层战斗特效系统：上下副本共同读取同一投射物世界坐标和Y轴层级，后层仍按统一规则延迟0.3秒出现并与前层同时消失；投射物运动与生命周期使用战斗 `dt`，暂停和倍速规则继续生效。
- 更新一空输资料库特性说明、效果素材目录说明与回归断言。涉及：`Friend Units data/index.ts`、`app/Game.tsx`、`Art Materials/Friend Units/friend-units.css`、`Art Materials/effects/effects.css`、`Art Materials/effects/README.md`、`Art Materials/README.md`、`tests/rendered-html.test.mjs`、`Change_Log.md`；直接引用规范目录中的 `Art Materials/effects/paocai.png`，未复制或移动素材，未新增音频。
- 验证：ESLint通过；`node --test tests/rendered-html.test.mjs` 2/2通过；`vinext build`生产构建通过；`git diff --check`通过（仅报告工作区既有 LF/CRLF 提示）。按约定未调用内置浏览器，红色背光、150%放大、泡菜尺寸/弧线以及阻挡近战切换由用户手动启动游戏验收。

### 02:22:06｜一空输新增攻击充能技能“电棍过载”

- 接入用户放入 `Art Materials/skills/diangun.png` 的技能图标，并在一空输 `UNIT_DATA.skill` 新增“电棍过载”：部署时0充能，普通攻击每次增加1点进度，5次攻击充满1次；不进行任何随时间自然回复。开启后持续10秒，攻击速度变为原来的2倍，实际通过攻击间隔除以2结算，而非仅加快CSS动作。
- 技能充能结构新增数据字段 `chargeMode` 与 `initialCharges`：磁暴线圈标记为 `time`、初始2次并保持10秒定时回复；一空输标记为 `attack`、初始0次，并由 `attacksPerCharge: 5` 驱动攻击计数。战斗循环按 `chargeMode` 分流，不把“磁暴”或“一空输”名称写死在通用充能逻辑里，后续可继续增加定时或攻击充能角色。
- 一空输技能生效期间 `skillActiveTimer > 0` 时完全跳过攻击充能；释放瞬间清空可用次数与攻击进度。10秒计时跟随战斗逻辑时钟，暂停时停止、0.5x/1.5x时分别按对应战斗速度推进；效果结束后的下一次实际普通攻击才重新开始积攒。
- 友方技能HUD保留磁暴线圈原有圆形橙豆；攻击充能技能改为血条下方左对齐的10个细小方块，每次攻击点亮2格，5次正好全亮。技能期间方块清空并保留橙色弱光提示；一空输本体增加橙色过载轮廓，技能面板显示当前 `攻击次数/5` 或剩余生效秒数。
- 技能释放逻辑按 `chargeMode` 分流：攻击充能的攻速技能无需范围内存在敌人即可开启；磁暴线圈仍必须在攻击范围内锁定目标后才能生成雷区，原逻辑与数值不变。
- 更新技能素材目录说明与回归断言。涉及：`Friend Units data/index.ts`、`app/Game.tsx`、`app/globals.css`、`Art Materials/Friend Units/friend-units.css`、`Art Materials/README.md`、`tests/rendered-html.test.mjs`、`Change_Log.md`；直接引用规范目录中的 `Art Materials/skills/diangun.png`，未复制或移动素材，未新增音频。
- 验证：ESLint通过；`node --test tests/rendered-html.test.mjs` 2/2通过；`vinext build`生产构建通过；`git diff --check`通过（仅报告工作区既有 LF/CRLF 提示）。按约定未调用内置浏览器，10格充能条、过载轮廓和实际攻速观感由用户手动启动游戏验收。

### 02:11:47｜新增我方地面单位“一空输”及通用近战撞击/受击表现

- 新增单位标识 `korea_army`，显示名“一空输”，部署费用15 DP，仅可部署在低地、仅可攻击地面敌人；部署卡、拖拽预览、方向确认、场上单位详情、升级、阻挡、资料库与部署数量限制全部接入现有 `UNIT_DATA` / `UNIT_LEVEL_STATS` 数据链路，不增加界面侧角色特例。
- 新建 `Friend Units data/korea_army.ts`：Lv.1/2/3 ATK 分别为50/70/90，攻击范围固定为自身脚下、部署朝向正前方1格和正前方2格。HP、攻击间隔、阻挡、DEF与升级费用直接展开对应等级的 `SOYO_LEVEL_STATS`，因此后续调整 Soyo 的这些基底数值时一空输会同步更新；仅 ATK 与攻击范围保持自己的覆盖值。
- 接入 `Art Materials/Friend Units/ks_front.png`、`ks_back.png`、`ks_left.png`、`ks_right.png` 四张独立透明立绘：默认/向下使用正面图，向上使用背面图，左右分别使用对应单图。战场和预部署均按原始宽高比 `contain`、底部脚点定位，不把四图当精灵表拉伸；部署卡单独以较小比例完整展示人物。
- 将 Soyo 原专用前顶动画抽为近战单位通用规则：Soyo 与一空输攻击时均按实际部署朝向前顶7%，身体边缘显示轻微橙棕光，并在朝向前缘生成橙棕色撞击闪光；二者继续从远程攻击轨迹层排除，不产生不合理飞行弹道。友方通用受击表现增加白红冲击环，同时保留短促亮度闪烁和左右抖动，所有友方单位复用同一规则。
- 攻击范围预览改为方向近战统一入口，依据单位种类选择 Soyo 两格形状或一空输三格形状，再复用同一朝向坐标变换；实际选敌与预览读取同一数组，避免显示三格但实战按圆形距离或两格结算。
- 更新素材目录说明与回归断言。涉及：新增 `Friend Units data/korea_army.ts`；修改 `Friend Units data/types.ts`、`Friend Units data/index.ts`、`app/Game.tsx`、`app/globals.css`、`Art Materials/Friend Units/friend-units.css`、`Art Materials/README.md`、`tests/rendered-html.test.mjs`、`Change_Log.md`。四张 `ks` 素材保持在规范的 `Art Materials/Friend Units/`，未复制或移动；未新增音频。
- 验证：ESLint通过；`node --test tests/rendered-html.test.mjs` 2/2通过；`vinext build`生产构建通过；`git diff --check`通过（仅报告工作区既有 LF/CRLF 提示）。按约定未调用内置浏览器，一空输在部署卡、四方向、场上尺寸及撞击表现由用户手动启动游戏验收。

### 01:52:09｜部署上限提升至9、图1新增高台并调整揽佬数值

- FBFQ-01 与 FBFQ-02 的地图级 `maxDeployments` 均由6提升至9；顶部“部署量”模块、角色卡禁用、点击/拖拽/确认限制及最终状态二次校验均直接读取地图配置，因此同步显示并执行9人上限，无需修改部署逻辑常量。
- FBFQ-01 的 `highTiles` 新增 `(9,8)`，其他高台、海面与路线不变；新格自动参与高台单位部署合法性、地面敌人碰撞和小地图/战场高台贴图渲染。
- `Enemy data/lanlao.ts` 将揽佬基础 HP 从400降至300、基础移速从1.8提高至2.0；战斗生成、关卡预览与资料库继续从同一 Enemy data 数据源读取，无额外界面硬编码。DEF 5、不可阻挡、飞行、ATK 0及其他属性不变。
- 更新两张地图配置、图1高台、揽佬数据与回归断言。涉及：`map/op-01.ts`、`map/op-02.ts`、`Enemy data/lanlao.ts`、`tests/rendered-html.test.mjs`、`Change_Log.md`；未新增、移动或修改美术与音频素材。
- 验证：ESLint通过；`node --test tests/rendered-html.test.mjs` 2/2通过；`vinext build`生产构建通过；`git diff --check`通过（仅报告工作区原有 LF/CRLF 提示）。按约定未调用内置浏览器，新高台位置、9人上限与揽佬实际速度由用户手动启动游戏验收。

### 01:44:40｜新增地图级最大部署量与顶部部署量模块

- 地图配置新增正整数 `maxDeployments`，FBFQ-01 与 FBFQ-02 当前均设为 `6`；地图加载时会拒绝零、负数或非整数上限。该字段表达“同时在场友军数”，友军阵亡或撤离从 `battle.units` 移除后会自动释放名额。
- 统一部署合法性新增容量判断，地图绿格、点击落位、卡片拖拽、方向确认以及最终写入战斗状态全部读取 `level.maxDeployments`。达到6人后角色卡进入禁用外观，点击或拖拽不会生成部署提示框；确认阶段额外在函数式状态更新内二次校验，避免连续点击或旧状态造成第7名友军越过上限。
- 战斗顶部新增“部署量”数据模块，实时显示 `当前在场友军 / 地图上限`。顶部数据模块的标签、主数值、分母及DP回复速度字号统一为 `15px`，原有颜色、字重、DP条与金币图标尺寸保持不变。
- 更新地图字段说明、两张地图数据、部署入口、顶部 HUD 样式与相关回归断言。涉及：`map/types.ts`、`map/index.ts`、`map/op-01.ts`、`map/op-02.ts`、`map/README.md`、`app/Game.tsx`、`app/globals.css`、`tests/rendered-html.test.mjs`、`Change_Log.md`；未新增、移动或修改美术与音频素材。
- 验证：ESLint通过；`node --test tests/rendered-html.test.mjs` 2/2通过；`vinext build`生产构建通过；`git diff --check`通过（仅报告工作区原有 LF/CRLF 提示）。按约定未调用内置浏览器，顶部模块排版与六人满编反馈由用户手动启动游戏验收。

### 01:42:08｜调整图1第8列高台布局

- FBFQ-01 的 `highTiles` 移除高台 `(8,3)`，新增高台 `(8,6)` 与 `(8,8)`；坐标继续使用可玩地图左下角 `(0,0)`，不包含外侧黑色界外环。
- 地图路线、海面、敌人配置和其他高台均未改动。移除 `(8,3)` 后，经过该格的主路线不再因高台实体碰撞而停止；新增两格继续自动遵守高台部署和地面敌人碰撞规则。
- 更新高台配置与针对 `highTiles` 数据段的回归断言。涉及：`map/op-01.ts`、`tests/rendered-html.test.mjs`、`Change_Log.md`；未新增、移动或修改美术与音频素材。
- 验证：ESLint通过；`node --test tests/rendered-html.test.mjs` 2/2通过；`vinext build`生产构建通过；`git diff --check`通过（仅报告工作区原有 LF/CRLF 提示）。按约定未调用内置浏览器，高台实际视觉位置由用户手动启动游戏验收。

### 01:34:05｜图1新增上方红门并将波次路线升级为逐敌人分配

- 地图波次结构从单一 `wave.path` 重构为多条具名 `wave.routes`，每个 `spawn` 新增必填 `route` 字段；敌人生成时把路线 id 固化到个体 `routeId`，移动、朝向、阻挡、地形碰撞与进门结算均通过该敌人自己的路线查询，不再按整波共享一条路径，也不按敌人种类硬编码路线。
- 地图加载校验同步升级：每波至少一条路线，路线 id 必须非空且波次内唯一，路径不能为空、不得越界且只能逐格正交相邻；每个出怪条目引用的路线必须存在。FBFQ-01、FBFQ-02 的所有既有出怪均显式标为 `route: "main"`。
- FBFQ-01 第二波新增上方红门 `(0,9)`。由于用户给出的地面折线从 `(0,11)` 开始，本次用 `(0,9) → (0,10) → (0,11)` 将红门与折线连续连接；`upper-ground` 随后到 `(3,11)`、下行至 `(3,7)`、右行至 `(11,7)`，最终下行进入原蓝门 `(11,3)`。
- 第二波上方红门生成两只说的道理，分别在0.35秒、1.35秒走 `upper-ground`；一只揽佬在2.0秒走 `upper-air`，从 `(0,9)` 水平飞到 `(11,9)` 后下行进入 `(11,3)`。揽佬路径穿过 `(6,9)` 海面格时继续遵守“空中敌人可飞越 sea”；第二波原有牛来与大狗仍从 `(0,3)` 走 `main`。同时清理第一波残留的两只揽佬，使揽佬只按要求在第二波出现一次。
- 红门、蓝门、路线底色、关卡小地图、部署禁用门格与波次路线扫描全部改为汇总所有具名路线；第二波开始前会同时扫描三条路径。蓝门糖果仍以本波第一条 `main` 路线确定默认发射方向，保持原有交互。
- 更新多路线数据类型、关卡数据、运行时逐敌路线选择、地图说明和回归断言。涉及：`map/types.ts`、`map/index.ts`、`map/op-01.ts`、`map/op-02.ts`、`map/README.md`、`app/Game.tsx`、`tests/rendered-html.test.mjs`、`Change_Log.md`；未新增、移动或修改美术与音频素材。
- 验证：ESLint通过；`node --test tests/rendered-html.test.mjs` 2/2通过；`vinext build`生产构建通过；`git diff --check`通过（仅报告工作区原有 LF/CRLF 提示）。按约定未调用内置浏览器，新红门显示、三路线扫描和实战分流由用户手动启动游戏验收。

### 01:24:13｜新增 sea 海面障碍地块并铺设图1右下对角线

- 地图数据新增 `seaTiles`，运行时整理为独立 `level.sea` 坐标集合；地图加载会校验海面坐标为地图内整数，并拒绝海面与高台配置在同一格，避免同格多种地形导致渲染和判定含义冲突。
- FBFQ-01（图1）新增四个海面格：以 `(4,11)` 为起点，按“向右下延伸三个地块”解释为右下对角线 `(5,10)`、`(6,9)`、`(7,8)`；坐标继续使用可玩区域左下角 `(0,0)`，不把外侧黑色界外环计入地图坐标。FBFQ-02 暂无海面格。
- 接入用户已放在 `Art Materials/environment/sea_main.png` 的地块素材，通过 `--art-environment-sea` 统一提供给战场与关卡预览；战场使用 `.tile-sea`、小地图使用 `.mini-sea`，海面优先于普通高/低地外观显示。素材位置符合环境资源目录规范，未复制或移动，未新增音频。
- 海面无条件禁止我方部署，点击海面时显示专用障碍提示；碰撞规则按用户修正后的语义实现为“地面敌人不可进入、空中敌人可以飞越”。地面敌人沿路线首次接触海面时继续使用现有四分之一格碰撞体与 `0.1` 格击退并停止；高台仍只阻挡地面敌人。
- 更新海面数据类型、配置整理与校验、部署限制、地面/空中敌人碰撞分流、战场/小地图贴图以及相关回归断言。涉及：`map/types.ts`、`map/index.ts`、`map/op-01.ts`、`map/op-02.ts`、`map/README.md`、`app/Game.tsx`、`app/globals.css`、`Art Materials/environment/environment.css`、`Art Materials/README.md`、`tests/rendered-html.test.mjs`、`Change_Log.md`。
- 验证：ESLint通过；`node --test tests/rendered-html.test.mjs` 2/2通过；`vinext build`生产构建通过，客户端与服务端产物均生成 `sea_main` 的带哈希资源；`git diff --check`通过（仅报告工作区原有 LF/CRLF 提示）。按约定未调用内置浏览器，海面拼接观感与实际碰撞由用户手动启动游戏验收。

### 01:04:09｜揽佬四视图改用独立单图；正面单独缩小10%

- 停止从 `lanlao_sprite.png` 的 2×2 大图通过 `background-position` 裁切四视图，战场改为直接引用用户在 `Art Materials/enemy/` 中切好的 `lanlao_front.png`、`lanlao_back.png`、`lanlao_left.png`、`lanlao_right.png`四张透明单图。原有路径方向推导不变，朝下/朝上/朝左/朝右分别使用 front/back/left/right。
- `Enemy data/lanlao.ts` 的档案立绘改为 `lanlao_front.png`；资料库缩略图、资料库详情与关卡敌人预览不再使用 200%背景尺寸裁切，直接按完整正面单图居中 `contain` 显示。旧 `lanlao_sprite.png` 保留在用户素材库中，但已无任何游戏代码引用，生产构建也不再打包它。
- 新增 `--lanlao-facing-scale` 方向缩放变量：默认背面/左侧/右侧保持 100%，仅正面设为 `.9`。悬浮关键帧在每帧 `transform` 中都继续乘上该变量，避免动画开始后正面图瞬间回到原尺寸。所有使用正面图的档案/预览入口也同步 `scale(.9)`。
- 更新四张单图导入、方向对应、正面缩放、档案立绘与旧 sprite 无引用的回归断言。涉及：`Enemy data/lanlao.ts`、`app/Game.tsx`、`Art Materials/enemy/enemy.css`、`app/globals.css`、`tests/rendered-html.test.mjs`、`Change_Log.md`；用户提供的四张新素材已位于规定的 `Art Materials/enemy/` 目录，未复制或移动，未新增音频。
- 验证：ESLint通过；`node --test tests/rendered-html.test.mjs` 2/2通过；`vinext build`生产构建通过，构建清单仅生成 front/back/left/right 四张揽佬单图的带哈希资源，不再包含 `lanlao_sprite`；`git diff --check`通过（仅报告工作区原有 LF/CRLF 提示）。按约定未调用内置浏览器，四向显示与正面90%的实际观感由用户手动启动游戏验收。

### 00:44:21｜揽佬调整至第二波；磁暴线圈新增对空与空中优先选敌

- 将 FBFQ-01 的揽佬从第一波 1.2 秒移除，改为第二波 2.0 秒出现；敌人总数不变，其他出怪时间不变。
- 磁暴线圈 `character_atk_area` 从 `['ground']` 改为 `['air', 'ground']`，现在能正常锁定和伤害揽佬等空中敌人；角色定位、特性和闪电风暴说明同步补充“对空”与“空中优先”。Soyo 和精灵奶妈仍为 `['ground']`，不会错误作用于空中敌人。
- 将 `character_atk_area` 的数组顺序正式定义为目标空间优先级，并新增统一 `characterTargetAreaPriority()` 读取入口：数组越靠左优先级越高，避免在战斗循环内硬编码“磁暴遇到 air 特判”。以后其他角色需要“先地后空”或新目标类别时，只需调整角色 data 数组顺序。
- 磁暴线圈普通攻击先比较目标空间优先级：范围内存在空中敌人时不会选地面敌人，多个空中敌人之间仍按原有路线进度选择；主动闪电风暴同样先选空中类别，再在该类别中锁定距离最近的目标坐标。雷区生成后仍是范围伤害，会同时伤害半径1格内磁暴可攻击的地面和空中敌人，不会因“优先”而漏掉范围目标。
- 更新揽佬波次/时间、磁暴目标区域数据、数组顺序约定、普攻与主动技能空中优先的回归断言。涉及：`map/op-01.ts`、`Friend Units data/index.ts`、`Friend Units data/types.ts`、`app/Game.tsx`、`tests/rendered-html.test.mjs`、`Change_Log.md`；未新增、移动或修改美术与音频素材。
- 验证：ESLint通过；`node --test tests/rendered-html.test.mjs` 2/2通过；`vinext build`生产构建通过；`git diff --check`通过（仅报告工作区原有 LF/CRLF 提示）。按约定未调用内置浏览器，实际选敌与视觉效果由用户手动启动游戏验收。

### 00:39:58｜新增叮咚鸡登场语音

- 接入用户放在 `Sound Materials/叮咚鸡.MP3` 的登场语音；只在 `dingdong` 敌人实际按关卡出怪表生成时将 `dingdongSpawnCue` 加一，每只叮咚鸡登场都会触发一次，进入关卡预览或尚未生成时不播放。
- 复用 `useBattleEventAudio` 统一战斗事件音频链路：语音预加载，音量为“角色音量 × 全局音量”，播放速率跟随 0.5×/1×/1.5×战斗倍速；暂停战斗时暂停、恢复时继续，离开战场或重开关卡时停止并清空 cue 状态。播放权限被拦截时使用叮咚鸡专属提示，不影响游戏运行。
- 新增音频导入、初始化/卸载、音量、倍速、登场 cue 与重置的回归断言。涉及：`app/Game.tsx`、`tests/rendered-html.test.mjs`、`Change_Log.md`；用户提供的音频已位于规定的 `Sound Materials/` 目录，未复制或移动。
- 验证：ESLint通过；`node --test tests/rendered-html.test.mjs` 2/2通过；`vinext build`生产构建通过，构建清单已生成 `叮咚鸡.26hC1Yyf.MP3`资源；`git diff --check`通过（仅报告工作区原有 LF/CRLF 提示）。按约定未调用内置浏览器，实际听感由用户手动启动游戏验收。

### 00:35:05｜新增飞行敌人“揽佬”与四向雪碧图、真实坐标影子

- 将用户新放入 `Art Materials/enemy/lanlao_sprite.png` 的 1280×1280 透明 2×2 四视图接入战场：左上/右上/左下/右下分别用于朝下、朝上、朝左、朝右；方向由敌人当前路径线段实时推导，转弯时自动切换对应帧。资料库缩略图、资料库详情和关卡预览只裁切第一张正面图，不展示整张 sprite。
- 新增独立 `Enemy data/lanlao.ts`，揽佬数据为 HP 400、DEF 5、ATK 0、攻击间隔 0、移动速度与大狗一致（`baseSpeed: 1.8` + `speedPerMapLevel: 0.039`）、`character_area: "air"`、`blockable: false`、`blockCost: 0`。未使用“阻挡占用99”伪装不可阻挡，而是在 `EnemyStats` 新增强制布尔字段 `blockable`；六种既有地面敌人均显式设为 `true`。揽佬的击杀赏金本次暂定为 20，便于后续直接在该 data 文件调整。
- 阻挡候选收集直接跳过 `blockable: false` 的敌人，因此揽佬不会占用或参与任何阻挡容量排序；飞行移动分支直接跨过高台，不进入地面敌人的高台碰撞、停止与 0.1 格击退逻辑。其它攻击与技能仍统一通过 `character_area: "air"` 匹配我方 `character_atk_area`；当前三种我方单位都只支持 `ground`，因此不会错误锁定揽佬。
- 揽佬的根节点始终位于真实世界坐标：以该点为圆心绘制直径 0.8 格（半径 0.4 格，当前 88px）的地面圆影；只将立绘和血条抬高 0.6 格（当前 66px）。这两个像素值都由 `BATTLE_GRID_CELL_PX` 计算，以后改格尺时会一起缩放；小幅悬浮动画纳入战场统一动画时钟，会跟随暂停与倍速。
- 关卡 FBFQ-01 第一波 1.2 秒处新增一只揽佬，便于直接实战验收飞行、穿越高台和四向显示。关卡预览与资料库从同一 Enemy data 读取“空中”、“不攻击”和“不可阻挡”，攻击间隔为 0 时不再显示 `Infinity/s`。
- 新增揽佬数据、飞行/阻挡/高台分支、四向帧、影子尺寸、抬高距离、资料库裁切及攻速零值文案的回归断言。涉及：新增 `Enemy data/lanlao.ts`；修改 `Enemy data/types.ts`、`Enemy data/index.ts`、六个既有敌人 data、`map/op-01.ts`、`app/Game.tsx`、`Art Materials/enemy/enemy.css`、`app/globals.css`、`tests/rendered-html.test.mjs`、`Change_Log.md`。用户提供的新素材保持在符合资源规则的 `Art Materials/enemy/`，未复制或移动；未新增音频。
- 验证：ESLint通过；`node --test tests/rendered-html.test.mjs` 2/2通过；`vinext build`生产构建通过，构建清单已生成 `lanlao_sprite` 带哈希资源；`git diff --check`通过（仅报告工作区原有 LF/CRLF 提示）。按约定未调用内置浏览器，四向帧切换、飞行高度与影子观感由用户手动启动游戏验收。

### 00:15:09｜敌人data新增地面/空中标签并接通双方目标区域匹配

- 补齐00:10版本尚未完成的敌人侧数据：`EnemyStats` 新增强制字段 `character_area`，六种现有敌人牛来、叮咚鸡、说的道理、说的道理-石、Viola和大狗均在各自独立 Enemy data 文件中明确标记为 `"ground"`；未来飞行敌人可直接填写 `"air"`。
- 将敌我共用的 `CharacterAttackArea = "ground" | "air"` 提取到中立的 `combat/types.ts`，我方 `character_atk_area` 与敌方 `character_area` 现在由同一类型源约束，避免两边分别维护字符串集合而产生拼写或枚举漂移。
- 新增 `canCharacterTargetEnemy()`：读取攻击方 `UNIT_DATA[kind].character_atk_area`，再读取目标 `ENEMY_STATS[enemy.kind].character_area`，只有数组包含目标标签时才允许锁定或伤害，不再向攻击入口固定传入 `"ground"`。
- 我方普通攻击、Soyo攻击、磁暴线圈主目标、Lv.2溅射候选、主动雷暴首次选敌及雷暴持续5秒内的每次范围伤害均接入敌我标签匹配。糖果属于蓝门环境投射物而非角色攻击，不读取我方角色data，本次不纳入该限制。
- 精灵治疗仍从自己的 `character_atk_area` 读取当前 `"ground"` 能力；当前所有我方部署单位属于地面目标。未来若新增空中友军，可为友军目标补充同一 `character_area` 标签并复用已有匹配入口。
- 更新共享目标类型、敌人字段完整性、六种敌人ground标签及各选敌/伤害入口的回归断言。涉及：新增 `combat/types.ts`；修改 `Enemy data/types.ts`、六个敌人数据文件、`Friend Units data/types.ts`、`app/Game.tsx`、`tests/rendered-html.test.mjs`、`Change_Log.md`。未新增、移动或修改美术及音频素材。
- 验证：ESLint通过；`node --test tests/rendered-html.test.mjs` 2/2通过；`vinext build`生产构建通过；`git diff --check`通过（仅报告工作区原有LF/CRLF提示）。按约定未调用内置浏览器；现有敌人仍全部可被当前地面攻击角色正常选取，由用户手动启动游戏验收。

### 00:10:45｜我方角色数据新增部署区域与攻击/治疗目标区域数组

- 按新的数据约定在每个 `UNIT_DATA` 角色条目中新增 `character_dep_area` 与 `character_atk_area` 两个类型化只读数组，并移除00:04版本临时使用的单值 `deploymentTerrain`，避免单值枚举无法自然表达多种合法地块。
- 新增可扩展类型 `CharacterDeployArea = "high" | "low"` 与 `CharacterAttackArea = "ground" | "air"`，以及统一结构 `CharacterAreaConfig`；`UNIT_DATA` 通过 `satisfies Record<UnitKind, CharacterAreaConfig ...>` 在构建期强制每个角色都填写两个字段。以后增加特殊地块或空中目标时，可先扩展稳定标识联合类型，再直接在角色数组中追加对应值。
- 当前配置：磁暴线圈 `character_dep_area: ["high"]`、Soyo为 `["low"]`、精灵奶妈为 `["high", "low"]`；三者当前 `character_atk_area` 都为 `["ground"]`。其中 `high/low` 表示可部署高台/低地，`ground/air` 表示可作用于地面/空中目标，两套概念互不混用，高台上的单位目前仍属于地面目标。
- 部署合法性与提示改为直接遍历 `UNIT_DATA[kind].character_dep_area`：地图绿格、点击部署、拖拽落位、最终确认及“高台/低地”文字提示不再根据角色种类硬编码，也不再依赖 `both` 这种特殊分支。
- 新增 `canCharacterTargetArea()` 并接入我方普通攻击、Soyo攻击、磁暴线圈及其溅射链路、精灵治疗候选、主动雷暴选敌和雷暴持续伤害。所有当前敌我目标先按 `ground` 结算；未来加入飞行目标后只需提供目标空间分类并让相同入口传入 `air`，角色是否能作用将继续回读各自data数组。
- `SkillStrike` 新增 `sourceKind`，持续5秒的雷暴每次伤害结算都根据施法角色种类重新读取 `character_atk_area`，不在技能实例中复制允许目标列表，避免角色data更新后旧技能规则失配。
- 更新字段完整性、三角色配置、部署入口、普通攻击/治疗及持续技能回读的回归断言。涉及：`Friend Units data/types.ts`、`Friend Units data/index.ts`、`app/Game.tsx`、`tests/rendered-html.test.mjs`、`Change_Log.md`；未新增、移动或修改美术及音频素材。
- 验证：ESLint通过；`node --test tests/rendered-html.test.mjs` 2/2通过；`vinext build`生产构建通过；`git diff --check`通过（仅报告工作区原有LF/CRLF提示）。按约定未调用内置浏览器；当前角色部署与地面目标行为应保持不变，由用户手动启动游戏验收。

### 00:04:46｜修复精灵奶妈高台部署缺少绿色合法格提示

- 根因是实际部署入口与地图绿色预览使用了两套地形判断：`isValidPlacement()` 已允许精灵奶妈部署在高台或低地，但格子渲染仍使用旧的“磁暴线圈上高台、其余单位只能下低地”三元表达式，因此高台不会显示 `tile-valid` 绿色提示，形成看似不可部署的错误反馈。
- 在统一 `UNIT_DATA` 中新增 `deploymentTerrain` 数据：磁暴线圈为 `high`、Soyo为 `low`、精灵奶妈为 `both`；新增 `isUnitTerrainValid()` 作为唯一地形能力入口，实际点击部署、拖拽落点与最终确认继续通过 `isValidPlacement()` 共用该数据。
- 地图所有绿色合法格不再自行推断单位类型，而是直接调用完整 `isValidPlacement(level, battle, selectedKind, x, y)`；选择精灵奶妈后，未占用、非红蓝门且DP充足的高台与低地现在都会显示绿色提示，并与真正可落位范围严格一致。
- 单位选择提示同步读取 `deploymentTerrain`：精灵奶妈显示“拖拽至高台或低地”，不再误报“拖拽至低地”；磁暴线圈与Soyo仍分别提示高台、低地。
- 更新三种单位地形数据、统一判断与绿色格渲染的回归断言。涉及：`Friend Units data/index.ts`、`app/Game.tsx`、`tests/rendered-html.test.mjs`、`Change_Log.md`；未新增、移动或修改美术及音频素材。
- 验证：ESLint通过；`node --test tests/rendered-html.test.mjs` 2/2通过；`vinext build`生产构建通过；`git diff --check`通过（仅报告工作区原有LF/CRLF提示）。按约定未调用内置浏览器，高低地绿色提示的实际观感由用户手动启动游戏验收。

## 2026-08-19

### 23:59:45｜高台撞墙击退距离缩短至0.1格

- 将敌人身体首次触碰高台后的沿来路击退距离由0.5格缩短为0.1格，减少撞墙后与墙面之间过大的视觉空隙。
- 高台仍按完整1×1格、敌人仍按0.25格碰撞半径计算首次接触位置；撞墙后继续写入 `terrainBlocked` 并保持停驻，不能穿过高台，也不参与友方阻挡分配。本次不修改0.4格的敌我中心阻挡触发距离。
- 同步更新地图开发说明、Enemy状态注释和回归断言。涉及：`app/Game.tsx`、`map/README.md`、`tests/rendered-html.test.mjs`、`Change_Log.md`；未新增、移动或修改美术及音频素材。
- 验证：ESLint通过；`node --test tests/rendered-html.test.mjs` 2/2通过；`vinext build`生产构建通过；`git diff --check`通过（仅报告工作区原有LF/CRLF提示）。按约定未调用内置浏览器，撞墙后的实际视觉间距由用户手动启动游戏验收。

### 23:58:09｜雷暴视觉下移半格并将双层特效纳入Y轴纵深排序

- 将雷暴整组视觉节点相对技能锁定点向画面下方移动半格，即读取统一110px格宽计算为55px；五帧闪电、冲击亮斑和地面蓝紫电光圈同步移动，素材内部原有12px透明留白补偿继续保留。
- 本次只修改视觉投影：雷暴 `data-lock-x/y`、两位小数锁定坐标、半径数据、伤害圆心、每0.2秒伤害节拍、持续5秒和80% ATK单次伤害均不改变，避免为了对齐画面误改实际攻击范围。
- 删除“整张后层特效位于所有实体下方、整张前层特效位于所有实体上方”的全局堆叠方式；前后两个 `attack-effect-layer` 容器不再建立固定z-index，每一个特效副本按自身世界Y坐标单独取得层级。
- 统一同格层级顺序为 `后层特效(-1) < 敌人(0) < 我方单位(+1) < 前层特效(+2)`；画面每向下一格，整个实体/特效纵深带增加100层。因此双层包边仍能包住特效所在格的角色，但下一格单位一定盖住上一格向下溢出的前层火焰，修复上方火焰遮挡下方Soyo头发的问题。
- 燃烧地块、飞行燃烧瓶、糖果、治疗球、雷暴、磁暴攻击轨迹/溅射轨迹和袋鼠击特效全部接入同一 `battleEffectLayer()`；抛射物按当前视觉Y连续排序，固定地面特效按所在格Y排序，后续新增战场特效继续复用该入口。
- 保留双副本机制、后层延迟0.3秒出现、两层按前层生命周期统一消失，以及动画随战斗倍速变化的既有逻辑；本次仅重构副本与实体之间的空间遮挡关系。
- 涉及：`app/Game.tsx`、`Art Materials/Friend Units/friend-units.css`、`tests/rendered-html.test.mjs`、`Change_Log.md`。未新增、移动或修改美术及音频素材。
- 验证：ESLint通过；`node --test tests/rendered-html.test.mjs` 2/2通过；`vinext build`生产构建通过；`git diff --check`通过（仅报告工作区原有LF/CRLF提示）。按约定未调用内置浏览器，雷暴下移幅度、同格包围感和跨行遮挡由用户手动启动游戏验收。

### 23:52:24｜地图四周新增一格宽的纯视觉界外黑块环

- 在每张地图的可玩网格外侧新增一圈严格110×110px（逻辑1×1格）的黑色方块：上、下、左、右及四个角完整闭合，并随关卡独立 `cols/rows` 自动生成，不需要在每张地图配置中手工补坐标。
- 界外环与地图数据彻底隔离：使用无语义 `span` 渲染，不带 `data-grid-x/y`，父层与方块均设置 `pointer-events: none`；因此黑块没有地块按钮、不能部署、不能行走，不参与高低地、路线、阻挡、攻击范围、碰撞或任何战斗判定，仅承担界外视觉提示。
- 将平移世界扩展为“可玩地图外壳 + 四边各110px界外环”，地块、敌我单位、特效、HUD和技能面板仍固定在原可玩区域坐标中；界外环自身记录的 `data-boundary-x/y` 仅用于调试，范围为 `x=-1/cols` 或 `y=-1/rows` 的外围坐标，不会进入游戏坐标入口。
- 镜头初始位置补偿界外环尺寸，进入关卡仍完整对齐原可玩区域左下角，不会让黑边挤占默认7行画面；摇杆可继续向四个边缘移动一格以查看黑块。即使12×7地图本身不超过观察窗，摇杆也会保留，以便查看其四周界外边界。
- 地图开发说明同步更新为右上角摇杆查看大地图，并注明界外环不属于地图坐标或寻路图；回归测试增加环尺寸、动态行列数、非按钮结构、无指针事件、平移世界扩容及初始镜头补偿断言。
- 涉及：`app/Game.tsx`、`app/globals.css`、`map/README.md`、`tests/rendered-html.test.mjs`、`Change_Log.md`。未新增、移动或修改美术及音频素材。
- 验证：ESLint通过；`node --test tests/rendered-html.test.mjs` 2/2通过；`vinext build`生产构建通过；`git diff --check`通过（仅报告工作区原有LF/CRLF提示）。按约定未调用内置浏览器，黑块视觉密度、边界接缝和摇杆查看范围由用户手动启动游戏验收。

### 23:45:49｜战场平移改为右上角独立虚拟摇杆并恢复战场点击

- 撤销23:31版本中“整张战场作为拖拽热区”的实现：`map-frame` 不再注册地图平移的 `pointerdown/move/up/cancel`，同时删除4px拖动判定、全局指针捕获、拖后点击抑制和抓取光标；格子、场上单位、蓝门、部署及技能交互因此不再被地图拖动层抢占。
- 在战场观察窗右上角新增92×92px半透明虚拟摇杆，只有摇杆自身接收地图移动事件并捕获指针；摇杆上推查看地图上方、右推查看地图右侧，支持任意斜向输入，操作杆位移限制在28px范围内，松开或失去指针捕获后自动回中。
- 摇杆使用独立 `requestAnimationFrame` 连续移动镜头，最大速度720逻辑像素/秒，帧间隔上限50ms；镜头速度不读取战斗暂停或倍速，继续复用地图X/Y边界钳制，抵达边缘后不会把地图移出观察窗。
- 增加键盘备用控制：摇杆获得焦点时可用四个方向键按110px（一格）移动镜头；摇杆固定在观察窗而不进入 `map-pan-layer`，因此地图、实体、HUD和技能栏平移时控制器不会跟随世界移动。
- 更新回归测试，明确断言战场本体不存在旧平移与点击抑制处理，摇杆包含独立指针捕获、实时帧循环、方向语义、键盘步进与专属 `touch-action`；旧“按住战场拖动”提示和整图抓取样式已移除。
- 涉及：`app/Game.tsx`、`app/globals.css`、`tests/rendered-html.test.mjs`、`Change_Log.md`。未新增、移动或修改美术及音频素材。
- 验证：ESLint通过；`node --test tests/rendered-html.test.mjs` 2/2通过；`vinext build`生产构建通过；`git diff --check`通过（仅报告工作区原有LF/CRLF提示）。按约定未调用内置浏览器，摇杆位置、手感及战场点击由用户手动启动游戏验收。

### 23:31:30｜新增可拖动战场观察窗并将图1扩展为12×12大地图

- 将地图尺寸从全局固定12×7改为关卡独立配置：`MapConfig/Level`新增 `cols`、`rows`，地图边界校验改为读取当前关卡尺寸；图1 `FBFQ-01`设为12×12，原有坐标与内容继续位于 `y=0～6`，在其正上方新增 `y=7～11` 五行低地；图2 `FBFQ-02`保持12×7不变。
- 战斗区拆分为固定观察窗与可移动世界：观察窗默认最多显示12×7格，真实地图按关卡尺寸生成；大地图进入时自动左下对齐，因此图1初始画面保持原7行内容，按住战场并向下拖动画布即可查看新增上方区域。横纵方向都使用实际世界尺寸计算边界，未来增加列数后会自动支持水平拖动。
- 新增统一 `map-pan-layer`，地块、路线预告、前后特效层、敌我实体、独立HUD、血条/等级和技能面板全部放在同一平移容器中，拖动时不会出现地图移动但角色、血条或技能栏留在原位的图层错位。
- 拖动交互采用Pointer Events和指针捕获：移动超过4px才认定为拖图，短按仍正常触发格子/单位点击；拖动结束会拦截随后的误点击。位移根据1920×1080画布的实际缩放比换算为逻辑像素，并将X/Y限制在地图边界内，禁止把整个地图拖出观察窗。
- 处理部署交互冲突：待部署单位所在格保留原有按住拖方向功能，不会启动地图平移；技能面板标记为不可拖图交互区；从底部部署卡发起的角色拖拽仍由原部署系统接管。大地图显示“按住战场拖动”提示，拖动时光标切换为抓取状态。
- 网格CSS全面参数化：地图列/行、世界宽高、观察窗宽高、小地图栅格、路线预览格、技能范围格及燃烧瓶/火焰/糖果特效尺寸全部读取当前关卡CSS变量，不再残留12列或7行的硬编码。实体前景、预部署与HUD层级上限也改为随当前地图行数动态计算。
- 地图说明补充独立尺寸配置、12×7观察窗与图1新增行坐标；回归测试新增关卡尺寸、动态网格变量、初始左下对齐、边界钳制、4px拖动阈值、指针捕获、统一平移层及动态特效尺寸断言。
- 涉及：`app/Game.tsx`、`app/globals.css`、`Art Materials/effects/effects.css`、`map/types.ts`、`map/index.ts`、`map/op-01.ts`、`map/op-02.ts`、`map/README.md`、`tests/rendered-html.test.mjs`、`Change_Log.md`。未新增、移动或替换美术及音频素材。
- 验证：ESLint通过；`node --test tests/rendered-html.test.mjs` 2/2通过；`vinext build`生产构建通过；`git diff --check`通过。按约定未调用内置浏览器，大地图拖动手感、观察窗裁切及部署交互由用户手动启动游戏验收。

### 23:17:36｜战场统一迁移至左下原点坐标并新增高台实体碰撞

- 重写战场坐标约定：左下角格中心固定为 `(0,0)`，X向右、Y向上，相邻格中心距离固定为1；地图路径、高台、部署点、单位、怪物、攻击/治疗范围、技能锁定坐标和战斗特效现在全部使用同一套 `[x,y]` 语义，不再保留“行偏移/列偏移”或Y向下的逻辑例外。
- 新增统一世界坐标投影 `worldLeftPercent()` / `worldTopPercent()`：React层只在最终写入CSS时把逻辑Y转换为向下增长的 `top`；普通格心与小数坐标使用同一个投影入口。同步移除糖果、治疗光球、燃烧瓶和攻击轨迹中为旧DOM坐标额外添加的0.5格补偿，怪物插值坐标、技能锁定坐标与特效坐标现在可直接互相比较。
- 将两张地图按 `y新 = 6 - y旧` 完整迁移，保持原有画面布局和路线走向不变；同时删除 `op-01` 中越出7行战场的无效高台 `(8,8)`。格子DOM与小地图仍按画面从上到下生成，但顶行映射为逻辑Y=6、底行映射为逻辑Y=0，鼠标命中和部署数据因此直接返回新坐标。
- 技能/治疗范围数据统一改为 `[x偏移,y偏移]`：Soyo基础范围改为 `(0,0)+(-1,0)`，精灵奶妈17格范围完成等价坐标转换，朝向变换按左/右/前/后在新笛卡尔坐标内旋转或镜像；预部署预览、实际攻击判定和治疗选取共用同一份范围结果。
- 修正坐标迁移涉及的视觉方向：逻辑Y越小的实体在画面越靠下并获得更高层级，替代本日志22:48旧条目中的旧Y轴解释；燃烧瓶/治疗光球的抛物线改为增加逻辑Y以向画面上方拱起；部署朝下拖动现在选择 `front`、朝上选择 `back`；闪电轨迹把逻辑Y差转换为CSS旋转所需的屏幕Y差。
- 将地图宽高提取为共享 `MAP_COLS=12`、`MAP_ROWS=7`，地图加载时强制检查所有高台/路径坐标必须为战场内整数，并检查每段路线只能在长度1的上下左右相邻格之间行进；因此越界坐标或跳格路线会在构建/加载阶段直接报错。
- 新增高台碰撞：高台按完整1×1格碰撞，怪物继续沿用0.25格半径；怪物中心距下一高台中心0.75格时视为身体首次接触。移动采用本帧扫掠判定，命中后沿来路额外击退0.5格并写入 `terrainBlocked`，此后保持停止且不再参与友方阻挡分配，避免穿越高台或逐帧前进/弹回抖动；敌人仍可被正常攻击和结算伤害。
- 增加左下原点投影、格子行反向映射、地图坐标迁移、范围数据、Y轴图层、地图边界/路线步长校验及高台碰撞/击退/停驻状态的回归断言。
- 涉及：`app/Game.tsx`、`map/types.ts`、`map/index.ts`、`map/README.md`、`map/op-01.ts`、`map/op-02.ts`、`Friend Units data/tower.ts`、`Friend Units data/soyo.ts`、`Friend Units data/elf.ts`、`tests/rendered-html.test.mjs`、`Change_Log.md`。未新增、移动或修改美术及音频素材。
- 验证：ESLint通过；`node --test tests/rendered-html.test.mjs` 2/2通过；`vinext build`生产构建通过；`git diff --check`通过。按约定未调用内置浏览器，地图坐标、部署方向和高台撞停的实际视觉/手感由用户手动启动游戏验收。

### 22:48:07｜战场实体图层改为按Y轴行深度排序

- 修复上方格Soyo靴子覆盖下方格精灵头部的问题：新增统一 `battleEntityLayer(worldY, side)` 画家顺序函数，实体Y坐标越大（画面越靠下）获得越高层级；因此下方单元格的完整单位立绘必定覆盖上方单元格向下伸出的部分，不再受部署先后或数组顺序控制。
- 行深度基准与步长写入统一 `BATTLE_LAYERS`：实体基础层100、每1格Y增加100层；同一Y坐标时友方比敌方高1层作为稳定仲裁。敌人使用连续路径Y坐标计算，友方使用部署格Y坐标计算，两类实体遵守同一纵深体系。
- 移除 `enemy-layer` 与 `friendly-unit-layer` 父层固定 `z-index: 30`，避免两个独立堆叠上下文把子实体的Y轴层级隔离；每个敌人和友方槽位现在写入独立 `zIndex`及可检查的 `data-entity-layer`。
- 重新明确整体图层顺序：下层特效20；实体按Y轴位于100～约700；上层特效根据地图行数自动置于900；预部署立绘950；HUD界面1000。血条、等级和技能栏仍位于独立HUD世界，不会被实体遮挡。
- 增加Y轴层级公式、上下行大小关系、敌我实体层级写入、父层堆叠上下文删除，以及前后特效/预部署/HUD边界的回归断言。
- 涉及：`app/Game.tsx`、`app/globals.css`、`Art Materials/Friend Units/friend-units.css`、`Art Materials/enemy/enemy.css`、`tests/rendered-html.test.mjs`、`Change_Log.md`。未新增、移动或修改美术及音频素材。
- 验证：ESLint 通过；`node --test tests/rendered-html.test.mjs` 2/2 通过；`vinext build` 生产构建通过；按约定未调用内置浏览器，各相邻行单位的实际遮挡效果由用户手动启动游戏验收。

### 22:42:55｜重构怪物受击体积与0.4格中心阻挡判定

- 将怪物受击碰撞体统一定义为以中心点向外0.25格的圆形半径 `ENEMY_HITBOX_RADIUS = 0.25`；例如中心位于 `(3, 0)` 时，X轴受击区间为 `2.75～3.25`，不再只用中心点判断是否可被攻击。
- 新增统一的格子范围碰撞函数：把每个可攻击格视为完整单元格矩形，计算怪物圆形碰撞体到矩形的最近距离；怪物身体只要与任一攻击格相交即可成为目标，磁暴线圈和Soyo的形状范围、磁暴技能选取目标均接入该入口。
- 新增统一的圆形范围碰撞函数：攻击半径与怪物0.25格碰撞半径相加后判断相交；雷击持续范围、磁暴电弧溅射和糖果投射物碰撞均接入怪物体积，范围边缘擦到怪物身体时也会正确命中。
- 阻挡判定与受击体积彻底解耦：删除旧 `BLOCK_MIN_DISTANCE + ENEMY_BODY_RADIUS` 前缘公式和额外击退距离，新增 `BLOCK_TRIGGER_DISTANCE = 0.4`；怪物中心与路线上的我方单位中心距离达到0.4格时进入候选阻挡，并固定停在沿路线距我方中心0.4格的位置。
- 保留既有阻挡容量、阻挡占用优先级、同占用按HP/随机仲裁及被阻挡错位显示逻辑；仅替换接敌触发与停止几何规则。
- 增加0.25格受击半径、圆形与格子相交公式、各攻击入口覆盖、0.4格中心距离触发、固定停止位置及旧混合距离常量彻底删除的回归断言。
- 涉及：`app/Game.tsx`、`tests/rendered-html.test.mjs`、`Change_Log.md`。未新增、移动或修改美术及音频素材。
- 验证：ESLint 通过；`node --test tests/rendered-html.test.mjs` 2/2 通过；`vinext build` 生产构建通过；按约定未调用内置浏览器，攻击边界与阻挡距离的实际战场表现由用户手动启动游戏验收。

### 22:34:20｜场上Soyo立绘下移10px

- 将已部署Soyo在单元格内的立绘视觉锚点整体下移10px：顶部定位增加10px、底部定位同步减少10px，保持精灵图容器原高度不变，避免用单边偏移造成再次拉伸或压缩。
- 仅调整场上Soyo身体立绘；网格坐标、攻击动画位移、攻击范围、阻挡判定、血条/HUD锚点和预部署立绘位置均保持不变。
- 更新Soyo精灵图定位回归断言。涉及：`Art Materials/Friend Units/friend-units.css`、`tests/rendered-html.test.mjs`、`Change_Log.md`；未新增、移动或替换美术及音频素材。
- 验证：ESLint 通过；`node --test tests/rendered-html.test.mjs` 2/2 通过；`vinext build` 生产构建通过；按约定未调用内置浏览器，实际单元格内高度由用户手动启动游戏验收。

### 22:32:24｜下移火焰特效并重排左侧战斗说明

- 将持续燃烧地块的双层火焰特效整体向下偏移 10px；仅调整视觉锚点，燃烧格坐标、十字范围、伤害判定、持续时间与前后双层错峰逻辑均不改变。
- 删除待部署栏左侧原有 `TACTICAL LINK` 标题和整块 `dock-message`，部署卡片区改为直接居中排列，不再为已迁移说明保留空白栏位。
- 新增统一的左侧HUD轨道 `battle-left-rail`：原任务模块保持在上方，动态战斗说明迁移到其下方独立 `battle-notice` 文本框；轨道宽250px并在地图左侧余白中居中，文本框自身在轨道内居中。
- 战斗说明文字保持左对齐并改为15px，保留原 `notice` 状态与实时播报能力；新模块补充 `battle-notice` HUD标签、`status`语义和礼貌级实时朗读。
- 小尺寸布局继续隐藏整条左侧HUD轨道，避免说明框覆盖地图；新增火焰10px偏移、旧部署栏文案/样式删除、左侧轨道位置和15px文本样式的回归断言。
- 涉及：`Art Materials/effects/effects.css`、`app/Game.tsx`、`app/globals.css`、`tests/rendered-html.test.mjs`、`Change_Log.md`。未新增、移动或替换美术及音频素材。
- 验证：ESLint 通过；`node --test tests/rendered-html.test.mjs` 2/2 通过；`vinext build` 生产构建通过；按约定未调用内置浏览器，火焰落点与左侧说明框实际视觉效果由用户手动启动游戏验收。

### 22:24:50｜精灵奶妈 Lv.3 解锁双重治疗

- 在友方单位等级数据中新增可选属性 `healTargetCount`：精灵奶妈 Lv.1/Lv.2 为 1，Lv.3 为 2；治疗逻辑直接读取该数据，避免把等级判断散落写死在主循环。
- 精灵奶妈每次治疗继续按照“当前生命绝对值最低优先、同生命按单位ID稳定排序”选择目标；Lv.3 取排序后的两名不同受伤友军，并在同一治疗周期分别生成两枚治疗光球、各自独立落地结算回复。范围内不足两名受伤单位时只治疗实际存在的目标。
- Lv.1/Lv.2仍保持单目标治疗；双重治疗不会对同一目标重复占用两个名额，单次治疗量与当前等级 ATK、攻击间隔和既有特效时序均不改变。
- 新增双重治疗说明数据，并同步到资料库角色特性、预部署详情和场上单位详情；Lv.3场上详情会显示“双重治疗·已启用”。
- 增加各等级目标数数据、运行时切片、双治疗弹生成、主目标施法朝向及两处详情说明的回归断言。
- 涉及：`Friend Units data/types.ts`、`Friend Units data/elf.ts`、`Friend Units data/index.ts`、`app/Game.tsx`、`tests/rendered-html.test.mjs`、`Change_Log.md`。未新增、移动或修改美术及音频素材。
- 验证：ESLint 通过；`node --test tests/rendered-html.test.mjs` 2/2 通过；`vinext build` 生产构建通过；按约定未调用内置浏览器，双治疗光球的实际视觉效果由用户手动启动游戏验收。

### 22:21:33｜DP 自然恢复改为 1/s并取消金币自然恢复

- 将部署点自然恢复明确为一倍速下每秒 1 DP：新增直观常量 `DP_REGEN_PER_SECOND = 1`，直接按统一战场时间 `visualDt` 累加；0.5×/1×/1.5×及单位检视0.1×仍按对应实际倍率同步变化。
- 同步更新战斗顶部 DP 每秒恢复显示和进入关卡时的初始说明，避免UI显示与实际恢复速率不一致。
- 删除金币自然恢复常量及主循环中的按时间累加；资金现在只保留击杀敌人的赏金等主动来源，原有升级消费和资金显示逻辑不变。
- 增加 1 DP/s常量、实际累计公式、顶部速率入口、金币保持当前值及旧自然恢复路径彻底删除的回归断言。
- 涉及：`app/Game.tsx`、`tests/rendered-html.test.mjs`、`Change_Log.md`。未新增、移动或修改美术及音频素材。
- 验证：ESLint 通过；`node --test tests/rendered-html.test.mjs` 2/2 通过；`vinext build` 生产构建通过；按约定未调用内置浏览器，实际经济节奏由用户手动启动游戏验收。

### 22:19:30｜受击 HP 扣除提示强制显示整数

- 将敌军受击浮动提示统一改为 `Math.round` 四舍五入后的整数格式，磁暴线圈普攻与溅射、Soyo 普攻、糖果投射物及雷击等共用同一显示入口，不再向玩家显示小数伤害。
- 仅格式化 HUD 提示，敌军实际 HP 扣除及伤害计算继续保留原始精度，避免显示修正意外改变既有战斗平衡。
- 增加整数显示入口及旧小数直出路径已删除的回归断言。涉及：`app/Game.tsx`、`tests/rendered-html.test.mjs`、`Change_Log.md`；未新增、移动或修改美术及音频素材。
- 验证：ESLint 通过；`node --test tests/rendered-html.test.mjs` 2/2 通过；`vinext build` 生产构建通过；按约定未调用内置浏览器，实际伤害数字观感由用户手动启动游戏验收。

### 21:39:17｜战场顶部新增作战计时记录

- 在地图顶部中央新增独立半透明 `battle-clock` HUD，使用等宽数字显示 `00:00` 格式的作战时间；计时块位于地图交互与普通 HUD 上方、关闭鼠标事件，不遮断战场点击。
- 作战时间以玩家点击“开始行动”为零点，在 `ready` 阶段保持 `00:00`；战斗暂停、进入设置以及胜负结算时停止累计，继续游戏后从原时间接续。
- 计时累计直接读取统一实际战场时间 `visualDt`：0.5×/1×/1.5×按对应倍率推进，单位检视或预部署时按绝对 0.1×推进，因此显示时间与敌人移动、技能、DP 恢复及特效保持同一时间轴。
- 新增战斗时间字段、分钟/秒格式化函数，以及零点初始化、路线预览早返回分支持续累计、HUD 标签、半透明样式与统一时间源的回归断言。
- 涉及：`app/Game.tsx`、`app/globals.css`、`tests/rendered-html.test.mjs`、`Change_Log.md`。未新增、移动或修改美术及音频素材。
- 验证：ESLint 通过；`node --test tests/rendered-html.test.mjs` 2/2 通过；`vinext build` 生产构建通过；按约定未调用内置浏览器，计时器位置、透明度与实际观感由用户手动启动游戏验收。

### 21:35:09｜将单位检视速度修正为绝对 0.1×

- 修正单位检视/预部署慢动作的速度模型：旧实现把 10%误当作当前全局倍速的乘数，导致 0.5×档位下实际战场速度变成 0.05×；现改为唯一的实际战场倍率 `battlePlaybackRate`，检视或预部署时直接取一倍速基准的固定 0.1×，其余时间取玩家选择的 0.5×/1×/1.5×。
- 战斗逻辑帧、DP 恢复、敌人移动、攻击与技能计时、路线预览、CSS 动画、CSS 过渡及双层延迟特效全部读取同一个 `battlePlaybackRate`；暂停时动画倍率仍单独归零，实时 UI 动画仍保持固定速度。
- 退出单位检视或取消预部署后只恢复此前选择的全局倍速，不修改玩家的倍速档位；战斗音频继续只跟随该全局档位，不被检视慢动作拖到 0.1×。
- 增加绝对 0.1×分支、统一实际倍率、DP 显示和逻辑计时的回归断言，并禁止重新出现 `speed × 10%` 或旧 `battleTimeScale` 乘法路径。
- 涉及：`app/Game.tsx`、`tests/rendered-html.test.mjs`、`Change_Log.md`。未新增、移动或修改美术及音频素材。
- 验证：ESLint 通过；`node --test tests/rendered-html.test.mjs` 2/2 通过；`vinext build` 生产构建通过；按约定未调用内置浏览器，实际倍速切换与单位检视观感由用户手动启动游戏验收。

### 21:32:36｜修复 0.5×下点击单位触发非法音频倍率报错

- 定位到报错来自蓝门突破哭声音频的独立倍率公式：0.5×游戏速度下点击磁暴线圈会进入 10%单位检视慢动作，旧公式计算出 `0.5 × 0.1 = 0.05` 的 `HTMLMediaElement.playbackRate`；该值低于浏览器媒体引擎支持下限，React effect 赋值时抛出异常并中断界面。
- 删除蓝门哭声单独乘 `battleTimeScale` 的异常路径，将其并入其他战斗语音与 BGM 的统一音频倍速队列；所有音频现在只跟随玩家选择的 0.5×/1×/1.5×全局档位，不跟随仅用于战场视觉和逻辑的 10%单位检视/预部署慢动作，因此点击单位不会再生成 0.05×音频倍率。
- 新增 `setAudioPlaybackRateSafely` 唯一音频倍率赋值入口：媒体引擎拒绝未来可能出现的极端倍率时回退到受支持的 1×，音频对象失效时安全跳过，避免音频兼容异常再次导致整个 React 战斗界面报错。
- 增加蓝门哭声进入统一队列、安全倍率入口与旧 `cryPlaybackRate = speed × battleTimeScale` 路径彻底删除的回归断言。战场 CSS 动画、特效与数值计时改由下一条记录中的绝对 `battlePlaybackRate` 统一控制。未新增、移动或修改音频素材。
- 涉及：`app/Game.tsx`、`tests/rendered-html.test.mjs`、`Change_Log.md`。
- 验证：ESLint 通过；`node --test tests/rendered-html.test.mjs` 2/2 通过；`vinext build` 生产构建通过；按约定未调用内置浏览器，实际“0.5× → 点击磁暴线圈 → 关闭详情”由用户手动启动游戏验收。

### 21:18:23｜修复从设置返回暂停战场时黑屏

- 定位到黑屏是战斗页面根节点入场动画与暂停时钟的第二处冲突：从战场打开设置会按设计把战斗保持为 `paused`；返回时 `.battle-screen.screen-enter` 重新挂载并从 `opacity: 0` 开始淡入，但统一动画同步器随暂停状态将根节点自身的动画倍率设为 0，导致整个战斗页面永久停在透明首帧。
- 将战斗根节点自身的页面切换动画纳入实时 UI 时钟：动画目标恰好等于当前战斗根节点时不应用战斗倍速，`screen-in 420ms` 可以在暂停状态下正常完成；根节点的普通子孙不会因为父级豁免而被一并豁免，战场单位、持续特效和地图 HUD 仍维持暂停冻结。
- 原有显式 `data-animation-clock="realtime"` 子树规则继续负责暂停菜单、技能栏和单位详情栏；返回战场后仍显示暂停菜单，玩家点击继续才恢复战斗逻辑与音频，不通过擅自把阶段改回 `playing` 来绕过问题。
- 新增动画目标等于战斗根节点的实时判定及同步调用回归断言，并保留设置返回目标和暂停阶段断言。未新增、移动或修改美术与音频素材。
- 涉及：`app/Game.tsx`、`tests/rendered-html.test.mjs`、`Change_Log.md`。
- 验证：ESLint 0 错误、SSR/结构回归测试 2/2 通过、vinext 生产构建通过、`git diff --check` 通过；按约定不调用内置浏览器，实际“战斗 → 设置 → 返回战场 → 继续”由用户手动启动游戏验收。

### 21:16:03｜技能栏改为以选中单位为中心动态定位

- 将技能栏从“固定贴战斗区左/右边缘并垂直居中”改为读取所选单位的真实网格中心：横坐标使用 `(unit.x + 0.5) / 12`，纵坐标使用 `(unit.y + 0.5) / 7`，因此技能栏会随磁暴线圈或其他技能单位所在的行列移动，而不是只读取左右半场。
- 保留遮挡规避方向：单位位于左半场时技能栏出现在单位右侧，单位位于右半场时出现在单位左侧；新增唯一常量 `SKILL_PANEL_HORIZONTAL_GAP_PERCENT = 10`，单位中心到技能栏最近边缘的水平空隙固定为整张地图宽度的 10%。
- 新增与地图网格完全重合的 `map-ui-world / map-ui-grid` 独立交互层，技能栏在该层使用地图百分比坐标，避免以外层战斗区、状态行或屏幕尺寸近似换算造成偏移；该层位于地图 HUD 上方，空白区域穿透点击，只有技能栏自身接收交互。
- 左侧技能栏以自身右边缘对齐“单位中心 − 10%地图宽度”，右侧技能栏以自身左边缘对齐“单位中心 + 10%地图宽度”；纵向始终以技能栏中心对齐单位中心。原有固定 180ms 实时 UI 动画、技能释放和点击外部关闭逻辑保持不变。
- 增加网格中心公式、10%间距常量、左右边缘对齐、独立交互层坐标/图层与旧 `left/right: 16px` 固定定位已删除的回归断言。未新增、移动或修改美术与音频素材。
- 涉及：`app/Game.tsx`、`app/globals.css`、`tests/rendered-html.test.mjs`、`Change_Log.md`。
- 验证：ESLint 0 错误、SSR/结构回归测试 2/2 通过、vinext 生产构建通过、`git diff --check` 通过；按约定不调用内置浏览器，实际各行列的技能栏位置由用户手动启动游戏验收。

### 21:10:02｜单位详情与技能 HUD 改用固定实时动画

- 修复点击磁暴线圈等场上单位后，战术慢动作把 HUD 入场速度一并降低 90% 的问题：选中单位会按设计令战场进入 10% 时间流速，但新挂载的技能栏与右侧单位详情栏此前仍使用战斗动画时钟，导致原本 180ms 的淡入被拉长至约 1.8 秒。
- 为技能栏 `skill-panel` 和单位详情/预部署资料栏 `battle-unit-panel` 增加 `data-animation-clock="realtime"`；统一动画同步器会将其及内部按钮过渡排除在战斗倍速之外，因此无论当前为 0.5×、1×、1.5×或 10% 战术慢动作，两块交互 HUD 都固定按 CSS 基准速度运行。
- 保留两块面板原有 `skill-panel-in 180ms` 与 `side-inspector-in 180ms` 动画、左右定位、点击外部关闭及战场 10% 慢动作逻辑；地图单位、伤害数字与战斗特效仍继续跟随游戏时间，不扩大实时排除范围。
- 新增两块 HUD 的实时动画标签及固定 180ms 基准时长回归断言。未新增、移动或修改美术与音频素材。
- 涉及：`app/Game.tsx`、`tests/rendered-html.test.mjs`、`Change_Log.md`。
- 验证：ESLint 0 错误、SSR/结构回归测试 2/2 通过、vinext 生产构建通过、`git diff --check` 通过；按约定不调用内置浏览器，实际 HUD 浮现速度由用户手动启动游戏验收。

### 21:06:44｜修复暂停后界面透明拦截导致的“死机”

- 定位到问题来自统一动画暂停与暂停菜单自身动画的时钟冲突：切换 `paused` 后战斗动画倍率被正确设为 0，但同一帧新挂载的 `.pause-overlay` 淡入动画也被设为 0，导致它永久停在透明第一帧；这个透明的最高图层仍会拦截下方全部点击，因此视觉上像游戏直接死机，也看不到继续按钮。
- 为需要在战斗暂停期间保持可交互的 UI 新增显式 `data-animation-clock="realtime"` 时钟标签；统一动画同步器会根据动画实际目标元素跳过该标签及其子节点，只冻结战场角色、特效和 HUD 状态动画，不冻结暂停弹层的淡入与继续按钮交互。
- 暂停弹层补充统一 HUD 标签 `data-battle-hud="pause-dialog"`；战斗逻辑计时、战斗动画 0 倍速、BGM/角色音频暂停与恢复位置等原暂停语义保持不变。
- 新增回归断言，覆盖动画目标时钟识别、实时 UI 排除逻辑、暂停弹层双标签，以及战斗动画暂停倍率仍为 0。未新增、移动或修改美术与音频素材。
- 涉及：`app/Game.tsx`、`tests/rendered-html.test.mjs`、`Change_Log.md`。
- 验证：ESLint 0 错误、SSR/结构回归测试 2/2 通过、vinext 生产构建通过、`git diff --check` 通过；按约定不调用内置浏览器，实际“暂停 → 显示菜单 → 点击继续”由用户手动启动游戏验收。

### 21:03:31｜音频设置新增全局音量总线

- 在音频设置顶部新增“全局音量”0–100 滑杆，默认值 100，并纳入现有本地持久化配置；旧版本保存的音频配置没有 `master` 字段时自动回退为 100，保持原分类音量不变。
- 新增统一混音函数，所有最终音量均按 `分类音量 ÷ 100 × 全局音量 ÷ 100 × 专属增益` 计算。例如角色音量 70、全局音量 80 时，最终角色音量为 `0.7 × 0.8 = 0.56`（56%）。
- BGM、普通角色语音、说的道理独立衰减语音、胜利/失败结算音效和部署错误提示音的初始化与实时设置更新全部接入全局音量；BGM 在此基础上继续保留统一 `-10 dB` 专属衰减，其他分类的既有专属增益不变。
- 收紧音量设置键类型，避免曲目名称被误当成数值音量写入；新增全局滑杆、旧配置迁移、混音公式、各音频分类入口及无绕过全局总线直赋音量的回归断言。未新增、移动或修改音频素材。
- 涉及：`app/Game.tsx`、`tests/rendered-html.test.mjs`、`Change_Log.md`。
- 验证：ESLint 0 错误、SSR/结构回归测试 2/2 通过、vinext 生产构建通过、`git diff --check` 通过；按约定不调用内置浏览器，实际滑杆交互和听感由用户手动启动游戏验收。

### 21:00:42｜战斗 BGM 延后启动并统一衰减 10 dB

- 战斗 BGM 不再随进入战斗界面自动播放：`ready` 待命阶段现在明确暂停并将播放位置归零，只有玩家点击“开始行动”、战斗阶段切换为 `playing` 后才开始循环播放；暂停游戏仍保留当前位置，继续行动后接续播放，胜利、失败或退出战斗仍停止并归零。
- 新增 BGM 总线级 `10 dB` 衰减，按音频振幅公式 `10^(-10/20) ≈ 0.316` 换算为统一线性倍率；初始化音量和设置页实时音量调整均经过同一换算，因此包括用户已保存的音量设置与所有可选 BGM 曲目，而不影响角色语音、系统音效和结算音效。
- 更新回归断言，覆盖 `ready` 阶段静音、点击开始后的既有 `playing` 播放入口、10 dB 换算常量，以及初始化/实时设置两条 BGM 音量路径。未新增、移动或修改音频素材。
- 涉及：`app/Game.tsx`、`tests/rendered-html.test.mjs`、`Change_Log.md`。
- 验证：ESLint 0 错误、SSR/结构回归测试 2/2 通过、vinext 生产构建通过、`git diff --check` 通过；按约定不调用内置浏览器，实际启动时机和响度由用户手动启动游戏验收。

### 20:54:56｜修复点击待部署区触发战斗黑屏

- 定位到黑屏由上一轮新增的统一动画倍速入口触发：开始行动时实际倍率为 1，既有动画因倍率相同不会调用调速 API；点击待部署区后进入 10% 战术慢动作，首次批量执行 `Animation.updatePlaybackRate(0.1)`，其中处于移除、未决或浏览器兼容边界状态的 CSS Animation / Transition 可能直接抛出运行时异常，导致 React 战斗界面被中断并表现为黑屏。
- 将动画调速改为受保护的 `animation.playbackRate` 属性赋值。每个动画独立捕获异常，单个失效动画只会跳过当次同步，不会再中断待部署状态切换、其余动画调速或整张战斗界面渲染。
- 为战斗子树动画扫描增加能力检测和异常边界；浏览器不支持 `getAnimations({ subtree: true })` 时安全返回空集，避免兼容性问题升级成全屏崩溃。
- 新增黑屏回归断言：统一调速必须经过安全扫描与安全赋值函数，同时禁止重新引入未经保护的 `updatePlaybackRate()` 调用。未新增、移动或修改美术与音频素材。
- 涉及：`app/Game.tsx`、`tests/rendered-html.test.mjs`、`Change_Log.md`。
- 验证：ESLint 0 错误、SSR/结构回归测试 2/2 通过、vinext 生产构建通过、`git diff --check` 通过；按约定不调用内置浏览器，实际“开始行动 → 点击待部署区”由用户手动启动游戏验收。

### 20:44:40｜所有战斗动画与特效统一绑定全局倍速

- 新增唯一的 `useBattleAnimationRate` 播放速率入口：从战斗根容器一次性取得全部 CSS Animation 与 CSS Transition，统一将 `playbackRate` 设置为 `speed × battleTimeScale`；暂停时统一设为 0，不再由各动画自行判断倍速或暂停。
- 通过 `MutationObserver` 自动处理新挂载的投射物、持续场地特效与角色节点，通过根容器捕获 `animationstart` / `transitionrun` 自动处理已有节点因攻击、受击、技能或交互状态变化后新启动的动画。今后新增动画或过渡只需声明自身 1× 基准时长，不需要追加 0.5×、1.5×、10% 慢动作或暂停选择器。
- 删除原先针对 Viola、牛来、叮咚、说的道理、大狗、磁暴线圈、Soyo、攻击轨迹、燃烧瓶、燃烧地块、袋鼠击、雷击地面电光、伤害数字和升级提示等逐项编写的倍速/慢动作/暂停 CSS 覆盖；避免新增特效时漏写某一档导致视觉动画与伤害结算脱节。
- JS 驱动的敌人移动、攻击/治疗冷却、投射物位置、持续伤害与技能寿命继续统一读取已乘倍速的 `dt`；CSS 动画和过渡则由新入口统一调速，两套计时共同读取相同的 `speed × battleTimeScale`。`prefers-reduced-motion` 的无障碍强制缩短规则作为用户系统偏好保留，不作为游戏倍速特例。
- 将原本使用真实时间 `setTimeout(300ms)` 的下层特效错峰改为可暂停、可变速的逻辑倒计时：0.5×/1×/1.5×分别按同一份 300ms 基准时间推进，10% 战术慢动作同步放慢，暂停时剩余延迟冻结，切换倍率后从已消耗的逻辑时间继续而不是重新开始。
- 路线扫描进度由不受倍速影响的 `realDt` 改为统一视觉时间 `visualDt = realDt × speed × battleTimeScale`；战斗数值继续在此基础上乘 `GAME_SPEED_UNIT` 保持既有平衡，实现视觉倍速统一而不把 1×路线扫描基础时长误改为两倍。
- 战斗根节点增加当前游戏档位、战术慢动作状态和实际动画播放倍率诊断属性；移除不再承担逻辑的 `battle-speed-*` / `battle-slow-motion` 类名与 `gameSpeedClass` 映射。
- 更新回归断言：验证统一扫描、动态节点监听、动画/过渡启动监听、暂停倍率 0、诊断属性，以及所有旧逐特效倍速和暂停规则均已删除。未新增、移动或修改美术与音频素材。
- 涉及：`app/Game.tsx`、`app/globals.css`、`tests/rendered-html.test.mjs`、`Change_Log.md`。
- 验证：ESLint 0 错误、SSR/结构回归测试 2/2 通过、vinext 生产构建通过、`git diff --check` 通过；按约定未调用内置浏览器，实际 0.5×/1×/1.5×、10% 战术慢动作和暂停恢复时的全特效同步由用户手动启动游戏验收。

### 20:36:37｜雷击中心新增数据驱动的蓝紫色地面电光

- 在闪电风暴的锁定坐标脚下新增圆形蓝紫色电光：包含半透明径向辉光、蓝紫交错的电弧分段、外圈脉冲、虚线旋转环与内圈电光，可持续标示整个 5 秒雷区的实际伤害区域。
- 地面电光没有另写死 1 格半径；渲染时直接读取当前 `SkillStrike.radius`，以 `直径 = strike.radius × 2 × --battle-grid-cell` 计算宽高。当前技能数据半径为 1 时显示直径 2 格的圆，今后只修改技能半径数据即可同步伤害判定与视觉范围。
- 圆心复用雷击已经锁定到小数点后两位的世界坐标，地面圈以雷击柱脚点为中心，不使用格子取整或额外偏移。
- 地面电光纳入现有统一战斗特效组件，因此和雷击主体一样生成前后两份：前层盖过角色、后层位于角色下方并延迟 0.3 秒出现，两层继续随同一个雷击实例同时消失；暂停战斗时圆环脉冲与内外旋转电弧一并暂停。
- 增加半径数据到 CSS 直径、圆心锚定、蓝紫配色、前后层透明度、动画及暂停状态的结构回归断言。未新增、移动或修改美术与音频素材。
- 涉及：`app/Game.tsx`、`app/globals.css`、`tests/rendered-html.test.mjs`、`Change_Log.md`。
- 验证：ESLint 0 错误、SSR/结构回归测试 2/2 通过、vinext 生产构建通过、`git diff --check` 通过；按约定未调用内置浏览器，实际地面圈大小、蓝紫亮度和与雷击柱的视觉对齐由用户手动启动游戏验收。

### 20:33:08｜战斗倍速改为 0.5×、1×、1.5× 三档

- 新增 `GameSpeed` 与统一档位表，战斗速度按钮现在按 `0.5× → 1× → 1.5× → 0.5×` 循环；初始档仍为 1×，原有 2× 档彻底删除并替换为 1.5×。
- 三档均接入同一 `speed` 状态，实际战斗 `dt`、敌人移动、攻击/治疗冷却、持续伤害、技能计时、DP/资金恢复及战斗音频播放速率会同步变化；顶部 DP 每秒恢复值继续实时反映当前档位与战术慢动作倍率。
- 将 CSS 速度类改为不含小数点的 `battle-speed-half / normal / fast`，避免直接生成 `battle-speed-0.5` 后在选择器中被错误解析为两个类。
- 为燃烧瓶旋转、燃烧地块和叮咚技能补齐 0.5× 与 1.5× 动画时长，并同步覆盖预部署/单位检视的 10% 慢动作组合；删除所有旧 `battle-speed-2` 规则，保持这些特效和实际战斗计时一致。
- 增加三档类型、循环入口、无 2× 遗留、语义速度类与关键特效动画时长的结构回归断言。未新增、移动或修改美术与音频素材。
- 涉及：`app/Game.tsx`、`app/globals.css`、`tests/rendered-html.test.mjs`、`Change_Log.md`。
- 验证：ESLint 0 错误、SSR/结构回归测试 2/2 通过、vinext 生产构建通过、`git diff --check` 通过；按约定未调用内置浏览器，实际三档速度体感及特效同步由用户手动启动游戏验收。

### 20:29:59｜奶妈改为优先治疗当前生命绝对值最低者

- 将精灵奶妈的治疗选目标规则改为单一的当前生命绝对值排序：在治疗形状范围内排除阵亡与满血单位后，优先治疗 `HP` 数值最低的友军，不再优先正在阻挡敌人的友军，也不再比较剩余生命百分比。
- 当前 HP 完全相同时按单位 ID 稳定选择，避免每次治疗时在等血目标之间无意义跳动；治疗范围、光球飞行、治疗量、攻击间隔与满血过滤逻辑保持不变。
- 同步更新精灵奶妈的 Friend Units data 注释与资料库特性说明，确保玩家看到的规则和实战选目标一致。
- 更新回归断言：验证绝对 HP 升序、稳定同值仲裁、阵亡/满血过滤，并确认旧 `blockingUnitIds`、阻挡优先级与 `hpRatio` 百分比逻辑已删除。未新增、移动或修改美术与音频素材。
- 涉及：`app/Game.tsx`、`Friend Units data/index.ts`、`Friend Units data/elf.ts`、`tests/rendered-html.test.mjs`、`Change_Log.md`。
- 验证：ESLint 0 错误、SSR/结构回归测试 2/2 通过、vinext 生产构建通过、`git diff --check` 通过；按约定未调用内置浏览器，实际治疗目标切换由用户手动启动游戏验收。

### 20:27:52｜阻挡系统改为按敌人阻挡占用统一分配

- 为 `EnemyStats` 新增唯一数据源字段 `blockCost`（界面名称“阻挡占用”）；牛来、叮咚鸡、说的道理、Viola 与大狗均在各自 `Enemy data` 中明确配置为默认值 1，“说的道理-石”配置为 2。战斗运行时敌人、关卡敌军详情和资料库全部从该字段读取，不在界面或阻挡逻辑中硬编码石头特例。
- 修复旧阻挡器把每个敌人一律按 `occupied += 1` 计数的问题；友方单位的 `block` 现在表示可用阻挡点数，候选敌人只有在累计 `blockCost` 不超过容量时才能留下，因此阻挡 2 的 Soyo 最多留下两个普通敌人，也无法错误留下三个。
- 阻挡分配由“按行进进度先到先占”改为同一阻挡者收齐候选后整体排序：优先保留阻挡占用更高的敌人，其次保留当前 HP 更高的敌人；占用与当前 HP 都相同时使用敌人生成时写入的一次性随机仲裁值，随机放走其中一方，同时避免逐帧重新抽签造成阻挡对象来回切换。
- 容量选择允许跳过当前放不下的高占用敌人后继续用低占用敌人填满剩余点数。例：阻挡 3 同时接触三个牛来（各 1）与一个说的道理-石（2）时，会留下石头与一只牛来，另外两只牛来解除阻挡并继续前进。
- 被新高优先级敌人顶掉、离开接敌窗口或阻挡单位失效的敌人会立即清空阻挡关系和视觉错位顺序；继续被留下的敌人保持原阻挡关系，原有“受阻时向下 2px 阶梯错开、解除后复位”逻辑不变。
- 增加 Enemy data 完整配置、运行时数据继承、两处敌军详情展示、容量累加、三层优先级、稳定随机仲裁及旧单纯人数计数已删除的结构回归断言。未新增、移动或修改美术与音频素材。
- 涉及：`Enemy data/types.ts`、`Enemy data/cowcome.ts`、`Enemy data/dagou.ts`、`Enemy data/dingdong.ts`、`Enemy data/shuodedaoli.ts`、`Enemy data/shuodedaoli-stone.ts`、`Enemy data/viola.ts`、`app/Game.tsx`、`tests/rendered-html.test.mjs`、`Change_Log.md`。
- 验证：ESLint 0 错误、SSR/结构回归测试 2/2 通过、vinext 生产构建通过、`git diff --check` 通过；按约定未调用内置浏览器，实际接敌/放行顺序由用户手动启动游戏验收。

### 20:05:16｜建立战斗特效前后双层包围结构

- 新增统一 `BattleEffectLayer` 战斗特效入口，同一套特效数据固定渲染两份：特效 2（`back`）置于敌我单位下方，特效 1（`front`）置于敌我单位上方，形成火焰、雷电等效果从前后共同包围角色的层次。
- 明确图层顺序：下层特效 `z-index: 20`、敌军与我方单位层 `z-index: 30`、上层特效 `z-index: 40`；独立 HUD 继续位于更高的界面层，血条和操作信息不会被双层特效遮住。待部署立绘提升至 `z-index: 50`，避免战斗中的特效妨碍部署确认。
- 当前燃烧地块、燃烧瓶投射物、糖果投射物、治疗光球、雷暴、普通/溅射攻击轨迹和叮咚鸡技能特效全部迁入统一入口；代码注释约定今后新增战斗特效不得绕过该入口单独挂载。
- 为每个特效实例生成稳定 key；上层特效立即出现，下层特效通过 `useDelayedEffectKeys` 在该实例开始 300ms 后才加入渲染，使两份动画错开而不是同步重叠。
- 两层不拥有独立的持续时间：下层只决定“何时开始可见”，存在与结束始终读取特效 1 使用的同一份 `battle` 状态；特效 1 结束时下层会同帧消失，不会额外拖尾。持续不足 300ms 的瞬时特效会在下层出现前随特效 1 一起结束，符合统一消失时间规则。
- 增加双层调用数量、全部当前特效类型、300ms 延迟、前后层 DOM 顺序、`20/30/40` 图层关系和共用可见 key 的结构回归断言。未新增、移动或修改美术与音频素材。
- 涉及：`app/Game.tsx`、`app/globals.css`、`Art Materials/enemy/enemy.css`、`Art Materials/Friend Units/friend-units.css`、`tests/rendered-html.test.mjs`、`Change_Log.md`。
- 验证：ESLint 0 错误、SSR/结构回归测试 2/2 通过、vinext 生产构建通过；按约定未调用内置浏览器，实际包围感、上下层透明叠加和 0.3 秒错峰节奏由用户手动启动游戏验收。

### 19:55:34｜统一所有技能范围预览为奶妈绿色

- 将磁暴线圈的蓝色 13 格范围、Soyo 的橙棕色两格范围和精灵奶妈的绿色治疗范围收口到统一的 `skill-range-preview-cell` 视觉类；拖拽、待确认与已部署选中状态现在全部使用奶妈绿色。
- 统一基础样式为绿色半透明填充 `rgba(159, 232, 112, .3)`、绿色边框 `rgba(159, 232, 112, .9)` 与同色内阴影；已部署选中状态继续使用稍淡填充与亮绿色边框，范围形状和实际攻击/治疗判定不变。
- 删除磁暴线圈、Soyo 与奶妈各自重复的颜色、边框、阴影和入场动画规则，统一为 `skill-range-preview-selected` 与 `skill-range-preview-in`；原有单位专属类仅保留形状语义，不再负责配色。
- 约定今后新增的技能范围预览必须复用 `skill-range-preview-cell` / `skill-range-preview-{mode}`，以此作为统一范围预览设计入口，避免新技能重新引入独立颜色。
- 结构回归测试增加三类范围均挂载统一类、绿色基础/选中配色存在、旧单位专属视觉规则不存在的断言。未新增、移动或修改美术与音频素材。
- 涉及：`app/Game.tsx`、`app/globals.css`、`tests/rendered-html.test.mjs`、`Change_Log.md`。
- 验证：ESLint 0 错误、SSR/结构回归测试 2/2 通过、vinext 生产构建通过；按约定未调用内置浏览器，实际绿色透明度与战场辨识度由用户手动启动游戏验收。

### 19:54:36｜敌人错位改为仅在阻挡期间按固定阶梯生效

- 按最新反馈替换 19:47:46 的同格随机错位方案：彻底删除视觉格坐标、跨格到达顺序、1–33px 随机数及行进途中重算逻辑，正常赶路的敌人始终保持原始锚点，不再发生走路时上下乱扭。
- 错位触发条件改为敌人 `blockedByUnitId !== null`；仅对正在被同一个我方单位阻挡的敌人分组，并按首次进入该阻挡关系的顺序稳定排序。
- 固定偏移改为向下 `2px、4px、6px……`：第一名受阻敌人 `+2px`、第二名 `+4px`、第三名 `+6px`，依次递增；第十名及后续敌人统一封顶为 `+20px`，不再使用任何随机函数。
- 阻挡关系解除、阻挡单位失效或敌人恢复前进时，立即清空阻挡顺序并回到 `0px` 原位；切换到新的阻挡单位时重新记录受阻顺序。敌人本体、血条和受击数字继续共享同一偏移与过渡。
- 诊断属性同步改为 `data-block-offset` / `data-block-arrival-order`，结构回归测试增加“只处理受阻敌人、2px 步进、20px 封顶、无随机函数、解除后归零”等断言。未新增、移动或修改美术与音频素材。
- 涉及：`app/Game.tsx`、`tests/rendered-html.test.mjs`、`Change_Log.md`。
- 验证：ESLint 0 错误、SSR/结构回归测试 2/2 通过、vinext 生产构建通过；按约定未调用内置浏览器，实际阻挡堆叠间距和解除阻挡后的复位效果由用户手动启动游戏验收。

### 19:51:14｜费用不足时阻止预部署交互并播放错误提示音

- 将部署费用判断提前到单位卡点击入口：当前 DP 低于单位费用时立即返回，不再选中该角色、不打开右侧预部署资料、不进入 10% 战术慢动作，也不生成待部署格、范围提示或其他部署提示框。
- 拖拽候选入口同步增加前置费用判断；费用不足时不会写入拖拽起点，因此不会出现拖拽幽灵立绘、落点格提示或拖拽范围反馈。单位卡保留可点击能力以触发错误反馈，并通过 `aria-disabled` 标记当前不可负担状态。
- 费用不足点击会清理旧的预部署、拖拽和单位检视状态，底部信息栏明确显示目标单位所需 DP，并播放用户提供的 `Sound Materials/错误提示.MP3`；重复点击会先停止并归零再播放，保证连续反馈及时。
- 错误提示音通过资源导入取得 URL，按系统音效音量设置播放，纳入统一预加载、离开战斗时停止及组件卸载清理流程；素材已位于规定的根目录 `Sound Materials/`，未复制或移动。
- 涉及：`Sound Materials/错误提示.MP3`（新增代码引用）、`app/Game.tsx`、`tests/rendered-html.test.mjs`、`Change_Log.md`。
- 验证：已确认音频文件存在（8,409 bytes），ESLint 0 错误、SSR/结构回归测试 2/2 通过、vinext 生产构建通过；按约定未调用内置浏览器，实际点击音量和交互反馈由用户手动启动游戏验收。

### 19:47:46｜同格敌人按到达顺序随机错开本体与 HUD

- 为敌人新增当前视觉格、进格顺序号与随机高度种子；敌人中心跨入新格时记录全局递增顺序，并仅在该时刻生成一次随机正整数，停留在格内期间不重复抽取，避免怪物和血条逐帧抖动。
- 随机高度上限由当前 110px 单元格边长的 30% 计算，即 `floor(110 × 0.3) = 33px`；生成函数严格返回 `1–33` 的正整数，后续格子尺寸调整时可同步修改统一像素基准。
- 同一视觉格出现多个敌人时，先按进格顺序、再按敌人 ID 稳定排序；将 1–33px 划成由高到低且互不交叉的随机区间，先到者取得更大的上移量、后到者取得更小的上移量，从而保证顺序而不是让纯随机值反转先后关系。
- 单独占格的敌人保持原位置；只有发生同格拥挤时才启用错位。敌人本体与独立顶层 HUD 共用同一偏移，因此血条、受击数字会始终跟随对应怪物一起移动；HUD 增加与敌人一致的 80ms 位置过渡，跨格或拥挤数量变化时不会出现短暂脱节。
- 增加 `data-crowd-lift` 与 `data-cell-arrival-order` 诊断属性及对应结构回归断言。未新增、移动或修改美术与音频素材。
- 涉及：`app/Game.tsx`、`app/globals.css`、`tests/rendered-html.test.mjs`、`Change_Log.md`。
- 验证：ESLint 0 错误、SSR/结构回归测试 2/2 通过、vinext 生产构建通过；按约定未调用内置浏览器，同格上下间距和血条辨识度由用户手动启动游戏验收。

### 19:42:17｜磁暴线圈改为固定 13 格攻击范围并取消方向状态

- 新增 `TOWER_ATTACK_RANGE`，以磁暴线圈所在格为原点，严格采用用户指定的 13 个偏移：`(0,0)`、`(-2,0)`、`(-1,-1)`、`(-1,0)`、`(-1,1)`、`(0,-2)`、`(0,-1)`、`(0,1)`、`(0,2)`、`(1,-1)`、`(1,0)`、`(1,1)`、`(2,0)`。
- 磁暴线圈三级 `range` 数据由 `2.65 / 2.85 / 3.1` 统一改为 2，升级不再扩大范围；普通攻击选敌由圆形欧氏距离改为敌人中心是否进入上述格子。
- 闪电风暴释放时的最近目标搜索同步使用同一 13 格形状；只有形状内的可选敌人才可被锁定，避免普通攻击范围、技能可释放范围和画面预览互不一致。
- 删除旧圆形 `.attack-range` / `.range-tower` 预览，部署拖拽、待确认与已部署选中状态均逐格显示蓝色 13 格范围；右侧详情范围文字改为“13格形状”。
- 磁暴线圈继续只引用 `magnetic storm coil.png` 主图，`tachie_left/right/back` 保持 `null`；部署方向输入新增能力检查，磁暴线圈不再进入朝向拖拽或保存无意义的方向，Soyo 和 ELF 方向逻辑不变。
- 资料库特性说明同步注明固定 13 格范围、自动锁定最近敌人且无需部署朝向。未新增、移动或修改美术与音频素材。
- 涉及：`Friend Units data/tower.ts`、`Friend Units data/index.ts`、`app/Game.tsx`、`app/globals.css`、`tests/rendered-html.test.mjs`、`Change_Log.md`。
- 验证：ESLint 0 错误、SSR/结构回归测试 2/2 通过、vinext 生产构建通过；范围边界、拖拽时 13 格显示和技能可释放目标由用户手动启动游戏验收。

### 19:37:52｜重做 Soyo 方向攻击范围与前顶攻击动作

- Soyo 攻击范围由随等级增长的圆形半径 `1.28 / 1.36 / 1.48` 改为固定两格形状：自身脚下格 `[0,0]` 与部署朝向正前方 1 格；三级 `range` 数据统一为 1，升级不再扩大攻击范围。
- 新增 `SOYO_ATTACK_RANGE` 与 `soyoAttackRangeFor()`，复用部署朝向变换规则；无显式朝向时按正面（向下）处理，与默认正面立绘一致。连续移动中的敌军按其中心是否进入这两个战术格判定，避免退回圆形距离造成对角误伤。
- 部署拖拽、待确认状态和已部署选中状态均显示与实际判定一致的橙棕色两格范围；右侧详情范围文字改为“自身格 + 前方1格”。磁暴线圈圆形范围和 ELF 治疗形状不受影响。
- 删除 Soyo 攻击时生成的绿色 `trace-soyo` 射线/飞行光点；Soyo 仍通过 `shotTimer` 触发身体 CSS 动作，但从通用攻击轨迹渲染中排除。
- 攻击动作改为按正面、背面、左、右四方向分别向前位移 7%，取消原先固定向右 18%、旋转、放大和绿色高亮，因此不会再呈现类似受击侧摆的动作。
- Soyo 常驻立绘移除淡绿色外光；攻击动作峰值仅增加 4px、透明度较低的橙棕色轮廓 `drop-shadow`，保留原黑色落地阴影。
- 资料库 Soyo 特性说明同步注明“攻击自身脚下与部署朝向正前方 1 格”。未新增、移动或修改美术与音频素材。
- 涉及：`Friend Units data/soyo.ts`、`Friend Units data/index.ts`、`app/Game.tsx`、`app/globals.css`、`Art Materials/Friend Units/friend-units.css`、`tests/rendered-html.test.mjs`、`Change_Log.md`。
- 验证：ESLint 0 错误、SSR/结构回归测试 2/2 通过、vinext 生产构建通过；四方向前顶幅度、橙棕轮廓强度及敌军进入格边界时的实际攻击由用户手动启动游戏验收。

### 19:33:09｜Viola 转阶段由无敌改为不可选中

- 新增统一 `isEnemyTargetable()` 判定：存活敌人通常可选中，但 Viola 处于 `phase === 1` 的五秒转阶段时返回不可选中；进入二阶段后无需额外状态重置即可自动恢复。
- 我方普通攻击选敌、磁暴线圈 Lv.2 溅射候选、糖果碰撞、持续雷区每次伤害结算和主动释放雷暴时的最近目标搜索全部接入该判定，避免攻击动画、伤害次数或技能充能浪费在正在转阶段的 Viola 身上。
- 若攻击范围内只有转阶段 Viola，雷暴会沿用“攻击范围内没有敌军”的提示并保留技能充能；若存在其他可选敌军，则自动锁定其中最近者。
- 保留转阶段的生命上限增加与 0.5 秒回满逻辑；内部最低 1 HP 钳制仅作为阶段状态安全保护，不再作为玩家攻击命中后的主要“无敌”机制。
- 资料库 Viola 特性说明同步将“无敌 5 秒”改为“不可选中 5 秒”，代码注释统一改称转阶段。
- 未新增、移动或修改美术与音频素材。
- 涉及：`app/Game.tsx`、`tests/rendered-html.test.mjs`、`Change_Log.md`。
- 验证：ESLint 0 错误、SSR/结构回归测试 2/2 通过、vinext 生产构建通过；不可选中时的实战选敌顺序和技能按钮反馈由用户手动启动游戏验收。

### 19:30:53｜删除重复的左下角部署确认模块

- 删除地图左下角 `DEPLOYMENT PREVIEW` / `pending-deploy-panel` 弹层，不再重复展示待部署单位名称、坐标、属性、取消与确认按钮。
- 部署确认入口统一收口到右侧单位详情页的“确认部署”按钮；格上正式立绘预览、攻击/治疗范围、朝向拖拽和待确认 HUD 提示均保持不变。
- 从 `GameMap` 属性中移除只供旧弹层使用的 `onConfirmDeployment` / `onCancelDeployment`，并删除无调用的 `cancelDeployment()` 及整套 `.pending-deploy-panel` 样式，避免保留不可达的重复流程。
- 待部署状态仍可通过 `Esc` 或重新选择/收起部署卡取消；实际扣除 DP 和创建单位仍只由既有 `confirmDeployment()` 执行。
- 未新增、移动或修改美术与音频素材。
- 涉及：`app/Game.tsx`、`app/globals.css`、`tests/rendered-html.test.mjs`、`Change_Log.md`。
- 验证：ESLint 0 错误、SSR/结构回归测试 2/2 通过、vinext 生产构建通过；按约定未调用内置浏览器，右侧单入口的部署操作由用户手动启动游戏验收。

### 19:26:25｜继续上移地图并放大单位详情底部操作信息

- 将战斗舞台顶部外边距由 30px 缩至 16px；结合 9px 地图信息行与 10px 行间距后，地图顶边距离顶部战斗 UI 约 35px，110×110 格子与地图整体尺寸保持不变。
- 删除单位详情面板通过 `.battle-unit-panel::before` 生成的 `UNIT TACTICAL DATA` 装饰标题，预部署和已部署单位详情均不再显示该行。
- 单位详情底部“升级至 Lv.x”字号由 9px 增加 5px 至 14px；撤退按钮中的“返还 x DP”字号同样由 9px 增加至 14px。
- 仅将升级按钮内的金币图标由 12×12px 放大 25% 至 15×15px；顶部资金栏、敌方奖励和其他位置的金币图标尺寸不受影响。
- 未新增、移动或修改美术与音频素材。
- 涉及：`app/globals.css`、`tests/rendered-html.test.mjs`、`Change_Log.md`。
- 验证：ESLint 0 错误、SSR/结构回归测试 2/2 通过、vinext 生产构建通过；按约定未调用内置浏览器，详情按钮中文字密度及地图顶部间距由用户手动启动游戏验收。

### 19:24:20｜上移战斗区并精简地图顶部信息

- 将 `.battle-stage` 顶部外边距由响应式约 43px 改为固定 30px；加上保留的 9px 地图信息行和 10px 行间距后，地图外框顶边距离 92px 顶部战斗 UI 约 49px，符合约 50px 的目标，同时不改变刚完成的 110×110 格子和 1320×770 棋盘尺寸。
- 地图信息由 `AREA / 地图代号 · WAVE x/y` 精简为 `地图名称 · WAVE x/y`，直接读取 `level.name`，移除 `AREA /` 前缀。
- 完整删除信息行右侧的动态状态节点及关联判断，包括“等待行动开始”“路线扫描”“队伍整备中”“行动已暂停”“单位检视”“预部署”和“战术链路稳定”；对应不再使用的 `activeWave` 局部变量及 `.map-status-line p/i` 样式一并清理。
- 未新增、移动或修改美术与音频素材。
- 涉及：`app/Game.tsx`、`app/globals.css`、`tests/rendered-html.test.mjs`、`Change_Log.md`。
- 验证：ESLint 0 错误、SSR/结构回归测试 2/2 通过、vinext 生产构建通过；按约定未调用内置浏览器，实际顶部留白由用户手动启动游戏验收。

### 19:21:15｜将战场格子扩为 110×110，并解耦地图与立绘尺寸

- 根据用户截图核对 1920×1080 逻辑画布的剩余空间后，将 12×7 战场棋盘扩为严格的 1320×770px：每列和每行都固定使用 110px，地图含 12px 内边距及 1px 边框的外壳同步扩为 1346×796px。
- 地图舞台由原 1180px 上限改为 1346px 固定逻辑宽度，地图框高度同步设为 796px；移除原 `.94` 整体缩放并将地图/HUD 中心恢复到 50%，确保最终显示格子确实为 110×110，而不是声明尺寸后又被父层缩小。
- 避免“格子放大、立绘也按百分比一起放大”导致视觉比例不变：新增独立的 90px 实体尺寸基准，我方单位、敌军、待部署立绘和跟随 HUD 均使用该基准，保持改动前约 90px 的绝对视觉尺寸；相对于 110px 新格子，立绘占比约缩小 18%。
- 路线预览、攻击/治疗范围、地块与燃烧地面仍按新的 110px 战术格缩放，保证范围格数和地面覆盖一致；角色立绘与地图尺寸不再互相绑死，后续可单独微调而不破坏棋盘布局。
- 未新增、移动或修改美术与音频素材。
- 涉及：`app/globals.css`、`Art Materials/Friend Units/friend-units.css`、`Art Materials/enemy/enemy.css`、`tests/rendered-html.test.mjs`、`Change_Log.md`。
- 验证：ESLint 0 错误、SSR/结构回归测试 2/2 通过、vinext 生产构建通过；按约定未调用内置浏览器，地图边界、底部部署栏间距以及角色相对格子大小由用户手动启动游戏验收。

### 18:42:19｜撤销战场伪 3D，统一回归俯视 2D 坐标与渲染

- 按用户决定终止伪 3D 路线。本次不是把镜头角度临时调成 0，而是完整移除战场伪 3D 的数据和渲染依赖，避免残留两套坐标系继续造成单位漂移、脚部裁切、雷击偏位与地形遮挡回归。
- 地图数据回归纯 `x/y`：删除 `WorldPoint.z`、`Level.elevation`、`terrainZAt()`、`worldPointAt()` 及地表高度常量；`highTiles` 只继续负责高台单位部署规则和高台贴图外观，不再生成空间高程。
- 地图渲染移除 1800px 透视、43° `rotateX`、`preserve-3d`、`translateZ`、地图基座厚度，以及高/低地块通过伪元素生成的前面和侧面；棋盘、路线预览、攻击范围和 ELF 治疗范围现在位于同一俯视 2D 网格。
- 单位和敌军移除 billboard 包装、镜头逆旋转与世界 z 锚点；落地立绘和待部署立绘都直接以格心 XY 定位。该结构同时消除了上一轮 billboard 导致的角落偏移和精灵腿部落入地面以下的问题，soyo 65% 宽度及四方向帧逻辑继续保留。
- HUD 仍保持独立顶层合成和既有 `data-battle-hud` / `data-hud-part` 标签，但位置只跟随单位/敌人的 XY；血条、等级、橙色充能豆、升级提示和伤害飘字不会再参与地形深度遮挡。
- 攻击线改用平面长度与二维旋转；燃烧瓶和治疗球删除 `fromZ/toZ`，使用屏幕 Y 方向的抛物线弧高；糖果、燃烧地块和雷区删除 z。磁暴线圈仍按施法瞬间锁定的两位小数 XY 坐标计算半径 1 格、持续 5 秒并每 0.2 秒造成 80% ATK 伤害，提示坐标同步改为 `(x, y)`。
- 保留此前完成的玩法与素材更新：部署朝向拖拽、格上直接展示部署立绘、ELF 治疗范围及阻挡优先级、Viola 资料库首帧、soyo 四方向图、`lightening_effect_03.png` 五帧雷击、施法面板保持、橙色充能豆以及 0.4 秒大号受击红字均未回退。
- 回归测试由“证明 3D 关键字存在”改为“证明战场 2D 结构成立且伪 3D 关键字不存在”，覆盖地图相机、地块侧面、单位/敌军/特效、HUD 锚点与 z 数据字段；历史 17:43:39 的伪 3D 复盘保留为事故记录，本条方案正式取代其中当时实施的 3D 重构方案。
- 未新增、移动或删除美术与音频素材；继续引用规范目录中的现有资源，工作区内用户提供但尚未接入的素材也未作处理。
- 涉及：`app/Game.tsx`、`app/globals.css`、`map/types.ts`、`map/index.ts`、`map/README.md`、`Art Materials/environment/environment.css`、`Art Materials/enemy/enemy.css`、`Art Materials/Friend Units/friend-units.css`、`Art Materials/effects/effects.css`、`tests/rendered-html.test.mjs`、`Change_Log.md`。
- 验证：ESLint 0 错误、SSR/结构回归测试 2/2 通过、vinext 生产构建通过；按既定协作方式未调用内置浏览器，地图俯视比例、落地立绘脚点、部署拖拽手感及雷击视觉落点由用户手动启动游戏验收。

### 18:28:26｜修复锚点拆层后精灵腿部被地形截断

- 回归原因：上一轮将世界锚点与 billboard 拆层后，内层立绘围绕画框中心执行镜头逆旋转；人物腿部位于画框下半区，因此会被旋转到地图平面以下，并被具备真实 z 深度的地形遮挡，看起来像立绘底部被裁切。
- 保留“外层世界锚点 + 内层镜头朝向层”的稳定结构，不回退到会在地图角落产生透视漂移的单节点方案；改为让内层围绕素材的实际脚线旋转，并将该脚线精确放在外层格心锚点上。
- 已部署的 soyo / 精灵人物帧脚线按画框 84.8% 对齐，磁暴线圈基座按 75.5% 对齐；对应 billboard 的上下位置同步反向补偿，使旋转原点仍位于外层中心世界坐标。
- 待部署预览按其无 `.unit` 外扩层的结构单独校准：人物脚线为 80%，磁暴线圈基座为 72%；预览与正式落地均不会再把可见腿部放入地面以下。
- 未新增、移动或修改美术与音频素材。
- 涉及：`app/Game.tsx`、`app/globals.css`、`Art Materials/Friend Units/friend-units.css`、`tests/rendered-html.test.mjs`、`Change_Log.md`。
- 验证：生产构建通过、ESLint 0 错误、SSR/结构回归测试 2/2 通过；精灵脚部完整性、四角锚点稳定性及预览/落地一致性由用户手动启动游戏验收。

### 18:25:24｜修复雷暴落点偏上与角落部署立绘漂移

- 雷暴偏移根因：`lightening_effect_03.png` 五帧画布底部存在透明留白，而旧样式把整张画布底边对齐锁定点，导致素材内真正的地面爆点视觉上位于目标上方；该问题不是锁定坐标、`+0.5` 格心换算或伤害半径错误。
- 保持 `.skill-lightning` 世界锚点、地面冲击光圈和技能 `x/y/z` 不变，仅将其内部雪碧图向下补偿 12px，使素材爆点回到锁定地面坐标；伤害范围仍以原精确坐标为圆心计算。
- 角落部署偏移根因：我方单位与待部署预览此前让同一个有尺寸节点同时承担世界格心定位、z 高程和镜头逆旋转，并混用 `translate(-50%, -50%)` 与底边旋转原点；地图 43° 倾角和 1800px 透视会在边缘区域放大这类锚点误差。
- 将已部署单位重构为 `.friendly-unit-slot` 外层世界锚点与 `.friendly-unit-billboard` 内层镜头朝向立绘：外层只负责格心及 `translateZ`，内层围绕自身中心执行 `rotateX(var(--map-billboard-tilt))`。
- 待部署预览同步拆分为 `.pending-unit-marker` 世界锚点与 `.pending-unit-billboard` 镜头朝向层；辉光和呼吸动画移至内层，避免外层 `filter` 使 3D 子树被压平。部署预览与确认落地后因此使用一致的稳定锚点。
- 未新增、移动或修改美术与音频素材。
- 涉及：`app/Game.tsx`、`app/globals.css`、`Art Materials/Friend Units/friend-units.css`、`tests/rendered-html.test.mjs`、`Change_Log.md`。
- 验证：生产构建通过、ESLint 0 错误、SSR/结构回归测试 2/2 通过；雷暴爆点和地图四角的部署预览/落地位置由用户手动启动游戏验收。

### 18:22:38｜施法后保留技能面板，并重排橙色充能豆

- 移除 `activateSkill()` 成功释放技能后立即执行的 `setSkillPanelOpen(false)`；施法后技能面板保持打开并即时刷新剩余充能次数，继续复用既有面板外点击监听和空地取消检视逻辑，由玩家主动点击外部区域后关闭。
- 技能充能豆由单位右侧竖排改为我方血条正下方横排，左边缘与血条统一使用 `left: 10%` 对齐；使用 `bottom: -8px` 与血条保留可辨识间距，不改变血条、等级和升级提示的位置。
- 充能豆由绿色改为橙色：空豆采用半透明橙色描边和底色，已充能豆采用浅橙描边、橙黄径向渐变及橙色辉光；充能数量和计时逻辑不变。
- 未新增、移动或修改美术与音频素材。
- 涉及：`app/Game.tsx`、`app/globals.css`、`tests/rendered-html.test.mjs`、`Change_Log.md`。
- 验证：生产构建通过、ESLint 0 错误、SSR/结构回归测试 2/2 通过；面板关闭手感、充能豆与血条间距由用户手动启动游戏验收。

### 18:17:21｜延长并放大敌方受击伤害飘字

- 核对确认旧实现并非 0.2 秒，而是逻辑显示计时 `DAMAGE_NUMBER_DURATION = 0.3` 与 CSS 淡出动画 300ms；现统一延长为 0.4 秒 / 400ms，使飘字的实际存在时间与视觉动画时长继续一致。
- `.damage-number` 字号由 13px 提升至 16px，保留 900 字重、红色、阴影和上浮淡出轨迹，增强战斗中快速伤害信息的可读性。
- 将伤害飘字加入战斗暂停动画列表；暂停期间逻辑计时与 CSS 动画都会冻结，恢复后从原进度继续，不会因暂停而提前消失。
- 未新增、移动或修改美术与音频素材。
- 涉及：`app/Game.tsx`、`Art Materials/effects/effects.css`、`app/globals.css`、`tests/rendered-html.test.mjs`、`Change_Log.md`。
- 验证：生产构建通过、ESLint 0 错误、SSR/结构回归测试 2/2 通过；字号与战斗密集场景下的可读性由用户手动启动游戏验收。

### 18:14:53｜修复 soyo 四方向立绘被横向压窄

- 根因确认：`soyo sprite.png` 单帧约为 1:2，但场上与待部署显示盒高度为单位格的 130%、宽度却只有 35%；配合 `background-size: 400% 100%` 强制填充后，单帧被压缩到自然横向比例的约 54%，因此看起来异常高瘦。
- 场上 `.soyo-sprite` 和待部署 `.pending-soyo .pending-tachie` 的宽度统一由 35% 调整为 65%（左右边距由 32.5% 改为 17.5%），与现有 130% 高度组成正确的 1:2 单帧比例。
- 保持顶部高度、底部脚点、四方向帧定位和攻击动画不变；没有使用 `scaleX`，避免基础横向缩放被 `soyo-strike` 的 `transform` 关键帧覆盖而在攻击时产生宽度跳变。
- 未新增、移动或修改美术与音频素材；继续复用 `Art Materials/Friend Units/soyo sprite.png`。
- 涉及：`Art Materials/Friend Units/friend-units.css`、`app/globals.css`、`tests/rendered-html.test.mjs`、`Change_Log.md`。
- 验证：生产构建通过、ESLint 0 错误、SSR/结构回归测试 2/2 通过；四方向宽度、脚点和攻击时比例稳定性由用户手动启动游戏验收。

### 18:14:52｜雷区更换为 lightening_effect_03 五帧雪碧图

- 将闪电风暴的资源引用由旧 `Art Materials/effects/lightening_effect.png` 更换为用户新增的 `Art Materials/effects/lightening_effect_03.png`（2172×724 RGBA，横向五帧）。新素材已位于规范的 `Art Materials/effects/` 目录，没有复制派生文件；无音频变更。
- 按五等分帧的原始宽高比将雷击显示区调整为 138×230，背景总尺寸为 690×230，避免新雪碧图被横向压缩。
- 五帧依次使用 `0 / -138 / -276 / -414 / -552px` 背景位置，每帧保持 0.2 秒、一轮 1 秒；与技能现有每 0.2 秒一次的伤害间隔采用相同节奏。
- 暂停战斗时同步暂停雷击帧动画，使技能计时停止期间画面不会继续空转；技能 5 秒持续时间、25 次伤害、80% ATK 和精确坐标范围逻辑均未改变。
- 涉及：`Art Materials/effects/lightening_effect_03.png`、`app/Game.tsx`、`app/globals.css`、`tests/rendered-html.test.mjs`、`Change_Log.md`。
- 验证：素材资源进入生产构建，生产构建通过、ESLint 0 错误、SSR/结构回归测试 2/2 通过；五帧实际节奏与落点构图由用户手动启动游戏验收。

### 18:08:59｜重构磁暴线圈雷电技能：精确坐标锁定与持续雷区

- 修正旧实现把敌人位置 `Math.floor` 成整格、再按格子中心结算的问题：磁暴线圈现在会在施法瞬间锁定攻击范围内最近敌人的连续世界坐标，并将 `x/y/z` 分别四舍五入到小数点后两位；雷区生成后固定在该地面坐标，不再跟随目标移动。
- 技能持续时间统一为 5 秒，伤害间隔保持每 0.2 秒一次，共结算 25 次；单次基础伤害由 45% ATK 提升为 80% ATK，再按敌方防御进入既有伤害公式。
- 雷区范围改为直接以锁定的精确 `x/y` 坐标为圆心、半径 1 格进行距离判定，移除旧逻辑中额外叠加的 `(x + 0.5, y + 0.5)` 格心偏移；`z` 作为地面高程参与雷电特效定位，但水平伤害半径仍按棋盘平面距离计算。
- 雷电特效在完整 5 秒持续期内常驻显示；复用 `Art Materials/effects/lightening_effect.png` 的横向三帧，将播放速度调整为一轮 1 秒、每帧约 0.33 秒。动画播放与每 0.2 秒伤害结算使用独立时钟，互不绑定。
- 技能提示会显示形如 `(1.52, 2.31, 0.00)` 的锁定坐标；雷区 DOM 同步暴露两位小数的 `data-lock-x/y/z` 与 `data-radius`，便于后续运行时检查精确落点和范围。
- 未新增或移动美术、音频素材；继续复用规范目录下的现有雷电精灵图。
- 涉及：`Friend Units data/index.ts`、`app/Game.tsx`、`app/globals.css`、`tests/rendered-html.test.mjs`、`Change_Log.md`。
- 验证：生产构建通过、ESLint 0 错误、SSR/结构回归测试 2/2 通过；雷区落点、动画节奏与边界命中效果由用户手动启动游戏验收。

### 17:54:49｜接入 soyo 四方向精灵图，重构部署预览与落地立绘

- 接入用户新增的 `Art Materials/Friend Units/soyo sprite.png`（1774×887 RGBA）；素材为四帧横向排列，顺序经检查确认为正面、背面、朝左、朝右。
- `Friend Units data/index.ts` 新增 `SOYO_DIRECTION_SPRITE` 资源导出，并将 soyo 的左/右/背方向能力接入现有 `tachie_left`、`tachie_right`、`tachie_back` 结构，使部署确认 HUD 与 ELF 一样启用朝向调整提示。
- 新增统一的 `directionalTachieStyle()`：soyo 根据方向映射到帧索引 `front=0`、`back=1`、`left=2`、`right=3`，通过 `400% 100%` 背景尺寸和 0/33.333/66.667/100% 位置裁出单帧；其他单位继续使用原 `tachieFor()` 逻辑。
- 待部署格上立绘与确认落地后的 soyo 均改用该方向样式；默认无方向时显示正面，拖动选择方向后即时切帧，确认部署后 `Unit.direction` 保留并继续显示对应帧。
- 待部署标记和已落地单位增加 `data-facing`，方便后续按方向扩展攻击动作与回归检查。
- soyo 格上立绘和待部署立绘按单帧 1:2 宽高比重新设置脚点区域，避免把四帧精灵图压缩成一张或把单帧横向拉伸；旧 `soyo.png` 保留用于资料库、部署卡和拖拽头像。
- 新素材已位于规范目录 `Art Materials/Friend Units/`，未复制或生成派生图片；无音频变更。
- 涉及：`Art Materials/Friend Units/soyo sprite.png`、`Art Materials/Friend Units/friend-units.css`、`Friend Units data/index.ts`、`app/Game.tsx`、`app/globals.css`、`tests/rendered-html.test.mjs`。
- 验证：资源 URL 已进入生产构建，生产构建通过、ESLint 0 错误、SSR/结构回归测试 2/2 通过；四方向帧切换、角色大小和脚点由用户手动启动游戏验收。

### 17:51:30｜更新精灵奶妈治疗优先级：阻挡中友方优先

- 治疗候选仍先限制为 ELF 当前朝向治疗范围内、存活且未满血的我方单位，范围外和满血单位不会参与排序。
- 每个战斗 tick 根据存活敌人的 `blockedByUnitId` 汇总当前正在阻挡敌人的我方单位 ID。
- 目标排序调整为：正在阻挡敌人的友方优先；同为阻挡中或同为非阻挡时，再按当前 HP / 最大 HP 的百分比从低到高选择；百分比完全相同时按单位 ID 稳定排序。
- 更新 `Friend Units data/index.ts` 中精灵奶妈的资料库特性描述，使文字说明与实际治疗逻辑一致。
- 未新增或移动美术、音频素材。
- 涉及：`app/Game.tsx`、`Friend Units data/index.ts`、`tests/rendered-html.test.mjs`。
- 验证：生产构建通过、ESLint 0 错误、SSR/结构回归测试 2/2 通过；实际治疗选取顺序由用户手动启动游戏验收。

### 17:49:57｜修复资料库 Viola 立绘显示整张步行精灵图

- 根因：Viola 的 `portrait` 复用了 `Art Materials/enemy/viola-walk.png` 四帧横排精灵图，资料库却沿用普通单图的 `background-size: contain`，因此把四帧整张 sprite sheet 一起缩放显示。
- 敌方资料库列表项和详情立绘增加按敌人种类生成的 `archive-cell-{kind}` / `archive-portrait-{kind}` 分类。
- 为 Viola 单独按原图 `1983×793` 和四帧横排结构设置第一帧裁切：容器使用单帧宽高比，背景高度铺满、位置固定在左上，只显示最左侧第一张，不影响战场上的四帧行走动画。
- 继续复用原始 `Art Materials/enemy/viola-walk.png`，未复制或生成新的裁切素材；无音频变更。
- 涉及：`app/Game.tsx`、`app/globals.css`、`tests/rendered-html.test.mjs`。
- 验证：生产构建通过、ESLint 0 错误、SSR/结构回归测试 2/2 通过；资料库实际裁切效果由用户手动启动游戏验收。

### 17:46:54｜已部署精灵奶妈被选中时显示治疗范围

- 修复已部署 ELF 点击后不显示范围的问题：原实现的形状范围锚点只处理拖拽格和待确认部署格，没有接入 `selectedUnit` 对应的已部署奶妈。
- 将原 `elfPreviewAnchor` 重构为统一的 `elfRangeAnchor`，按“待部署 → 拖拽中 → 已选中单位”的优先级决定锚点；已部署状态读取单位真实 `x/y/z` 与锁定的 `direction`。
- 选中 ELF 后复用战斗治疗判定所使用的 `healRangeFor(direction)` 和 `ELF_HEAL_RANGE`，因此画面显示的格子与实际可治疗格完全一致，并会随部署朝向旋转。
- 范围格增加 `data-range-mode` 以及 `pending`、`drag`、`selected` 分类；已选中状态使用独立淡绿色描边和辉光，方便与预部署状态区分。
- 未新增或移动美术、音频素材。
- 涉及：`app/Game.tsx`、`app/globals.css`、`tests/rendered-html.test.mjs`。
- 验证：生产构建通过、ESLint 0 错误、SSR/结构回归测试 2/2 通过；视觉效果由用户手动启动游戏验收。

### 17:44:46｜明确视觉验收职责：默认由用户手动开游戏检查

- 按用户要求调整后续工作流：开发助手完成实现后直接汇报改动、自动验证结果和建议重点检查的画面，不再为每次改动重复尝试调用 Codex 内置浏览器。
- 视觉、手感和最终画面由用户手动启动游戏验收；若用户反馈具体视觉问题，再依据反馈继续修改。
- 只有用户明确要求自动截图、浏览器交互检查或问题必须依赖运行时 DOM 诊断时，才使用内置浏览器能力。
- 已将该职责边界加入本日志顶部“记录规则”，作为后续任务的默认执行规范。
- 本条仅修改项目协作与验收记录，不修改游戏代码或素材。
- 涉及：`Change_Log.md`。
- 验证：`git diff --check` 通过。

### 17:43:39｜专项复盘：DeepSeek 执行的 2D→伪 3D 地图升级为何失控，以及最终重构方案

> 背景归属：根据用户说明，本轮伪 3D 升级由 DeepSeek 执行。以下结论依据 Git 提交链、旧实现和后续修复记录整理，目的是明确技术责任与改进标准，不以主观观感代替证据。
>
> **后续状态：**本节第三、四部分记录的是 17:43 时点为修复伪 3D 而实施的方案，并非当前架构；该路线因持续引发偏移、遮挡、脚部裁切及维护成本，于 18:42:19 按用户决定整体撤销。事故原因分析继续有效，当前方案以当日 18:42:19 的“回归俯视 2D”记录为准。

#### 一、Git 证据与事故过程

- 相关提交形成了明显的反复试错链：`6c9a853`（CSS 3D 俯视）→ `23099b1`（补 `preserve-3d`）→ `77ae5a2`（把反向角改成同号）→ `a702e48`（给单位增加但固定为 0 的 z）→ `7f29e2c`（角度再次改回并加入固定抬升）→ `0bba6ef`（再次调整 `translateZ` 顺序）。
- 同一问题在相邻提交中被给出互相矛盾的解释：立绘反向角先采用 `-55deg`，随后被判定应为 `+55deg`，之后又改回 `-55deg`；说明当时没有先确定相机、父子坐标系、变换应用顺序和模型法线方向，而是在结果不可见后继续叠加局部补丁。
- 多次提交均显示“构建、SSR、自动测试通过”，但立绘仍经历躺倒、消失、被地图遮挡等严重视觉回归。这证明原测试只覆盖源码片段和可构建性，没有覆盖三维空间关系；“测试通过”当时不能证明地图升级正确。

#### 二、原方案的核心问题

- **没有真正的世界坐标模型。** 地图数据只有高/低地集合，单位和敌人的 z 最初不存在，后来虽新增 z 却统一写死为 `0`；高台、单位脚点、敌人路线和投射物之间没有共享的 `x/y/z` 语义。
- **把视觉倾斜误当成三维地图。** 主要实现只是给整个二维棋盘增加 `rotateX` / `perspective`，地块仍是没有厚度的平面；高台没有按高程抬升，也没有前面和侧面，因此视觉上是“倾斜纸片”，不是可参与遮挡的地形。
- **混用了两套互相冲突的遮挡系统。** 一边启用 CSS 3D 深度，一边继续使用 `ROW_Z_STEP` 和按 y 行计算的巨大 `z-index` 模拟前后关系；同时部分容器存在 `overflow`、`isolation` 或 3D flattening 风险，导致浏览器无法形成稳定、统一的深度排序。
- **变换链依赖魔法数。** 单位、敌人、血条和特效到处硬编码 `rotateX(±55deg)`、`translateZ(60px)` 与 `TILT_LIFT`。这些值既不来源于地图高程，也不跟随视角参数；父层角度或地图尺寸变化后，所有子层都可能再次失效。
- **没有统一脚点。** 不同立绘使用不同尺寸和百分比位移，却没有明确“角色脚底落在世界点”的锚定规则；因此修正可见性时容易把整个图片推到镜头方向，而不是把脚点放到地表。
- **战斗特效仍是二维计算。** 攻击线、燃烧瓶、治疗球、糖果、燃烧地块和雷击只保存或插值 x/y，遇到高低地时会穿地、贴错地面或沿二维平面飞行，无法与所谓 3D 地图一致。
- **HUD 与场景对象混层。** 血条、等级、伤害数字和升级提示被当成单位或地图的三维子元素；一旦地形深度开始真实生效，高台遮住后排 HUD 就成为必然结果。
- **部署交互没有随新投影重新设计。** 拖拽反馈在每次 `pointermove` 都触发 React 状态更新，朝向模式又可被全局按下误触发；格上预览继续使用缩小圆框，既卡顿，也没有呈现正式部署后的空间尺度。

#### 三、最终采用的正确重构方案（已实施）

- **数据层先定义空间。** 新增 `WorldPoint { x, y, z }` 和 `Level.elevation`，固定坐标约定为 x 向右、y 向下、z 向上；通过 `terrainZAt()` 取得任意地块表面高度。
- **建立单一相机与 3D 场景链。** `.map-frame` 只负责透视相机，`.map-world` 与 `.battle-map` 保留 `preserve-3d`；移除行号 `z-index`、`TILT_LIFT`、固定 `translateZ(60px)` 及会破坏深度的中间层设置，让地形和世界对象使用同一个深度系统。
- **地形成为有高度的对象。** 高台按 `elevation` 使用 `translateZ` 抬升，并用 `Art Materials/environment/iron_front.png` 构造前/右立面；地图基座使用 `stone_front.png` 表现厚度，地形不再只是倾斜贴图。
- **所有实体以脚点绑定世界 z。** 部署单位从所在格采样 z；敌军沿路径在相邻世界点之间插值 x/y/z；每种立绘只保留自己的脚点锚定比例，朝向镜头的逆变换统一由 `--map-billboard-tilt` 派生，不再散落硬编码角度。
- **战斗表现使用三维轨迹。** 攻击光束保存起终点 z 并计算水平角、俯仰角和空间长度；燃烧瓶、治疗球保存 `fromZ/toZ` 并沿三维抛物线移动；糖果、雷击、范围和燃烧地块均绑定对应地表 z。
- **HUD 和世界渲染分域。** 地形、单位、敌人和战斗特效留在真实 3D 世界；血条、等级、技能点、升级提示和伤害数字进入独立 `.map-hud-world`，复用同一 x/y/z 投影但在顶层合成，不参与地形遮挡。屏幕固定 HUD 与世界跟随 HUD 均通过 `data-battle-hud` 分类。
- **部署输入改成明确状态机。** 使用 `pointerId`、Pointer Capture 和每帧一次的拖拽反馈；只有从待部署角色所在格按下才能调整朝向，回到中心格保留方向；格上预览直接使用正式立绘尺寸与脚点。

#### 四、以后修改 3D 地图的硬性验收标准

- 不得再引入 `ROW_Z_STEP`、`TILT_LIFT`、固定 `translateZ(60px)` 或散落的固定逆角度来“修”遮挡；新对象必须明确写出世界 x/y/z 和脚点来源。
- 高台必须同时验证顶部、前立面、侧立面、单位脚点和前后遮挡；不能只看棋盘是否倾斜。
- 至少覆盖四种空间场景：低地单位在高台前/后、高台单位攻击低地敌人、跨高程投射物、HUD 位于高台后方仍可读。
- 世界对象和 HUD 必须分层；新增血条、文字、等级、提示等信息时，先标注 `data-battle-hud` / `data-hud-part`，不得直接塞进单位立绘或地形层。
- 构建与字符串回归测试只能证明代码可运行，不能代替视觉验收；涉及视角、遮挡、尺寸、拖拽方向的改动必须列出人工验收重点，并由用户手动开游戏确认。禁止用“测试通过”暗示视觉已经正确。
- 每次改动必须同步本日志，记录动机、根因、方案、涉及文件和验证结果；禁止连续叠加补丁却不解释坐标系与渲染模型。

#### 五、复盘结论

- 这次失败不是单一的 `rotateX` 正负号或 `translateZ` 顺序错误，而是**在没有世界坐标、场景图、脚点规范和视觉验收的前提下，直接用 CSS 变换把二维地图倾斜，再用魔法数逐层补洞**。后续六个相关提交的来回修正只是这一架构缺陷的外在表现。
- 正确处理方式不是继续微调角度，而是先统一数据坐标，再统一三维场景链、实体脚点、特效轨迹和 HUD 分层；当前实现已按该顺序完成重构。
- 本条只新增技术复盘与日志纪律说明，不修改游戏运行代码或素材。
- 涉及：`Change_Log.md`。
- 验证：对照 Git 提交 `6c9a853`、`23099b1`、`77ae5a2`、`a702e48`、`7f29e2c`、`0bba6ef` 与现有 15:57:10、16:16:37、17:39:29 修复记录完成交叉核对；`git diff --check` 通过。

### 17:39:29｜统一世界 HUD、修复部署拖拽与朝向选择、还原格上完整立绘

- 将友军血条、等级、技能充能、可升级提示，以及敌军血条、受伤数字统一收拢到 `.map-hud-world`；所有世界 HUD 锚点使用 `battle-hud-*` 与 `data-battle-hud` 分类，具体部件使用 `battle-hud-item` 与 `data-hud-part` 标注，统一复用世界 `x/y/z` 投影且脱离地形深度遮挡。
- 屏幕空间的战斗页眉、状态条、技能面板、单位资料、任务简报和部署栏也统一添加 `data-battle-hud` 分类；世界跟随 HUD 与屏幕固定 HUD 由标签明确分域，后续调整不会再混入地形/单位层。
- 等级标识从干员立绘内部移入友军 HUD 锚点，和血条、技能点按同一格子脚点排布；高台和前景单位不会再挡住等级、血条或升级提示。
- 部署拖拽改为按 `pointerId` 管理，并使用 Pointer Capture 保持拖动连续；拖拽反馈合并到 `requestAnimationFrame`，只有格子或合法性变化时才更新落格状态，起拖阈值由 7px 调整为 4px，减少卡顿和误判。
- 朝向选择只允许从待部署角色所在格按下；拖回中心格时保留当前朝向，不再反复跳回正面造成抖动，其他按钮与地图空白区域不会误触发朝向调整。
- 格上部署预览移除缩小圆框，直接按各角色正式部署立绘的实际尺寸和脚点显示；预览动画只改变透明度与亮度，不再缩放角色。
- 未新增或移动美术、音频素材；现有部署立绘继续引用 `Art Materials/Friend Units/` 中资源。
- 涉及：`app/Game.tsx`、`app/globals.css`、`Art Materials/Friend Units/friend-units.css`、`Art Materials/enemy/enemy.css`、`Art Materials/effects/effects.css`、`tests/rendered-html.test.mjs`。
- 验证：生产构建通过、ESLint 0 错误、SSR/结构与拖拽状态机回归测试 2/2 通过、Git 差异检查无空白错误；内置浏览器运行上下文未提供 Browser agent，无法执行截图式视觉验收。

### 16:16:37｜修复高台遮挡后排干员血条：血条移入独立 HUD 合成层

- 根因：友军血条仍是 `.battle-map` 三维场景的子对象，因此真实深度排序会让前方高台合理地遮挡后排血条；血条属于界面信息，不应参与地形遮挡。
- 新增 `.map-hud-world` / `.map-hud-grid`：复用地图完全相同的透视、倾角、缩放和 `x/y/z` 投影来定位血条，但作为地图世界之外的顶层 UI 合成层绘制。
- 友军血条从 `.battle-map` 移至 HUD 层后仍跟随干员地表 z 和血量变化，高台、单位立绘及场景特效均无法再覆盖血条。
- 涉及：`app/Game.tsx`、`app/globals.css`、`tests/rendered-html.test.mjs`。
- 验证：生产构建通过、ESLint 0 错误、SSR/结构回归测试 2/2 通过、Git 差异检查无空白错误；内置浏览器仍被 Codex 宿主可信路径配置阻止启动。

### 15:57:10｜重做地图空间系统：地形、单位与战斗特效统一使用真实 XYZ

- 地图数据新增 `Level.elevation` 与 `WorldPoint`，统一采用 **x 向右、y 向下、z 向上**的世界坐标；部署单位从所在格采样脚点 z，敌军沿路线插值采样 z，不再把所有单位硬编码到 `z=0`。
- 3D 场景拆分为透视相机 `.map-frame`、保留三维上下文的 `.map-world` 和 `.battle-map`；移除中间层 `overflow:hidden`、`isolation:isolate` 及按 y 行号堆叠 `z-index` 的假遮挡方案，交由 CSS 3D 深度排序。
- 高台地块按 z 高程真实 `translateZ`，使用 `Art Materials/environment/iron_front.png` 生成前/右挤出立面；地图基座使用 `Art Materials/environment/stone_front.png` 增加厚度。两项素材仍位于规范的 `Art Materials/environment/`，代码新增 URL 导入与 CSS 变量引用，无素材迁移或复制。
- 单位、敌军、血条、待部署标记、伤害数字、升级提示、燃烧地块和落雷统一以地表 z 为脚点，并按地图倾角的动态逆变换正对镜头；不同敌人通过 `--enemy-anchor-y` 保留各自脚点锚定比例。
- 燃烧瓶和治疗球保存起终点 z 并走三维抛物线；糖果、技能落雷与范围预览使用地表 z；攻击光束新增 `shotZ` / `splashShotZ`，按三维向量计算空间长度、水平角和俯仰角。
- 地形层高改用方格比例和 `cqw` 容器单位，随地图尺寸等比缩放；部署确认面板移出倾斜世界，保持屏幕空间 UI 清晰且不参与 3D 遮挡。
- 涉及：`map/`、`app/Game.tsx`、`app/globals.css`、四类 `Art Materials/*/*.css` 与 `tests/rendered-html.test.mjs`。
- 验证：生产构建通过、ESLint 0 错误、SSR/结构回归测试 2/2 通过、Git 差异检查无空白错误；内置浏览器视觉验收因当前 Codex 浏览器插件可信路径配置错误无法启动，非项目运行错误。

### 14:59:42｜修复伪 3D 遮挡：translateZ 移到 rotateX 之后，抬升方向朝观察者

- 之前 `translateZ(60px)` 置于变换最左（rotateX 之后应用），其局部 z 轴经 `rotateX(-55°)`+地图 `rotateX(55°)` 合成后指向 (0,-0.94,-0.34)——**把立绘推向地图后方更远处**，故仍被 z=0 的地图遮挡。
- 修复：`translateZ` 移到 **`rotateX(-55deg)` 之后**（变换最右），先沿世界 z 抬升再旋转，合成后移动向量恰为 `(0,0,60)`——立绘精确朝观察者移动 60px，稳稳站在地图前方；单位/敌人/血条/伤害数字/升级提示/待部署标记统一修正。
- 涉及：`app/Game.tsx`、`app/globals.css`、`Art Materials/Friend Units/friend-units.css`、`Art Materials/enemy/enemy.css`、`Art Materials/effects/effects.css`、`tests/rendered-html.test.mjs`。
- 验证：生产构建通过、SSR 渲染 200、ESLint（0 错误）、自动测试 2/2 通过。

### 14:55:52｜修复伪 3D 立绘不可见：反向角度改回 -55° 并 translateZ 抬升

- 立绘"消失"根因：反向 `rotateX(+55deg)` 使立绘法线背离镜头且落在地图平面后方被遮挡。
- 修正：立绘反向改回 **`rotateX(-55deg)`**（与地图 55° 合成后立绘平面正对镜头，配合透视呈现竖直站立观感），并加 **`translateZ(60px)` 抬升**（`TILT_LIFT`）把立绘平面整体移到地图前方，避免被地图平面遮挡；单位/敌人/血条/伤害数字/升级提示/待部署标记统一处理（z 高度叠加抬升）。
- 涉及：`app/Game.tsx`、`app/globals.css`、`Art Materials/Friend Units/friend-units.css`、`Art Materials/enemy/enemy.css`、`Art Materials/effects/effects.css`、`tests/rendered-html.test.mjs`。
- 验证：生产构建通过、SSR 渲染 200、ESLint（0 错误）、自动测试 2/2 通过。

### 14:48:31｜敌我单位加入 z 坐标（脚底 z=0）

- `Unit` 与 `Enemy` 增加 **`z` 高度坐标**（默认 0 = 脚底贴地图平面）；出生/部署时初始化为 0。
- 立绘渲染 transform 加入 `translateZ(z)`（单位/敌人/友军血条），正值为抬升高度，为飞行单位与 3D 遮挡预留接口；z=0 时脚底贴地不变。
- 涉及：`app/Game.tsx`、`tests/rendered-html.test.mjs`。
- 验证：生产构建通过、SSR 渲染 200、ESLint（0 错误）、自动测试 2/2 通过。

### 14:45:55｜修复立绘消失：反向变换方向应为 rotateX(55deg)

- 之前反向用 `rotateX(-55deg)`，与地图 `rotateX(55deg)` 合成后立绘法线朝远离镜头方向（背对镜头、被地图遮挡 → 部署后立绘消失）。
- 修正为**同号 `rotateX(55deg)`**：父 55° × 子 55° 合成后立绘法线正对镜头（`(0,sin55,cos55)` 再转 55° → `(0,0,1)`），立绘斜立朝向镜头、完全可见。
- 涉及：`app/globals.css`、`Art Materials/Friend Units/friend-units.css`、`Art Materials/enemy/enemy.css`、`Art Materials/effects/effects.css`、`tests/rendered-html.test.mjs`。
- 验证：生产构建通过、SSR 渲染 200、ESLint（0 错误）、自动测试 2/2 通过。

### 14:42:02｜修复伪 3D 下立绘躺倒：启用 preserve-3d 共享 3D 空间

- flat 模式下子层 3D 变换会被压平后再随地图旋转，导致立绘躺倒；为 `.map-frame` 与 `friendly-unit-layer`/`friendly-hp-layer`/`enemy-layer`/`attack-effect-layer` 启用 **`transform-style: preserve-3d`**，立绘反向 `rotateX(-55deg)` 真正在 3D 空间立起正对镜头（底边为轴、脚踩地图）。
- 涉及：`app/globals.css`、`Art Materials/Friend Units/friend-units.css`、`Art Materials/enemy/enemy.css`。
- 验证：生产构建通过、SSR 渲染 200、ESLint（0 错误）、自动测试 2/2 通过。

### 14:40:33｜地图改为伪 3D 俯视视角（CSS 3D）

- 弃用斜切（2D 纸片拉伸感），改为 **CSS 3D 伪 3D 俯视**：地图 `transform: perspective(1200px) rotateX(55deg)` 平放倾斜，近大远小产生真实纵深；单位/敌人/血条/伤害数字/待部署标记用反向 `rotateX(-55deg)` 抵消，呈现正对镜头的竖直立绘（2.5D 观感）。
- 采用 flat 模式（不启用 preserve-3d）：子元素 3D 变换与父精确抵消，z-index 行排序与 UI 层级完全不受影响。
- 涉及：`app/globals.css`、`Art Materials/Friend Units/friend-units.css`、`Art Materials/enemy/enemy.css`、`Art Materials/effects/effects.css`、`tests/rendered-html.test.mjs`。
- 验证：生产构建通过、SSR 渲染 200、ESLint（0 错误）、自动测试 2/2 通过。

### 14:37:26｜地图斜切角度调整为 5°

- 地图斜切角度改为 **`skewX(-5deg)`**（轻微向右上斜，方向不变）；单位/敌人立绘反向变换同步为 `skewX(5deg)`（含伤害数字、升级提示、待部署标记 keyframes）。
- 涉及：`app/globals.css`、`Art Materials/Friend Units/friend-units.css`、`Art Materials/enemy/enemy.css`、`Art Materials/effects/effects.css`、`tests/rendered-html.test.mjs`。
- 验证：生产构建通过、SSR 渲染 200、ESLint（0 错误）、自动测试 2/2 通过。

### 14:35:34｜地图斜切角度由 45° 调整为 25°

- 地图斜切角度 `skewX(-45deg)` → **`skewX(-25deg)`**（更平缓的向右上斜切，方向不变）；单位/敌人立绘反向变换同步改为 `skewX(25deg)`（含伤害数字、升级提示、待部署标记 keyframes）。
- 涉及：`app/globals.css`、`Art Materials/Friend Units/friend-units.css`、`Art Materials/enemy/enemy.css`、`Art Materials/effects/effects.css`、`tests/rendered-html.test.mjs`。
- 验证：生产构建通过、SSR 渲染 200、ESLint（0 错误）、自动测试 2/2 通过。

### 14:33:49｜地图视角修正为"x 水平、y 轴斜 45°"（明日方舟式斜切棋盘）

- 修正之前的等距菱形实现：改为 **`skewX(-45deg)` 斜切**——横轴 x 保持水平、y 轴（北方向）顺时针转 45° 朝向右上，整图向右上斜切，地块呈平行四边形（明日方舟式倾斜棋盘观感）。
- 单位/敌人立绘反向变换同步改为 **`skewX(45deg)`**（地图变换的逆），保持直立；伤害数字、升级提示、待部署标记的 keyframes 同步更新。
- `AGENTS.md` 新增"沟通与思考默认使用中文"规则。
- 涉及：`app/globals.css`、`Art Materials/Friend Units/friend-units.css`、`Art Materials/enemy/enemy.css`、`Art Materials/effects/effects.css`、`AGENTS.md`、`tests/rendered-html.test.mjs`。
- 验证：生产构建通过、SSR 渲染 200、ESLint（0 错误）、自动测试 2/2 通过。

### 14:29:36｜地图视角整体倾斜为等距菱形（向右上方斜 45°）

- 地图整体改为**等距菱形视角**：`.map-frame` 应用 `transform: scale(1, 0.5) rotate(45deg)`，地块呈菱形、地图向右上方倾斜，经典 2.5D 纵深观感。
- **单位/敌人立绘保持直立**：对角色层应用地图变换的逆变换（`scale(1, 2) rotate(-45deg)`）——我方单位（`.friendly-unit-slot`、`.friendly-hp`）、敌人（`.enemy`）、伤害数字、升级提示、待部署标记的 transform 及动画 keyframes 均带上反向变换；投影/光球/闪电等场景特效随地图一起倾斜。
- 点击判定（`elementFromPoint`）、格子拖拽、朝向判定（按格子坐标）均不受影响。
- 涉及：`app/globals.css`、`Art Materials/Friend Units/friend-units.css`、`Art Materials/enemy/enemy.css`、`Art Materials/effects/effects.css`、`tests/rendered-html.test.mjs`。
- 验证：生产构建通过、SSR 渲染 200、ESLint（0 错误）、自动测试 2/2 通过。

### 14:19:01｜雷暴特效：0.1s 轮播 + 放大 40% 并上移居中落点

- 雷暴 sprite 动画改为 **0.1s 轮播一次**（`lightening-frames 100ms steps(2, jump-none) infinite`），仅作显示，与伤害计算独立（伤害仍按技能数据 0.2s 结算）。
- 特效尺寸**上下左右各扩大 40%**（64×128 → **115×230**，background-size 同步 345×230），并上移使视觉雷击落点位于格子中心（`translate(-50%, -100%)`，底部对齐中心）。
- 涉及：`app/globals.css`、`tests/rendered-html.test.mjs`。
- 验证：生产构建通过、SSR 渲染 200、ESLint（0 错误）、自动测试 2/2 通过。

### 14:17:41｜朝向改为"按住拖拽才生效"，修复确认部署必定朝右

- 此前朝向在被动悬停时也会随格子变化，导致鼠标移向"确认部署"按钮的过程中方向被改成朝右。
- 改为**仅按住鼠标拖拽时**按所在格子相对原点格的偏移调整朝向（`directionDraggingRef`）：拖卡片落位 → 默认无朝向（正视图）；按住并拖动鼠标调整朝向（松手即锁定）；再次按住拖拽可继续改变；确认部署使用锁定方向。
- 待部署阶段点击格子不再改变落点位置（提示"按住并拖动鼠标调整朝向"）。
- 涉及：`app/Game.tsx`、`tests/rendered-html.test.mjs`。
- 验证：生产构建通过、SSR 渲染 200、ESLint（0 错误）、自动测试 2/2 通过。

### 14:12:32｜修复部署朝向判定：按鼠标所在格子相对原点格的位置

- 原判定按鼠标在所在格子内的偏移（左右半格），导致鼠标在 (-1,0) 右半侧就被判为朝右。
- 改为**按鼠标所在格子相对原点格（0,0）的偏移**判定：dx<0 朝左、dx>0 朝右、|dy|>|dx| 时 dy<0 朝后 / dy>0 朝前；**原点格内不触发朝向，恢复"无朝向"**（`direction: null`，使用正视图主立绘）。
- 落位默认 `direction: null`（无朝向）；`tachieFor`/`transformRange`/`healRangeFor` 支持 null（回退正视图立绘 / 基础形状）。
- 涉及：`app/Game.tsx`、`tests/rendered-html.test.mjs`。
- 验证：生产构建通过、SSR 渲染 200、ESLint（0 错误）、自动测试 2/2 通过。

### 14:05:44｜闪电风暴落雷改用 lightening_effect 3 帧 sprite 轮播

- 移除原 CSS 绘制闪电（渐变 + clip-path），改用 `Art Materials/effects/lightening_effect.png`（1536×1024，横向 3 帧，每帧 512×1024）做**3 帧轮播**特效：`background-size: 192px 128px`（缩放到 64×128 显示），`lightening-frames` 240ms `steps(2, jump-none)` 依次播放三帧；保留落点冲击光晕。
- 涉及：`app/Game.tsx`（导入 + `--art-effect-lightening`）、`app/globals.css`、`tests/rendered-html.test.mjs`。
- 验证：生产构建通过、SSR 渲染 200、ESLint（0 错误）、自动测试 2/2 通过。

### 14:01:24｜单位部署朝向选择（四视图立绘 + 范围朝向变换）

- 立绘数据重构：`UNIT_DATA` 原 `portrait` 改为 **`main_tachie`**（主立绘），新增方向视图变量 **`tachie_left` / `tachie_right` / `tachie_back`**（精灵四视图：`elf.png`、`elf_left_view.png`、`elf_right_view.png`、`elf_back_view.png`；塔/soyo 无方向视图置 null）。
- **部署流程**：拖放落位后不立即落地 → 在待部署阶段**左右（及上下）移动鼠标调整朝向**，待部署标记实时展示对应方向立绘（`pending-tachie`）→ 点击"确认部署"后按该朝向落地。
- 战斗中单位立绘按 `unit.direction` 显示对应视图（`tachieFor`，无方向视图回退主立绘）。
- **技能/治疗范围随朝向变化**：精灵治疗形状以"朝左"为基准（`ELF_HEAL_RANGE`），`transformRange` 按方向镜像/旋转（右=水平镜像，前/后=旋转）；实际治疗判定与预部署淡绿形状预览均按朝向变换。
- 涉及：`Friend Units data/`（types/index）、`app/Game.tsx`、`app/globals.css`、`tests/rendered-html.test.mjs`。
- 验证：生产构建通过、SSR 渲染 200、ESLint（0 错误）、自动测试 2/2 通过。

### 13:48:22｜技能面板改贴战斗区域左右侧 + 释放/点击外部关闭

- 技能面板不再出现在屏幕边缘检视区，改为**贴合战斗地图区域左右侧、垂直居中**的半透明面板（盖在地图上，`battle-stage` 内定位，左/右由单位所在半区决定）。
- **关闭行为**：释放技能后自动关闭；点击技能面板以外的任意位置关闭（点击地图格子由 onTileClick 处理选中/打开逻辑，不误关）。
- 引入 `skillPanelOpen` 状态与 `skillPanelRef`（点击外部检测）。
- 精灵奶妈立绘引用随素材更新改为 `Art Materials/Friend Units/elf.png`（原 `精灵.png` 已由用户移除；`elf-left-view.png`/`elf_right_view.png` 已入库备用）。
- 涉及：`app/Game.tsx`、`app/globals.css`、`Friend Units data/index.ts`、`tests/rendered-html.test.mjs`。
- 验证：生产构建通过、SSR 渲染 200、ESLint（0 错误）、自动测试 2/2 通过。

### 13:24:30｜修复技能面板被单位检视面板遮挡的问题

- 技能面板"靠右"变体原 `top: 420~480px` 恰好落在右侧单位检视面板（z-index 30，约 145~650px）覆盖范围内且 z-index 更低（25），导致塔位于地图左半区时面板被完全遮挡看不见。
- 修复：靠右变体下移到检视面板下方（`top: clamp(640px, 70cqh, 690px)`），并提高技能面板 z-index 至 31。
- 涉及：`app/globals.css`。
- 验证：生产构建通过、SSR 渲染 200、ESLint（0 错误）、自动测试 2/2 通过。

### 13:21:37｜闪电风暴加入充能系统（10s/次，上限 2，绿色豆子显示）

- 磁暴线圈技能改为**充能制**（数据驱动，`UNIT_DATA.tower.skill` 新增 `maxCharges: 2`、`chargeInterval: 10`）：每 **10 秒**恢复一次可用次数，**上限 2 次**，部署时满充能。
- 单位右侧**上下排列的圆形绿色豆子**展示可用量（`.skill-charge-dots`）：亮起绿球 = 可用，半透明空圆 = 充能中；技能面板按钮同步显示"可用 X 次 / 充能中"并在无次数时禁用。
- 释放技能消耗 1 次并重置 10s 充能计时（`Unit` 新增 `skillCharges`/`skillChargeTimer`，tick 内自动充能）。
- 涉及：`Friend Units data/index.ts`、`app/Game.tsx`、`app/globals.css`、`tests/rendered-html.test.mjs`。
- 验证：生产构建通过、SSR 渲染 200、ESLint（0 错误）、自动测试 2/2 通过。

### 13:15:32｜治疗光球更换为 healing ball 贴图（旋转 + 淡绿背光）

- 精灵奶妈治疗光球特效更换：使用 `Art Materials/effects/healing ball.png` 贴图（`--art-effect-healing-ball`），移除原有 radial-gradient 渐变 CSS。
- 新特效：光球飞行时**旋转**（1s/圈，`heal-ball-spin`），并带**淡绿色背光**（box-shadow 绿光晕 + ::after 模糊绿晕）。
- 涉及：`app/Game.tsx`、`Art Materials/Friend Units/friend-units.css`、`tests/rendered-html.test.mjs`。
- 验证：生产构建通过、SSR 渲染 200、ESLint（0 错误）、自动测试 2/2 通过。

### 13:14:16｜磁暴线圈新增主动技能"闪电风暴"

- 技能信息全部写入我方数据（`Friend Units data/index.ts` 的 `UNIT_DATA.tower.skill`）：名称**闪电风暴**、图标 `Art Materials/skills/lightening.png`、描述文案与数值（5 次、间隔 0.2s、45% ATK、半径 1 格）；soyo/elf 的 `skill: null`。以后技能信息一律从数据引用。
- 战斗中点击磁暴线圈 → 浮现**半透明灰技能面板**：单位格在地图左半区则面板靠右，右半区则靠左；面板上方左侧技能图标、右侧技能名，下方技能描述，底部"开启技能"按钮。
- 技能效果：施法时锁定攻击范围内最近敌军的坐标，对其发动 **5 道从天而降的雷暴闪电**（每 0.2s 一道），每道对锁定点 1 格半径内敌军造成 **45% ATK** 范围伤害；落雷复用蓝紫电击特效（`.skill-lightning` 闪电 + 地面冲击光晕，逐次重放）。
- 实现：`Battle` 新增 `skillStrikes`（锁定坐标/剩余次数/计时/特效闪现）；tick 定时结算 AOE（按敌军当前位置距锁定点距离判定）；`activateSkill` 处理器。
- 涉及：`Friend Units data/index.ts`、`app/Game.tsx`、`app/globals.css`、`tests/rendered-html.test.mjs`。
- 验证：生产构建通过、SSR 渲染 200、ESLint（0 错误）、自动测试 2/2 通过。

### 12:56:33｜精灵奶妈阻挡 +1 且可部署高台

- 精灵奶妈阻挡数 0 → **1**（`Friend Units data/elf.ts` 三个等级），阻挡逻辑从"仅 soyo 可阻挡"放宽为"阻挡数 > 0 的单位均可阻挡"（`app/Game.tsx` blocker 判定）。
- 部署规则：精灵奶妈**高台/低地均可**部署（原仅低地；`isValidPlacement` 改为 tower 仅高台、soyo 仅低地、elf 任意）。
- 角色定位文案同步更新为"高台/低地 · 治疗"，特性说明补充"可部署在高台或低地，并阻挡 1 名敌人"。
- 涉及：`Friend Units data/`（elf/index）、`app/Game.tsx`、`tests/rendered-html.test.mjs`。
- 验证：生产构建通过、SSR 渲染 200、ESLint（0 错误）、自动测试 2/2 通过。

### 12:55:30｜放大精灵奶妈部署立绘

- 部署时精灵立绘尺寸调整（`Art Materials/Friend Units/friend-units.css` 的 `.elf-sprite`）：宽度 **+40%**（左右各扩 20%，`left/right: 2% → -18%`），高度 **+30%**（上方 +20%：`top: -30% → -50%`；下方 +10%：`bottom: 30% → 20%`）。
- 尺寸由 CSS 布局内边距控制（图片 `background-size: contain` 自适应缩放），不涉及数据。
- 涉及：`Art Materials/Friend Units/friend-units.css`、`tests/rendered-html.test.mjs`。
- 验证：生产构建通过、SSR 渲染 200、ESLint（0 错误）、自动测试 2/2 通过。

### 12:54:31｜移除精灵奶妈悬浮"治疗范围"说明标签

- 战斗中点击精灵（或预部署时）不再显示悬浮的"治疗范围 · 17格形状"标签（`elf-range-note` 元素与样式已删除）。
- 预部署时的淡绿形状格子预览（`elf-heal-shape-cell`）保留，范围信息仍一目了然；右侧检视面板的"范围 17格形状"数据行保留。
- 涉及：`app/Game.tsx`、`app/globals.css`。
- 验证：生产构建通过、SSR 渲染 200、ESLint（0 错误）、自动测试 2/2 通过。

### 12:52:24｜精灵奶妈立绘更换为精灵.png

- 精灵奶妈立绘地址由 `Art Materials/Friend Units/GPT pix精灵01.png` 改为 **`Art Materials/Friend Units/精灵.png`**（`Friend Units data/index.ts` 中 `elfPortraitUrl` 一处修改）。
- 因立绘已全部数据驱动（拖拽预览/部署卡/战斗立绘/资料库统一读 `UNIT_DATA.elf.portrait`），换图只改数据一行即全局生效。
- 旧图 `GPT pix精灵01.png` 保留在素材目录中不再引用。
- 涉及：`Friend Units data/index.ts`、`tests/rendered-html.test.mjs`。
- 验证：生产构建通过、SSR 渲染 200、ESLint（0 错误）、自动测试 2/2 通过。

### 12:51:01｜治疗光球发射/落点位置抬高到身体视觉中心

- 此前治疗光球从 `fromY: unit.y + 0.5`（格子正中心）发出、落到目标格子中心，视觉上偏下（单位立绘身体主要占据格子上半部）。
- 调整为 `fromY: unit.y + 0.22`、`toY: healTarget.other.y + 0.22`，发射与落点都对齐单位身体视觉中心。
- 涉及：`app/Game.tsx`、`tests/rendered-html.test.mjs`。
- 验证：生产构建通过、SSR 渲染 200、ESLint（0 错误）、自动测试 2/2 通过。

### 12:49:59｜我方单位所有立绘统一读取 UNIT_DATA 中的立绘地址

- 修复精灵奶妈拖拽预览显示 soyo 立绘的问题（此前拖拽幽灵硬编码 `ghost-soyo-art`/`ghost-coil-art` 两类）。
- 按"立绘一律读角色数据地址"的规则，我方单位**全部立绘**统一改为内联 `backgroundImage: url("${UNIT_DATA[kind].portrait}")`：
  - 拖拽预览幽灵（`deploy-drag-ghost`）、部署卡立绘（统一 `.unit-card-art` 布局类 + 数据地址）、战斗中单位立绘（`.magnetic-storm-coil`/`.soyo-sprite`/`.elf-sprite` 布局保留，图像改内联）。
  - 删除 `--art-friend-magnetic-storm-coil`/`--art-friend-soyo`/`--art-friend-elf` CSS 变量与 Game.tsx 对应美术导入；`Friend Units data/index.ts` 成为唯一立绘来源（换图只需替换数据文件里的路径）。
  - 资料库"我方单位"此前已数据驱动，保持不变。
- 涉及：`app/Game.tsx`、`app/globals.css`、`Art Materials/Friend Units/friend-units.css`、`tests/rendered-html.test.mjs`。
- 验证：生产构建通过、SSR 渲染 200、ESLint（0 错误）、自动测试 2/2 通过。

### 12:47:07｜精灵奶妈预部署时显示治疗形状范围（淡绿格子）

- 精灵奶妈在预部署阶段（拖拽中跟随拖拽格、落位后跟随待部署格）于地图上以**淡绿色格子**显示具体治疗范围形状（`ELF_HEAL_RANGE` 全部 17 格，含自身 0,0）。
- 实现：`GameMap` 新增 `elfPreviewAnchor`（`dragCell` 或 `pendingDeployment`），按形状偏移逐格渲染 `.elf-heal-shape-cell` 覆盖层（淡绿半透明底 + 绿色描边 + 渐入动画），置于地图层之下、不遮挡单位。
- 涉及：`app/Game.tsx`、`app/globals.css`、`tests/rendered-html.test.mjs`。
- 验证：生产构建通过、SSR 渲染 200、ESLint（0 错误）、自动测试 2/2 通过。

### 12:43:47｜新增便利小工具：地图坐标工具

- 新建 `便利小工具/地图坐标工具.html`（单文件自包含，双击即用，无依赖），与技能坐标工具同目录。
- 功能：**15×15** 灰色格子；选择颜色（红/蓝/绿/橙）后左键标记格子（再点同色格取消），右键擦除；导出可设置 **全部** 或 **仅红/蓝/绿/橙**；坐标为绝对位置（行,列），左上角 `0,0`，向下/向右递增；"全部"按颜色分组（颜色名作标题行）；状态栏实时显示各颜色格数与合计。
- 验证：内联 JS 通过 node 语法检查。

### 12:42:39｜新增我方单位"精灵奶妈"（elf，治疗单位）

- 新增单位 **精灵奶妈**（elf，`Friend Units data/elf.ts`）：低地 · 治疗，费用 18 DP，不攻击敌人、仅治疗我方。
- 数值（暂定）：Lv.1 **HP 350 / ATK 30 / DEF 5**（Lv.2 460/40/5，Lv.3 590/54/5），攻速 1.0，阻挡 0。
- **治疗范围**为形状判定（`ELF_HEAL_RANGE`，相对放置点的"行偏移,列偏移"共 17 格，含自身 0,0），不再用半径；范围预览显示"治疗范围 · 17格形状"标签（`elf-range-note`）。
- 治疗机制：精灵奶妈按形状范围寻找血量比例最低的受伤友方（含自身），发射**淡绿色光球**（`heal-projectile`，飞行 0.45s）飞向目标，落地回复等同于 ATK 的 HP；受治单位短暂绿色治愈闪光（`unit-heal`）。
- 表现：`elf-sprite`（占位立绘 `Art Materials/Friend Units/GPT pix精灵01.png`，`--art-friend-elf`）、施法动画 `elf-cast`、部署卡 `elf-card-art`/`portrait-elf`、拖拽预览 `pending-elf`；资料库"我方单位"自动收录。
- 涉及：`Friend Units data/`（types/elf/index）、`app/Game.tsx`、`app/globals.css`、`Art Materials/Friend Units/friend-units.css`、`tests/rendered-html.test.mjs`。
- 验证：生产构建通过、SSR 渲染 200、ESLint（0 错误）、自动测试 2/2 通过。

### 12:26:11｜新增便利小工具：技能范围坐标工具

- 新建 `便利小工具/技能范围坐标工具.html`（单文件自包含，双击即用，无依赖）。
- 功能：10×10 灰色格子；左键设置唯一原点（红色，再点取消）；右键或切换"设置范围"模式后点选标记技能范围（浅绿，可再点取消）；"导出"将红+绿所有格子坐标写入右侧文本框（原点为 `0,0`，原点右侧一格为 `0,1`，格式 `行偏移,列偏移`，原点行在前、范围按偏移排序）并尝试复制到剪贴板；"清除"重置。
- 验证：内联 JS 通过 node 语法检查；坐标偏移逻辑按示例核验（右一格 → `0,1`）。

### 04:16:43｜soyo 防御随等级成长；磁暴线圈 Lv.3 大雷暴加蓝紫背光与加粗雷电

- **soyo DEF 随等级成长**：Lv.1 DEF 5 → Lv.2 DEF **10** → Lv.3 DEF **15**（`Friend Units data/soyo.ts`，`UnitCombatStats` 新增 `def` 字段；磁暴线圈保持 DEF 5/5/5）。
- 伤害结算改为按个体防御：`applyFriendlyDamage(atk, def = FRIENDLY_DEF)`；`Unit` 增加 `def` 字段，部署时取该等级数值、升级时同步更新；敌人攻击、燃烧瓶灼烧/冲击均按单位个体 DEF 结算。
- 战斗面板 DEF 显示跟随：部署预览（Lv.1）与选中单位（当前等级）显示对应个体 DEF；资料库我方详情同步（数据驱动自动生效）。
- **磁暴线圈 Lv.3 大雷暴特效**（`Art Materials/Friend Units/friend-units.css`）：
  - 弹道加粗：`.trace-storm` 高度 30px → **44px**；
  - 新增蓝紫色**背光**元素 `.storm-glow`（径向渐变 紫 `#8b5cff` × 青 `#55d8ff` + 模糊 + 闪烁动画 `storm-glow-pulse`），渲染于主雷击之下（`app/Game.tsx` 大雷暴片段新增 `<b className="storm-glow" />`）。
- `tests/rendered-html.test.mjs` 更新断言（soyo def 5/10/15、tower def 5、个体 DEF 结算与显示、`.storm-glow`/44px 等）。
- 涉及：`Friend Units data/`（types/tower/soyo）、`app/Game.tsx`、`Art Materials/Friend Units/friend-units.css`、`tests/rendered-html.test.mjs`。
- 验证：生产构建通过、SSR 渲染 200、ESLint（0 错误）、自动测试 2/2 通过。

### 04:09:57｜主菜单新增"资料库"（我方/敌方单位图鉴）

- 主菜单新增 **02 资料库**（ARCHIVE），原"设置"编号改为 **03**。
- 资料库二级页：**01 我方单位** / **02 敌方单位**（`ArchiveScreen`，ESC/返回键逐级后退）。
- 三级页布局：左侧正方形立绘网格（每行 4 个，最多 10 行，超高自动出现竖向滚动条），点击切换选中；右侧显示该角色大立绘 + 名称 + 角色定位，下方为详情说明（我方：Lv.1-3 数值与特性文案；敌方：HP/ATK/DEF/移速/攻速/赏金、技能说明与特性文案）。
- 数据来源全部走数据文件夹：我方用 `Friend Units data/`（`UNIT_DATA` 新增 `portrait` 立绘地址与 `trait` 特性文案，来自 `Art Materials/Friend Units/`），敌方用 `Enemy data/` 的 `portrait` 与蓝图（新增 `enemyProfileFromBlueprint` 提取公共构建逻辑 + `ALL_ENEMY_PROFILES` 全量档案，按拼音首字母排序）。
- 样式：`app/globals.css` 新增 `.archive-*` 系列（含窄屏适配）。
- 修复：排查 SSR 500 时定位到 `MainMenu` 解构参数漏写 `onArchive`（类型标注有、解构缺），补上后生产/SSR 渲染恢复正常。
- 涉及：`app/Game.tsx`、`app/globals.css`、`Friend Units data/index.ts`、`tests/rendered-html.test.mjs`。
- 验证：生产构建通过、SSR 渲染 200、ESLint（0 错误）、自动测试 2/2 通过。

### 03:49:45｜友方单位数据独立成文件夹并加入自然回血；叮咚鸡强化攻击 2 倍

- 新建 **`Friend Units data/`** 数据收纳文件夹（结构镜像 `Enemy data/`）：`types.ts`（`UnitKind`、`UnitLevel`、`UnitCombatStats`）、`tower.ts`（磁暴线圈三级数值）、`soyo.ts`（soyo 三级数值）、`index.ts`（`UNIT_DATA`、`UNIT_LEVEL_STATS`、`FRIENDLY_DEF`）。
- `app/Game.tsx` 删除本地定义，统一从 `../Friend Units data` 导入；所有用到单位名称/数值/防御的地方（部署栏、检视面板、升级、撤退返还等）均引用该数据。
- 友方单位新增**自然回血 5 HP/s**（`FRIENDLY_HP_REGEN = 5`，写在该数据文件夹）：战斗 tick 中存活单位每秒恢复，上限为最大生命（`Math.min(maxHp, hp + FRIENDLY_HP_REGEN * dt)`），磁暴线圈与 soyo 均生效。
- 叮咚鸡强化攻击（袋鼠击）伤害倍率 **1.5 → 2**（`Enemy data/dingdong.ts` skillDamageMultiplier；技能描述与伤害结算自动跟随，无需改逻辑）。
- `tests/rendered-html.test.mjs` 新增 Friend Units data 四个文件的读取与断言（`FRIENDLY_HP_REGEN = 5`、回血 tick、技能倍率 2），原 Game.tsx 相关断言迁移到新文件。
- 涉及：`Friend Units data/`（新增 4 文件）、`app/Game.tsx`、`Enemy data/dingdong.ts`、`tests/rendered-html.test.mjs`。
- 验证：生产构建通过、ESLint（0 错误）、自动测试 2/2 通过。

### 03:45:31｜调整叮咚鸡与牛来基础血量

- 叮咚鸡（dingdong）基础血量 143 → **250**（`Enemy data/dingdong.ts`）。
- 牛来（cowcome）基础血量 92 → **100**（`Enemy data/cowcome.ts`）。
- `tests/rendered-html.test.mjs` 同步更新（叮咚鸡 `baseHp: 250`，新增牛来 `baseHp: 100` 断言）。
- 验证：生产构建通过、ESLint（0 错误）、自动测试 2/2 通过。

### 03:44:29｜敌军详情页显示个体 DEF（数据驱动）

- 修复敌军情报详情页 DEF 恒显示 10 的问题：此前详情页硬编码 `{ENEMY_DEF}`（对所有敌人一律显示 10），与战斗实际个体防御不一致（如"说的道理-石"实际 DEF 25 却显示 10）。
- 个体防御迁入数据：`EnemyStats` 新增 `def` 字段，六个敌人数据文件分别填写（牛来 10、叮咚鸡 10、说的道理 20、说的道理-石 25、Viola 10、大狗 10）。
- `EnemyProfile` 增加 `def`，`enemyRosterForLevel` 映射 `def: stats.def`；敌人生成时的防御三分支特判改为直接 `def: profile.def`；详情页显示 `<b>{selectedEnemyProfile.def}</b>`。
- 删除已不再使用的 `SHUODEDAOLI_DEF_BONUS` 常量；viola 二阶段 +10 DEF（`VIOLA_PHASE2.defBonus`）运行时逻辑不变。
- `tests/rendered-html.test.mjs` 更新断言（每个敌人数据含 `def:`、说的道理 20 / 说的道理-石 25、详情页显示个体 DEF、生成用 `def: profile.def`）。
- 涉及：`Enemy data/`（types + 6 个数据文件）、`app/Game.tsx`、`tests/rendered-html.test.mjs`。
- 验证：生产构建通过、ESLint（0 错误）、自动测试 2/2 通过。

### 03:40:26｜敌人立绘地址迁入各敌人数据文件

- 敌军立绘地址统一写入每个敌人的数据文件：`Enemy data/*.ts` 各新增 `portrait` 字段（`EnemyStats` 类型同步加 `portrait: string`），如 `cowcome.ts` 的 `portrait: cowcomePortraitUrl`（来源 `Art Materials/enemy/CowCome.png`）。
- 立绘引用改为数据驱动：`enemyRosterForLevel` 生成的 `EnemyProfile` 增加 `portrait`；敌军情报详情页立绘 `<i>` 改为内联样式 `style={{ backgroundImage: url("${selectedEnemyProfile.portrait}") }}`，不再依赖按种类的 CSS 背景规则。
- `app/globals.css` 删除 6 条 `.enemy-portrait-* > i { background-image: var(--art-enemy-*) }` 规则，仅保留 viola 的专属构图（竖幅 BOSS 立绘，去掉其 background-image）；战斗内敌人动画仍走原有 CSS 变量，不受影响。
- 以后新增敌人只需在数据文件写 `portrait`，无需再改 CSS；测试新增断言（每个敌人数据含 `portrait:`、详情页内联引用、CSS 不再含按种类背景规则）。
- 涉及：`Enemy data/`（types + 6 个数据文件）、`app/Game.tsx`、`app/globals.css`、`tests/rendered-html.test.mjs`。
- 验证：生产构建通过、ESLint（0 错误）、自动测试 2/2 通过。

### 03:37:31｜补全"说的道理-石"敌军详情立绘

- 敌军情报详情页立绘（`enemy-portrait-frame`）此前缺少 `.enemy-portrait-shuodedaoli_stone` 规则，导致"说的道理-石"详情无立绘（其余五种敌人均有）。
- `app/globals.css` 新增 `.enemy-portrait-shuodedaoli_stone > i { background-image: var(--art-enemy-shuodedaoli-stone1); }`，与敌人种类渲染共用同一素材。
- `tests/rendered-html.test.mjs` 新增断言（立绘规则必须存在），防止后续新增敌人再次漏配立绘。
- 涉及：`app/globals.css`、`tests/rendered-html.test.mjs`。
- 验证：生产构建通过、ESLint（0 错误）、自动测试 2/2 通过。

### 03:36:24｜修复 FBFQ-01 出怪 ID：shuodedaoli-stone → shuodedaoli_stone

- 修复 FBFQ-01 第三波出怪 ID 拼写错误：`"shuodedaoli-stone"`（连字符）→ `"shuodedaoli_stone"`（下划线，与 `EnemyKind` 联合类型一致）。
- 影响：此前连字符 ID 匹配不到任何敌军蓝图，敌军情报列表不显示"说的道理-石"，且战斗进行到第三波 1.4s 出怪时 `enemyProfileFor` 会抛出 `Enemy shuodedaoli-stone is not configured` 错误；修复后情报正常显示（按拼音序排在说的道理之后），战斗正常出怪。
- `map/README.md` 可用敌军类型补充 `shuodedaoli_stone`。
- `tests/rendered-html.test.mjs` 新增断言：`map01` 含 `enemy: "shuodedaoli_stone"` 且不含连字符写法，防止回归。
- 涉及：`map/op-01.ts`、`map/README.md`、`tests/rendered-html.test.mjs`。
- 验证：生产构建通过、ESLint（0 错误）、自动测试 2/2 通过。

### 03:34:52｜地图敌军情报按中文名拼音首字母排序

- 地图敌人预览（敌军情报 ENEMY INTEL）列表改为按敌人显示名**拼音首字母**字母顺序排列，仅展示该地图 `waves.spawns` 中实际出现的敌人（原有"读取 map 数据过滤"逻辑保留）。
- 新增 `ENEMY_PINYIN_KEY` 拼音排序键表（按 `EnemyKind`）：大狗 `da gou`、叮咚鸡 `ding dong ji`、牛来 `niu lai`、说的道理 `shuo de dao li`、说的道理-石 `shuo de dao li shi`、Viola `viola`；同首字母按完整拼音排序（说的道理在说的道理-石之前）。
- `enemyRosterForLevel` 返回前按排序键 `localeCompare` 排序：敌军种类列表、种类计数、默认选中的敌人（`[0]`）均保持一致顺序。
- 涉及 `app/Game.tsx`、`tests/rendered-html.test.mjs`（新增排序键与排序调用断言）。
- 验证：生产构建通过、ESLint（0 错误）、自动测试 2/2 通过。

### 03:32:27｜新敌人"说的道理-石"与大大狗提速

- 新增敌人 **说的道理-石**（`shuodedaoli_stone`）：数值与动画完全照抄说的道理，生命 **+300**（基础 175 → 475），防御额外 **+5**（个体 DEF 10 + 说的道理加成 10 + 5 = **25**）；美术使用 `Art Materials/enemy/shuodedaoli-stone1.png`（新增素材，随代码引用）。
- 数据层：新建 `Enemy data/shuodedaoli-stone.ts`（`SHUODEDAOLI_STONE_STATS`，variant 2）；`Enemy data/types.ts` 的 `EnemyKind` 联合类型加入 `"shuodedaoli_stone"`；`Enemy data/index.ts` 注册 `ENEMY_STATS`。
- 表现层：`app/Game.tsx` 新增蓝图（名称"说的道理-石"、角色"重型单位"、图标"石"、说明文案）、CSS 变量 `--art-enemy-shuodedaoli-stone1`、敌人生成时防御力三分支特判（石 > 说的道理 > 默认）、渲染分支 `.shuodedaoli-stone-sprite`；`Art Materials/enemy/enemy.css` 新增 `.enemy-kind-shuodedaoli_stone`、`.shuodedaoli-stone-sprite`（复用 waddle/strike 动画）与血条样式。
- 大狗（dagou）移动速度 **1.209 → 1.8**（`Enemy data/dagou.ts` baseSpeed）。
- 同步更新 `tests/rendered-html.test.mjs` 断言（EnemyKind 多行格式、dagou baseSpeed 1.8、新敌人素材/类名/CSS 变量）。
- 涉及：`Enemy data/`、`app/Game.tsx`、`Art Materials/enemy/enemy.css`、`Art Materials/enemy/shuodedaoli-stone1.png`、`tests/rendered-html.test.mjs`。
- 验证：生产构建通过、ESLint（0 错误）、自动测试 2/2 通过。

### 03:20:08｜伤害下限 5、说的道理 DEF 加成、viola 二阶段恢复投瓶

- 伤害结算下限由 1 提升至 **5**（`applyEnemyDamage` 与 `applyFriendlyDamage` 的 `Math.max(5, ...)`），敌我双方均避免"打不动"。
- 说的道理个体防御 +10（`SHUODEDAOLI_DEF_BONUS = 10`，DEF 10 → 20），敌人生成时按种类特判。
- viola **二阶段恢复投掷燃烧瓶**（仅锁血阶段不投）：投瓶条件由 `phase !== 0` 改为 `phase === 1` 跳过；viola 说明同步更新为"继续投掷燃烧瓶"。
- 涉及 `app/Game.tsx`、`tests/rendered-html.test.mjs`。
- 验证：生产构建通过、ESLint（0 错误）、自动测试 2/2 通过。

### 03:13:24｜修复 viola 二阶段伤害 NaN 并重新打包 v1.1

- 修复 viola 二阶段受击红字显示 `-NaN HP`：`applyEnemyDamage` 对防御力增加 `Number.isFinite` 兜底（防御异常时回退 `ENEMY_DEF`），杜绝 `atk - undefined = NaN`；同时确认敌人个体 `def` 字段在生成时已初始化（`def: ENEMY_DEF`）。
- 原 `-NaN` 源于运行旧构建（旧 exe/旧缓存 bundle 中无 `def` 字段）；已重新打包 `D:\Coding\Agent乐园\抽象塔防demo v1.1.exe`（SHA256 `7AF55FAC...17FE`，含最新出怪、viola 数值与防御逻辑）。
- 验证：生产构建通过、ESLint（0 错误）、自动测试 2/2 通过；桌面资源构建与 electron-builder portable 打包成功。

### 03:00:19｜FBFQ-01 出怪重排与 viola 数值强化

- FBFQ-01 出怪调整（`map/op-01.ts`）：
  - 第一波 0.5s 新增大狗（0.35 牛来 / 0.5 大狗 / 1.95、2.45 叮咚鸡 / 3.65 viola）。
  - 第二波移除 viola：3.85s 改为大狗，新增 4.0s、4.3s 牛来（0.35 说的道理 / 2.10 牛来 / 3.85 大狗 / 4.0 牛来 / 4.3 牛来）。
  - 第三波改为 0.5s 起每隔 0.3s 出一只说的道理，共 5 只（0.5/0.8/1.1/1.4/1.7）。
  - 新增第四波：0.5s 出一只 viola（直线路线，最后一波）。
- viola 数值强化（`Enemy data/viola.ts` + `app/Game.tsx`）：一阶段血量 287 → 487（+200），火焰瓶灼烧每秒 10 → 30（+20）；二阶段防御力 +10（`VIOLA_PHASE2.defBonus`，敌人新增个体 `def` 字段，伤害结算按个体防御，viola 二阶段 DEF 10 → 20）。
- 同步更新 `tests/rendered-html.test.mjs` 断言。
- 验证：生产构建通过、ESLint（0 错误）、自动测试 2/2 通过。

### 02:31:05｜打包 Windows 便携版 v1.1

- 打包 Windows x64 portable 单文件 EXE：`D:\Coding\Agent乐园\抽象塔防demo v1.1.exe`（约 113 MB，SHA256 `F08F19B0...8E15`），无需安装环境，双击即玩。
- 版本号更新至 v1.1（`package.json` productName/artifactName、`desktop/electron-main.cjs` 窗口标题）。
- 构建配置新增 `electronDist: node_modules/electron/dist`，绕过 Windows Defender 对解压目录的瞬时锁定导致的 `win-unpacked.tmp` 重命名失败。
- 桌面版资源重新构建（`vite build --config vite.desktop.config.ts`，含全部美术与音频）。
- 验证：生产构建、桌面资源构建通过；electron-builder portable 打包成功，产物文件存在且哈希校验。

### 02:24:58｜暂停时 BGM 从原进度继续

- 暂停战斗时 BGM 仅暂停、不再重置进度：恢复后从暂停位置继续播放，不再从头重播；离开战斗、胜利/失败结算时仍重置进度（下次进入从头播）。
- 涉及 `app/Game.tsx`（BGM 控制逻辑）。
- 验证：生产构建通过、ESLint（0 错误）、自动测试 2/2 通过。

### 02:19:58｜面板补充 DEF 数据

- 敌军详情面板新增 DEF（`ENEMY_DEF = 10`），位于 ATK 之后。
- 我方单位面板（部署预览与选中单位详情）新增 DEF（`FRIENDLY_DEF = 5`），位于 ATK 之后。
- 涉及 `app/Game.tsx`、`tests/rendered-html.test.mjs`。
- 验证：生产构建通过、ESLint（0 错误）、自动测试 2/2 通过。

### 02:18:44｜我方单位防御力

- 我方单位新增防御力 `FRIENDLY_DEF = 5`：敌方对我方造成的伤害同样按 `ATK − DEF` 结算（`applyFriendlyDamage`，下限 1），应用于怪物近战攻击、viola 燃烧瓶落地冲击与火焰灼烧（灼烧由每秒 10 降至每秒 5）。
- 涉及 `app/Game.tsx`、`tests/rendered-html.test.mjs`。
- 验证：生产构建通过、ESLint（0 错误）、自动测试 2/2 通过。

### 02:16:37｜单位攻击力上调、敌方防御与受击红字

- 我方单位 ATK 全部 +10：磁暴线圈 22/32/46 → 32/42/56，soyo 14/20/28 → 24/30/38（`UNIT_LEVEL_STATS`）。
- 敌方新增防御力 `ENEMY_DEF = 10`：我方对其伤害按 `ATK − DEF` 结算（`applyEnemyDamage`，下限 1），应用于普攻、电弧溅射与糖果；怪物对我方伤害不变。
- 怪物受击时头上显示 `-xxx HP` 小红字（`.damage-number`，红字 900 粗体）：0.3s 内渐变上浮消失；同格多次受击后刷新的红字 z 更高（按剩余显示时间加权），显示在上层。
- 涉及 `app/Game.tsx`、`Art Materials/effects/effects.css`、`tests/rendered-html.test.mjs`。
- 验证：生产构建通过、ESLint（0 错误）、自动测试 2/2 通过。

### 02:13:01｜viola 锁血机制调整与二阶段数据说明

- 锁血阶段 BGM 恢复全程播放（移除 viola 锁血时的暂停逻辑）。
- 锁血阶段（濒死触发时）viola 生命上限 +1000（`VIOLA_PHASE2.hpBonus`），回满目标改为新上限（血条满刻度随之扩展）。
- viola 二阶段攻击间隔改为 2 秒（攻速 0.5 次/秒，`VIOLA_PHASE2.attackInterval = 2`），进入二阶段时应用。
- 关卡预览 viola 说明（trait）新增二阶段数据说明（动态引用常量）：生命上限 +1000 并回满、无敌 5 秒、攻击 ×2、攻速 0.5/s、不再投掷燃烧瓶。
- 涉及 `Enemy data/viola.ts`、`app/Game.tsx`、`tests/rendered-html.test.mjs`。
- 验证：生产构建通过、ESLint（0 错误）、自动测试 2/2 通过。

### 02:06:49｜修正 viola 阶段顺序与敌军攻速预览

- 修正 viola 阶段逻辑：**一阶段（燃烧瓶）→ 锁血阶段（5 秒，期间 0.5s 内血量从 1 回满、全程无敌，愤怒立绘 + 黑气，无笑声、无 BGM）→ 二阶段（播放笑声语音、切换 laugh1-3 立绘、攻击 ×2）**。
  - 修复此前两个 bug：笑声误在锁血阶段播放（已移至进入二阶段时触发）；二阶段无限补血（回血逻辑已移至锁血阶段，二阶段不再补血）。
- 关卡预览敌军详情新增【攻速】预览：`(1 / 攻击间隔).toFixed(2)/s`，与 HP/ATK/移速/攻击间隔/击杀赏金并列（`app/Game.tsx`）。
- 同步更新 `tests/rendered-html.test.mjs` 断言。
- 验证：生产构建通过、ESLint（0 错误）、自动测试 2/2 通过。

### 02:01:31｜二阶段 viola 撞击动画与 BGM 节奏

- 二阶段 viola 攻击新增"撞击前方单位"动画（`.viola-laugh-strike`，300ms 向前冲撞 translateX(18%) + 放大旋转 + 红光，参考牛来/叮咚鸡的撞击表现），与大笑三帧循环叠加，绕脚部摆动（`Art Materials/enemy/enemy.css`）。
- BGM 节奏调整：viola 进入锁血转场阶段（phase 1）时暂停 BGM（配合大笑语音与黑气氛围），进入二阶段（phase 2）后从头恢复播放（`app/Game.tsx` BGM 控制逻辑，检测 `violaTransforming`）。
- 同步更新 `tests/rendered-html.test.mjs` 断言。
- 验证：生产构建通过、ESLint（0 错误）、自动测试 2/2 通过。

### 01:56:25｜BGM 曲目下拉选择

- 音频设置中 BGM 音量下方新增【BGM 选择】下拉菜单：通过 `import.meta.glob` 动态加载 `Sound Materials/battle bgm/` 下所有 mp3/mp4 音频（`BGM_TRACKS`），自由选择战斗背景音乐曲目；选择随音频设置持久化（`bgmTrack`），切换时更新 `battleBgmAudio` 的 src，播放中会自动重播新曲。
- BGM 默认曲目改为 `battle bgm/` 文件夹内第一个文件（原根目录 `PVZ daylight.MP3` 已迁入该文件夹，旧 import 移除）。
- 涉及 `app/Game.tsx`、`app/globals.css`（`.bgm-track-select` 下拉样式）、`tests/rendered-html.test.mjs`。
- 验证：生产构建通过、ESLint（0 错误）、自动测试 2/2 通过。

### 01:52:50｜难度按钮改为纵向三行

- 关卡预览的三个难度按钮由横向三列改为从上到下三行排列（`app/globals.css` 的 `.preview-enter-row` 单列布局，行距 10px），去掉按钮前的数字（02/03/04），主文字放大至 21px、副文字 11px（原 14px/7px），按钮加高。
- 涉及 `app/Game.tsx`、`app/globals.css`。
- 验证：生产构建通过、ESLint（0 错误）、自动测试 2/2 通过。

### 01:52:03｜怪物攻击优先级：被阻挡优先攻击阻挡者

- 统一怪物攻击目标优先级：被阻挡时优先攻击阻挡自己的单位。
  - 近战攻击本就命中阻挡者（`blocker.unit`），保持不变；
  - viola 燃烧瓶目标选择补上该规则：若被阻挡且阻挡者在射程内，优先以阻挡者为投掷目标，否则回退到原"高台优先 / 最近"选择（`app/Game.tsx`）。
- 同步更新 `tests/rendered-html.test.mjs` 断言。
- 验证：生产构建通过、ESLint（0 错误）、自动测试 2/2 通过。

### 01:50:02｜说的道理语音单独调小

- 为"说的道理"登场语音新增独立音量系数 `SHUODEDAOLI_VOLUME_SCALE = 0.6`：在"角色音效"通道基础上再缩小 40%（原素材偏大声），初始化与实时调节均应用该系数（`app/Game.tsx`），其余角色语音与薇欧拉大笑语音保持不变。
- 同步更新 `tests/rendered-html.test.mjs` 断言。
- 验证：生产构建通过、ESLint（0 错误）、自动测试 2/2 通过。

### 01:48:50｜暂停提示文字改白

- 暂停遮罩的"已暂停"文字颜色由灰黑（#41494e）改为白色（#eef2f3）并加深文字阴影，提升模糊背景下的可读性（`app/globals.css` 的 `.pause-title`）。
- 验证：生产构建通过、ESLint（0 错误）、自动测试 2/2 通过。

### 01:48:14｜怪物碰撞体积加大与金币取整

- 怪物碰撞体积半径由 0.3 格调整至 0.4 格（约 38 逻辑像素）：阻挡触发与停止位置按怪物前缘计算时进一步提前（`ENEMY_BODY_RADIUS = 0.4`，`app/Game.tsx`）。
- 战斗中资金显示取整：`Math.floor(battle.money)`，不再显示小数（实际数值仍按小数累计，仅显示向下取整）。
- 同步更新 `tests/rendered-html.test.mjs` 断言。
- 验证：生产构建通过、ESLint（0 错误）、自动测试 2/2 通过。

### 01:47:23｜viola 转场大笑语音

- viola 首次濒死进入转场阶段（锁血）时，播放 `Sound Materials/viola_laugh_voice.MP3` 大笑语音（`app/Game.tsx`）。
- 复用现有事件语音 cue 机制：`Battle.violaPhase2Cue` 在锁血触发时 +1，`useBattleEventAudio` 检测到新 cue 播放一次（支持暂停/恢复、变速同步、随"角色音效"音量、离场停止、自动播放策略拦截提示）。
- 涉及 `app/Game.tsx`、`tests/rendered-html.test.mjs`（语音 hook 计数 6→7）。
- 验证：生产构建通过、ESLint（0 错误）、自动测试 2/2 通过。

### 01:41:46｜暂停界面遮罩

- 战斗暂停时新增全屏暂停遮罩（`.pause-overlay`，z-index 2000）：整层高斯模糊（`backdrop-filter: blur(7px)`）+ 半透明暗色，画面中央显示灰黑色 76px 粗体微软雅黑【已暂停】。
- 提示下方为圆形播放按钮（▶，风格参考右上角控制按钮，hover 缩放 + 酸色光晕），点击恢复游戏（`beginOrPause`）。
- 涉及 `app/Game.tsx`、`app/globals.css`、`tests/rendered-html.test.mjs`。
- 验证：生产构建通过、ESLint（0 错误）、自动测试 2/2 通过。

### 01:40:35｜三档作战难度与取消关卡等级缩放

- 删除敌军数值随关卡等级（地图 id）缩放：`enemyRosterForLevel` 的 HP/移速不再乘以 `level.id`，所有地图同一敌人数值一致（`app/Game.tsx`）。
- 新增三档作战难度（`Difficulty`：normal / strike / hopeless），关卡预览的"进入战斗"按钮一分为三：【一般作战 Normal】【突袭作战 Strike】【绝境作战 Hopeless】，怪物 HP 与 ATK 倍率分别为 80%、100%、150%（`DIFFICULTY_MULTIPLIER`）。
- `enemyProfileFor` 按所选难度生成敌军（HP、ATK 均应用倍率）；战斗标题显示当前难度（如 "FBFQ-01 · 突袭作战"）；失败界面"再次行动"沿用当前难度。
- 涉及 `app/Game.tsx`、`app/globals.css`（三按钮行布局）、`tests/rendered-html.test.mjs`。
- 验证：生产构建通过、ESLint（0 错误）、自动测试 2/2 通过。

### 01:29:28｜修复 viola 二阶段运行时报错

- 修复"薇欧拉死后 `VIOLA_PHASE2 is not defined`"的报错：`app/Game.tsx` 的 Enemy data 导入遗漏了 `VIOLA_PHASE2`，已补入 import；同时 `Enemy data/index.ts` 补上 `VIOLA_PHASE2` 的重新导出（此前只在 `viola.ts` 中定义，未从入口导出，构建阶段才会暴露）。
- 同步更新 `tests/rendered-html.test.mjs` 的导入断言。
- 验证：生产构建通过、ESLint（0 错误）、自动测试 2/2 通过。

### 01:24:11｜敌军列表名字加大加粗

- 关卡预览敌军列表按钮中的敌军名字（牛来、大狗等）字号由 12px 调大至 15px，并加粗至字重 900（`app/globals.css` 的 `.enemy-type-list strong`），与角色文字（12px）形成更清晰的主次层级。
- 同步更新 `tests/rendered-html.test.mjs` 断言。
- 验证：生产构建通过、ESLint（0 错误）、自动测试 2/2 通过。

### 01:22:31｜敌军列表角色文字加大

- 关卡预览敌军列表按钮中的角色文字（如"基础单位""强化单位"）字号由 10px 调大至 12px（`app/globals.css` 的 `.enemy-type-list small`），与敌军名字同字号、以颜色区分层级。
- 同步更新 `tests/rendered-html.test.mjs` 断言。
- 验证：生产构建通过、ESLint（0 错误）、自动测试 2/2 通过。

### 01:20:36｜敌军详情描述文案与字号

- cowcome（牛来）敌军描述去掉开头的"替代侦察机登场的"前缀，改为"基础敌军，移动轻快，生命与攻击较低。"（`app/Game.tsx` 的 `ENEMY_BLUEPRINTS`）。
- 敌军详情卡片的描述文字字号由 10px 统一调大至 15px：`.enemy-stat-card p`（敌军特性描述）与 `.enemy-skill-note > p`（技能说明）同步调整（`app/globals.css`）。
- 同步更新 `tests/rendered-html.test.mjs` 断言。
- 验证：生产构建通过、ESLint（0 错误）、自动测试 2/2 通过。

### 01:18:16｜soyo 数值调整

- soyo 三个等级最大生命值各 +150，阻挡数各 −1（`app/Game.tsx` 的 `UNIT_LEVEL_STATS`）：
  - Lv.1：HP 504 → 654，阻挡 3 → 2
  - Lv.2：HP 660 → 810，阻挡 4 → 3
  - Lv.3：HP 864 → 1014，阻挡 4 → 3
- 同步更新 `tests/rendered-html.test.mjs` 数值断言。
- 验证：生产构建通过、ESLint（0 错误）、自动测试 2/2 通过。

### 01:17:29｜金币自动回复

- 战斗经济新增金币自动回复：资金每秒钟 +2（`MONEY_REGEN = 2`，随游戏速度与时间流速缩放，`app/Game.tsx` 主循环 `money` 初始化处按 `dt × 2` 累加），与击杀赏金叠加、无上限。
- 同步更新 `tests/rendered-html.test.mjs` 断言。
- 验证：生产构建通过、ESLint（0 错误）、自动测试 2/2 通过。

### 01:14:18｜viola 濒死转场与二阶段

- viola 首次濒死（HP 归零）不再死亡：锁血为 1 点进入【转场阶段】（`Enemy.phase: 0 普通 / 1 转场 / 2 二阶段`）：
  - 转场期间不攻击、不投掷燃烧瓶，立绘切换为 `Art Materials/enemy/viola-angry.png`，身后渲染阴沉黑气特效（`.viola-shadow-aura`，径向渐变 + 模糊 + 浮动动画），持续 5 秒。
- 5 秒后进入二阶段：攻击力提升 100%（`VIOLA_PHASE2.attackMultiplier = 2`），血量在 0.5 秒内从 1 逐渐回满（血条配合 300ms 渐变平滑上升）；立绘循环播放 `viola-laugh01/02/03.png`（每 0.2 秒一张，600ms 循环）；不投掷燃烧瓶。
- 数值配置位于 `Enemy data/viola.ts`（`VIOLA_PHASE2`）；转场结束才算击杀（奖励与击杀数在二阶段死亡时结算）。
- 涉及 `app/Game.tsx`（阶段状态机、锁血、回血、渲染切换）、`Art Materials/enemy/enemy.css`（愤怒/黑气/大笑动画）、`app/globals.css`（慢动作下大笑帧率）、`tests/rendered-html.test.mjs`。
- 验证：生产构建通过、ESLint（0 错误）、自动测试 2/2 通过。

### 01:08:19｜单位详情新增攻速

- 场上选中单位的详情面板统计区新增【攻速】项：显示每秒攻击次数 `(1 / 攻击间隔).toFixed(2)/s`（四舍五入到小数点后 2 位），如磁暴线圈 Lv.1 显示 1.39/s、soyo Lv.1 显示 1.79/s。
- 同步更新 `tests/rendered-html.test.mjs` 断言。
- 验证：生产构建通过、ESLint（0 错误）、自动测试 2/2 通过。

### 00:59:29｜磁暴线圈 Lv.3 大雷暴特效

- 纯 CSS 新增"大雷暴"特效（`Art Materials/Friend Units/friend-units.css`）：比普通电击更粗的弹道（`trace-storm`，高 30px）内渲染 **4 束闪电** —— 1 束主雷暴（`storm-main`，23 顶点粗锯齿，`storm-jitter` 三组多边形硬切抖动）+ 3 束分叉（`storm-fork-a/b/c`，不同位置/粗细/透明度/相位，`storm-flicker` 明暗闪烁），发光更强。
- 磁暴线圈 **Lv.3 起攻击使用大雷暴**：`app/Game.tsx` 攻击弹道按 `unit.level >= 3` 切换渲染（Lv.1-2 仍为原电击特效）。
- 升级说明新增 Lv.3 大雷暴条目：部署预览与选中单位面板的磁暴线圈特性区现显示两条（Lv.2 电弧溅射 + Lv.3 大雷暴，`TOWER_STORM_DESCRIPTION`），已启用时高亮。
- 同步更新 `tests/rendered-html.test.mjs` 断言。
- 验证：生产构建通过、ESLint（0 错误）、自动测试 2/2 通过。

### 00:52:02｜敌军详情文案与加粗

- 关卡预览敌军详情卡片的标题由 "SELECTED TARGET" 改为 "ENEMY INFO"（`app/Game.tsx`）。
- 标题与下方 HP / ATK / 移速 / 攻击间隔 / 击杀赏金等字段标签全部加粗：字重由 700 提升至 900（`app/globals.css` 的 `.enemy-stat-card header span` 与 `.enemy-stat-card i`）。
- 同步更新 `tests/rendered-html.test.mjs` 断言。
- 验证：生产构建通过、ESLint（0 错误）、自动测试 2/2 通过。

### 00:48:35｜战斗图层按行排序

- 修复上方格子火焰盖住下方格子磁暴线圈的问题：战斗内动态元素（敌军、友军、友方血条、燃烧火焰、燃烧瓶、糖果、攻击弹道、升级箭头、袋鼠击特效）改为**行级 z-index**：`z = 层基准 + 行号(y) × 1000`（`ROW_Z_STEP`），使下方行的单位/特效整体高于上方行，同时同一行内保持原有"特效 > 友军 > 敌军"关系。
- 移除 `.enemy-layer`、`.friendly-unit-layer`、`.friendly-hp-layer`、`.attack-effect-layer` 容器的固定 z-index，让子元素在 `.battle-map`（isolation 隔离）上下文内直接按行号排序；地图瓦片、路线预览、范围圈、部署标记、拖拽幽灵等 UI 层不受影响。
- 同步更新 `tests/rendered-html.test.mjs`（图层断言改为行级公式）。
- 验证：生产构建通过、ESLint（0 错误）、自动测试 2/2 通过。

### 00:44:12｜燃烧瓶落地冲击与十字格着火

- viola 燃烧瓶新增落地冲击：落地的瞬间对落点格上的我方单位造成 50 点伤害（`VIOLA_MOLOTOV.impactDamage`，`Enemy data/viola.ts`），受击单位触发受击闪白。
- 着火范围由单格扩展为十字格：落点及上、下、左、右共 5 格全部点燃/刷新火焰，使用与现有着火相同的 `burning-tile-effect` 特效；越界格自动跳过。
- 更新 viola 技能描述（落地冲击 + 十字格燃烧范围）。
- 测试调整：按需求移除地图出怪数量/结构断言（波次数量、spawn 数量、viola 分布等，地图配置可随时调整），仅保留存在性与整备时间断言；新增燃烧瓶冲击与十字格断言。
- 验证：生产构建通过、ESLint（0 错误）、自动测试 2/2 通过。

### 00:42:08｜大狗走路晃动动画

- 为 dagou 增加走路晃动动画 `dagou-waddle`（560ms 左右摆动 + 旋转 + 缩放，类似说的道理/叮咚鸡的行走效果）：`Art Materials/enemy/enemy.css` 中 `.dagou-sprite` 增加 `transform-origin: 50% 85%`、`will-change` 与循环动画；攻击时保留张嘴 + 咬击动画并与走路动画叠加。
- 同步更新 `tests/rendered-html.test.mjs`（dagou-waddle 断言；另将 op-01 出怪数断言由 9 更新为 11，因地图第一波已增加两只叮咚鸡）。
- 验证：生产构建通过、ESLint（0 错误）、自动测试 2/2 通过。

### 00:35:06｜移除自动网页全屏

- 移除浏览器打开时首次交互自动进入网页全屏的逻辑（`GameViewport` 中基于 `requestFullscreen` 的监听），保留防溢出设计：`useLayoutEffect` 绘制前同步计算缩放比例，并持续监听 `resize` / `fullscreenchange` / `orientationchange` 即时重算，浏览器普通窗口打开即完整适配、不超出。
- 同步更新 `tests/rendered-html.test.mjs` 断言（`requestFullscreen` 改为不匹配）。
- 验证：生产构建通过、ESLint（0 错误）、自动测试 2/2 通过。

### 00:34:29｜血条单条化、拖拽立绘、任务简报收纳

- 血条恢复为单条（去掉 50/100 血刻度格子线）：删除敌我血条 `::after` 刻度覆盖层，填充宽度改回 `当前HP / 最大HP` 平滑比例，保留 0.3s 匀速渐变掉血动画与加高后的尺寸。
- 拖拽部署时的跟随幽灵由字符图标改为我方立绘（soyo / 磁暴线圈图片，`ghost-soyo-art` / `ghost-coil-art`），与底部部署卡一致。
- 部署预览标记去掉单位字符图标（"待确认"上方的 S/⚡ 已移除）。
- 左侧【任务】简报改为开局浮出：每次进入战斗自动展开一次，3.5 秒后自动收纳为【任务】按钮，点击切换展开/收起（`briefOpen` 状态）；简报全文移除"低地、高台"图例表述。
- 涉及 `app/Game.tsx`、`app/globals.css`、`Art Materials/enemy/enemy.css`、`Art Materials/Friend Units/friend-units.css`、`tests/rendered-html.test.mjs`。
- 验证：生产构建通过、ESLint（0 错误，任务收纳按规则改为异步 setState）、自动测试 2/2 通过。

### 00:28:42｜血条加高并改 50 血一格、糖果再次放大

- 血条高度增加 30% 并上下均分：敌方 `.enemy-hp` 高度 5px → 6.5px（`bottom` 相应下移 0.75px 保持中心不变）；友方 `.friendly-hp` 高度 6px → 7.8px（中心定位 `translate(-50%,-50%)` 自动上下均分）。
- 血条刻度由"20 血一格"改为"50 血一格"（`--hp-cells-small` = 最大HP/50），100 HP 大格线保留（`--hp-cells-large` = 最大HP/100，2px 宽线）；血条填充粒度同步改为 50：`Math.round(当前HP / 50) / Math.round(最大HP / 50)`。
- 糖果尺寸再次增大 30%：`.candy-projectile` 由 0.65 格放大至 0.845 格。
- 涉及 `app/Game.tsx`、`Art Materials/enemy/enemy.css`、`Art Materials/Friend Units/friend-units.css`、`Art Materials/effects/effects.css`、`tests/rendered-html.test.mjs`。
- 验证：生产构建通过、ESLint（0 错误）、自动测试 2/2 通过。

### 00:24:54｜血条刻度改为 20 血一格、100 血一大格

- 怪物与我方血条刻度由"每 10 HP 一格"改为双层刻度：每 20 HP 一条细线（1px），每 100 HP 一条宽线（2px、颜色更深）；`::after` 覆盖层使用两层 `repeating-linear-gradient`（`--hp-cells-small` = 最大HP/20、`--hp-cells-large` = 最大HP/100 两个 CSS 变量），100 HP 大格线与 20 HP 小格线在整数倍位置自然重合。
- 血条填充粒度同步由 10 HP 改为 20 HP：`Math.round(当前HP / 20) / Math.round(最大HP / 20)`，填充边界与刻度线对齐。
- 涉及 `app/Game.tsx`、`Art Materials/enemy/enemy.css`、`Art Materials/Friend Units/friend-units.css`、`tests/rendered-html.test.mjs`。
- 验证：生产构建通过、ESLint（0 错误）、自动测试 2/2 通过。

### 00:22:18｜友方血条移至脚下显示

- 我方单位血条由格子顶部（头顶）移至格子下部（脚下）：`app/Game.tsx` 中 `friendly-hp` 定位从 `unit.y + 0.04` 调整为 `unit.y + 0.85`，与怪物血条（`bottom: -4%`）的脚下显示风格一致；soyo 与磁暴线圈立绘底部均在血条之上，不遮挡。
- 验证：生产构建通过、ESLint（0 错误）、自动测试 2/2 通过。

### 00:21:12｜浏览器打开即全屏且画布不再超出

- 修复浏览器打开时 1080p 画布上下超出的问题：`GameViewport` 的缩放比例改为在 `useLayoutEffect` 中同步计算（浏览器绘制前即设置正确值，首帧不再以未缩放状态溢出），并新增 `fullscreenchange`、`orientationchange` 监听，窗口缩放/全屏切换/屏幕旋转时即时重新适配。
- 浏览器环境首次用户交互（点击或按键）自动进入网页全屏，进入后视口变化会立即触发缩放重算，无需手动缩放调整；Electron 桌面版由窗口管理尺寸，不执行自动全屏。
- 同步更新 `tests/rendered-html.test.mjs` 断言。
- 验证：生产构建通过、ESLint（0 错误）、自动测试 2/2 通过。

### 00:18:15｜游戏更名为赤石塔防

- 游戏名称由"抽象mrfz"改为"赤石塔防"：主菜单标题（`app/Game.tsx`）、页面标题与 OpenGraph（`app/layout.tsx`）、Electron 桌面窗口标题（`desktop/index.html`）全部更新；英文副标题 "abstract tower defence" 保持不变。
- 同步更新 `tests/rendered-html.test.mjs` 标题断言。
- 验证：生产构建通过、ESLint（0 错误）、自动测试 2/2 通过。

### 00:16:59｜战斗界面齿轮直达设置

- 战斗界面右上角（倍速、播放按钮右侧）新增齿轮按钮（`⚙`，带文本变体选择符，复用 `.battle-controls button` 画风）：点击后暂停游戏（playing → paused，BGM 与语音随之暂停）、清除部署/检视残留状态，并进入设置界面。
- 新增 `settingsReturnTo` 状态记录设置入口：从战斗进入时返回键回到暂停中的战斗，从主菜单进入时返回主菜单；音频/画面设置子页返回链不受影响。
- 同步更新 `tests/rendered-html.test.mjs` 断言。
- 验证：生产构建通过、ESLint（0 错误）、自动测试 2/2 通过。

### 00:11:01｜音频设置新增系统音效通道

- 音频设置中新增【系统音效】滑杆（`AudioSettings.system`，默认 100，与 BGM/角色音效同款滑动调节），胜利与失败结算音效从"角色音效"通道改归该系统音效通道：初始化音量、实时调节均按 `system` 档位应用。
- 旧版本地存储不含 `system` 字段时自动回退默认值，兼容历史配置。
- 同步更新 `tests/rendered-html.test.mjs` 断言（结算音效分支写法与系统音效通道）。
- 验证：生产构建通过、ESLint（0 错误）、自动测试 2/2 通过。

### 00:09:40｜关卡结算音效

- 接入 `Sound Materials/胜利结算音效.MP3` 与 `Sound Materials/失败音效.MP3`：战斗进入 `victory` 阶段播放胜利结算音效、进入 `defeat` 阶段播放失败音效（`app/Game.tsx` 新增 `victoryAudioRef`/`defeatAudioRef` 与相位监听播放逻辑）。
- 音效随"角色音效"音量通道调节；离开战斗、切换关卡或重置时随 `stopBattleAudio` 一并停止；结算时战斗 BGM 已按原有逻辑停止，二者不重叠。
- 验证：生产构建通过、ESLint（0 错误，按规则改写为分支解引用以通过 react-hooks 检查）、自动测试 2/2 通过。

### 00:04:46｜怪物阻挡碰撞体积

- 阻挡判定从"怪物中心点"改为"怪物前缘"：新增 `ENEMY_BODY_RADIUS = 0.3`（约 0.3 格 ≈ 30 逻辑像素）怪物碰撞体积半径，`app/Game.tsx` 中阻挡触发条件与停止位置均提前 0.3 格（`pathIndex - BLOCK_MIN_DISTANCE - ENEMY_BODY_RADIUS`），避免怪物视觉体积越过干员造成"摆了干员却漏怪"。
- 停止位置同步提前：怪物中心停在干员前 0.5 格（前缘保持 0.2 格距离），攻击、击退（后退 0.1 格）与阻挡上限逻辑不变。
- 验证：生产构建通过、ESLint（0 错误）、自动测试 2/2 通过。

## 2026-08-18

### 23:56:38｜血条细分格子与平滑掉落动画

- 怪物与我方单位血条改为"每 10 HP 一格"的细分刻度：刻度线由血条容器的 `::after` 覆盖层绘制（`repeating-linear-gradient`，间距 `calc(100% / var(--hp-cells))`），刻度固定在全长坐标上、不随血量收缩；格数 = `Math.round(最大HP / 10)`（不足 10 HP 四舍五入），通过 CSS 变量 `--hp-cells` 按单位传入。
- 血条填充宽度改为按格数计算：`Math.round(当前HP / 10) / Math.round(最大HP / 10)`，血条以整格为单位掉落。
- 血条掉血改为 0.3s 匀速渐变：敌方 `.enemy-hp i` 与友方 `.friendly-hp i` 的 `transition` 统一为 `width 300ms linear`（原分别为 100ms ease、120ms ease）。
- 涉及 `app/Game.tsx`（敌方/友方血条渲染）、`Art Materials/enemy/enemy.css`、`Art Materials/Friend Units/friend-units.css`、`tests/rendered-html.test.mjs`（新增血条刻度与过渡断言）。
- 验证：生产构建通过、ESLint（0 错误）、自动测试 2/2 通过。

### 23:50:36｜糖果放大与战斗帧率提升

- 糖果视觉尺寸由 0.5 格放大至 0.65 格（约 +30%），见 `Art Materials/effects/effects.css` 的 `.candy-projectile`。
- 战斗逻辑帧率由 80ms/帧（约 12.5 FPS）提升至 33ms/帧（约 30 FPS）：`app/Game.tsx` 主循环 `tickMs` 调整，单位、敌人、糖果等所有位置更新随之平滑；游戏速度（含 1×/2×/慢动作）不受影响，因为每帧推进时间按实际间隔计算。
- 验证：生产构建通过、ESLint（0 错误）、自动测试 2/2 通过。

### 23:49:02｜蓝门爱音射糖果

- 点击蓝门爱音时，除原有播放爱音唐哭语音外，新增从蓝门向红门（敌方出生点）方向射出一颗糖果：糖果以 6 格/秒飞行、共 5 格后消失；碰撞路径上的怪物造成 100 HP 伤害（穿透，同一怪物仅结算一次），击杀正常计入赏金与击杀数。
- 糖果美术使用 `Art Materials/effects/sugar_pix.png.png`（新增 `--art-effect-sugar-pix` 资源变量），在 `Art Materials/effects/effects.css` 新增 `.candy-projectile` 样式：0.5 格大小、1.8 秒缓慢旋转动画、暂停时动画停止；渲染于战斗效果层。
- 涉及 `app/Game.tsx`（CandyProjectile 类型、战斗状态字段、发射与飞行/碰撞结算、渲染）、`Art Materials/effects/effects.css`、`tests/rendered-html.test.mjs`（新增糖果断言）。
- 验证：生产构建通过、ESLint（0 错误）、自动测试 2/2 通过。

### 23:38:41｜单位检视可点击场上任意位置关闭

- 修改 `app/Game.tsx` 的 `onTileClick`：未处于部署选择状态时，点击场上空白格子若正在检视单位（`selectedUnit !== null`），则关闭详情面板并提示"已取消单位检视"；原先只能再次点击该角色才可关闭。
- 保留既有交互：点击同一角色切换关闭、点击其他角色切换检视、点击蓝门播放语音不变；处于部署选择状态时点击空白格子仍走部署流程。
- 验证：生产构建通过、ESLint（0 错误）、自动测试 2/2 通过。

### 23:33:40｜soyo 部署立绘位置上调

- 将 `Art Materials/Friend Units/friend-units.css` 中 `.soyo-sprite` 的垂直定位由 `top: -15%; bottom: 15%` 调整为 `top: -33%; bottom: 33%`：保持立绘盒子高度（1 格）不变，整体上移 18%，按一格约 96px 逻辑尺寸折算约上移 17px（满足 15–20px 需求）。
- 同步更新 `tests/rendered-html.test.mjs` 中 `.soyo-sprite` 定位的回归断言为新值。
- 验证：生产构建通过、ESLint（0 错误）、自动测试 2/2 通过。

### 23:19:44｜修复启动器未自动打开浏览器

- 修复 `启动游戏.bat` 自动打开浏览器失效：原实现用 PowerShell `TcpClient` 探测 `127.0.0.1:3000`，但本机 Vite 8 仅监听 IPv6 `[::1]:3000`，IPv4 连接被拒导致轮询 90 秒后静默放弃。
- 改为后台轮询 `Invoke-WebRequest http://localhost:3000` 返回 HTTP 200 即视为就绪（双栈兼容，实测有效），再执行 `Start-Process` 打开默认浏览器；并新增"若未自动打开请手动访问"的兜底提示。
- 验证：`powershell.exe`（5.1）轮询现存 dev 服务器，HTTP 200 检测成功并实际弹出浏览器打开游戏；生产构建、ESLint（0 错误）、自动测试 2/2 全部通过。

### 23:13:11｜一键本地运行启动器

- 根目录新增 `启动游戏.bat`，用于开启游戏本地运行：自动定位 Node.js（依次探测 PATH、Program Files、本机 `D:\hclaw\node`），首次运行自动执行 `npm install`，随后启动 `npm run dev`（vinext dev，`http://localhost:3000`），后台轮询端口就绪后自动打开默认浏览器；按 Ctrl+C 停止。
- 脚本以 GBK（CP936）编码、CRLF 行尾保存，中文提示在中文 Windows 下无乱码。
- 修复 ESLint 误扫构建产物：`eslint.config.mjs` 的 `globalIgnores` 补充 `desktop-dist/`、`release/`、`.vinext/`、`.wrangler/`、`.pnpm-store/`、`tmp/`，此前 `eslint .` 会对 `desktop-dist/assets/*.js` 与 `release/` 内的打包副本报 1707 个错误。
- 验证：`.bat` 实跑通过（Node v24.14.1 探测成功、进入 dev、端口 3000 监听、HTTP 200 返回页面）；生产构建通过（5 个环境全部构建成功）；ESLint 通过（0 错误）；自动测试 2/2 通过（渲染外壳、双地图与双单位类断言）。

### 21:05:04｜建立开发日志

- 删除根目录下与项目无关的 `.Rhistory`。
- 新建根目录 `Change_Log.md`。
- 确立后续改动的时间、内容与验证记录规范。

### 20:58:51｜窗口缩放与画面设置

- 将游戏界面统一为 1920×1080 的 16:9 设计画布。
- 窗口拖拽缩放时，全部界面按同一比例缩放，避免底部友军待部署区超出可视范围。
- 修正缩放状态下的拖拽部署坐标换算。
- 桌面窗口默认使用 1920×1080 档位；显示器空间不足时按可用工作区自动适配。
- 在“设置”中新增“画面设置”，提供 1280×720p、1920×1080p、2560×1440p 三个档位。
- 分辨率选择保存到浏览器本地配置；桌面运行时通过安全 IPC 调整窗口尺寸。
- 桌面窗口保持 16:9 比例，并补充预加载脚本及打包资源声明。
- 验证：网页生产构建、桌面资源构建、ESLint 和自动测试全部通过。

### 20:10:55｜Windows 便携版打包（历史记录）

- 新增 Electron 桌面入口及 Windows x64 portable 打包配置。
- 将网页、图片和音频资源封装为无需安装运行环境的单文件 EXE。
- 生成 `抽象塔防demo v1.0.exe`，成品大小约 105.28 MB。
- 当时成品输出到 `D:\Coding\Agent乐园\抽象塔防demo v1.0.exe`；此后的源代码改动尚未重新打包。
- 验证：生产构建、ESLint、自动测试及文件哈希检查通过。

### 13:46:53｜Git 初始提交

- Git 提交：`e2de7baf0bf8c2ca4751d24ee82efbec0b426c04`。
- 提交说明：`Build playable tower defense demo`。
- 建立可游玩的塔防 Demo 基础版本。

## 日志建立前的历史改动汇总

以下内容发生于本日志创建前，按开发顺序整理，精确时间未记录。

### 游戏框架与关卡

- 建立首页、新游戏入口、关卡选择、关卡预览和战斗流程。
- 创建 FBFQ-01、FBFQ-02 两张正方形网格地图。
- 区分高台与低地；敌人仅沿低地路线从红门前往蓝门。
- 地图数据拆分到根目录 `map/`，每张地图独立配置敌军种类、波次、出兵时间和路线。
- 敌军拆分为三波，每波开始前播放红色行进路线预览，后续波次可使用不同路线。

### 部署、战斗与升级

- 我方单位分为高台磁暴线圈与低地 soyo。
- 行动开始前禁止部署；支持拖拽预部署、攻击范围预览与确认部署。
- 预部署和查看场上单位时启用 10% 时间缓流。
- 增加我方单位生命值、攻击力、阻挡上限、血条、等级、撤退和 Lv.1–Lv.3 升级系统。
- 升级增加的最大生命值会等额补充当前生命值，不按百分比继承。
- 资金达到升级需求时显示可升级箭头，并播放上下浮动提示效果。
- 磁暴线圈 Lv.2 起获得电弧溅射：主目标 100% 伤害，1 格内最近的第二目标承受 50% 伤害。
- 调整速度档位：新 1× 等于旧 0.5×，新 2× 等于旧 1×；音频随速度同步变速。

### 敌军、数值与技能

- 敌军数值拆分到根目录 `Enemy data/`，每种敌军独立配置。
- 牛来替换侦察机；叮咚鸡替换突击机；说的道理替换重装机。
- 新增大狗、viola 等敌军，并持续调整生命、攻击、攻速和移速。
- 大狗攻击时切换张嘴素材，并增加 30% 移速。
- 叮咚鸡每三次攻击触发【袋鼠击】，造成普通攻击 1.5 倍伤害，特效持续 1.2 秒；切换目标不重置自身攻击计数。
- viola 调整为每波末尾出现的 BOSS，可攻击高台并投掷燃烧瓶。
- 燃烧瓶 600ms 旋转一圈；落地后产生持续 3 秒的火焰，每秒对格内我方单位造成 10 HP 伤害。
- 怪物触发阻挡时与我方单位至少保持 0.2 格距离，并先后退 0.1 格再前进。
- 怪物优先攻击实际阻挡自己的我方单位。
- HP 与 ATK 的展示统一四舍五入为整数。

### 经济、波次与结算

- 增加击杀赏金系统，资金显示在 DP 旁边并使用金币图标。
- 增加三波出兵和逐波路线预览。
- 新增从右侧滑入的 `MISSION COMPLETED` 胜利特效，点击后返回关卡选择。

### 美术与特效

- 美术素材统一收纳到 `Art Materials/`，按 `enemy/`、`environment/`、`Friend Units/`、`effects/`、`ui/` 分类。
- 制作并接入 viola、dagou、CowCome、dingdong_Chicken、kangaroo strike、shuodedaoli、soyo、磁暴线圈、爱音、金币及升级箭头等素材。
- 高台使用金属平台风格，低地使用水泥道路风格，并移除格子上的 HIGH/LOW 文字。
- 增加攻击动画、电击与溅射效果、袋鼠击效果、燃烧瓶和三帧循环火焰效果。
- 统一图层优先级：地图 1、敌军 2、友军 3、动画特效 999、界面 1000。
- 修正单位立绘位置、等级框溢出、阻挡标记、预览立绘裁剪及多处面板遮挡问题。

### 音频与设置

- 音频统一保存在根目录 `Sound Materials/`。
- 接入爱音笑声、爱音哭声、viola、牛来、牛来死亡、说的道理等角色语音。
- 出场语音统一绑定实际出怪事件，不再绑定固定时间。
- 战斗 BGM 在战斗期间循环，暂停时暂停，胜利、失败或退出战斗后停止。
- 修复退出战斗后后台逻辑和声音继续运行的问题。
- 点击蓝门时播放爱音语音并让图标逆时针旋转，播放结束后停止。
- 首页设置中新增音频设置，可分别调整 BGM 与角色音效音量。

### 界面与预览

- 关卡预览增加放大地图、敌军详情、敌军立绘、数值、技能说明和进入战斗按钮。
- 调整关卡预览地图、右侧详情区、进入战斗按钮与滚动区域，避免内容超出可视范围。
- 将预部署与场上单位详情面板移动到战斗地图右侧。
- 放大战斗顶部 DP、资金、剩余敌人和防线耐久信息。
- 修正开始行动按钮、等级数字、单位详情字体和多个边框对齐问题。
