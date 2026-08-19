# 抽象塔防开发日志

本文件用于记录项目的功能、数值、美术、音频、配置、修复与构建相关改动。

记录规则：

- 时间统一使用北京时间（UTC+8），格式为 `YYYY-MM-DD HH:mm:ss`。
- 每次完成项目修改后新增一条记录，不覆盖或改写旧记录。
- 每条记录注明涉及范围、实际改动和验证结果。
- 美术与音频素材需同时注明保存目录及代码引用变化。
- 本日志创建前没有逐次记录，因此旧改动只能依据现有项目、Git 初始提交和会话顺序整理，无法还原每项改动的准确时刻。

## 2026-08-19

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
