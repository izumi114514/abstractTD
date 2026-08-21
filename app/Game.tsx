"use client";

import {
  Fragment,
  useCallback,
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
  type CSSProperties,
  type PointerEvent as ReactPointerEvent,
  type ReactNode,
  type RefObject,
} from "react";
import dagouClosedArtUrl from "../Art Materials/enemy/dagou-closed.png?url";
import dagouOpenArtUrl from "../Art Materials/enemy/dagou-open.png?url";
import violaWalkArtUrl from "../Art Materials/enemy/viola-walk.png?url";
import violaAngryArtUrl from "../Art Materials/enemy/viola-angry.png?url";
import violaLaugh01ArtUrl from "../Art Materials/enemy/viola-laugh01.png?url";
import violaLaugh02ArtUrl from "../Art Materials/enemy/viola-laugh02.png?url";
import violaLaugh03ArtUrl from "../Art Materials/enemy/viola-laugh03.png?url";
import cowComeArtUrl from "../Art Materials/enemy/CowCome.png?url";
import dingdongChickenArtUrl from "../Art Materials/enemy/dingdong_Chicken.png?url";
import kangarooStrikeArtUrl from "../Art Materials/enemy/kangaroo strike.png?url";
import shuodedaoliArtUrl from "../Art Materials/enemy/shuodedaoli.png?url";
import shuodedaoliStone1ArtUrl from "../Art Materials/enemy/shuodedaoli-stone1.png?url";
import lanlaoFrontArtUrl from "../Art Materials/enemy/lanlao_front.png?url";
import lanlaoBackArtUrl from "../Art Materials/enemy/lanlao_back.png?url";
import lanlaoLeftArtUrl from "../Art Materials/enemy/lanlao_left.png?url";
import lanlaoRightArtUrl from "../Art Materials/enemy/lanlao_right.png?url";
import violaMolotovArtUrl from "../Art Materials/effects/viola-molotov.png?url";
import fire01ArtUrl from "../Art Materials/effects/fire01.png?url";
import fire02ArtUrl from "../Art Materials/effects/fire02.png?url";
import fire03ArtUrl from "../Art Materials/effects/fire03.png?url";
import healingBallArtUrl from "../Art Materials/effects/healing ball.png?url";
import paocaiArtUrl from "../Art Materials/effects/paocai.png?url";
import buduiguoArtUrl from "../Art Materials/effects/buduiguo.png?url";
import walletArtUrl from "../Art Materials/effects/wallet.png?url";
import lighteningEffectArtUrl from "../Art Materials/effects/lightening_effect_03.png?url";
import sugarPixArtUrl from "../Art Materials/effects/sugar_pix.png.png?url";
import missionCompletedArtUrl from "../Art Materials/effects/mission completed.png?url";
import upgradePromptArtUrl from "../Art Materials/effects/upgrade-prompt.png?url";
import shopHime1Url from "../Art Materials/Other Units/SH01.png?url";
import shopHime2Url from "../Art Materials/Other Units/SH02.png?url";
import shopHime3Url from "../Art Materials/Other Units/SH03.png?url";
import shopHime4Url from "../Art Materials/Other Units/SH04.png?url";
import shopHime5Url from "../Art Materials/Other Units/SH05.png?url";
import monkeyStoneUrl from "../Art Materials/ui/monkey_stone.png?url";
import wandArtUrl from "../Art Materials/ui/wand.png?url";
import redCrossingArtUrl from "../Art Materials/ui/Red_Crossing.png?url";
import soyoFight1Url from "../Art Materials/Friend Units/soyo/soyo_fight_fixed_01.png?url";
import soyoFight2Url from "../Art Materials/Friend Units/soyo/soyo_fight_fixed_02.png?url";
import soyoFight3Url from "../Art Materials/Friend Units/soyo/soyo_fight_fixed_03.png?url";
import soyoFight4Url from "../Art Materials/Friend Units/soyo/soyo_fight_fixed_04.png?url";
import highTileArtUrl from "../Art Materials/environment/tile-high-metal.png?url";
import lowTileArtUrl from "../Art Materials/environment/tile-low-concrete.png?url";
import seaTileArtUrl from "../Art Materials/environment/sea_main.png?url";
import coinArtUrl from "../Art Materials/ui/coin.png?url";
import anonSugarLaughArtUrl from "../Art Materials/Friend Units/anon/anon_sugar_laugh.png?url";
import anonSugarLaughAudioUrl from "../Sound Materials/爱音唐笑七秒钟.MP3?url";
import anonSugarCryAudioUrl from "../Sound Materials/爱音唐哭.MP3?url";
import violaSpawnAudioUrl from "../Sound Materials/Viola语音1.MP3?url";
import violaLaughVoiceAudioUrl from "../Sound Materials/viola_laugh_voice.MP3?url";
import cowComeSpawnAudioUrl from "../Sound Materials/牛来.MP3?url";
import cowComeDeathAudioUrl from "../Sound Materials/牛来妈妈.MP3?url";
import dingdongSpawnAudioUrl from "../Sound Materials/叮咚鸡.MP3?url";
import shuodedaoliSpawnAudioUrl from "../Sound Materials/说的道理1.MP3?url";
import lanlaoSpawnAudioUrl from "../Sound Materials/中国人能飞.MP3?url";
import victoryJingleAudioUrl from "../Sound Materials/胜利结算音效.MP3?url";
import defeatAudioUrl from "../Sound Materials/失败音效.MP3?url";
import deploymentErrorAudioUrl from "../Sound Materials/错误提示.MP3?url";
import koreaArmyOverdriveAudioUrl from "../Sound Materials/一秒6棍.MP3?url";
import coinDropAudioUrl from "../Sound Materials/金币掉落.MP3?url";
import { ENEMY_BLUEPRINTS, ENEMY_STATS, VIOLA_MOLOTOV, VIOLA_PHASE2, type EnemyKind } from "../Enemy data";
import {
  ELF_DUAL_HEAL_DESCRIPTION,
  ELF_HEAL_RANGE,
  FRIENDLY_DEF,
  FRIENDLY_HP_REGEN,
  KOREA_ARMY_ATTACK_RANGE,
  SOYO_ATTACK_RANGE,
  SOYO_DIRECTION_SPRITE,
  TOWER_ATTACK_RANGE,
  UNIT_DATA,
  UNIT_LEVEL_STATS,
  type AttackType,
  type CharacterAttackArea,
  type UnitDirection,
  type UnitKind,
  type UnitLevel,
} from "../Friend Units data";
import { LEVELS, type Level } from "../map";

// 战斗 BGM 曲目：动态加载 Sound Materials/battle bgm/ 下所有音频，下拉菜单自由选择
const bgmModules = import.meta.glob("../Sound Materials/battle bgm/*.{mp3,MP3,mp4,MP4}", {
  eager: true,
  query: "?url",
  import: "default",
}) as Record<string, string>;
const BGM_TRACKS: Record<string, string> = Object.fromEntries(
  Object.entries(bgmModules).map(([path, url]) => [path.split("/").pop() ?? path, url]),
);

type Screen = "menu" | "hub" | "settings" | "audio-settings" | "display-settings" | "levels" | "archive" | "battle";
type Phase = "ready" | "playing" | "paused" | "victory" | "defeat";
type Difficulty = "normal" | "strike" | "hopeless";
const DIFFICULTY_MULTIPLIER: Record<Difficulty, { hp: number; attack: number }> = {
  normal: { hp: 0.8, attack: 0.8 },
  strike: { hp: 1, attack: 1 },
  hopeless: { hp: 1.3, attack: 1.3 },
};
// 各难度对部署上限的修正（叠加在地图 maxDeployments 上）：一般 +1、突袭不变、绝境 -1
const DIFFICULTY_DEPLOYMENT_MODIFIER: Record<Difficulty, number> = {
  normal: 1,
  strike: 0,
  hopeless: -1,
};
const DIFFICULTY_LABEL: Record<Difficulty, string> = {
  normal: "一般作战",
  strike: "突袭作战",
  hopeless: "绝境作战",
};
// 难度确认框描述：由数值倍率与部署上限修正动态生成
function difficultyDescription(difficulty: Difficulty): string {
  const pct = Math.round(DIFFICULTY_MULTIPLIER[difficulty].hp * 100);
  const mod = DIFFICULTY_DEPLOYMENT_MODIFIER[difficulty];
  const deployText =
    mod > 0 ? `部署人数上限 +${mod}` : mod < 0 ? `部署人数上限 ${mod}` : "部署人数上限不变";
  return `该模式下，怪物数值为标准值的 ${pct}%，且${deployText}。`;
}
type AudioVolumeChannel = "master" | "bgm" | "character" | "system";
type AudioSettings = Record<AudioVolumeChannel, number> & { bgmTrack: string };
type DisplayResolution = "1280x720" | "1920x1080" | "2560x1440";
type GameSpeed = 0.5 | 1 | 1.5;
type EnemyArchetype = "scout" | "raider" | "shuodedaoli" | "shuodedaoli_stone" | "viola" | "dagou" | "lanlao";
type PendingDeployment = { kind: UnitKind; x: number; y: number; direction: UnitDirection | null };
type DragCell = { x: number; y: number; valid: boolean };
type MolotovProjectile = {
  id: number;
  atk_type: AttackType;
  fromX: number;
  fromY: number;
  toX: number;
  toY: number;
  remaining: number;
  duration: number;
};
type BurningTile = {
  x: number;
  y: number;
  atk_type: AttackType;
  remaining: number;
  damageClock: number;
};

type CandyProjectile = {
  id: number;
  atk_type: AttackType;
  x: number;
  y: number;
  dirX: number;
  dirY: number;
  remaining: number;
  hitIds: number[];
};

type HealProjectile = {
  id: number;
  fromX: number;
  fromY: number;
  toX: number;
  toY: number;
  targetId: number;
  /** 回复量 = 治疗者 ATK */
  amount: number;
  remaining: number;
  duration: number;
};

type SkillStrike = {
  id: number;
  /** 伤害目标空间规则始终回读施法角色 data。 */
  sourceKind: UnitKind;
  /** 伤害技能使用自己的攻击类别，不借用普通攻击类别。 */
  atk_type: AttackType;
  /** 施法时锁定的精确地面坐标（保留两位小数） */
  x: number;
  y: number;
  /** 已结算伤害次数 */
  fired: number;
  /** 剩余伤害结算次数 */
  ticksRemaining: number;
  /** 雷区剩余持续时间 */
  remainingDuration: number;
  /** 距下一次伤害结算 */
  timer: number;
  /** 伤害结算间隔 */
  interval: number;
  /** 每道伤害（已按倍率折算） */
  damage: number;
  /** AOE 半径（格） */
  radius: number;
};

type Enemy = {
  id: number;
  kind: EnemyKind;
  waveIndex: number;
  routeId: string;
  progress: number;
  hp: number;
  maxHp: number;
  speed: number;
  variant: number;
  attack: number;
  attackInterval: number;
  attackCooldown: number;
  attackTimer: number;
  attackCount: number;
  skillTimer: number;
  molotovCooldown: number;
  /** 占用友方单位的阻挡点数，来源于 Enemy data。 */
  blockCost: number;
  /** 阻挡占用与当前 HP 都相同时使用的固定随机仲裁值，防止逐帧换位。 */
  blockTieBreaker: number;
  blockedByUnitId: number | null;
  /** 撞上不可进入地形后保持停止；位置已包含沿来路 0.1 格的击退。 */
  terrainBlocked: boolean;
  /** 开始被当前友方单位阻挡的顺序号；0 表示未处于阻挡状态。 */
  blockArrivalOrder: number;
  reward: number;
  /** viola 二阶段：0 普通、1 转场（锁血 1）、2 二阶段（回满并强化） */
  phase: 0 | 1 | 2;
  phaseTimer: number;
  /** 受击红字列表：同一敌人可同时显示多个（每次受击一个数字，独立计时上浮淡出） */
  hitNumbers: { id: number; value: number; timer: number }[];
  /** 个体防御力（默认 ENEMY_DEF；viola 二阶段额外 +10） */
  def: number;
};

type KimchiProjectile = {
  id: number;
  sourceKind: UnitKind;
  atk_type: AttackType;
  targetId: number;
  fromX: number;
  fromY: number;
  toX: number;
  toY: number;
  remaining: number;
  duration: number;
  damage: number;
  variant: number;
};

type EnemyProfile = {
  id: EnemyArchetype;
  kind: EnemyKind;
  variant: number;
  name: string;
  role: string;
  icon: string;
  hp: number;
  attack: number;
  def: number;
  speed: number;
  attackInterval: number;
  reward: number;
  attackType: AttackType | null;
  characterArea: CharacterAttackArea;
  blockable: boolean;
  blockCost: number;
  skillName: string | null;
  skillDescription: string | null;
  trait: string;
  portrait: string;
};

type Unit = {
  id: number;
  kind: UnitKind;
  level: UnitLevel;
  x: number;
  y: number;
  hp: number;
  maxHp: number;
  block: number;
  /** 个体防御力（随等级成长，见 Friend Units data/） */
  def: number;
  /** 受到治疗后短暂显示绿色治愈闪光 */
  healTimer: number;
  /** 技能可用次数、攻击充能进度、定时充能与主动效果剩余时间 */
  skillCharges: number;
  skillAttackProgress: number;
  skillChargeTimer: number;
  skillActiveTimer: number;
  /** 技能名浮现剩余时间（开启技能时置 3s，头上显示技能名） */
  skillNameTimer: number;
  /** 持续回复技能：距下一次回复的剩余秒数（RiNG红茶等） */
  skillHealClock: number;
  /** 坚毅 buff 剩余秒数（>0 时防御力 +5，由奶妈技能赋予） */
  defBuffTimer: number;
  /** 最近一次普通攻击的表现类型；只在 shotTimer > 0 时参与样式。 */
  attackVisualMode: "none" | "melee" | "ranged";
  /** 部署朝向（决定使用哪张立绘与范围朝向；null = 无朝向，用正视图立绘） */
  direction: UnitDirection | null;
  cooldown: number;
  shotTimer: number;
  hitTimer: number;
  shotX: number;
  shotY: number;
  splashShotX: number | null;
  splashShotY: number | null;
};

type Battle = {
  phase: Phase;
  elapsedTime: number;
  dp: number;
  money: number;
  lives: number;
  spawned: number;
  defeated: number;
  violaSpawnCue: number;
  violaPhase2Cue: number;
  cowComeSpawnCue: number;
  cowComeDeathCue: number;
  dingdongSpawnCue: number;
  shuodedaoliSpawnCue: number;
  lanlaoSpawnCue: number;
  gateBreachCue: number;
  currentWave: number;
  spawnedInWave: number;
  spawnClock: number;
  waveBreak: number;
  routePreview: number | null;
  units: Unit[];
  enemies: Enemy[];
  molotovs: MolotovProjectile[];
  burningTiles: BurningTile[];
  candies: CandyProjectile[];
  heals: HealProjectile[];
  kimchiProjectiles: KimchiProjectile[];
  skillStrikes: SkillStrike[];
  /** 死亡特效中的单位：立绘保留 0.3s，快速闪两道白光后消失 */
  dying: DyingEntity[];
};

/** 死亡闪烁占位：记录死亡瞬间的位置/朝向/立绘形态，供 0.3s 死亡特效渲染。 */
type DyingEntity = {
  id: number;
  side: "enemy" | "friendly";
  kind: UnitKind | EnemyKind;
  x: number;
  y: number;
  /** 友方部署朝向（敌方为 null，用 facing） */
  direction: UnitDirection | null;
  /** 敌方当前朝向（四视图） */
  facing: UnitDirection;
  variant: number;
  /** viola 死亡时的阶段（决定用哪张立绘） */
  phase: number;
  /** 剩余特效时间 */
  timer: number;
};

const BATTLE_GRID_CELL_PX = 110;
const LIGHTNING_VISUAL_OFFSET_PX = BATTLE_GRID_CELL_PX / 2;
const BATTLE_VIEWPORT_COLS = 12;
const BATTLE_VIEWPORT_ROWS = 7;
const BATTLE_MAP_SHELL_INSET_PX = 26;
const MAP_BOUNDARY_CELL_COUNT = 1;
const MAP_BOUNDARY_SIZE_PX = BATTLE_GRID_CELL_PX * MAP_BOUNDARY_CELL_COUNT;
const MAP_JOYSTICK_TRAVEL_PX = 28;
const MAP_JOYSTICK_PAN_SPEED_PX_PER_SECOND = 720;
const SKILL_PANEL_HORIZONTAL_GAP_PERCENT = 10;
const INITIAL_DP = 35;
const MAX_DP = 99;
const DP_REGEN_PER_SECOND = 1;
const GAME_SPEED_UNIT = 0.5;
const GAME_SPEEDS: readonly GameSpeed[] = [0.5, 1, 1.5];
const nextGameSpeed = (current: GameSpeed) =>
  GAME_SPEEDS[(GAME_SPEEDS.indexOf(current) + 1) % GAME_SPEEDS.length];
const TACTICAL_INSPECTION_PLAYBACK_RATE = 0.1;
const ROUTE_PREVIEW_DURATION = 1.45;
const KIMCHI_PROJECTILE_DURATION = 0.42;
const BLOCK_TRIGGER_DISTANCE = 0.4;
const TERRAIN_KNOCKBACK_DISTANCE = 0.1;
const ENEMY_BLOCK_OFFSET_STEP_PX = 2;
const ENEMY_BLOCK_OFFSET_MAX_PX = 20;
// 怪物受击碰撞体以中心向外 0.25 格计算；阻挡另按敌我中心距离 0.4 格触发。
const ENEMY_HITBOX_RADIUS = 0.25;
const GEOMETRY_EPSILON = 0.000001;
const CANDY_ATTACK = { atk_type: "ranged", damage: 100 } as const;
const CANDY_SPEED = 6;
const CANDY_DISTANCE = 5;
const CANDY_HIT_RADIUS = 0.55;
// 精灵奶妈治疗光球飞行时间（秒）
const HEAL_PROJECTILE_DURATION = 0.45;
// 精灵奶妈施法动作时长（射击动画）
const HEAL_CAST_DURATION = 0.3;
// 奶妈技能【坚毅祝福】：开启期间治疗量翻倍（ATK +100%）；被治疗单位获得坚毅（防御 +5，持续 5 秒）
const ELF_SKILL_HEAL_MULTIPLIER = 2;
const TENACITY_DEF_BONUS = 5;
const TENACITY_BUFF_DURATION = 5;
// 敌方防御力：我方对其造成伤害时按 ATK - DEF 结算（下限 8，避免打不动）；受击红字停留时长
const ENEMY_DEF = 10;
const DAMAGE_NUMBER_DURATION = 1;
// 开启技能时单位头上浮现技能名的持续时长
const SKILL_NAME_LABEL_DURATION = 3;
// 单位死亡特效时长：立绘闪烁两道白光后消失
const UNIT_DEATH_FLASH_DURATION = 0.5;
const applyEnemyDamage = (atk: number, def: number = ENEMY_DEF) =>
  Math.max(8, atk - (Number.isFinite(def) ? def : ENEMY_DEF));
// 我方防御力：敌方对我方造成伤害时同样按 ATK - DEF 结算（下限 8）；数值见 Friend Units data/
const applyFriendlyDamage = (atk: number, def: number = FRIENDLY_DEF) =>
  Math.max(8, atk - def);
// 单位有效防御：坚毅 buff 生效期间防御 +5（奶妈技能【坚毅祝福】）
const unitEffectiveDef = (unit: { def: number; defBuffTimer: number }) =>
  unit.def + (unit.defBuffTimer > 0 ? TENACITY_DEF_BONUS : 0);
const AUDIO_SETTINGS_STORAGE_KEY = "border-protocol-audio-settings";
const DISPLAY_SETTINGS_STORAGE_KEY = "abstract-tower-defence-display-resolution";
const DEFAULT_AUDIO_SETTINGS: AudioSettings = {
  master: 30,
  bgm: 36,
  character: 100,
  system: 100,
  bgmTrack: Object.keys(BGM_TRACKS)[0] ?? "",
};
// BGM 总线统一衰减 10 dB；音量滑块仍保留 0–100 的直观范围。
const BGM_ATTENUATION_DB = 10;
const BGM_VOLUME_SCALE = 10 ** (-BGM_ATTENUATION_DB / 20);
const mixedAudioVolume = (channel: number, master: number, scale = 1) =>
  (channel / 100) * (master / 100) * scale;
const bgmVolumeFromSettings = (settings: Pick<AudioSettings, "bgm" | "master">) =>
  mixedAudioVolume(settings.bgm, settings.master, BGM_VOLUME_SCALE);
function setAudioPlaybackRateSafely(audio: HTMLAudioElement, playbackRate: number) {
  try {
    audio.defaultPlaybackRate = playbackRate;
    audio.playbackRate = playbackRate;
  } catch {
    // 媒体引擎拒绝极端倍率时回到必定受支持的 1×，不能让 React effect 中断界面。
    try {
      audio.defaultPlaybackRate = 1;
      audio.playbackRate = 1;
    } catch {
      // 音频对象已失效时忽略本次同步。
    }
  }
}
// 说的道理语音单独音量系数（角色音效基础上再缩小，因为原素材偏大）
const SHUODEDAOLI_VOLUME_SCALE = 0.6;
// 叮咚鸡语音单独音量倍率：降为角色音量的 80%
const DINGDONG_VOLUME_SCALE = 0.8;
const DEFAULT_DISPLAY_RESOLUTION: DisplayResolution = "1920x1080";
const DISPLAY_RESOLUTIONS: Array<{
  id: DisplayResolution;
  width: number;
  height: number;
  label: string;
}> = [
  { id: "1280x720", width: 1280, height: 720, label: "1280 × 720p" },
  { id: "1920x1080", width: 1920, height: 1080, label: "1920 × 1080p" },
  { id: "2560x1440", width: 2560, height: 1440, label: "2560 × 1440p" },
];

declare global {
  interface Window {
    desktopDisplay?: {
      setResolution: (width: number, height: number) => Promise<{
        width: number;
        height: number;
        scale: number;
      }>;
    };
  }
}

function initialAudioSettings(): AudioSettings {
  if (typeof window === "undefined") return DEFAULT_AUDIO_SETTINGS;
  try {
    const stored = window.localStorage.getItem(AUDIO_SETTINGS_STORAGE_KEY);
    if (!stored) return DEFAULT_AUDIO_SETTINGS;
    const parsed = JSON.parse(stored) as Partial<AudioSettings>;
    return {
      master: typeof parsed.master === "number" ? Math.max(0, Math.min(100, parsed.master)) : DEFAULT_AUDIO_SETTINGS.master,
      bgm: typeof parsed.bgm === "number" ? Math.max(0, Math.min(100, parsed.bgm)) : DEFAULT_AUDIO_SETTINGS.bgm,
      character: typeof parsed.character === "number" ? Math.max(0, Math.min(100, parsed.character)) : DEFAULT_AUDIO_SETTINGS.character,
      system: typeof parsed.system === "number" ? Math.max(0, Math.min(100, parsed.system)) : DEFAULT_AUDIO_SETTINGS.system,
      bgmTrack:
        typeof parsed.bgmTrack === "string" && BGM_TRACKS[parsed.bgmTrack]
          ? parsed.bgmTrack
          : DEFAULT_AUDIO_SETTINGS.bgmTrack,
    };
  } catch {
    return DEFAULT_AUDIO_SETTINGS;
  }
}

function initialDisplayResolution(): DisplayResolution {
  if (typeof window === "undefined") return DEFAULT_DISPLAY_RESOLUTION;
  const stored = window.localStorage.getItem(DISPLAY_SETTINGS_STORAGE_KEY);
  return DISPLAY_RESOLUTIONS.some((preset) => preset.id === stored)
    ? stored as DisplayResolution
    : DEFAULT_DISPLAY_RESOLUTION;
}

function GameViewport({ children }: { children: ReactNode }) {
  const [scale, setScale] = useState(1);

  // 同步计算缩放比例：绘制前即设置正确值，避免首帧 1080p 画布超出视口；
  // 窗口缩放、全屏切换、屏幕方向变化时即时重新适配
  useLayoutEffect(() => {
    const updateScale = () => {
      setScale(Math.max(0.1, Math.min(window.innerWidth / 1920, window.innerHeight / 1080)));
    };
    updateScale();
    window.addEventListener("resize", updateScale);
    window.addEventListener("fullscreenchange", updateScale);
    window.addEventListener("orientationchange", updateScale);
    return () => {
      window.removeEventListener("resize", updateScale);
      window.removeEventListener("fullscreenchange", updateScale);
      window.removeEventListener("orientationchange", updateScale);
    };
  }, []);

  return (
    <div className="game-viewport-shell">
      <div
        className="game-viewport-canvas"
        style={{ "--game-viewport-scale": scale } as CSSProperties}
      >
        {children}
      </div>
    </div>
  );
}

function getBattleAnimationsSafely(root: HTMLElement): Animation[] {
  if (typeof root.getAnimations !== "function") return [];

  try {
    return root.getAnimations({ subtree: true });
  } catch {
    // 不支持 subtree 参数的浏览器宁可跳过统一调速，也不能让战斗界面崩溃。
    return [];
  }
}

function setAnimationPlaybackRateSafely(animation: Animation, playbackRate: number) {
  try {
    if (animation.playbackRate !== playbackRate) animation.playbackRate = playbackRate;
  } catch {
    // 已被移除或仍处于 pending 状态的 CSS 动画可能拒绝调速；跳过该帧即可。
  }
}

function isRealtimeUiAnimation(animation: Animation, battleRoot: HTMLElement) {
  try {
    const effect = animation.effect;
    if (!effect || !("target" in effect)) return false;
    const target = (effect as KeyframeEffect).target;
    return target instanceof Element && (
      target === battleRoot ||
      target.closest('[data-animation-clock="realtime"]') !== null
    );
  } catch {
    return false;
  }
}

/**
 * 战斗容器内所有 CSS Animation 与 CSS Transition 的统一倍速入口。
 * 新挂载的特效由 MutationObserver 捕获，既有元素因 class 变化启动的动画/过渡
 * 则由 animationstart 与 transitionrun 捕获，不需要为任何具体特效编写倍速 CSS。
 * 战斗页面根节点及标记为 realtime 的暂停菜单、交互 HUD 使用真实时间，
 * 不受战斗倍速与战术慢动作影响。
 */
function useBattleAnimationRate(
  rootRef: RefObject<HTMLElement | null>,
  enabled: boolean,
  playbackRate: number,
) {
  useLayoutEffect(() => {
    const root = rootRef.current;
    if (!enabled || !root) return;

    const syncAnimations = () => {
      for (const animation of getBattleAnimationsSafely(root)) {
        if (isRealtimeUiAnimation(animation, root)) continue;
        setAnimationPlaybackRateSafely(animation, playbackRate);
      }
    };

    syncAnimations();
    const observer = new MutationObserver(syncAnimations);
    observer.observe(root, { childList: true, subtree: true });
    root.addEventListener("animationstart", syncAnimations, true);
    root.addEventListener("transitionrun", syncAnimations, true);

    return () => {
      observer.disconnect();
      root.removeEventListener("animationstart", syncAnimations, true);
      root.removeEventListener("transitionrun", syncAnimations, true);
    };
  }, [enabled, playbackRate, rootRef]);
}
const BATTLE_LAYERS = {
  entityBase: 100,
  entityRowStep: 100,
  effectBackOffset: -1,
  effectFrontOffset: 2,
} as const;
const keyOf = (x: number, y: number) => `${x},${y}`;

/**
 * 战场统一采用笛卡尔坐标：左下角格为 (0, 0)，X 向右、Y 向上，每格逻辑长度为 1。
 * DOM 的 top 轴向下，因此所有世界坐标到画面坐标的转换必须经由这些投影函数。
 */
const worldLeftPercent = (x: number, cols: number) => ((x + 0.5) / cols) * 100;
const worldTopPercent = (y: number, rows: number) => ((rows - y - 0.5) / rows) * 100;

/** 俯视图画家顺序：逻辑Y越小（屏幕越靠下）的实体越靠前；同一Y上友方略高于敌方。 */
function battleEntityLayer(worldY: number, rows: number, side: "enemy" | "friendly") {
  return (
    BATTLE_LAYERS.entityBase +
    Math.round((rows - 1 - worldY) * BATTLE_LAYERS.entityRowStep) +
    (side === "friendly" ? 1 : 0)
  );
}

/**
 * 双层特效只包住同一纵深带内的角色：back < 敌人 < 友方 < front。
 * 下一格（画面更靠下）的实体整体增加100层，因此必定盖住上一格向下溢出的前景特效。
 */
function battleEffectLayer(worldY: number, rows: number, position: BattleEffectLayerPosition) {
  const entityBand =
    BATTLE_LAYERS.entityBase +
    Math.round((rows - 1 - worldY) * BATTLE_LAYERS.entityRowStep);
  return entityBand + (
    position === "front"
      ? BATTLE_LAYERS.effectFrontOffset
      : BATTLE_LAYERS.effectBackOffset
  );
}

/** 同一友方单位阻挡的敌人按开始受阻顺序向下错开 2px，最多 20px。 */
function blockedEnemyOffsetMap(enemies: readonly Enemy[]) {
  const blockerGroups = new Map<number, Enemy[]>();
  const offsets = new Map<number, number>();

  for (const enemy of enemies) {
    if (enemy.blockedByUnitId === null) continue;
    const group = blockerGroups.get(enemy.blockedByUnitId);
    if (group) group.push(enemy);
    else blockerGroups.set(enemy.blockedByUnitId, [enemy]);
  }

  for (const group of blockerGroups.values()) {
    group
      .sort((a, b) => a.blockArrivalOrder - b.blockArrivalOrder || a.id - b.id)
      .forEach((enemy, rank) => {
        offsets.set(
          enemy.id,
          Math.min((rank + 1) * ENEMY_BLOCK_OFFSET_STEP_PX, ENEMY_BLOCK_OFFSET_MAX_PX),
        );
      });
  }

  return offsets;
}

/**
 * 决定同一友方单位最终留下哪些敌人：高阻挡占用优先，其次高当前 HP，
 * 两项都相同时使用敌人生成时写入的随机值。随机值在阻挡期间保持不变，
 * 因此不会因每帧重算而反复放走、重新抓回同一个敌人。
 */
function compareEnemyBlockRetentionPriority(a: Enemy, b: Enemy) {
  return (
    b.blockCost - a.blockCost ||
    b.hp - a.hp ||
    b.blockTieBreaker - a.blockTieBreaker ||
    a.id - b.id
  );
}

function selectEnemiesForBlockCapacity(enemies: readonly Enemy[], capacity: number) {
  const retained: Enemy[] = [];
  let occupied = 0;

  for (const enemy of [...enemies].sort(compareEnemyBlockRetentionPriority)) {
    if (enemy.blockCost <= 0 || occupied + enemy.blockCost > capacity) continue;
    retained.push(enemy);
    occupied += enemy.blockCost;
  }

  return { retained, occupied };
}
const roundWorldCoordinate = (value: number) => Math.round(value * 100) / 100;
function planarSegment(dx: number, dy: number) {
  return {
    length: Math.hypot(dx, dy),
    transform: `rotate(${Math.atan2(dy, dx)}rad)`,
  };
}
const BATTLE_ART_STYLE = {
  "--art-environment-high": `url("${highTileArtUrl}")`,
  "--art-environment-low": `url("${lowTileArtUrl}")`,
  "--art-environment-sea": `url("${seaTileArtUrl}")`,
  "--art-enemy-viola": `url("${violaWalkArtUrl}")`,
  "--art-enemy-viola-angry": `url("${violaAngryArtUrl}")`,
  "--art-enemy-viola-laugh-01": `url("${violaLaugh01ArtUrl}")`,
  "--art-enemy-viola-laugh-02": `url("${violaLaugh02ArtUrl}")`,
  "--art-enemy-viola-laugh-03": `url("${violaLaugh03ArtUrl}")`,
  "--art-enemy-dagou-closed": `url("${dagouClosedArtUrl}")`,
  "--art-enemy-dagou-open": `url("${dagouOpenArtUrl}")`,
  "--art-enemy-cowcome": `url("${cowComeArtUrl}")`,
  "--art-enemy-dingdong-chicken": `url("${dingdongChickenArtUrl}")`,
  "--art-enemy-kangaroo-strike": `url("${kangarooStrikeArtUrl}")`,
  "--art-enemy-shuodedaoli": `url("${shuodedaoliArtUrl}")`,
  "--art-enemy-shuodedaoli-stone1": `url("${shuodedaoliStone1ArtUrl}")`,
  "--art-enemy-lanlao-front": `url("${lanlaoFrontArtUrl}")`,
  "--art-enemy-lanlao-back": `url("${lanlaoBackArtUrl}")`,
  "--art-enemy-lanlao-left": `url("${lanlaoLeftArtUrl}")`,
  "--art-enemy-lanlao-right": `url("${lanlaoRightArtUrl}")`,
  "--art-effect-viola-molotov": `url("${violaMolotovArtUrl}")`,
  "--art-effect-fire-01": `url("${fire01ArtUrl}")`,
  "--art-effect-fire-02": `url("${fire02ArtUrl}")`,
  "--art-effect-fire-03": `url("${fire03ArtUrl}")`,
  "--art-effect-healing-ball": `url("${healingBallArtUrl}")`,
  "--art-effect-paocai": `url("${paocaiArtUrl}")`,
  "--art-effect-buduiguo": `url("${buduiguoArtUrl}")`,
  "--art-effect-wallet": `url("${walletArtUrl}")`,
  "--art-effect-lightening": `url("${lighteningEffectArtUrl}")`,
  "--art-effect-sugar-pix": `url("${sugarPixArtUrl}")`,
  "--art-effect-mission-completed": `url("${missionCompletedArtUrl}")`,
  "--art-effect-upgrade-prompt": `url("${upgradePromptArtUrl}")`,
  "--art-friend-anon": `url("${anonSugarLaughArtUrl}")`,
  "--art-ui-coin": `url("${coinArtUrl}")`,
  "--art-ui-wand": `url("${wandArtUrl}")`,
  "--art-ui-red-cross": `url("${redCrossingArtUrl}")`,
  "--soyo-fight-1": `url("${soyoFight1Url}")`,
  "--soyo-fight-2": `url("${soyoFight2Url}")`,
  "--soyo-fight-3": `url("${soyoFight3Url}")`,
  "--soyo-fight-4": `url("${soyoFight4Url}")`,
} as CSSProperties;

function battleArtStyleFor(rows: number): CSSProperties {
  const worldLayerCeiling = BATTLE_LAYERS.entityBase + rows * BATTLE_LAYERS.entityRowStep + 100;
  return {
    ...BATTLE_ART_STYLE,
    "--layer-deployment-preview": worldLayerCeiling + 50,
    "--layer-interface": worldLayerCeiling + 100,
  } as CSSProperties;
}

function battleStageStyleFor(level: Pick<Level, "cols" | "rows">): CSSProperties {
  const viewportCols = Math.min(level.cols, BATTLE_VIEWPORT_COLS);
  const viewportRows = Math.min(level.rows, BATTLE_VIEWPORT_ROWS);
  const boundaryCols = level.cols + MAP_BOUNDARY_CELL_COUNT * 2;
  const boundaryRows = level.rows + MAP_BOUNDARY_CELL_COUNT * 2;
  return {
    "--battle-grid-cols": level.cols,
    "--battle-grid-rows": level.rows,
    "--battle-boundary-cols": boundaryCols,
    "--battle-boundary-rows": boundaryRows,
    "--battle-boundary-width": `${boundaryCols * BATTLE_GRID_CELL_PX}px`,
    "--battle-boundary-height": `${boundaryRows * BATTLE_GRID_CELL_PX}px`,
    "--battle-grid-width": `${level.cols * BATTLE_GRID_CELL_PX}px`,
    "--battle-grid-height": `${level.rows * BATTLE_GRID_CELL_PX}px`,
    "--battle-map-shell-width": `${level.cols * BATTLE_GRID_CELL_PX + BATTLE_MAP_SHELL_INSET_PX}px`,
    "--battle-map-shell-height": `${level.rows * BATTLE_GRID_CELL_PX + BATTLE_MAP_SHELL_INSET_PX}px`,
    "--battle-map-pan-width": `${boundaryCols * BATTLE_GRID_CELL_PX + BATTLE_MAP_SHELL_INSET_PX}px`,
    "--battle-map-pan-height": `${boundaryRows * BATTLE_GRID_CELL_PX + BATTLE_MAP_SHELL_INSET_PX}px`,
    "--battle-map-world-offset": `${MAP_BOUNDARY_SIZE_PX}px`,
    "--battle-map-shell-half-inset": `${BATTLE_MAP_SHELL_INSET_PX / 2}px`,
    "--battle-map-viewport-width": `${viewportCols * BATTLE_GRID_CELL_PX + BATTLE_MAP_SHELL_INSET_PX}px`,
    "--battle-map-viewport-height": `${viewportRows * BATTLE_GRID_CELL_PX + BATTLE_MAP_SHELL_INSET_PX}px`,
    "--enemy-flight-lift": `${BATTLE_GRID_CELL_PX * 0.6}px`,
    "--enemy-flight-shadow-diameter": `${BATTLE_GRID_CELL_PX * 0.8}px`,
  } as CSSProperties;
}

type BattleAudioCueState = {
  lastCue: number;
  pausedByBattle: boolean;
};

function stopAndRewindAudio(audio: HTMLAudioElement) {
  audio.pause();
  audio.currentTime = 0;
}

function useBattleEventAudio(
  audioRef: { current: HTMLAudioElement | null },
  cue: number,
  phase: Phase,
  battleActive: boolean,
  cueStateRef: { current: BattleAudioCueState },
  playFailureMessage: string,
  resumeFailureMessage: string,
  onFailure: (message: string) => void,
) {
  useEffect(() => {
    if (cue < cueStateRef.current.lastCue) {
      cueStateRef.current.lastCue = cue;
      cueStateRef.current.pausedByBattle = false;
    }
    if (!battleActive || phase === "paused" || cue <= cueStateRef.current.lastCue) return;
    const audio = audioRef.current;
    if (!audio) return;

    cueStateRef.current.lastCue = cue;
    cueStateRef.current.pausedByBattle = false;
    audio.pause();
    audio.currentTime = 0;
    void audio.play().catch(() => onFailure(playFailureMessage));
  }, [audioRef, battleActive, cue, cueStateRef, onFailure, phase, playFailureMessage]);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    if (!battleActive) {
      cueStateRef.current.pausedByBattle = false;
      audio.pause();
      return;
    }

    if (phase === "paused") {
      cueStateRef.current.pausedByBattle = !audio.paused && !audio.ended;
      audio.pause();
      return;
    }

    if (cueStateRef.current.pausedByBattle) {
      cueStateRef.current.pausedByBattle = false;
      void audio.play().catch(() => onFailure(resumeFailureMessage));
    }
  }, [audioRef, battleActive, cueStateRef, onFailure, phase, resumeFailureMessage]);
}

// 敌人中文名拼音排序键：首字母即拼音首字母，同首字母按完整拼音排（Viola 直接用英文）
const ENEMY_PINYIN_KEY: Record<EnemyKind, string> = {
  cowcome: "niu lai",
  dingdong: "ding dong ji",
  shuodedaoli: "shuo de dao li",
  shuodedaoli_stone: "shuo de dao li shi",
  viola: "viola",
  dagou: "da gou",
  lanlao: "lan lao",
};

function enemyProfileFromBlueprint(enemy: (typeof ENEMY_BLUEPRINTS)[number]): EnemyProfile {
  const stats = ENEMY_STATS[enemy.kind];
  return {
    id: enemy.id,
    kind: enemy.kind,
    variant: stats.variant,
    name: enemy.name,
    role: enemy.role,
    icon: enemy.icon,
    hp: Math.round(stats.baseHp),
    attack: Math.round(stats.attack),
    def: stats.def,
    speed: stats.baseSpeed,
    attackInterval: stats.attackInterval,
    reward: stats.reward,
    attackType: stats.atk_type,
    characterArea: stats.character_area,
    blockable: stats.blockable,
    blockCost: stats.blockCost,
    skillName: enemy.skillName,
    skillDescription: enemy.skillDescription,
    trait: enemy.trait,
    portrait: stats.portrait,
  };
}

function enemyRosterForLevel(level: Level): EnemyProfile[] {
  const configuredKinds = new Set(
    level.waves.flatMap((wave) => wave.spawns.map((spawn) => spawn.enemy)),
  );
  return ENEMY_BLUEPRINTS.filter((enemy) => configuredKinds.has(enemy.kind))
    .map(enemyProfileFromBlueprint)
    .sort((a, b) => ENEMY_PINYIN_KEY[a.kind].localeCompare(ENEMY_PINYIN_KEY[b.kind]));
}

// 资料库：全部敌人档案（与关卡无关，按拼音首字母排序）
const ALL_ENEMY_PROFILES: EnemyProfile[] = ENEMY_BLUEPRINTS.map(enemyProfileFromBlueprint).sort(
  (a, b) => ENEMY_PINYIN_KEY[a.kind].localeCompare(ENEMY_PINYIN_KEY[b.kind]),
);

function enemyProfileFor(level: Level, kind: EnemyKind, difficulty: Difficulty = "normal") {
  const profile = enemyRosterForLevel(level).find((enemy) => enemy.kind === kind);
  if (!profile) throw new Error(`Enemy ${kind} is not configured for ${level.code}`);
  const { hp, attack } = DIFFICULTY_MULTIPLIER[difficulty];
  return {
    ...profile,
    hp: Math.round(profile.hp * hp),
    attack: Math.round(profile.attack * attack),
  };
}

const TOWER_SPLASH_RADIUS = 1;
const TOWER_SPLASH_DAMAGE_MULTIPLIER = 0.5;
const TOWER_SPLASH_DESCRIPTION =
  "主目标承受 100% ATK，并电击其 1 格内最近的第二名敌人，造成 50% ATK。";
const TOWER_STORM_DESCRIPTION =
  "Lv.3 攻击升级为大雷暴：释放多束粗壮闪电轰击目标，电击更为狂暴。";

function unitStats(kind: UnitKind, level: UnitLevel = 1) {
  return UNIT_LEVEL_STATS[kind][level - 1];
}

function enemyAttackSpeedLabel(attackInterval: number) {
  return attackInterval > 0 ? `${(1 / attackInterval).toFixed(2)}/s` : "不攻击";
}

function enemyAttackIntervalLabel(attackInterval: number) {
  return attackInterval > 0 ? `${attackInterval.toFixed(2)}s` : "—";
}

function enemyBlockCostLabel(profile: Pick<EnemyProfile, "blockable" | "blockCost">) {
  return profile.blockable ? profile.blockCost : "不可阻挡";
}

function enemyCharacterAreaLabel(characterArea: CharacterAttackArea) {
  return characterArea === "air" ? "空中" : "地面";
}

function attackTypeLabel(attackType: AttackType | null) {
  return attackType === "ranged" ? "远程" : attackType === "melee" ? "近战" : "不攻击";
}

function enemyProjectileTargetY(enemy: Enemy, worldY: number) {
  return worldY + (ENEMY_STATS[enemy.kind].character_area === "air" ? 0.6 : 0.16);
}

// 按朝向取立绘：有对应方向视图则用该视图，否则回退主立绘（无朝向/正视图）
function tachieFor(kind: UnitKind, direction: UnitDirection | null): string {
  const data = UNIT_DATA[kind];
  const view =
    direction === "left"
      ? data.tachie_left
      : direction === "right"
        ? data.tachie_right
        : direction === "back"
          ? data.tachie_back
          : null;
  return view ?? data.main_tachie;
}

const SOYO_DIRECTION_FRAME: Record<UnitDirection, number> = {
  front: 0,
  back: 1,
  left: 2,
  right: 3,
};

function directionalTachieStyle(kind: UnitKind, direction: UnitDirection | null): CSSProperties {
  if (kind === "soyo") {
    const frame = SOYO_DIRECTION_FRAME[direction ?? "front"];
    return {
      backgroundImage: `url("${SOYO_DIRECTION_SPRITE}")`,
      backgroundPosition: `${(frame / 3) * 100}% center`,
      backgroundSize: "400% 100%",
    };
  }
  return { backgroundImage: `url("${tachieFor(kind, direction)}")` };
}

// 按朝向变换技能/治疗范围形状。偏移一律为 [x, y]，基础形状朝左。
function transformRange(
  offset: readonly [number, number],
  direction: UnitDirection | null,
): readonly [number, number] {
  const [x, y] = offset;
  switch (direction) {
    case "right":
      return [-x, y];
    case "front":
      return [-y, x];
    case "back":
      return [-y, -x];
    default:
      return [x, y];
  }
}

function healRangeFor(direction: UnitDirection | null): ReadonlyArray<readonly [number, number]> {
  return ELF_HEAL_RANGE.map((offset) => transformRange(offset, direction));
}

type DirectionalGridAttackKind = Extract<UnitKind, "soyo" | "korea_army">;

function isDirectionalGridAttackKind(kind: UnitKind): kind is DirectionalGridAttackKind {
  return kind === "soyo" || kind === "korea_army";
}

function directionalGridAttackRangeFor(
  kind: DirectionalGridAttackKind,
  direction: UnitDirection | null,
): ReadonlyArray<readonly [number, number]> {
  const baseRange = kind === "soyo" ? SOYO_ATTACK_RANGE : KOREA_ARMY_ATTACK_RANGE;
  return baseRange.map((offset) => transformRange(offset, direction ?? "front"));
}

function isEnemyBodyInGridRange(
  position: { x: number; y: number },
  originX: number,
  originY: number,
  range: ReadonlyArray<readonly [number, number]>,
) {
  return range.some(([xOffset, yOffset]) => {
    const cellCenterX = originX + xOffset;
    const cellCenterY = originY + yOffset;
    const dx = Math.max(Math.abs(position.x - cellCenterX) - 0.5, 0);
    const dy = Math.max(Math.abs(position.y - cellCenterY) - 0.5, 0);
    return Math.hypot(dx, dy) <= ENEMY_HITBOX_RADIUS + GEOMETRY_EPSILON;
  });
}

function isEnemyBodyInCircularRange(
  position: { x: number; y: number },
  centerX: number,
  centerY: number,
  rangeRadius: number,
) {
  return (
    Math.hypot(position.x - centerX, position.y - centerY) <=
    rangeRadius + ENEMY_HITBOX_RADIUS + GEOMETRY_EPSILON
  );
}

function freshBattle(level: Level): Battle {
  return {
    phase: "ready",
    elapsedTime: 0,
    dp: INITIAL_DP,
    money: 0,
    lives: level.lives,
    spawned: 0,
    defeated: 0,
    violaSpawnCue: 0,
    violaPhase2Cue: 0,
    cowComeSpawnCue: 0,
    cowComeDeathCue: 0,
    dingdongSpawnCue: 0,
    shuodedaoliSpawnCue: 0,
    lanlaoSpawnCue: 0,
    gateBreachCue: 0,
    currentWave: 0,
    spawnedInWave: 0,
    spawnClock: 0,
    waveBreak: 0,
    routePreview: null,
    units: [],
    enemies: [],
    molotovs: [],
    burningTiles: [],
    candies: [],
    heals: [],
    kimchiProjectiles: [],
    skillStrikes: [],
    dying: [],
  };
}

function formatBattleTime(elapsedTime: number) {
  const wholeSeconds = Math.max(0, Math.floor(elapsedTime));
  const minutes = Math.floor(wholeSeconds / 60);
  const seconds = wholeSeconds % 60;
  return `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;
}

function pointAt(path: Level["waves"][number]["path"], progress: number) {
  const max = path.length - 1;
  const safe = Math.max(0, Math.min(progress, max));
  const index = Math.floor(safe);
  const next = Math.min(index + 1, max);
  const mix = safe - index;
  const [x1, y1] = path[index];
  const [x2, y2] = path[next];
  return { x: x1 + (x2 - x1) * mix, y: y1 + (y2 - y1) * mix };
}

/**
 * 返回本帧路线段首次触碰不可进入地形时的路线进度。地形占满 1 格，怪物碰撞体半径为
 * 0.25 格，因此怪物中心在到达障碍中心前 0.75 格时即发生碰撞。海面和高台都只
 * 阻挡地面敌人，空中敌人可以飞越二者。
 */
function terrainCollisionProgress(
  path: Level["waves"][number]["path"],
  fromProgress: number,
  toProgress: number,
  highTiles: ReadonlySet<string>,
  seaTiles: ReadonlySet<string>,
  isGroundEnemy: boolean,
) {
  const approachDistance = 0.5 + ENEMY_HITBOX_RADIUS;
  for (let pathIndex = 1; pathIndex < path.length; pathIndex += 1) {
    const [x, y] = path[pathIndex];
    const tileKey = keyOf(x, y);
    if (!isGroundEnemy || (!seaTiles.has(tileKey) && !highTiles.has(tileKey))) continue;
    const collisionProgress = pathIndex - approachDistance;
    if (
      fromProgress <= collisionProgress + GEOMETRY_EPSILON &&
      toProgress >= collisionProgress - GEOMETRY_EPSILON
    ) {
      return collisionProgress;
    }
  }
  return null;
}

function enemyPath(level: Level, enemy: Enemy) {
  const wave = level.waves[enemy.waveIndex] ?? level.waves[0];
  return wave.routes.find((route) => route.id === enemy.routeId)?.path ?? wave.routes[0].path;
}

/** 四视图方向由当前路径线段推导；逻辑 Y 向上对应背面，Y 向下对应正面。 */
function enemyFacing(level: Level, enemy: Enemy): UnitDirection {
  const path = enemyPath(level, enemy);
  const startIndex = Math.min(Math.floor(enemy.progress), path.length - 2);
  const from = path[Math.max(0, startIndex)];
  const to = path[Math.max(1, startIndex + 1)];
  const dx = to[0] - from[0];
  const dy = to[1] - from[1];
  if (Math.abs(dx) >= Math.abs(dy)) return dx >= 0 ? "right" : "left";
  return dy >= 0 ? "back" : "front";
}

function isEnemyTargetable(enemy: Enemy) {
  return enemy.hp > 0 && !(enemy.kind === "viola" && enemy.phase === 1);
}

/** 死亡特效：按敌方种类渲染对应立绘节点（viola 按死亡阶段选图）。 */
function enemyDyingSprite(kind: EnemyKind, phase: number): ReactNode {
  if (kind === "cowcome") return <i className="cowcome-sprite" />;
  if (kind === "dingdong") return <i className="dingdong-chicken-sprite" />;
  if (kind === "viola") {
    if (phase === 1) {
      return (
        <>
          <i className="viola-angry-sprite" />
          <i className="viola-shadow-aura" />
        </>
      );
    }
    if (phase === 2) return <i className="viola-laugh-sprite" />;
    return <i className="viola-walker" />;
  }
  if (kind === "dagou") return <i className="dagou-sprite" />;
  if (kind === "shuodedaoli") return <i className="shuodedaoli-sprite" />;
  if (kind === "shuodedaoli_stone") return <i className="shuodedaoli-stone-sprite" />;
  if (kind === "lanlao") {
    return (
      <>
        <i className="lanlao-shadow" />
        <i className="lanlao-sprite" />
      </>
    );
  }
  return (
    <>
      <i className="enemy-antenna" />
      <i className="enemy-body"><b /></i>
    </>
  );
}

/** 死亡特效：按友方种类渲染对应立绘节点（含朝向视图）。 */
function friendlyDyingSprite(kind: UnitKind, direction: UnitDirection | null): ReactNode {
  if (kind === "tower") {
    return (
      <>
        <i className="magnetic-storm-coil" style={directionalTachieStyle(kind, direction)} />
        <i className="coil-charge" />
      </>
    );
  }
  if (kind === "elf") {
    return <i className="elf-sprite" style={directionalTachieStyle(kind, direction)} />;
  }
  return (
    <i
      className={`friendly-melee-sprite ${kind === "soyo" ? "soyo-sprite" : "korea-army-sprite"}`}
      style={directionalTachieStyle(kind, direction)}
    />
  );
}

function canDeployDuring(phase: Phase) {
  return phase === "playing" || phase === "paused";
}

function isUnitTerrainValid(kind: UnitKind, isHigh: boolean) {
  const terrain = isHigh ? "high" : "low";
  return UNIT_DATA[kind].character_dep_area.some((area) => area === terrain);
}

function deploymentTerrainPrompt(kind: UnitKind) {
  const areas = UNIT_DATA[kind].character_dep_area;
  const supportsHigh = areas.some((area) => area === "high");
  const supportsLow = areas.some((area) => area === "low");
  return supportsHigh && supportsLow ? "高台或低地" : supportsHigh ? "高台" : "低地";
}

function canAttackTypeTargetArea(
  attackType: AttackType,
  configuredAreas: readonly CharacterAttackArea[],
  targetArea: CharacterAttackArea,
) {
  return (
    configuredAreas.some((area) => area === targetArea) ||
    (attackType === "ranged" && targetArea === "air")
  );
}

function canCharacterTargetArea(
  kind: UnitKind,
  targetArea: CharacterAttackArea,
  attackType: AttackType = UNIT_DATA[kind].atk_type,
) {
  return canAttackTypeTargetArea(
    attackType,
    UNIT_DATA[kind].character_atk_area,
    targetArea,
  );
}

function canCharacterTargetEnemy(
  kind: UnitKind,
  enemy: Enemy,
  attackType: AttackType = UNIT_DATA[kind].atk_type,
) {
  return canCharacterTargetArea(
    kind,
    ENEMY_STATS[enemy.kind].character_area,
    attackType,
  );
}

/**
 * 直接配置的 character_atk_area 保留其数组优先级；ranged 自动解锁但未显式配置的
 * 空中目标排在显式目标之后，因此一空输能对空，但不会改变原有地面优先逻辑。
 */
function characterTargetAreaPriority(
  kind: UnitKind,
  enemy: Enemy,
  attackType: AttackType = UNIT_DATA[kind].atk_type,
) {
  const targetArea = ENEMY_STATS[enemy.kind].character_area;
  const priority = UNIT_DATA[kind].character_atk_area.findIndex((area) => area === targetArea);
  if (priority >= 0) return priority;
  return attackType === "ranged" && targetArea === "air"
    ? UNIT_DATA[kind].character_atk_area.length
    : Number.POSITIVE_INFINITY;
}

function isValidPlacement(
  level: Level,
  battle: Battle,
  kind: UnitKind,
  x: number,
  y: number,
  maxDeployments: number,
) {
  if (!canDeployDuring(battle.phase)) return false;
  if (battle.dp < UNIT_DATA[kind].cost) return false;
  if (battle.units.length >= maxDeployments) return false;
  if (x < 0 || x >= level.cols || y < 0 || y >= level.rows) return false;
  if (battle.units.some((unit) => unit.x === x && unit.y === y)) return false;
  // 死亡动画中的单位仍暂时占用格子：动画期间不可部署重叠（单位已判定死亡，不参与战斗）
  if (battle.dying.some((d) => d.x === x && d.y === y)) return false;

  if (level.sea.has(keyOf(x, y))) return false;
  const isHigh = level.high.has(keyOf(x, y));
  const isGate = level.waves.some((wave) => wave.routes.some((route) => {
    const start = route.path[0];
    const end = route.path[route.path.length - 1];
    return (x === start[0] && y === start[1]) || (x === end[0] && y === end[1]);
  }));

  return !isGate && isUnitTerrainValid(kind, isHigh);
}

function MiniMap({ level }: { level: Level }) {
  const pathSet = useMemo(
    () => new Set(level.waves.flatMap((wave) =>
      wave.routes.flatMap((route) => route.path.map(([x, y]) => keyOf(x, y))),
    )),
    [level],
  );

  return (
    <div
      className="mini-map"
      style={{
        "--mini-map-cols": level.cols,
        "--mini-map-rows": level.rows,
      } as CSSProperties}
      aria-hidden="true"
    >
      {Array.from({ length: level.cols * level.rows }, (_, index) => {
        const x = index % level.cols;
          const y = level.rows - 1 - Math.floor(index / level.cols);
          const key = keyOf(x, y);
          const isSea = level.sea.has(key);
          const isStart = level.red.has(key);
          const isEnd = level.blue.has(key);
          return (
            <span
              key={key}
              className={`${isSea ? "mini-sea" : level.high.has(key) ? "mini-high" : "mini-low"} ${
                pathSet.has(key) ? "mini-path" : ""
            } ${isStart ? "mini-start" : ""} ${isEnd ? "mini-end" : ""}`}
          />
        );
      })}
    </div>
  );
}

/** 行动中心板块：后续可继续追加（id 唯一即可） */
const HUB_SECTIONS: ReadonlyArray<{
  id: "battle" | "shop" | "characters";
  name: string;
  en: string;
  desc: string;
}> = [
  { id: "battle", name: "战斗", en: "BATTLE", desc: "选择行动区域，投入战斗" },
  { id: "shop", name: "商店", en: "SHOP", desc: "开发中" },
  { id: "characters", name: "角色", en: "CHARACTERS", desc: "开发中" },
];

/** 行动中心：新游戏入口。战斗直达选地图；商店/角色为占位大框（各含 3 个空按钮）。 */
function HubScreen({
  onEnterBattle,
  onBack,
}: {
  onEnterBattle: () => void;
  onBack: () => void;
}) {
  const [view, setView] = useState<"shop" | "characters" | null>(null);

  if (view) {
    const section = HUB_SECTIONS.find((s) => s.id === view)!;
    const placeholderSlots = [0, 1, 2].map((index) => (
      <button key={index} className="hub-empty-slot" disabled>
        <span className="hub-empty-slot-index">0{index + 1}</span>
        <span className="hub-empty-slot-copy">
          <strong>待定功能</strong>
          <small>COMMING SOON</small>
        </span>
      </button>
    ));
    return (
      <main className="hub-screen screen-enter">
        <header className="hub-header">
          <button className="back-button" onClick={() => setView(null)} aria-label="返回行动中心">
            ←
          </button>
          <div>
            <p>OPERATION HUB</p>
            <h1>{section.name}</h1>
          </div>
          <span className="chapter-label">{section.en}</span>
        </header>
        <div className="hub-placeholder hub-placeholder-wide">
          <p className="hub-placeholder-hint">{section.desc} · 板块框架预留</p>
          {view === "shop" ? (
            <div className="shop-layout">
              <div className="hub-placeholder-frame shop-frame">
                <div className="shop-grid">
                  <button className="shop-item" type="button" aria-label="商品：猿石">
                    <i className="shop-item-art" style={{ backgroundImage: `url("${monkeyStoneUrl}")` }} aria-hidden="true" />
                    <span className="shop-item-name">猿石</span>
                    <span className="shop-item-cost">
                      <i
                        className="shop-item-coin"
                        style={{ backgroundImage: `url("${coinArtUrl}")` }}
                        aria-hidden="true"
                      />100 金币
                    </span>
                  </button>
                </div>
              </div>
              <div className="shop-hime-wrap" aria-hidden="true">
                <div className="shop-bubble">要买点什么嘛？</div>
                <div
                  className="shop-hime"
                  style={{
                    "--shop-hime-1": `url("${shopHime1Url}")`,
                    "--shop-hime-2": `url("${shopHime2Url}")`,
                    "--shop-hime-3": `url("${shopHime3Url}")`,
                    "--shop-hime-4": `url("${shopHime4Url}")`,
                    "--shop-hime-5": `url("${shopHime5Url}")`,
                  } as CSSProperties}
                />
              </div>
            </div>
          ) : (
            <div className="hub-placeholder-frame">{placeholderSlots}</div>
          )}
        </div>
      </main>
    );
  }

  return (
    <main className="hub-screen screen-enter">
      <header className="hub-header">
        <button className="back-button" onClick={onBack} aria-label="返回主菜单">
          ←
        </button>
        <div>
          <p>OPERATION HUB</p>
          <h1>行动中心</h1>
        </div>
        <span className="chapter-label">CHAPTER 01 · 灰港</span>
      </header>
      <section className="hub-section-list" aria-label="行动板块">
        {HUB_SECTIONS.map((section, index) => (
          <button
            key={section.id}
            className="new-game-button"
            onClick={() => (section.id === "battle" ? onEnterBattle() : setView(section.id))}
          >
            <span className="button-index">{String(index + 1).padStart(2, "0")}</span>
            <span className="button-copy">
              <strong>{section.name}</strong>
              <small>{section.en}</small>
            </span>
            <span className="button-arrow" aria-hidden="true">→</span>
          </button>
        ))}
      </section>
    </main>
  );
}

function MainMenu({
  onNewGame,
  onSettings,
  onArchive,
}: {
  onNewGame: () => void;
  onSettings: () => void;
  onArchive: () => void;
}) {
  return (
    <main className="menu-screen screen-enter">
      <div className="menu-noise" />
      <header className="menu-brand">
        <span className="brand-mark" aria-hidden="true">
          <i />
          <i />
          <i />
        </span>
        <div>
          <p>ABSTRACT TOWER DEFENCE</p>
          <h1>赤石塔防</h1>
          <span>TACTICAL DEFENSE SYSTEM // 01</span>
        </div>
      </header>

      <section className="menu-action-zone">
        <p className="menu-kicker"><span>●</span> 灰港防区已接入</p>
        <button className="new-game-button" onClick={onNewGame}>
          <span className="button-index">01</span>
          <span className="button-copy">
            <strong>新游戏</strong>
            <small>NEW OPERATION</small>
          </span>
          <span className="button-arrow" aria-hidden="true">→</span>
        </button>
        <button className="new-game-button" onClick={onArchive}>
          <span className="button-index">02</span>
          <span className="button-copy">
            <strong>资料库</strong>
            <small>ARCHIVE</small>
          </span>
          <span className="button-arrow" aria-hidden="true">→</span>
        </button>
        <button className="new-game-button" onClick={onSettings}>
          <span className="button-index">03</span>
          <span className="button-copy">
            <strong>设置</strong>
            <small>SETTINGS</small>
          </span>
          <span className="button-arrow" aria-hidden="true">→</span>
        </button>
        <div className="menu-version">
          <span>DEMO BUILD</span>
          <strong>0.1.0</strong>
        </div>
      </section>

      <aside className="menu-aside" aria-label="系统状态">
        <p>连接状态</p>
        <strong>ONLINE</strong>
        <div className="signal-bars"><i /><i /><i /><i /></div>
        <span>等待战术指令</span>
      </aside>
    </main>
  );
}

type ArchiveFaction = "friendly" | "enemy";

function ArchiveScreen({ onBack }: { onBack: () => void }) {
  const [faction, setFaction] = useState<ArchiveFaction | null>(null);
  const [selectedId, setSelectedId] = useState("");

  const openFaction = (next: ArchiveFaction) => {
    setFaction(next);
    setSelectedId(next === "friendly" ? "tower" : (ALL_ENEMY_PROFILES[0]?.id ?? ""));
  };

  const close = useCallback(() => {
    if (faction !== null) {
      setFaction(null);
    } else {
      onBack();
    }
  }, [faction, onBack]);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") close();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [close]);

  const friendlyEntries = (Object.keys(UNIT_DATA) as UnitKind[]).map((kind) => ({
    kind,
    data: UNIT_DATA[kind],
    stats: UNIT_LEVEL_STATS[kind],
  }));
  const selectedFriendly = friendlyEntries.find((entry) => entry.kind === selectedId);
  const selectedEnemy = ALL_ENEMY_PROFILES.find((enemy) => enemy.id === selectedId);

  if (faction === null) {
    return (
      <main className="archive-screen screen-enter">
        <header className="archive-header">
          <button className="back-button" onClick={onBack} aria-label="返回主菜单">
            ←
          </button>
          <div>
            <p>STRATEGIC ARCHIVE</p>
            <h1>资料库</h1>
          </div>
          <span className="chapter-label">CHAPTER 01 · 灰港</span>
        </header>

        <section className="archive-faction-list" aria-label="资料分类">
          <button className="new-game-button" onClick={() => openFaction("friendly")}>
            <span className="button-index">01</span>
            <span className="button-copy">
              <strong>我方单位</strong>
              <small>FRIENDLY UNITS</small>
            </span>
            <span className="button-arrow" aria-hidden="true">→</span>
          </button>
          <button className="new-game-button" onClick={() => openFaction("enemy")}>
            <span className="button-index">02</span>
            <span className="button-copy">
              <strong>敌方单位</strong>
              <small>ENEMY UNITS</small>
            </span>
            <span className="button-arrow" aria-hidden="true">→</span>
          </button>
        </section>
      </main>
    );
  }

  return (
    <main className="archive-screen screen-enter">
      <header className="archive-header">
        <button className="back-button" onClick={close} aria-label="返回资料库">
          ←
        </button>
        <div>
          <p>STRATEGIC ARCHIVE</p>
          <h1>{faction === "friendly" ? "我方单位" : "敌方单位"}</h1>
        </div>
        <span className="chapter-label">{faction === "friendly" ? "FRIENDLY UNITS" : "ENEMY UNITS"}</span>
      </header>

      <div className="archive-layout">
        <section className="archive-grid" aria-label="单位列表">
          {faction === "friendly"
            ? friendlyEntries.map((entry) => (
                <button
                  key={entry.kind}
                  className={`archive-cell ${selectedId === entry.kind ? "archive-cell-active" : ""}`}
                  onClick={() => setSelectedId(entry.kind)}
                  aria-pressed={selectedId === entry.kind}
                  aria-label={entry.data.name}
                >
                  <i style={{ backgroundImage: `url("${entry.data.main_tachie}")` }} aria-hidden="true" />
                </button>
              ))
            : ALL_ENEMY_PROFILES.map((enemy) => (
                <button
                  key={enemy.id}
                  className={`archive-cell archive-cell-${enemy.kind} ${selectedId === enemy.id ? "archive-cell-active" : ""}`}
                  onClick={() => setSelectedId(enemy.id)}
                  aria-pressed={selectedId === enemy.id}
                  aria-label={enemy.name}
                >
                  <i style={{ backgroundImage: `url("${enemy.portrait}")` }} aria-hidden="true" />
                </button>
              ))}
        </section>

        <aside className="archive-detail" aria-live="polite">
          {faction === "friendly" && selectedFriendly ? (
            <>
              <figure className="archive-portrait">
                <i style={{ backgroundImage: `url("${selectedFriendly.data.main_tachie}")` }} aria-hidden="true" />
              </figure>
              <h3>{selectedFriendly.data.name}</h3>
              <span className="archive-role">{selectedFriendly.data.role}</span>
              <div className="archive-stats">
                <span><i>攻击类型</i><b>{attackTypeLabel(selectedFriendly.data.atk_type)}</b></span>
                {selectedFriendly.stats.map((stats, index) => (
                  <span key={index}>
                    <i>Lv.{index + 1}</i>
                    <b>HP {stats.maxHp} / ATK {stats.damage} / 阻挡 {stats.block}</b>
                  </span>
                ))}
              </div>
              {selectedFriendly.data.skill && (
                <section className="unit-skill-note">
                  <span>UNIT SKILL</span>
                  <strong>【{selectedFriendly.data.skill.name}】</strong>
                  <p>{selectedFriendly.data.skill.description}</p>
                </section>
              )}
              <p className="archive-trait">{selectedFriendly.data.trait}</p>
            </>
          ) : selectedEnemy ? (
            <>
              <figure className={`archive-portrait archive-portrait-${selectedEnemy.kind}`}>
                <i style={{ backgroundImage: `url("${selectedEnemy.portrait}")` }} aria-hidden="true" />
              </figure>
              <h3>{selectedEnemy.name}</h3>
              <span className="archive-role">{selectedEnemy.role}</span>
              <div className="archive-stats">
                <span><i>HP</i><b>{selectedEnemy.hp}</b></span>
                <span><i>ATK</i><b>{selectedEnemy.attack}</b></span>
                <span><i>DEF</i><b>{selectedEnemy.def}</b></span>
                <span><i>移速</i><b>{selectedEnemy.speed.toFixed(2)}</b></span>
                <span><i>攻速</i><b>{enemyAttackSpeedLabel(selectedEnemy.attackInterval)}</b></span>
                <span><i>攻击类型</i><b>{attackTypeLabel(selectedEnemy.attackType)}</b></span>
                <span><i>目标类型</i><b>{enemyCharacterAreaLabel(selectedEnemy.characterArea)}</b></span>
                <span><i>赏金</i><b>{selectedEnemy.reward}</b></span>
                <span><i>阻挡占用</i><b>{enemyBlockCostLabel(selectedEnemy)}</b></span>
              </div>
              {selectedEnemy.skillName && selectedEnemy.skillDescription && (
                <section className="archive-skill">
                  <span>ENEMY SKILL</span>
                  <strong>【{selectedEnemy.skillName}】</strong>
                  <p className="blueprint-text">{selectedEnemy.skillDescription}</p>
                </section>
              )}
              <p className="archive-trait blueprint-text">{selectedEnemy.trait}</p>
            </>
          ) : null}
        </aside>
      </div>
    </main>
  );
}

function SettingsMenu({
  onAudioSettings,
  onDisplaySettings,
  onBack,
}: {
  onAudioSettings: () => void;
  onDisplaySettings: () => void;
  onBack: () => void;
}) {
  return (
    <main className="settings-screen screen-enter">
      <header className="settings-header">
        <button className="back-button" onClick={onBack} aria-label="返回首页">←</button>
        <div>
          <p>SYSTEM CONFIGURATION</p>
          <h1>设置</h1>
        </div>
        <span>LOCAL PROFILE</span>
      </header>

      <section className="settings-list" aria-label="设置选项">
        <button className="settings-option" onClick={onAudioSettings}>
          <span className="settings-option-index">01</span>
          <span>
            <strong>音频设置</strong>
            <small>AUDIO SETTINGS</small>
          </span>
          <b aria-hidden="true">→</b>
        </button>
        <button className="settings-option" onClick={onDisplaySettings}>
          <span className="settings-option-index">02</span>
          <span>
            <strong>画面设置</strong>
            <small>DISPLAY SETTINGS</small>
          </span>
          <b aria-hidden="true">→</b>
        </button>
      </section>
    </main>
  );
}

function DisplaySettingsScreen({
  resolution,
  onChange,
  onBack,
}: {
  resolution: DisplayResolution;
  onChange: (next: DisplayResolution) => void;
  onBack: () => void;
}) {
  return (
    <main className="settings-screen screen-enter">
      <header className="settings-header">
        <button className="back-button" onClick={onBack} aria-label="返回设置">←</button>
        <div>
          <p>SETTINGS / DISPLAY</p>
          <h1>画面设置</h1>
        </div>
        <span>16:9 DISPLAY</span>
      </header>

      <section className="display-settings-panel" aria-label="画面分辨率设置">
        <p className="audio-settings-kicker">RESOLUTION // 16:9</p>
        <div className="resolution-grid">
          {DISPLAY_RESOLUTIONS.map((preset, index) => {
            const active = resolution === preset.id;
            return (
              <button
                key={preset.id}
                type="button"
                className={`resolution-option ${active ? "resolution-option-active" : ""}`}
                onClick={() => onChange(preset.id)}
                aria-pressed={active}
              >
                <span>0{index + 1}</span>
                <strong>{preset.label}</strong>
                <small>{active ? "当前使用" : "点击切换"}</small>
                <b aria-hidden="true">{active ? "✓" : "→"}</b>
              </button>
            );
          })}
        </div>
        <p className="display-settings-note">
          界面以 1920 × 1080 为设计基准；拖动窗口时会保持 16:9，并整体等比例缩放，确保底部待部署区始终可见。
        </p>
      </section>
    </main>
  );
}

function AudioSettingsScreen({
  settings,
  onChange,
  onBack,
}: {
  settings: AudioSettings;
  onChange: (next: AudioSettings) => void;
  onBack: () => void;
}) {
  const setVolume = (channel: AudioVolumeChannel, value: number) => {
    onChange({ ...settings, [channel]: Math.max(0, Math.min(100, value)) });
  };

  return (
    <main className="settings-screen screen-enter">
      <header className="settings-header">
        <button className="back-button" onClick={onBack} aria-label="返回设置">←</button>
        <div>
          <p>SETTINGS / AUDIO</p>
          <h1>音频设置</h1>
        </div>
        <span>AUDIO MIXER</span>
      </header>

      <section className="audio-settings-panel" aria-label="音频音量设置">
        <p className="audio-settings-kicker">OUTPUT LEVEL // 0—100</p>
        <label className="audio-setting-row">
          <span><strong>全局音量</strong><small>所有声音的最终输出倍率</small></span>
          <input
            type="range"
            min="0"
            max="100"
            step="1"
            value={settings.master}
            onChange={(event) => setVolume("master", Number(event.target.value))}
            aria-label="全局音量"
          />
          <output>{settings.master}</output>
        </label>
        <label className="audio-setting-row">
          <span><strong>BGM</strong><small>战斗背景音乐音量</small></span>
          <input
            type="range"
            min="0"
            max="100"
            step="1"
            value={settings.bgm}
            onChange={(event) => setVolume("bgm", Number(event.target.value))}
            aria-label="BGM 音量"
          />
          <output>{settings.bgm}</output>
        </label>
        <label className="audio-setting-row">
          <span><strong>BGM 选择</strong><small>战斗背景音乐曲目</small></span>
          <select
            className="bgm-track-select"
            value={settings.bgmTrack}
            onChange={(event) => onChange({ ...settings, bgmTrack: event.target.value })}
            aria-label="BGM 曲目"
          >
            {Object.keys(BGM_TRACKS).map((name) => (
              <option key={name} value={name}>{name}</option>
            ))}
          </select>
        </label>
        <label className="audio-setting-row">
          <span><strong>角色音效</strong><small>登场、攻击与互动语音</small></span>
          <input
            type="range"
            min="0"
            max="100"
            step="1"
            value={settings.character}
            onChange={(event) => setVolume("character", Number(event.target.value))}
            aria-label="角色音效音量"
          />
          <output>{settings.character}</output>
        </label>
        <label className="audio-setting-row">
          <span><strong>系统音效</strong><small>胜利与失败结算音效</small></span>
          <input
            type="range"
            min="0"
            max="100"
            step="1"
            value={settings.system}
            onChange={(event) => setVolume("system", Number(event.target.value))}
            aria-label="系统音效音量"
          />
          <output>{settings.system}</output>
        </label>
      </section>
    </main>
  );
}

function LevelSelect({
  onSelect,
  onBack,
}: {
  onSelect: (level: Level, difficulty: Difficulty) => void;
  onBack: () => void;
}) {
  const [previewLevel, setPreviewLevel] = useState<Level | null>(null);
  const [showEnemyIntel, setShowEnemyIntel] = useState(false);
  const [selectedEnemy, setSelectedEnemy] = useState<EnemyArchetype>("scout");
  const [confirmDifficulty, setConfirmDifficulty] = useState<Difficulty | null>(null);
  const previewRoster = previewLevel ? enemyRosterForLevel(previewLevel) : [];
  const selectedEnemyProfile = previewRoster.find((enemy) => enemy.id === selectedEnemy);

  const openPreview = (level: Level) => {
    setPreviewLevel(level);
    setShowEnemyIntel(false);
    setSelectedEnemy(enemyRosterForLevel(level)[0]?.id ?? "scout");
  };

  const closePreview = useCallback(() => {
    setPreviewLevel(null);
    setShowEnemyIntel(false);
    setConfirmDifficulty(null);
  }, []);

  useEffect(() => {
    if (!previewLevel) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setConfirmDifficulty(null);
        closePreview();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [closePreview, previewLevel]);

  return (
    <main className="level-screen screen-enter">
      <header className="level-header">
        <button className="back-button" onClick={onBack} aria-label="返回主菜单">
          ←
        </button>
        <div>
          <p>OPERATION ARCHIVE</p>
          <h1>选择行动区域</h1>
        </div>
        <span className="chapter-label">CHAPTER 01 · 灰港</span>
      </header>

      <section className="level-list" aria-label="关卡列表">
        {LEVELS.map((level) => (
          <button
            className="level-card"
            key={level.id}
            onClick={() => openPreview(level)}
          >
            <div className="level-card-topline">
              <span>{level.code}</span>
              <span className={`difficulty difficulty-${level.id}`}>
                {level.difficulty}
              </span>
            </div>
            <MiniMap level={level} />
            <div className="level-card-copy">
              <p>{level.subtitle}</p>
              <h2>{level.name}</h2>
              <div>
                <span>敌人 {level.enemyCount}</span>
                <span>防线 {level.lives}</span>
              </div>
            </div>
            <span className="level-enter">查看作战预览 →</span>
          </button>
        ))}
      </section>

      <footer className="level-footer">
        <span><i className="legend-red" /> 红色入口：敌人出现</span>
        <span><i className="legend-blue" /> 蓝色目标：我方防线</span>
        <span>选择关卡后查看地图与敌军情报</span>
      </footer>

      {previewLevel && (
        <section
          className="level-preview-overlay"
          role="dialog"
          aria-modal="true"
          aria-labelledby="level-preview-title"
          style={BATTLE_ART_STYLE}
        >
          <button
            className="level-preview-backdrop"
            onClick={closePreview}
            aria-label="关闭关卡预览"
          />
          <div className="level-preview-shell">
            <div className="level-preview-main">
              <header className="level-preview-heading">
                <div>
                  <span>{previewLevel.code} · OPERATION PREVIEW</span>
                  <h2 id="level-preview-title">{previewLevel.name}</h2>
                  <p>{previewLevel.subtitle}</p>
                </div>
                <button onClick={closePreview} aria-label="关闭关卡预览">×</button>
              </header>

              <div className="level-preview-map">
                <MiniMap level={previewLevel} />
              </div>

              <div className="level-preview-summary">
                <span><i>敌军总数</i><strong>{previewLevel.enemyCount}</strong></span>
                <span><i>防线耐久</i><strong>{previewLevel.lives}</strong></span>
                <span><i>敌军种类</i><strong>{previewRoster.length}</strong></span>
                <span><i>波次数</i><strong>{previewLevel.waves.length}</strong></span>
              </div>
            </div>

            <aside className="level-preview-actions" aria-label="关卡操作">
              <button
                className={`preview-side-action ${showEnemyIntel ? "preview-side-action-active" : ""}`}
                onClick={() => setShowEnemyIntel((current) => !current)}
                aria-expanded={showEnemyIntel}
              >
                <span>01</span>
                <span><strong>敌军详情</strong><small>ENEMY INTEL</small></span>
                <b>{showEnemyIntel ? "−" : "+"}</b>
              </button>

              {showEnemyIntel ? (
                selectedEnemyProfile ? (
                <div className="enemy-intel-panel">
                  <div className="enemy-type-list" aria-label="敌军种类">
                    {previewRoster.map((enemy) => (
                      <button
                        key={enemy.id}
                        className={selectedEnemy === enemy.id ? "enemy-type-active" : ""}
                        onClick={() => setSelectedEnemy(enemy.id)}
                        aria-pressed={selectedEnemy === enemy.id}
                      >
                        <i>{enemy.icon}</i>
                        <span><strong>{enemy.name}</strong><small>{enemy.role}</small></span>
                      </button>
                    ))}
                  </div>

                  <article className="enemy-stat-card" aria-live="polite">
                    <header>
                      <span>ENEMY INFO</span>
                      <strong>{selectedEnemyProfile.name}</strong>
                    </header>
                    <figure
                      key={selectedEnemyProfile.kind}
                      className={`enemy-portrait-frame enemy-portrait-${selectedEnemyProfile.kind}`}
                      role="img"
                      aria-label={`${selectedEnemyProfile.name}敌军立绘`}
                    >
                      <i
                        aria-hidden="true"
                        style={{ backgroundImage: `url("${selectedEnemyProfile.portrait}")` }}
                      />
                    </figure>
                    <div>
                      <span><i>HP</i><b>{selectedEnemyProfile.hp}</b></span>
                      <span><i>ATK</i><b>{selectedEnemyProfile.attack}</b></span>
                      <span><i>DEF</i><b>{selectedEnemyProfile.def}</b></span>
                      <span><i>移速</i><b>{selectedEnemyProfile.speed.toFixed(2)}</b></span>
                      <span><i>攻速</i><b>{enemyAttackSpeedLabel(selectedEnemyProfile.attackInterval)}</b></span>
                      <span><i>攻击间隔</i><b>{enemyAttackIntervalLabel(selectedEnemyProfile.attackInterval)}</b></span>
                      <span><i>攻击类型</i><b>{attackTypeLabel(selectedEnemyProfile.attackType)}</b></span>
                      <span><i>目标类型</i><b>{enemyCharacterAreaLabel(selectedEnemyProfile.characterArea)}</b></span>
                      <span><i>阻挡占用</i><b>{enemyBlockCostLabel(selectedEnemyProfile)}</b></span>
                      <span>
                        <i>击杀赏金</i>
                        <b className="currency-value"><i className="currency-coin" />{selectedEnemyProfile.reward}</b>
                      </span>
                    </div>
                    {selectedEnemyProfile.skillName && selectedEnemyProfile.skillDescription && (
                      <section className="enemy-skill-note">
                        <span>ENEMY SKILL</span>
                        <strong>【{selectedEnemyProfile.skillName}】</strong>
                        <p className="blueprint-text">{selectedEnemyProfile.skillDescription}</p>
                      </section>
                    )}
                    <p className="blueprint-text">{selectedEnemyProfile.trait}</p>
                  </article>
                </div>
                ) : (
                <p className="level-preview-hint">本关尚未配置任何敌军，无法查看情报。</p>
                )
              ) : (
                <p className="level-preview-hint">展开敌军情报，查看本关所有敌人的具体数值与特性。</p>
              )}

              <div className="preview-enter-row">
                <button className="preview-enter-battle" onClick={() => setConfirmDifficulty("normal")}>
                  <span><strong>一般作战</strong><small>Normal</small></span>
                  <b>→</b>
                </button>
                <button className="preview-enter-battle" onClick={() => setConfirmDifficulty("strike")}>
                  <span><strong>突袭作战</strong><small>Strike</small></span>
                  <b>→</b>
                </button>
                <button className="preview-enter-battle" onClick={() => setConfirmDifficulty("hopeless")}>
                  <span><strong>绝境作战</strong><small>Hopeless</small></span>
                  <b>→</b>
                </button>
              </div>
            </aside>
          </div>
        </section>
      )}

      {confirmDifficulty && previewLevel && (
        <div
          className="difficulty-confirm-overlay"
          data-battle-hud="difficulty-confirm"
          role="dialog"
          aria-modal="true"
        >
          <div className="difficulty-confirm-panel">
            <h2 className="difficulty-confirm-title">{DIFFICULTY_LABEL[confirmDifficulty]}</h2>
            <p className="difficulty-confirm-desc">{difficultyDescription(confirmDifficulty)}</p>
            <div className="difficulty-confirm-actions">
              <button
                className="difficulty-confirm-back"
                onClick={() => setConfirmDifficulty(null)}
              >
                返回
              </button>
              <button
                className="difficulty-confirm-enter"
                onClick={() => {
                  const level = previewLevel;
                  const difficulty = confirmDifficulty;
                  setConfirmDifficulty(null);
                  onSelect(level, difficulty);
                }}
              >
                进入战斗
              </button>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}

const BATTLE_EFFECT_BACK_DELAY_MS = 300;
type BattleEffectLayerPosition = "front" | "back";

const battleEffectKey = (kind: string, ...parts: Array<string | number>) =>
  `${kind}:${parts.join(":")}`;

function activeBattleEffectKeys(battle: Battle) {
  return [
    ...battle.burningTiles.map((fire) => battleEffectKey("burning", fire.x, fire.y)),
    ...battle.molotovs.map((projectile) => battleEffectKey("molotov", projectile.id)),
    ...battle.candies.map((candy) => battleEffectKey("candy", candy.id)),
    ...battle.heals.map((heal) => battleEffectKey("heal", heal.id)),
    ...battle.kimchiProjectiles.map((projectile) => battleEffectKey("kimchi", projectile.id)),
    ...battle.skillStrikes.map((strike) => battleEffectKey("skill-strike", strike.id)),
    ...battle.units
      .filter((unit) => unit.shotTimer > 0 && !isDirectionalGridAttackKind(unit.kind))
      .map((unit) => battleEffectKey("shot", unit.id)),
    ...battle.enemies
      .filter((enemy) => enemy.kind === "dingdong" && enemy.skillTimer > 0)
      .map((enemy) => battleEffectKey("enemy-skill", enemy.id)),
  ];
}

/**
 * 下层特效逐实例延迟出现；是否存活始终由上层共用的 battle 状态决定，
 * 因此下层只会缩短可见时长，不会晚于上层消失。
 */
function useDelayedEffectKeys(
  activeKeys: readonly string[],
  delayMs: number,
  playbackRate: number,
) {
  const signature = activeKeys.join("|");
  const pendingDelayMsRef = useRef(new Map<string, number>());
  const [revealedKeys, setRevealedKeys] = useState<ReadonlySet<string>>(() => new Set());
  const activeKeySet = useMemo(
    () => new Set(signature ? signature.split("|") : []),
    [signature],
  );

  useEffect(() => {
    for (const key of pendingDelayMsRef.current.keys()) {
      if (!activeKeySet.has(key)) pendingDelayMsRef.current.delete(key);
    }
    for (const key of activeKeySet) {
      if (!revealedKeys.has(key) && !pendingDelayMsRef.current.has(key)) {
        pendingDelayMsRef.current.set(key, delayMs);
      }
    }

    // 异步清理已结束实例，避免 effect 内同步 setState 造成级联渲染。
    const cleanupTimeout = window.setTimeout(() => {
      setRevealedKeys((current) => {
        const next = new Set([...current].filter((key) => activeKeySet.has(key)));
        return next.size === current.size ? current : next;
      });
    }, 0);
    return () => window.clearTimeout(cleanupTimeout);
  }, [activeKeySet, delayMs, revealedKeys]);

  // 以逻辑播放倍率消耗 300ms 基准延迟：0 表示暂停，切换倍速会保留已经消耗的逻辑时间。
  useEffect(() => {
    if (playbackRate <= 0) return;
    let previous = performance.now();
    const timer = window.setInterval(() => {
      const now = performance.now();
      const elapsed = (now - previous) * playbackRate;
      previous = now;
      const readyKeys: string[] = [];

      for (const [key, remaining] of pendingDelayMsRef.current) {
        if (!activeKeySet.has(key)) {
          pendingDelayMsRef.current.delete(key);
          continue;
        }
        const nextRemaining = remaining - elapsed;
        if (nextRemaining > 0) {
          pendingDelayMsRef.current.set(key, nextRemaining);
        } else {
          pendingDelayMsRef.current.delete(key);
          readyKeys.push(key);
        }
      }

      if (readyKeys.length > 0) {
        setRevealedKeys((current) => new Set([...current, ...readyKeys]));
      }
    }, 16);
    return () => window.clearInterval(timer);
  }, [activeKeySet, playbackRate]);

  return useMemo(
    () => new Set([...revealedKeys].filter((key) => activeKeySet.has(key))),
    [activeKeySet, revealedKeys],
  );
}

/** 当前及今后新增的战斗特效统一从此处渲染，禁止绕过前后双层结构单独挂载。 */
function BattleEffectLayer({
  battle,
  level,
  position,
  visibleKeys,
}: {
  battle: Battle;
  level: Level;
  position: BattleEffectLayerPosition;
  visibleKeys?: ReadonlySet<string>;
}) {
  const effectVisible = (key: string) => position === "front" || visibleKeys?.has(key) === true;
  const { cols, rows } = level;

  return (
    <div
      className={`attack-effect-layer attack-effect-layer-${position}`}
      data-effect-layer={position}
      data-effect-copy={position === "front" ? 1 : 2}
      aria-hidden="true"
    >
      {battle.burningTiles.map((fire) => {
        const effectKey = battleEffectKey("burning", fire.x, fire.y);
        return effectVisible(effectKey) ? (
          <span
            key={effectKey}
            className="burning-tile-effect"
            style={{
              left: `${worldLeftPercent(fire.x, cols)}%`,
              top: `${worldTopPercent(fire.y, rows)}%`,
              zIndex: battleEffectLayer(fire.y, rows, position),
            }}
          />
        ) : null;
      })}
      {battle.molotovs.map((projectile) => {
        const effectKey = battleEffectKey("molotov", projectile.id);
        if (!effectVisible(effectKey)) return null;
        const progress = 1 - projectile.remaining / projectile.duration;
        const x = projectile.fromX + (projectile.toX - projectile.fromX) * progress;
        const y = projectile.fromY + (projectile.toY - projectile.fromY) * progress;
        const visualY = y + Math.sin(Math.PI * progress) * 0.72;
        return (
          <span
            key={effectKey}
            className="molotov-projectile"
            style={{
              left: `${worldLeftPercent(x, cols)}%`,
              top: `${worldTopPercent(visualY, rows)}%`,
              zIndex: battleEffectLayer(visualY, rows, position),
            }}
          >
            <i />
          </span>
        );
      })}
      {battle.candies.map((candy) => {
        const effectKey = battleEffectKey("candy", candy.id);
        return effectVisible(effectKey) ? (
          <span
            key={effectKey}
            className="candy-projectile"
            style={{
              left: `${worldLeftPercent(candy.x, cols)}%`,
              top: `${worldTopPercent(candy.y, rows)}%`,
              zIndex: battleEffectLayer(candy.y, rows, position),
            }}
          />
        ) : null;
      })}
      {battle.heals.map((heal) => {
        const effectKey = battleEffectKey("heal", heal.id);
        if (!effectVisible(effectKey)) return null;
        const progress = 1 - heal.remaining / heal.duration;
        const x = heal.fromX + (heal.toX - heal.fromX) * progress;
        const y = heal.fromY + (heal.toY - heal.fromY) * progress;
        const visualY = y + Math.sin(Math.PI * progress) * 0.18;
        return (
          <span
            key={effectKey}
            className="heal-projectile"
            style={{
              left: `${worldLeftPercent(x, cols)}%`,
              top: `${worldTopPercent(visualY, rows)}%`,
              zIndex: battleEffectLayer(visualY, rows, position),
            }}
          />
        );
      })}
      {battle.kimchiProjectiles.map((projectile) => {
        const effectKey = battleEffectKey("kimchi", projectile.id);
        if (!effectVisible(effectKey)) return null;
        const progress = 1 - projectile.remaining / projectile.duration;
        const x = projectile.fromX + (projectile.toX - projectile.fromX) * progress;
        const y = projectile.fromY + (projectile.toY - projectile.fromY) * progress;
        const visualY = y + Math.sin(Math.PI * progress) * 0.34;
        return (
          <span
            key={effectKey}
            className={`paocai-projectile${projectile.variant === 1 ? " paocai-projectile-buduiguo" : projectile.variant === 2 ? " paocai-projectile-wallet" : ""}`}
            data-progress={progress.toFixed(3)}
            style={{
              left: `${worldLeftPercent(x, cols)}%`,
              top: `${worldTopPercent(visualY, rows)}%`,
              zIndex: battleEffectLayer(visualY, rows, position),
              transform: `translate(-50%, -50%) rotate(${progress * 180}deg)`,
            }}
          />
        );
      })}
      {battle.skillStrikes.map((strike) => {
        const effectKey = battleEffectKey("skill-strike", strike.id);
        return effectVisible(effectKey) ? (
          <span
            key={effectKey}
            className="skill-lightning"
            data-lock-x={strike.x.toFixed(2)}
            data-lock-y={strike.y.toFixed(2)}
            data-radius={strike.radius}
            style={{
              left: `${worldLeftPercent(strike.x, cols)}%`,
              top: `calc(${worldTopPercent(strike.y, rows)}% + ${LIGHTNING_VISUAL_OFFSET_PX}px)`,
              zIndex: battleEffectLayer(strike.y, rows, position),
              "--skill-strike-diameter": `calc(var(--battle-grid-cell) * ${strike.radius * 2})`,
            } as CSSProperties}
          >
            <b className="skill-lightning-ground" />
            <i />
          </span>
        ) : null;
      })}
      {battle.units
        .filter((unit) => unit.shotTimer > 0 && !isDirectionalGridAttackKind(unit.kind))
        .map((unit) => {
          const effectKey = battleEffectKey("shot", unit.id);
          if (!effectVisible(effectKey)) return null;
          const startX = unit.x;
          const startY = unit.y + (unit.kind === "tower" ? 0.32 : 0);
          const targetX = unit.shotX;
          const targetY = unit.shotY;
          const dx = targetX - startX;
          const dy = targetY - startY;
          const mainSegment = planarSegment(dx, -dy);
          const hasSplashTrace =
            unit.kind === "tower" &&
            unit.level >= 2 &&
            unit.splashShotX !== null &&
            unit.splashShotY !== null;
          const splashTargetX = unit.splashShotX ?? unit.shotX;
          const splashTargetY = unit.splashShotY ?? unit.shotY;
          const splashDx = splashTargetX - targetX;
          const splashDy = splashTargetY - targetY;
          const splashSegment = planarSegment(splashDx, -splashDy);
          return (
            <Fragment key={effectKey}>
              <span
                className={`attack-trace trace-${unit.kind} ${unit.level >= 3 ? "trace-storm" : ""}`}
                style={{
                  left: `${worldLeftPercent(startX, cols)}%`,
                  top: `${worldTopPercent(startY, rows)}%`,
                  width: `${(mainSegment.length * 100) / cols}%`,
                  transform: mainSegment.transform,
                  zIndex: battleEffectLayer(unit.y, rows, position),
                }}
              >
                <i />
                {unit.kind === "tower" && unit.level >= 3 ? (
                  <>
                    <b className="storm-glow" />
                    <b className="storm-bolt storm-main" />
                    <b className="storm-bolt storm-fork-a" />
                    <b className="storm-bolt storm-fork-b" />
                    <b className="storm-bolt storm-fork-c" />
                  </>
                ) : unit.kind === "tower" ? (
                  <>
                    <b className="lightning-bolt lightning-main" />
                    <b className="lightning-bolt lightning-secondary" />
                  </>
                ) : null}
              </span>
              {hasSplashTrace && (
                <span
                  className="attack-trace trace-tower trace-tower-splash"
                  style={{
                    left: `${worldLeftPercent(targetX, cols)}%`,
                    top: `${worldTopPercent(targetY, rows)}%`,
                    width: `${(splashSegment.length * 100) / cols}%`,
                    transform: splashSegment.transform,
                    zIndex: battleEffectLayer(targetY, rows, position),
                  }}
                >
                  <i />
                  <b className="lightning-bolt lightning-main" />
                  <b className="lightning-bolt lightning-secondary" />
                </span>
              )}
            </Fragment>
          );
        })}
      {battle.enemies
        .filter((enemy) => enemy.kind === "dingdong" && enemy.skillTimer > 0)
        .map((enemy) => {
          const effectKey = battleEffectKey("enemy-skill", enemy.id);
          if (!effectVisible(effectKey)) return null;
          const pos = pointAt(enemyPath(level, enemy), enemy.progress);
          return (
            <span
              key={effectKey}
              className="enemy-skill-effect"
              style={{
                left: `${worldLeftPercent(pos.x, cols)}%`,
                top: `${worldTopPercent(pos.y, rows)}%`,
                zIndex: battleEffectLayer(pos.y, rows, position),
              }}
            >
              <span className="kangaroo-strike-phantom">
                <i />
                <b>袋鼠击</b>
              </span>
            </span>
          );
        })}
    </div>
  );
}

function GameMap({
  level,
  battle,
  selectedKind,
  selectedUnit,
  pendingDeployment,
  dragCell,
  placementEnabled,
  animationPlaybackRate,
  guardianPlaying,
  skillPanel,
  maxDeployments,
  onTileClick,
  onBlueGateClick,
}: {
  level: Level;
  battle: Battle;
  selectedKind: UnitKind | null;
  selectedUnit: number | null;
  pendingDeployment: PendingDeployment | null;
  dragCell: DragCell | null;
  placementEnabled: boolean;
  animationPlaybackRate: number;
  guardianPlaying: boolean;
  skillPanel: ReactNode;
  maxDeployments: number;
  onTileClick: (x: number, y: number) => void;
  onBlueGateClick: () => void;
}) {
  const pathSet = useMemo(
    () => new Set(level.waves.flatMap((wave) =>
      wave.routes.flatMap((route) => route.path.map(([x, y]) => keyOf(x, y))),
    )),
    [level],
  );
  const previewPaths = (level.waves[battle.currentWave] ?? level.waves[0]).routes.map(
    (route) => route.path,
  );
  const focusedUnit = battle.units.find((unit) => unit.id === selectedUnit);
  const towerRangeAnchor =
    pendingDeployment?.kind === "tower"
      ? { x: pendingDeployment.x, y: pendingDeployment.y, mode: "pending" as const }
      : dragCell && selectedKind === "tower"
        ? { x: dragCell.x, y: dragCell.y, mode: "drag" as const }
        : focusedUnit?.kind === "tower"
          ? { x: focusedUnit.x, y: focusedUnit.y, mode: "selected" as const }
          : null;
  // 精灵治疗范围统一锚点：预部署时跟随落点，已部署时跟随当前选中的奶妈。
  const elfRangeAnchor =
    pendingDeployment?.kind === "elf"
      ? {
          x: pendingDeployment.x,
          y: pendingDeployment.y,
          direction: pendingDeployment.direction,
          mode: "pending" as const,
        }
      : dragCell && selectedKind === "elf"
        ? {
            x: dragCell.x,
            y: dragCell.y,
            direction: null,
            mode: "drag" as const,
          }
        : focusedUnit?.kind === "elf"
          ? {
              x: focusedUnit.x,
              y: focusedUnit.y,
              direction: focusedUnit.direction,
              mode: "selected" as const,
            }
          : null;
  const directionalGridRangeAnchor =
    pendingDeployment && isDirectionalGridAttackKind(pendingDeployment.kind)
      ? {
          kind: pendingDeployment.kind,
          x: pendingDeployment.x,
          y: pendingDeployment.y,
          direction: pendingDeployment.direction,
          mode: "pending" as const,
        }
      : dragCell && selectedKind && isDirectionalGridAttackKind(selectedKind)
        ? {
            kind: selectedKind,
            x: dragCell.x,
            y: dragCell.y,
            direction: null,
            mode: "drag" as const,
          }
        : focusedUnit && isDirectionalGridAttackKind(focusedUnit.kind)
          ? {
              kind: focusedUnit.kind,
              x: focusedUnit.x,
              y: focusedUnit.y,
              direction: focusedUnit.direction,
              mode: "selected" as const,
            }
          : null;
  const blockedEnemyOffsets = useMemo(() => blockedEnemyOffsetMap(battle.enemies), [battle.enemies]);
  const activeEffectKeys = activeBattleEffectKeys(battle);
  const delayedBackEffectKeys = useDelayedEffectKeys(
    activeEffectKeys,
    BATTLE_EFFECT_BACK_DELAY_MS,
    animationPlaybackRate,
  );
  const mapFrameRef = useRef<HTMLDivElement | null>(null);
  const mapPanLayerRef = useRef<HTMLDivElement | null>(null);
  const mapPanRef = useRef({ x: 0, y: 0 });
  const mapJoystickRef = useRef<HTMLButtonElement | null>(null);
  const mapJoystickPointerRef = useRef<number | null>(null);
  const mapJoystickVectorRef = useRef({ x: 0, y: 0 });
  const mapJoystickFrameRef = useRef<number | null>(null);
  const mapJoystickPreviousTimeRef = useRef(0);
  const [mapPan, setMapPan] = useState({ x: 0, y: 0 });
  const [mapJoystickVector, setMapJoystickVector] = useState({ x: 0, y: 0 });
  const [mapJoystickActive, setMapJoystickActive] = useState(false);
  const mapBoundaryCols = level.cols + MAP_BOUNDARY_CELL_COUNT * 2;
  const mapBoundaryRows = level.rows + MAP_BOUNDARY_CELL_COUNT * 2;
  const mapCanPan =
    mapBoundaryCols > Math.min(level.cols, BATTLE_VIEWPORT_COLS) ||
    mapBoundaryRows > Math.min(level.rows, BATTLE_VIEWPORT_ROWS);

  const clampMapPan = useCallback((x: number, y: number) => {
    const frame = mapFrameRef.current;
    const layer = mapPanLayerRef.current;
    if (!frame || !layer) return { x: 0, y: 0 };
    return {
      x: Math.max(Math.min(0, frame.clientWidth - layer.offsetWidth), Math.min(0, x)),
      y: Math.max(Math.min(0, frame.clientHeight - layer.offsetHeight), Math.min(0, y)),
    };
  }, []);

  const commitMapPan = useCallback((x: number, y: number) => {
    const next = clampMapPan(x, y);
    if (next.x === mapPanRef.current.x && next.y === mapPanRef.current.y) return;
    mapPanRef.current = next;
    setMapPan(next);
  }, [clampMapPan]);

  const stopMapJoystick = useCallback(() => {
    mapJoystickPointerRef.current = null;
    mapJoystickVectorRef.current = { x: 0, y: 0 };
    setMapJoystickVector({ x: 0, y: 0 });
    setMapJoystickActive(false);
    if (mapJoystickFrameRef.current !== null) {
      window.cancelAnimationFrame(mapJoystickFrameRef.current);
      mapJoystickFrameRef.current = null;
    }
  }, []);

  // 默认对齐可玩区域左下角；一格宽的界外环藏在观察窗四周，移动镜头至边缘时才会出现。
  useLayoutEffect(() => {
    const frame = mapFrameRef.current;
    const layer = mapPanLayerRef.current;
    if (!frame || !layer) return;
    stopMapJoystick();
    commitMapPan(
      -MAP_BOUNDARY_SIZE_PX,
      frame.clientHeight - layer.offsetHeight + MAP_BOUNDARY_SIZE_PX,
    );
  }, [commitMapPan, level.id, level.cols, level.rows, stopMapJoystick]);

  useEffect(() => {
    const onResize = () => commitMapPan(mapPanRef.current.x, mapPanRef.current.y);
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, [commitMapPan]);

  useEffect(() => () => stopMapJoystick(), [stopMapJoystick]);

  const updateMapJoystickVector = (clientX: number, clientY: number) => {
    const joystick = mapJoystickRef.current;
    if (!joystick) return;
    const rect = joystick.getBoundingClientRect();
    const rawX = (clientX - (rect.left + rect.width / 2)) / (rect.width / 2);
    const rawY = (clientY - (rect.top + rect.height / 2)) / (rect.height / 2);
    const magnitude = Math.hypot(rawX, rawY);
    const scale = magnitude > 1 ? 1 / magnitude : 1;
    const next = { x: rawX * scale, y: rawY * scale };
    mapJoystickVectorRef.current = next;
    setMapJoystickVector(next);
  };

  const startMapJoystickLoop = () => {
    if (mapJoystickFrameRef.current !== null) return;
    mapJoystickPreviousTimeRef.current = window.performance.now();
    const tick = (now: number) => {
      const elapsedSeconds = Math.min(
        0.05,
        (now - mapJoystickPreviousTimeRef.current) / 1000,
      );
      mapJoystickPreviousTimeRef.current = now;
      const vector = mapJoystickVectorRef.current;
      commitMapPan(
        mapPanRef.current.x - vector.x * MAP_JOYSTICK_PAN_SPEED_PX_PER_SECOND * elapsedSeconds,
        mapPanRef.current.y - vector.y * MAP_JOYSTICK_PAN_SPEED_PX_PER_SECOND * elapsedSeconds,
      );
      if (mapJoystickPointerRef.current !== null) {
        mapJoystickFrameRef.current = window.requestAnimationFrame(tick);
      } else {
        mapJoystickFrameRef.current = null;
      }
    };
    mapJoystickFrameRef.current = window.requestAnimationFrame(tick);
  };

  const beginMapJoystick = (event: ReactPointerEvent<HTMLButtonElement>) => {
    if (!mapCanPan || (event.pointerType === "mouse" && event.button !== 0)) return;
    event.preventDefault();
    event.stopPropagation();
    mapJoystickPointerRef.current = event.pointerId;
    event.currentTarget.setPointerCapture(event.pointerId);
    setMapJoystickActive(true);
    updateMapJoystickVector(event.clientX, event.clientY);
    startMapJoystickLoop();
  };

  const moveMapJoystick = (event: ReactPointerEvent<HTMLButtonElement>) => {
    if (mapJoystickPointerRef.current !== event.pointerId) return;
    event.preventDefault();
    event.stopPropagation();
    updateMapJoystickVector(event.clientX, event.clientY);
  };

  const endMapJoystick = (event: ReactPointerEvent<HTMLButtonElement>) => {
    if (mapJoystickPointerRef.current !== event.pointerId) return;
    event.preventDefault();
    event.stopPropagation();
    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId);
    }
    stopMapJoystick();
  };

  const moveMapWithKeyboard = (event: React.KeyboardEvent<HTMLButtonElement>) => {
    const keyboardPanByKey: Partial<Record<string, { x: number; y: number }>> = {
      ArrowLeft: { x: BATTLE_GRID_CELL_PX, y: 0 },
      ArrowRight: { x: -BATTLE_GRID_CELL_PX, y: 0 },
      ArrowUp: { x: 0, y: BATTLE_GRID_CELL_PX },
      ArrowDown: { x: 0, y: -BATTLE_GRID_CELL_PX },
    };
    const delta = keyboardPanByKey[event.key];
    if (delta) {
      event.preventDefault();
      event.stopPropagation();
      commitMapPan(mapPanRef.current.x + delta.x, mapPanRef.current.y + delta.y);
    }
  };

  return (
    <div
      ref={mapFrameRef}
      className={`map-frame ${selectedKind && placementEnabled ? "deploying" : ""}`}
      data-map-can-pan={mapCanPan || undefined}
    >
      <div
        ref={mapPanLayerRef}
        className="map-pan-layer"
        data-pan-x={Math.round(mapPan.x)}
        data-pan-y={Math.round(mapPan.y)}
        style={{ transform: `translate3d(${mapPan.x}px, ${mapPan.y}px, 0)` }}
      >
      <div className="map-boundary-ring" aria-hidden="true">
        {Array.from({ length: mapBoundaryCols * mapBoundaryRows }, (_, index) => {
          const column = index % mapBoundaryCols;
          const screenRow = Math.floor(index / mapBoundaryCols);
          const isBoundary =
            column === 0 ||
            column === mapBoundaryCols - 1 ||
            screenRow === 0 ||
            screenRow === mapBoundaryRows - 1;
          if (!isBoundary) return null;
          return (
            <span
              key={`map-boundary-${column}-${screenRow}`}
              className="map-boundary-cell"
              data-boundary-x={column - MAP_BOUNDARY_CELL_COUNT}
              data-boundary-y={level.rows - screenRow}
              style={{ gridColumn: column + 1, gridRow: screenRow + 1 }}
            />
          );
        })}
      </div>
      <div className="map-world">
        <div className="map-corner map-corner-a" />
        <div className="map-corner map-corner-b" />
        <div className="battle-map">
        {Array.from({ length: level.cols * level.rows }, (_, index) => {
          const x = index % level.cols;
          const y = level.rows - 1 - Math.floor(index / level.cols);
          const key = keyOf(x, y);
          const isSea = level.sea.has(key);
          const isHigh = level.high.has(key);
          const isPath = pathSet.has(key);
          const isStart = level.red.has(key);
          const isEnd = level.blue.has(key);
          const unit = battle.units.find((item) => item.x === x && item.y === y);
          const valid = selectedKind && placementEnabled
            ? isValidPlacement(level, battle, selectedKind, x, y, maxDeployments)
            : false;
          const isDragCell = dragCell?.x === x && dragCell?.y === y;
          const isPendingCell = pendingDeployment?.x === x && pendingDeployment?.y === y;
          return (
            <button
              key={key}
              data-grid-x={x}
              data-grid-y={y}
              className={`map-tile ${isSea ? "tile-sea" : isHigh ? "tile-high" : "tile-low"} ${
                isPath ? "tile-path" : ""
              } ${isStart ? "tile-red-gate" : ""} ${isEnd ? "tile-blue-gate" : ""} ${
                valid ? "tile-valid" : ""
              } ${unit?.id === selectedUnit ? "tile-unit-selected" : ""} ${
                isDragCell ? (dragCell.valid ? "tile-drag-hover" : "tile-drag-invalid") : ""
              } ${isPendingCell ? "tile-pending" : ""}`}
              onClick={() => (isEnd ? onBlueGateClick() : onTileClick(x, y))}
              aria-label={isEnd
                ? "蓝门防守点，爱音唐笑，点击播放语音"
                : `坐标 (${x}, ${y})，${
                    isSea ? "海面障碍" : isHigh ? "高台" : "低地"
                  }${unit ? `，已部署${UNIT_DATA[unit.kind].name}` : ""}`}
            >
              <span className="tile-grid-mark" />
              {isStart && <span className="gate gate-red"><i />敌</span>}
              {isEnd && (
                <span className="gate gate-blue">
                  <i />
                  <span
                    className={`blue-gate-guardian ${guardianPlaying ? "blue-gate-guardian-playing" : ""}`}
                    aria-hidden="true"
                  />
                  <b className="blue-gate-audio-mark" aria-hidden="true">♪</b>
                </span>
              )}
            </button>
          );
        })}

        {battle.routePreview !== null && (
          <div className="route-preview-layer" aria-hidden="true">
            {previewPaths.flatMap((previewPath, routeIndex) => previewPath.map(([x, y], index) => {
              const cursor = battle.routePreview! * (previewPath.length - 1);
              const trailDistance = cursor - index;
              const opacity = trailDistance < -0.8 || trailDistance > 4.5
                ? 0
                : trailDistance < 0
                  ? 0.9 * (1 + trailDistance / 0.8)
                  : 0.16 + 0.74 * (1 - trailDistance / 4.5);
              return (
                <span
                  key={`route-preview-${battle.currentWave}-${routeIndex}-${index}`}
                  className={`route-preview-cell ${Math.abs(trailDistance) < 0.58 ? "route-preview-head" : ""}`}
                  style={{
                    left: `${worldLeftPercent(x, level.cols)}%`,
                    top: `${worldTopPercent(y, level.rows)}%`,
                    opacity: Math.max(0, opacity),
                  }}
                />
              );
            }))}
          </div>
        )}

        {towerRangeAnchor &&
          TOWER_ATTACK_RANGE.map(([xOffset, yOffset], index) => {
            const x = towerRangeAnchor.x + xOffset;
            const y = towerRangeAnchor.y + yOffset;
            if (x < 0 || x >= level.cols || y < 0 || y >= level.rows) return null;
            return (
              <span
                key={`tower-attack-shape-${index}`}
                className={`skill-range-preview-cell skill-range-preview-${towerRangeAnchor.mode} tower-attack-shape-cell tower-attack-shape-${towerRangeAnchor.mode}`}
                data-range-mode={towerRangeAnchor.mode}
                style={{
                  left: `${worldLeftPercent(x, level.cols)}%`,
                  top: `${worldTopPercent(y, level.rows)}%`,
                }}
                aria-hidden="true"
              />
            );
          })}

        {directionalGridRangeAnchor &&
          directionalGridAttackRangeFor(
            directionalGridRangeAnchor.kind,
            directionalGridRangeAnchor.direction,
          ).map(([xOffset, yOffset], index) => {
            const x = directionalGridRangeAnchor.x + xOffset;
            const y = directionalGridRangeAnchor.y + yOffset;
            if (x < 0 || x >= level.cols || y < 0 || y >= level.rows) return null;
            return (
              <span
                key={`${directionalGridRangeAnchor.kind}-attack-shape-${index}`}
                className={`skill-range-preview-cell skill-range-preview-${directionalGridRangeAnchor.mode} melee-attack-shape-cell melee-attack-shape-${directionalGridRangeAnchor.mode}`}
                data-range-mode={directionalGridRangeAnchor.mode}
                style={{
                  left: `${worldLeftPercent(x, level.cols)}%`,
                  top: `${worldTopPercent(y, level.rows)}%`,
                }}
                aria-hidden="true"
              />
            );
          })}

        {elfRangeAnchor &&
          healRangeFor(elfRangeAnchor.direction).map(([xOffset, yOffset], index) => {
            const x = elfRangeAnchor.x + xOffset;
            const y = elfRangeAnchor.y + yOffset;
            if (x < 0 || x >= level.cols || y < 0 || y >= level.rows) return null;
            return (
              <span
                key={`elf-heal-shape-${index}`}
                className={`skill-range-preview-cell skill-range-preview-${elfRangeAnchor.mode} elf-heal-shape-cell elf-heal-shape-${elfRangeAnchor.mode}`}
                data-range-mode={elfRangeAnchor.mode}
                style={{
                  left: `${worldLeftPercent(x, level.cols)}%`,
                  top: `${worldTopPercent(y, level.rows)}%`,
                }}
                aria-hidden="true"
              />
            );
          })}

        {pendingDeployment && (
          <>
            <div
              className={`pending-unit-marker pending-${pendingDeployment.kind}`}
              data-facing={pendingDeployment.direction ?? "front"}
              style={{
                left: `${worldLeftPercent(pendingDeployment.x, level.cols)}%`,
                top: `${worldTopPercent(pendingDeployment.y, level.rows)}%`,
              }}
              aria-hidden="true"
            >
              <i
                className="pending-tachie"
                style={directionalTachieStyle(pendingDeployment.kind, pendingDeployment.direction)}
              />
            </div>
          </>
        )}

        <BattleEffectLayer
          battle={battle}
          level={level}
          position="back"
          visibleKeys={delayedBackEffectKeys}
        />

        <div className="enemy-layer" aria-hidden="true">
          {battle.enemies.map((enemy) => {
            const pos = pointAt(enemyPath(level, enemy), enemy.progress);
            const facing = enemyFacing(level, enemy);
            const enemyStats = ENEMY_STATS[enemy.kind];
            const blockOffset = blockedEnemyOffsets.get(enemy.id) ?? 0;
            const baseTop = worldTopPercent(pos.y, level.rows);
            const entityLayer = battleEntityLayer(pos.y, level.rows, "enemy");
            return (
              <span
                key={enemy.id}
                className={`enemy enemy-${enemy.variant} enemy-kind-${enemy.kind} ${enemy.attackTimer > 0 ? "enemy-attacking" : ""} ${enemy.skillTimer > 0 ? "enemy-skill-active" : ""}`}
                data-enemy-kind={enemy.kind}
                data-character-area={enemyStats.character_area}
                data-facing={facing}
                data-world-x={pos.x.toFixed(3)}
                data-world-y={pos.y.toFixed(3)}
                data-block-offset={blockOffset}
                data-block-arrival-order={enemy.blockArrivalOrder}
                data-terrain-blocked={enemy.terrainBlocked || undefined}
                data-entity-layer={entityLayer}
                style={{
                  left: `${worldLeftPercent(pos.x, level.cols)}%`,
                  top: blockOffset > 0 ? `calc(${baseTop}% + ${blockOffset}px)` : `${baseTop}%`,
                  zIndex: entityLayer,
                }}
              >
                {enemy.kind === "cowcome" ? (
                  <i className="cowcome-sprite" />
                ) : enemy.kind === "dingdong" ? (
                  <i className="dingdong-chicken-sprite" />
                ) : enemy.kind === "viola" ? (
                  enemy.phase === 1 ? (
                    <>
                      <i className="viola-angry-sprite" />
                      <i className="viola-shadow-aura" />
                    </>
                  ) : enemy.phase === 2 ? (
                    <i className="viola-laugh-sprite" />
                  ) : (
                    <i className="viola-walker" />
                  )
                ) : enemy.kind === "dagou" ? (
                  <i className="dagou-sprite" />
                ) : enemy.kind === "shuodedaoli" ? (
                  <i className="shuodedaoli-sprite" />
                ) : enemy.kind === "shuodedaoli_stone" ? (
                  <i className="shuodedaoli-stone-sprite" />
                ) : enemy.kind === "lanlao" ? (
                  <>
                    <i className="lanlao-shadow" />
                    <i className="lanlao-sprite" />
                  </>
                ) : (
                  <>
                    <i className="enemy-antenna" />
                    <i className="enemy-body"><b /></i>
                  </>
                )}
              </span>
            );
          })}
        </div>

        <div className="friendly-unit-layer" aria-hidden="true">
          {battle.units.map((unit) => {
            const entityLayer = battleEntityLayer(unit.y, level.rows, "friendly");
            return (
              <span
                key={`friendly-unit-${unit.id}`}
                className="friendly-unit-slot"
                data-world-x={unit.x}
                data-world-y={unit.y}
                data-entity-layer={entityLayer}
                style={{
                  left: `${worldLeftPercent(unit.x, level.cols)}%`,
                  top: `${worldTopPercent(unit.y, level.rows)}%`,
                  zIndex: entityLayer,
                }}
              >
                <span
                  className={`unit unit-${unit.kind} unit-level-${unit.level} ${isDirectionalGridAttackKind(unit.kind) ? "unit-melee" : ""} ${unit.skillActiveTimer > 0 ? "unit-skill-active" : ""} ${unit.shotTimer > 0 ? `unit-firing unit-${unit.attackVisualMode}-firing` : ""} ${
                    unit.hitTimer > 0 ? "unit-hit" : ""
                  } ${unit.healTimer > 0 ? "unit-heal" : ""}`}
                  data-facing={unit.direction ?? "front"}
                >
                  {unit.kind === "tower" ? (
                    <>
                      <i
                        className="magnetic-storm-coil"
                        style={directionalTachieStyle(unit.kind, unit.direction)}
                      />
                      <i className="coil-charge" />
                    </>
                  ) : unit.kind === "elf" ? (
                    <i
                      className="elf-sprite"
                      style={directionalTachieStyle(unit.kind, unit.direction)}
                    />
                  ) : isDirectionalGridAttackKind(unit.kind) ? (
                    <i
                      className={`friendly-melee-sprite ${unit.kind === "soyo" ? "soyo-sprite" : "korea-army-sprite"}`}
                      style={directionalTachieStyle(unit.kind, unit.direction)}
                    />
                  ) : null}
                </span>
              </span>
            );
          })}
        </div>

        <BattleEffectLayer battle={battle} level={level} position="front" />

        <div className="dying-layer" aria-hidden="true">
          {battle.dying.map((d) => {
            const entityLayer = battleEntityLayer(d.y, level.rows, d.side);
            return d.side === "enemy" ? (
              <span
                key={`dying-enemy-${d.id}`}
                className={`enemy enemy-${d.variant} enemy-kind-${d.kind} enemy-dying`}
                data-facing={d.facing}
                data-entity-layer={entityLayer}
                style={{
                  left: `${worldLeftPercent(d.x, level.cols)}%`,
                  top: `${worldTopPercent(d.y, level.rows)}%`,
                  zIndex: entityLayer,
                }}
              >
                {enemyDyingSprite(d.kind as EnemyKind, d.phase)}
              </span>
            ) : (
              <span
                key={`dying-unit-${d.id}`}
                className="friendly-unit-slot dying-slot"
                data-entity-layer={entityLayer}
                style={{
                  left: `${worldLeftPercent(d.x, level.cols)}%`,
                  top: `${worldTopPercent(d.y, level.rows)}%`,
                  zIndex: entityLayer,
                }}
              >
                <span
                  className={`unit unit-${d.kind} unit-dying`}
                  data-facing={d.direction ?? "front"}
                >
                  {friendlyDyingSprite(d.kind as UnitKind, d.direction)}
                </span>
              </span>
            );
          })}
        </div>

      </div>
      </div>
      <div className="map-hud-world battle-hud-layer" data-battle-hud="world-overlay" aria-hidden="true">
        <div className="map-hud-grid">
          {battle.units.map((unit) => {
            const unitSkill = UNIT_DATA[unit.kind].skill;
            const upgradeCost = unitStats(unit.kind, unit.level).upgradeCost;
            const canUpgrade = upgradeCost !== null && battle.money >= upgradeCost;
            const attackChargeSkill = unitSkill?.chargeMode === "attack" ? unitSkill : null;
            const timeChargeSkill = unitSkill?.chargeMode === "time" ? unitSkill : null;
            // 技能条（血条式）：tier1 橙色（第 1 次充能）、tier2 绿色（第 2 次充能）覆盖在橙色上
            const segmentsPerCharge = 10;
            const chargeProgress =
              timeChargeSkill && timeChargeSkill.chargeInterval > 0
                ? Math.max(0, Math.min(1, 1 - unit.skillChargeTimer / timeChargeSkill.chargeInterval))
                : 0;
            const activeProgress =
              unitSkill && unitSkill.duration > 0
                ? Math.max(0, Math.min(1, unit.skillActiveTimer / unitSkill.duration))
                : 0;
            let tier1Filled = 0;
            let tier2Filled = 0;
            // 绿层（第 2 次）与紫层（第 3 次）只对储存上限达标的单位出现
            const hasTier2 = (timeChargeSkill?.maxCharges ?? 1) >= 2;
            if (unit.skillActiveTimer > 0) {
              // 开启中：消耗最新充好的一层（绿优先，10 格自然回落到 0）；剩余次数保持橙色满格
              if (unit.skillCharges >= 1 && hasTier2) {
                tier1Filled = segmentsPerCharge;
                tier2Filled = activeProgress * segmentsPerCharge;
              } else {
                tier1Filled = activeProgress * segmentsPerCharge;
              }
            } else if (timeChargeSkill) {
              // 充能中：已满次数橙色满格，当前在充的一次按进度逐格增加（第 2 次以绿色覆盖）
              if (hasTier2 && unit.skillCharges >= 2) {
                tier1Filled = segmentsPerCharge;
                tier2Filled = segmentsPerCharge;
              } else if (hasTier2 && unit.skillCharges === 1) {
                tier1Filled = segmentsPerCharge;
                tier2Filled = chargeProgress * segmentsPerCharge;
              } else {
                tier1Filled = unit.skillCharges >= 1 ? segmentsPerCharge : chargeProgress * segmentsPerCharge;
                tier2Filled = 0;
              }
            } else if (attackChargeSkill) {
              tier1Filled = unit.skillAttackProgress *
                (attackChargeSkill.hudSegments / attackChargeSkill.attacksPerCharge);
            }
            return (
              <span
                key={`battle-hud-unit-${unit.id}`}
                className="battle-hud battle-hud-anchor battle-hud-friendly"
                data-battle-hud="friendly-status"
                data-world-x={unit.x}
                data-world-y={unit.y}
                style={{
                  left: `${worldLeftPercent(unit.x, level.cols)}%`,
                  top: `${worldTopPercent(unit.y, level.rows)}%`,
                }}
              >
                <i className="unit-hp-icon battle-hud-item" data-hud-part="health-icon" />
                <span className="friendly-hp battle-hud-item battle-hud-health" data-hud-part="health">
                  <i style={{ width: `${Math.max(0, (unit.hp / unit.maxHp) * 100)}%` }} />
                </span>
                <b className="unit-level battle-hud-item battle-hud-level" data-hud-part="level">
                  {unit.level}
                </b>
                {unitSkill && (
                  <>
                    <i className="unit-skill-icon battle-hud-item" data-hud-part="skill-icon" />
                    <span
                      className="skill-charge-bar battle-hud-item battle-hud-charges"
                      data-hud-part="skill-charges"
                      data-charge-mode={unitSkill.chargeMode}
                    >
                      <i className="skill-charge-fill" style={{ width: `${tier1Filled * 10}%` }} />
                      {hasTier2 && (
                        <i className="skill-charge-fill skill-charge-fill-tier2" style={{ width: `${tier2Filled * 10}%` }} />
                      )}
                    </span>
                  </>
                )}
                {unit.skillNameTimer > 0 && unitSkill && (
                  <span className="skill-name-label battle-hud-item" data-hud-part="skill-name">
                    {unitSkill.name}
                  </span>
                )}
                {canUpgrade && (
                  <i className="unit-upgrade-prompt battle-hud-item battle-hud-upgrade" data-hud-part="upgrade-ready" />
                )}
              </span>
            );
          })}
          {battle.enemies.map((enemy) => {
            const pos = pointAt(enemyPath(level, enemy), enemy.progress);
            const blockOffset = blockedEnemyOffsets.get(enemy.id) ?? 0;
            const baseTop = worldTopPercent(pos.y, level.rows);
            return (
              <span
                key={`battle-hud-enemy-${enemy.id}`}
                className={`battle-hud battle-hud-anchor battle-hud-enemy battle-hud-enemy-${enemy.kind}`}
                data-battle-hud="enemy-status"
                data-character-area={ENEMY_STATS[enemy.kind].character_area}
                data-world-x={pos.x.toFixed(3)}
                data-world-y={pos.y.toFixed(3)}
                data-block-offset={blockOffset}
                data-block-arrival-order={enemy.blockArrivalOrder}
                data-terrain-blocked={enemy.terrainBlocked || undefined}
                style={{
                  left: `${worldLeftPercent(pos.x, level.cols)}%`,
                  top: blockOffset > 0 ? `calc(${baseTop}% + ${blockOffset}px)` : `${baseTop}%`,
                }}
              >
                <span className="enemy-hp battle-hud-item battle-hud-health" data-hud-part="health">
                  <i style={{ width: `${Math.max(0, (enemy.hp / enemy.maxHp) * 100)}%` }} />
                </span>
                {enemy.hitNumbers.map((hit, index) => (
                  <span
                    key={hit.id}
                    className="damage-number battle-hud-item battle-hud-damage"
                    data-hud-part="damage"
                    data-hit-index={index}
                    style={{ "--hit-stack": index } as CSSProperties}
                  >
                    -{Math.round(hit.value)} HP
                  </span>
                ))}
              </span>
            );
          })}
          {pendingDeployment && (
            <span
              className="battle-hud battle-hud-anchor battle-hud-pending"
              data-battle-hud="deployment-status"
              style={{
                left: `${worldLeftPercent(pendingDeployment.x, level.cols)}%`,
                top: `${worldTopPercent(pendingDeployment.y, level.rows)}%`,
              }}
            >
              <small className="battle-hud-item" data-hud-part="deployment-hint">
                {UNIT_DATA[pendingDeployment.kind].tachie_left !== null
                  ? "待确认 · 按住当前格拖动调整朝向"
                  : "待确认"}
              </small>
            </span>
          )}
        </div>
      </div>
      <div className="map-ui-world" data-battle-hud="map-interaction-overlay">
        <div className="map-ui-grid">{skillPanel}</div>
      </div>
      </div>
      {mapCanPan && (
        <button
          ref={mapJoystickRef}
          type="button"
          className={`map-pan-control ${mapJoystickActive ? "map-pan-control-active" : ""}`}
          data-battle-hud="map-pan-control"
          aria-label="地图移动摇杆；也可使用方向键"
          onPointerDown={beginMapJoystick}
          onPointerMove={moveMapJoystick}
          onPointerUp={endMapJoystick}
          onPointerCancel={endMapJoystick}
          onLostPointerCapture={endMapJoystick}
          onKeyDown={moveMapWithKeyboard}
          onClick={(event) => event.stopPropagation()}
        >
          <span className="map-pan-control-label" aria-hidden="true">拖拽移图</span>
          <span className="map-pan-control-ring" aria-hidden="true" />
          <span
            className="map-pan-control-stick"
            aria-hidden="true"
            style={{
              transform: `translate(-50%, -50%) translate(${mapJoystickVector.x * MAP_JOYSTICK_TRAVEL_PX}px, ${mapJoystickVector.y * MAP_JOYSTICK_TRAVEL_PX}px)`,
            }}
          />
        </button>
      )}
    </div>
  );
}

export function Game() {
  const [screen, setScreen] = useState<Screen>("menu");
  const [audioSettings, setAudioSettings] = useState<AudioSettings>(initialAudioSettings);
  const [displayResolution, setDisplayResolution] = useState<DisplayResolution>(initialDisplayResolution);
  const [level, setLevel] = useState<Level>(LEVELS[0]);
  const [difficulty, setDifficulty] = useState<Difficulty>("normal");
  // 部署上限 = 地图上限 + 难度修正（一般 +1、突袭不变、绝境 -1）
  const maxDeployments = level.maxDeployments + DIFFICULTY_DEPLOYMENT_MODIFIER[difficulty];
  const [battle, setBattle] = useState<Battle>(() => freshBattle(LEVELS[0]));
  const [selectedKind, setSelectedKind] = useState<UnitKind | null>(null);
  const [selectedUnit, setSelectedUnit] = useState<number | null>(null);
  const [skillPanelOpen, setSkillPanelOpen] = useState(false);
  const skillPanelRef = useRef<HTMLElement | null>(null);
  const battleScreenRef = useRef<HTMLElement | null>(null);
  const [pendingDeployment, setPendingDeployment] = useState<PendingDeployment | null>(null);
  const [settingsReturnTo, setSettingsReturnTo] = useState<"menu" | "battle">("menu");
  const [briefOpen, setBriefOpen] = useState(true);
  const [draggingKind, setDraggingKind] = useState<UnitKind | null>(null);
  const [dragCell, setDragCell] = useState<DragCell | null>(null);
  const [dragPointer, setDragPointer] = useState<{ x: number; y: number } | null>(null);
  const [speed, setSpeed] = useState<GameSpeed>(1);
  const [guardianPlaying, setGuardianPlaying] = useState(false);
  const [notice, setNotice] = useState(
    `初始 ${INITIAL_DP} DP · ×1 每秒恢复 ${DP_REGEN_PER_SECOND.toFixed(2)} DP · 击杀敌人获得资金`,
  );
  const enemyId = useRef(1);
  const enemyBlockArrivalOrder = useRef(1);
  const unitId = useRef(1);
  const effectId = useRef(1);
  const kimchiVariantRef = useRef(0);
  const guardianAudioRef = useRef<HTMLAudioElement | null>(null);
  const guardianCryAudioRef = useRef<HTMLAudioElement | null>(null);
  const violaAudioRef = useRef<HTMLAudioElement | null>(null);
  const violaPhase2AudioRef = useRef<HTMLAudioElement | null>(null);
  const cowComeSpawnAudioRef = useRef<HTMLAudioElement | null>(null);
  const cowComeDeathAudioRef = useRef<HTMLAudioElement | null>(null);
  const dingdongSpawnAudioRef = useRef<HTMLAudioElement | null>(null);
  const shuodedaoliSpawnAudioRef = useRef<HTMLAudioElement | null>(null);
  const lanlaoSpawnAudioRef = useRef<HTMLAudioElement | null>(null);
  const battleBgmAudioRef = useRef<HTMLAudioElement | null>(null);
  const victoryAudioRef = useRef<HTMLAudioElement | null>(null);
  const defeatAudioRef = useRef<HTMLAudioElement | null>(null);
  const deploymentErrorAudioRef = useRef<HTMLAudioElement | null>(null);
  const coinDropAudioRef = useRef<HTMLAudioElement | null>(null);
  const koreaArmySkillAudioByUnitRef = useRef(new Map<number, HTMLAudioElement>());
  const guardianAudioPausedByBattleRef = useRef(false);
  const violaAudioCueStateRef = useRef<BattleAudioCueState>({ lastCue: 0, pausedByBattle: false });
  const violaPhase2AudioCueStateRef = useRef<BattleAudioCueState>({ lastCue: 0, pausedByBattle: false });
  const cowComeSpawnAudioCueStateRef = useRef<BattleAudioCueState>({ lastCue: 0, pausedByBattle: false });
  const cowComeDeathAudioCueStateRef = useRef<BattleAudioCueState>({ lastCue: 0, pausedByBattle: false });
  const dingdongSpawnAudioCueStateRef = useRef<BattleAudioCueState>({ lastCue: 0, pausedByBattle: false });
  const shuodedaoliSpawnAudioCueStateRef = useRef<BattleAudioCueState>({ lastCue: 0, pausedByBattle: false });
  const lanlaoSpawnAudioCueStateRef = useRef<BattleAudioCueState>({ lastCue: 0, pausedByBattle: false });
  const gateBreachAudioCueStateRef = useRef<BattleAudioCueState>({ lastCue: 0, pausedByBattle: false });
  const battleRef = useRef(battle);
  const levelRef = useRef(level);
  const dragOriginRef = useRef<{ kind: UnitKind; x: number; y: number; pointerId: number } | null>(null);
  const draggingKindRef = useRef<UnitKind | null>(null);
  const pendingDeploymentRef = useRef<PendingDeployment | null>(null);
  const directionPointerIdRef = useRef<number | null>(null);
  const dragFrameRef = useRef<number | null>(null);
  const latestDragPointerRef = useRef<{ clientX: number; clientY: number } | null>(null);
  const lastDragCellKeyRef = useRef<string | null>(null);
  const suppressCardClickRef = useRef(false);

  const stopBattleAudio = useCallback(() => {
    [
      guardianAudioRef.current,
      guardianCryAudioRef.current,
      violaAudioRef.current,
      violaPhase2AudioRef.current,
      cowComeSpawnAudioRef.current,
      cowComeDeathAudioRef.current,
      dingdongSpawnAudioRef.current,
      shuodedaoliSpawnAudioRef.current,
      lanlaoSpawnAudioRef.current,
      battleBgmAudioRef.current,
      victoryAudioRef.current,
      defeatAudioRef.current,
      deploymentErrorAudioRef.current,
    ].forEach((audio) => {
      if (!audio) return;
      audio.pause();
      audio.currentTime = 0;
    });
    for (const audio of koreaArmySkillAudioByUnitRef.current.values()) {
      audio.pause();
      audio.currentTime = 0;
    }
    koreaArmySkillAudioByUnitRef.current.clear();
    guardianAudioPausedByBattleRef.current = false;
  }, []);

  useEffect(() => {
    window.localStorage.setItem(AUDIO_SETTINGS_STORAGE_KEY, JSON.stringify(audioSettings));
  }, [audioSettings]);

  useEffect(() => {
    window.localStorage.setItem(DISPLAY_SETTINGS_STORAGE_KEY, displayResolution);
    const preset = DISPLAY_RESOLUTIONS.find((item) => item.id === displayResolution);
    if (preset && window.desktopDisplay) {
      void window.desktopDisplay.setResolution(preset.width, preset.height);
    }
  }, [displayResolution]);

  useEffect(() => {
    battleRef.current = battle;
    levelRef.current = level;
  }, [battle, level]);

  useEffect(() => {
    const guardianAudio = new Audio(anonSugarLaughAudioUrl);
    const guardianCryAudio = new Audio(anonSugarCryAudioUrl);
    const violaAudio = new Audio(violaSpawnAudioUrl);
    const violaPhase2Audio = new Audio(violaLaughVoiceAudioUrl);
    const cowComeSpawnAudio = new Audio(cowComeSpawnAudioUrl);
    const cowComeDeathAudio = new Audio(cowComeDeathAudioUrl);
    const dingdongSpawnAudio = new Audio(dingdongSpawnAudioUrl);
    const shuodedaoliSpawnAudio = new Audio(shuodedaoliSpawnAudioUrl);
    const lanlaoSpawnAudio = new Audio(lanlaoSpawnAudioUrl);
    const battleBgmAudio = new Audio(BGM_TRACKS[DEFAULT_AUDIO_SETTINGS.bgmTrack] ?? "");
    const victoryAudio = new Audio(victoryJingleAudioUrl);
    const defeatAudio = new Audio(defeatAudioUrl);
    const deploymentErrorAudio = new Audio(deploymentErrorAudioUrl);
    const coinDropAudio = new Audio(coinDropAudioUrl);
    guardianAudio.preload = "auto";
    guardianCryAudio.preload = "auto";
    violaAudio.preload = "auto";
    violaPhase2Audio.preload = "auto";
    cowComeSpawnAudio.preload = "auto";
    cowComeDeathAudio.preload = "auto";
    dingdongSpawnAudio.preload = "auto";
    shuodedaoliSpawnAudio.preload = "auto";
    lanlaoSpawnAudio.preload = "auto";
    battleBgmAudio.preload = "auto";
    victoryAudio.preload = "auto";
    defeatAudio.preload = "auto";
    deploymentErrorAudio.preload = "auto";
    coinDropAudio.preload = "auto";
    battleBgmAudio.loop = true;
    battleBgmAudio.volume = bgmVolumeFromSettings(DEFAULT_AUDIO_SETTINGS);
    victoryAudio.volume = mixedAudioVolume(DEFAULT_AUDIO_SETTINGS.system, DEFAULT_AUDIO_SETTINGS.master);
    defeatAudio.volume = mixedAudioVolume(DEFAULT_AUDIO_SETTINGS.system, DEFAULT_AUDIO_SETTINGS.master);
    deploymentErrorAudio.volume = mixedAudioVolume(DEFAULT_AUDIO_SETTINGS.system, DEFAULT_AUDIO_SETTINGS.master);
    coinDropAudio.volume = mixedAudioVolume(DEFAULT_AUDIO_SETTINGS.system, DEFAULT_AUDIO_SETTINGS.master);
    [
      guardianAudio,
      guardianCryAudio,
      violaAudio,
      violaPhase2Audio,
      cowComeSpawnAudio,
      cowComeDeathAudio,
      lanlaoSpawnAudio,
    ].forEach((audio) => {
      audio.volume = mixedAudioVolume(DEFAULT_AUDIO_SETTINGS.character, DEFAULT_AUDIO_SETTINGS.master);
    });
    dingdongSpawnAudio.volume = mixedAudioVolume(
      DEFAULT_AUDIO_SETTINGS.character,
      DEFAULT_AUDIO_SETTINGS.master,
      DINGDONG_VOLUME_SCALE,
    );
    shuodedaoliSpawnAudio.volume = mixedAudioVolume(
      DEFAULT_AUDIO_SETTINGS.character,
      DEFAULT_AUDIO_SETTINGS.master,
      SHUODEDAOLI_VOLUME_SCALE,
    );
    const startGuardianRotation = () => setGuardianPlaying(true);
    const stopGuardianRotation = () => setGuardianPlaying(false);
    guardianAudio.addEventListener("play", startGuardianRotation);
    guardianAudio.addEventListener("ended", stopGuardianRotation);
    guardianAudio.addEventListener("pause", stopGuardianRotation);
    guardianAudioRef.current = guardianAudio;
    guardianCryAudioRef.current = guardianCryAudio;
    violaAudioRef.current = violaAudio;
    violaPhase2AudioRef.current = violaPhase2Audio;
    cowComeSpawnAudioRef.current = cowComeSpawnAudio;
    cowComeDeathAudioRef.current = cowComeDeathAudio;
    dingdongSpawnAudioRef.current = dingdongSpawnAudio;
    shuodedaoliSpawnAudioRef.current = shuodedaoliSpawnAudio;
    lanlaoSpawnAudioRef.current = lanlaoSpawnAudio;
    battleBgmAudioRef.current = battleBgmAudio;
    victoryAudioRef.current = victoryAudio;
    defeatAudioRef.current = defeatAudio;
    deploymentErrorAudioRef.current = deploymentErrorAudio;
    coinDropAudioRef.current = coinDropAudio;
    return () => {
      guardianAudio.removeEventListener("play", startGuardianRotation);
      guardianAudio.removeEventListener("ended", stopGuardianRotation);
      guardianAudio.removeEventListener("pause", stopGuardianRotation);
      guardianAudio.pause();
      guardianCryAudio.pause();
      violaAudio.pause();
      violaPhase2Audio.pause();
      cowComeSpawnAudio.pause();
      cowComeDeathAudio.pause();
      dingdongSpawnAudio.pause();
      shuodedaoliSpawnAudio.pause();
      lanlaoSpawnAudio.pause();
      battleBgmAudio.pause();
      battleBgmAudio.currentTime = 0;
      victoryAudio.pause();
      defeatAudio.pause();
      deploymentErrorAudio.pause();
      coinDropAudio.pause();
      guardianAudioRef.current = null;
      guardianCryAudioRef.current = null;
      violaAudioRef.current = null;
      violaPhase2AudioRef.current = null;
      cowComeSpawnAudioRef.current = null;
      cowComeDeathAudioRef.current = null;
      dingdongSpawnAudioRef.current = null;
      shuodedaoliSpawnAudioRef.current = null;
      lanlaoSpawnAudioRef.current = null;
      battleBgmAudioRef.current = null;
      victoryAudioRef.current = null;
      defeatAudioRef.current = null;
      deploymentErrorAudioRef.current = null;
      coinDropAudioRef.current = null;
    };
  }, []);

  useEffect(() => {
    if (battleBgmAudioRef.current) {
      battleBgmAudioRef.current.volume = bgmVolumeFromSettings(audioSettings);
    }
    if (victoryAudioRef.current) {
      victoryAudioRef.current.volume = mixedAudioVolume(audioSettings.system, audioSettings.master);
    }
    if (defeatAudioRef.current) {
      defeatAudioRef.current.volume = mixedAudioVolume(audioSettings.system, audioSettings.master);
    }
    if (deploymentErrorAudioRef.current) {
      deploymentErrorAudioRef.current.volume = mixedAudioVolume(audioSettings.system, audioSettings.master);
    }
    if (coinDropAudioRef.current) {
      coinDropAudioRef.current.volume = mixedAudioVolume(audioSettings.system, audioSettings.master);
    }
    [
      guardianAudioRef.current,
      guardianCryAudioRef.current,
      violaAudioRef.current,
      violaPhase2AudioRef.current,
      cowComeSpawnAudioRef.current,
      cowComeDeathAudioRef.current,
      lanlaoSpawnAudioRef.current,
    ].forEach((audio) => {
      if (audio) audio.volume = mixedAudioVolume(audioSettings.character, audioSettings.master);
    });
    if (dingdongSpawnAudioRef.current) {
      dingdongSpawnAudioRef.current.volume = mixedAudioVolume(
        audioSettings.character,
        audioSettings.master,
        DINGDONG_VOLUME_SCALE,
      );
    }
    if (shuodedaoliSpawnAudioRef.current) {
      shuodedaoliSpawnAudioRef.current.volume = mixedAudioVolume(
        audioSettings.character,
        audioSettings.master,
        SHUODEDAOLI_VOLUME_SCALE,
      );
    }
  }, [audioSettings]);

  const playDeploymentError = useCallback(() => {
    const audio = deploymentErrorAudioRef.current;
    if (!audio) return;
    audio.pause();
    audio.currentTime = 0;
    void audio.play().catch(() => {
      setNotice("部署点不足；错误提示音播放失败，请检查浏览器声音权限");
    });
  }, []);

  const playCoinDrop = useCallback(() => {
    const audio = coinDropAudioRef.current;
    if (!audio) return;
    audio.pause();
    audio.currentTime = 0;
    void audio.play().catch(() => {
      setNotice("升级音效播放失败，请检查浏览器声音权限");
    });
  }, []);

  // 切换 BGM 曲目：更新 src 并在播放中时重播
  useEffect(() => {
    const audio = battleBgmAudioRef.current;
    if (!audio) return;
    const url = BGM_TRACKS[audioSettings.bgmTrack];
    if (!url || audio.src === url) return;
    audio.src = url;
    audio.currentTime = 0;
    if (!audio.paused) {
      void audio.play().catch(() => {
        setNotice("BGM 曲目切换播放失败，请检查浏览器声音权限");
      });
    }
  }, [audioSettings.bgmTrack]);

  // BGM 与音效不参与游戏倍速播放，始终保持 1×（默认速率）

  useEffect(() => {
    const audio = battleBgmAudioRef.current;
    if (!audio) return;

    if (
      screen !== "battle" ||
      battle.phase === "ready" ||
      battle.phase === "victory" ||
      battle.phase === "defeat"
    ) {
      audio.pause();
      audio.currentTime = 0;
      return;
    }

    if (battle.phase === "paused") {
      audio.pause();
      return;
    }

    if (audio.paused) {
      void audio.play().catch(() => {
        setNotice("战斗 BGM 播放失败；请点击开始行动，并检查浏览器声音权限");
      });
    }
  }, [battle.phase, screen]);

  // 关卡结算音效：胜利 / 失败时播放对应音效
  useEffect(() => {
    if (battle.phase === "victory") {
      const audio = victoryAudioRef.current;
      if (!audio) return;
      audio.pause();
      audio.currentTime = 0;
      void audio.play().catch(() => {
        setNotice("结算音效播放失败，请检查浏览器声音权限或音频文件");
      });
    } else if (battle.phase === "defeat") {
      const audio = defeatAudioRef.current;
      if (!audio) return;
      audio.pause();
      audio.currentTime = 0;
      void audio.play().catch(() => {
        setNotice("结算音效播放失败，请检查浏览器声音权限或音频文件");
      });
    }
  }, [battle.phase]);

  // 任务简报：每次进入战斗先展开一次，几秒后自动收纳为按钮
  useEffect(() => {
    if (screen !== "battle") return;
    let closeTimer: number | undefined;
    const openTimer = window.setTimeout(() => {
      setBriefOpen(true);
      closeTimer = window.setTimeout(() => setBriefOpen(false), 3500);
    }, 0);
    return () => {
      window.clearTimeout(openTimer);
      if (closeTimer !== undefined) window.clearTimeout(closeTimer);
    };
  }, [screen]);

  useEffect(() => {
    if (screen === "battle") return;
    stopBattleAudio();
  }, [screen, stopBattleAudio]);

  useEffect(() => {
    const audio = guardianAudioRef.current;
    if (!audio) return;

    if (battle.phase === "paused") {
      guardianAudioPausedByBattleRef.current = !audio.paused && !audio.ended;
      audio.pause();
      return;
    }

    if (battle.phase === "playing" && guardianAudioPausedByBattleRef.current) {
      guardianAudioPausedByBattleRef.current = false;
      void audio.play().catch(() => {
        setNotice("爱音语音继续播放失败，请检查浏览器声音权限");
      });
    }
  }, [battle.phase]);

  useEffect(() => {
    if (
      battle.phase !== "paused" &&
      battle.gateBreachCue > gateBreachAudioCueStateRef.current.lastCue
    ) guardianAudioRef.current?.pause();
  }, [battle.gateBreachCue, battle.phase]);

  useBattleEventAudio(
    violaAudioRef,
    battle.violaSpawnCue,
    battle.phase,
    screen === "battle",
    violaAudioCueStateRef,
    "Viola 已出场；语音被浏览器的自动播放策略拦截",
    "Viola 登场语音继续播放失败，请检查浏览器声音权限",
    setNotice,
  );
  useBattleEventAudio(
    cowComeSpawnAudioRef,
    battle.cowComeSpawnCue,
    battle.phase,
    screen === "battle",
    cowComeSpawnAudioCueStateRef,
    "牛来已出场；语音被浏览器的自动播放策略拦截",
    "牛来登场语音继续播放失败，请检查浏览器声音权限",
    setNotice,
  );
  useBattleEventAudio(
    cowComeDeathAudioRef,
    battle.cowComeDeathCue,
    battle.phase,
    screen === "battle",
    cowComeDeathAudioCueStateRef,
    "牛来已被击败；语音被浏览器的自动播放策略拦截",
    "牛来死亡语音继续播放失败，请检查浏览器声音权限",
    setNotice,
  );
  useBattleEventAudio(
    dingdongSpawnAudioRef,
    battle.dingdongSpawnCue,
    battle.phase,
    screen === "battle",
    dingdongSpawnAudioCueStateRef,
    "叮咚鸡已出场；语音被浏览器的自动播放策略拦截",
    "叮咚鸡登场语音继续播放失败，请检查浏览器声音权限",
    setNotice,
  );
  useBattleEventAudio(
    shuodedaoliSpawnAudioRef,
    battle.shuodedaoliSpawnCue,
    battle.phase,
    screen === "battle",
    shuodedaoliSpawnAudioCueStateRef,
    "说的道理已出场；语音被浏览器的自动播放策略拦截",
    "说的道理登场语音继续播放失败，请检查浏览器声音权限",
    setNotice,
  );
  useBattleEventAudio(
    lanlaoSpawnAudioRef,
    battle.lanlaoSpawnCue,
    battle.phase,
    screen === "battle",
    lanlaoSpawnAudioCueStateRef,
    "揽佬已出场；语音被浏览器的自动播放策略拦截",
    "揽佬登场语音继续播放失败，请检查浏览器声音权限",
    setNotice,
  );
  useBattleEventAudio(
    guardianCryAudioRef,
    battle.gateBreachCue,
    battle.phase,
    screen === "battle",
    gateBreachAudioCueStateRef,
    "蓝门遭到突破；哭声被浏览器的自动播放策略拦截",
    "蓝门突破语音继续播放失败，请检查浏览器声音权限",
    setNotice,
  );
  useBattleEventAudio(
    violaPhase2AudioRef,
    battle.violaPhase2Cue,
    battle.phase,
    screen === "battle",
    violaPhase2AudioCueStateRef,
    "薇欧拉进入转场；笑声被浏览器的自动播放策略拦截",
    "薇欧拉转场笑声继续播放失败，请检查浏览器声音权限",
    setNotice,
  );

  const tacticalSlowMotionActive =
    battle.phase === "playing" &&
    Boolean(
      pendingDeployment ||
      draggingKind ||
      selectedUnit !== null ||
      (selectedKind && battle.dp >= UNIT_DATA[selectedKind].cost),
    );
  const battlePlaybackRate = tacticalSlowMotionActive
    ? TACTICAL_INSPECTION_PLAYBACK_RATE
    : speed;
  const battleAnimationPlaybackRate = battle.phase === "paused" ? 0 : battlePlaybackRate;
  useBattleAnimationRate(
    battleScreenRef,
    screen === "battle",
    battleAnimationPlaybackRate,
  );

  useEffect(() => {
    const audioByUnit = koreaArmySkillAudioByUnitRef.current;
    const battleCanKeepSkillAudio =
      screen === "battle" &&
      (battle.phase === "playing" || battle.phase === "paused");
    const activeUnitIds = new Set(
      battleCanKeepSkillAudio
        ? battle.units
            .filter(
              (unit) =>
                unit.kind === "korea_army" &&
                unit.hp > 0 &&
                unit.skillActiveTimer > 0,
            )
            .map((unit) => unit.id)
        : [],
    );

    for (const [unitId, audio] of audioByUnit) {
      if (activeUnitIds.has(unitId)) continue;
      stopAndRewindAudio(audio);
      audioByUnit.delete(unitId);
    }

    for (const unitId of activeUnitIds) {
      let audio = audioByUnit.get(unitId);
      if (!audio) {
        audio = new Audio(koreaArmyOverdriveAudioUrl);
        audio.preload = "auto";
        audio.loop = true;
        audioByUnit.set(unitId, audio);
      }
      audio.volume = mixedAudioVolume(audioSettings.character, audioSettings.master);
      setAudioPlaybackRateSafely(audio, 1);

      if (battle.phase === "paused") {
        audio.pause();
      } else if (battle.phase === "playing" && audio.paused) {
        void audio.play().catch(() => {
          setNotice("一空输技能音效播放失败，请检查浏览器声音权限");
        });
      }
    }
  }, [
    audioSettings.character,
    audioSettings.master,
    battle.phase,
    battle.units,
    screen,
  ]);

  const enterLevel = useCallback((nextLevel: Level, nextDifficulty: Difficulty = "normal") => {
    setLevel(nextLevel);
    setDifficulty(nextDifficulty);
    setBattle(freshBattle(nextLevel));
    setSelectedKind(null);
    setSelectedUnit(null);
    setPendingDeployment(null);
    setDraggingKind(null);
    setDragCell(null);
    setDragPointer(null);
    setSpeed(1);
    setGuardianPlaying(false);
    setNotice(`初始 ${INITIAL_DP} DP · ×1 每秒恢复 ${DP_REGEN_PER_SECOND.toFixed(2)} DP · 击杀敌人获得资金`);
    guardianAudioPausedByBattleRef.current = false;
    violaAudioCueStateRef.current = { lastCue: 0, pausedByBattle: false };
    violaPhase2AudioCueStateRef.current = { lastCue: 0, pausedByBattle: false };
    cowComeSpawnAudioCueStateRef.current = { lastCue: 0, pausedByBattle: false };
    cowComeDeathAudioCueStateRef.current = { lastCue: 0, pausedByBattle: false };
    dingdongSpawnAudioCueStateRef.current = { lastCue: 0, pausedByBattle: false };
    shuodedaoliSpawnAudioCueStateRef.current = { lastCue: 0, pausedByBattle: false };
    lanlaoSpawnAudioCueStateRef.current = { lastCue: 0, pausedByBattle: false };
    gateBreachAudioCueStateRef.current = { lastCue: 0, pausedByBattle: false };
    stopBattleAudio();
    enemyId.current = 1;
    enemyBlockArrivalOrder.current = 1;
    unitId.current = 1;
    effectId.current = 1;
    setScreen("battle");
  }, [stopBattleAudio]);

  const leaveBattle = useCallback(() => {
    const resetBattle = freshBattle(levelRef.current);
    battleRef.current = resetBattle;
    setBattle(resetBattle);
    setSelectedKind(null);
    setSelectedUnit(null);
    setPendingDeployment(null);
    setDraggingKind(null);
    setDragCell(null);
    setDragPointer(null);
    draggingKindRef.current = null;
    dragOriginRef.current = null;
    violaAudioCueStateRef.current = { lastCue: 0, pausedByBattle: false };
    violaPhase2AudioCueStateRef.current = { lastCue: 0, pausedByBattle: false };
    cowComeSpawnAudioCueStateRef.current = { lastCue: 0, pausedByBattle: false };
    cowComeDeathAudioCueStateRef.current = { lastCue: 0, pausedByBattle: false };
    dingdongSpawnAudioCueStateRef.current = { lastCue: 0, pausedByBattle: false };
    shuodedaoliSpawnAudioCueStateRef.current = { lastCue: 0, pausedByBattle: false };
    lanlaoSpawnAudioCueStateRef.current = { lastCue: 0, pausedByBattle: false };
    gateBreachAudioCueStateRef.current = { lastCue: 0, pausedByBattle: false };
    stopBattleAudio();
    setScreen("levels");
  }, [stopBattleAudio]);

  const playGuardianLaugh = useCallback(() => {
    if (battleRef.current.phase === "paused") {
      setNotice("行动暂停中，爱音唱片与语音已停止");
      return;
    }
    const audio = guardianAudioRef.current;
    if (!audio) return;

    audio.pause();
    audio.currentTime = 0;
    setNotice("蓝门防守员 · 爱音唐笑");
    void audio.play().catch(() => {
      setNotice("语音播放失败，请检查浏览器声音权限或音频文件");
    });

    // 从蓝门向红门（敌方出生点）方向射出一颗糖果，飞行 5 格后消失
    const battleNow = battleRef.current;
    const candyWave = level.waves[battleNow.currentWave] ?? level.waves[0];
    const candyPath = candyWave.routes[0].path;
    const [spawnX, spawnY] = candyPath[0];
    const gatePath = candyPath[candyPath.length - 1];
    const fromX = gatePath[0];
    const fromY = gatePath[1];
    const toX = spawnX;
    const toY = spawnY;
    const travelLength = Math.hypot(toX - fromX, toY - fromY);
    if (travelLength > 0) {
      const candy: CandyProjectile = {
        id: effectId.current++,
        atk_type: CANDY_ATTACK.atk_type,
        x: fromX,
        y: fromY,
        dirX: (toX - fromX) / travelLength,
        dirY: (toY - fromY) / travelLength,
        remaining: CANDY_DISTANCE,
        hitIds: [],
      };
      setBattle((current) => ({ ...current, candies: [...current.candies, candy] }));
    }
  }, [level]);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setSelectedKind(null);
        setSelectedUnit(null);
        setPendingDeployment(null);
        setDraggingKind(null);
        setDragCell(null);
        setDragPointer(null);
        draggingKindRef.current = null;
        dragOriginRef.current = null;
      }
      if (event.code === "Space" && screen === "battle") {
        event.preventDefault();
        setBattle((current) => ({
          ...current,
          phase:
            current.phase === "playing"
              ? "paused"
              : current.phase === "paused"
                ? "playing"
                : current.phase,
        }));
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [screen]);

  useEffect(() => {
    if (screen !== "battle" || battle.phase !== "playing") return;
    // 逻辑帧率：33ms ≈ 30 FPS（此前 80ms 约 12.5 FPS，移动观感卡顿）
    const tickMs = 33;
    const timer = window.setInterval(() => {
      const realDt = tickMs / 1000;
      const visualDt = realDt * battlePlaybackRate;
      const dt = visualDt * GAME_SPEED_UNIT;
      setBattle((current) => {
        if (current.phase !== "playing") return current;

        const elapsedTime = current.elapsedTime + visualDt;
        const dp = Math.min(MAX_DP, current.dp + visualDt * DP_REGEN_PER_SECOND);
        if (current.routePreview !== null) {
          const routePreview = current.routePreview + visualDt / ROUTE_PREVIEW_DURATION;
          if (routePreview < 1) return { ...current, elapsedTime, dp, routePreview };
          return {
            ...current,
            elapsedTime,
            dp,
            routePreview: null,
            spawnClock: 0,
          };
        }

        let currentWave = current.currentWave;
        let spawnedInWave = current.spawnedInWave;
        let spawnClock = current.spawnClock + dt;
        let waveBreak = current.waveBreak;
        let routePreview: number | null = current.routePreview;
        let spawned = current.spawned;
        let money = current.money;
        let violaSpawnCue = current.violaSpawnCue;
        let violaPhase2Cue = current.violaPhase2Cue;
        let cowComeSpawnCue = current.cowComeSpawnCue;
        let cowComeDeathCue = current.cowComeDeathCue;
        let dingdongSpawnCue = current.dingdongSpawnCue;
        let shuodedaoliSpawnCue = current.shuodedaoliSpawnCue;
        let lanlaoSpawnCue = current.lanlaoSpawnCue;
        let gateBreachCue = current.gateBreachCue;
        // 死亡特效：上一帧的 dying 计时递减，到期的移除
        const dying = current.dying
          .map((d) => ({ ...d, timer: d.timer - dt }))
          .filter((d) => d.timer > 0);
        const enemies = current.enemies.map((enemy) => ({
          ...enemy,
          attackCooldown: Math.max(0, enemy.attackCooldown - dt),
          attackTimer: Math.max(0, enemy.attackTimer - dt),
          skillTimer: Math.max(0, enemy.skillTimer - dt),
          molotovCooldown: Math.max(0, enemy.molotovCooldown - dt),
          hitNumbers: enemy.hitNumbers
            .map((hit) => ({ ...hit, timer: hit.timer - dt }))
            .filter((hit) => hit.timer > 0),
        }));

        const wave = level.waves[currentWave];
        const scheduledSpawn = wave.spawns[spawnedInWave];
        if (scheduledSpawn && spawnClock >= scheduledSpawn.at) {
          const profile = enemyProfileFor(level, scheduledSpawn.enemy, difficulty);
          enemies.push({
            id: enemyId.current++,
            kind: profile.kind,
            waveIndex: currentWave,
            routeId: scheduledSpawn.route,
            progress: 0,
            hp: profile.hp,
            maxHp: profile.hp,
            speed: profile.speed,
            variant: profile.variant,
            attack: profile.attack,
            attackInterval: profile.attackInterval,
            attackCooldown: 0.35 + (spawned % 3) * 0.12,
            attackTimer: 0,
            attackCount: 0,
            skillTimer: 0,
            molotovCooldown: profile.kind === "viola" ? VIOLA_MOLOTOV.initialCooldown : 0,
            blockCost: profile.blockCost,
            blockTieBreaker: Math.random(),
            blockedByUnitId: null,
            terrainBlocked: false,
            blockArrivalOrder: 0,
            reward: profile.reward,
            phase: 0,
            phaseTimer: 0,
            hitNumbers: [],
            def: profile.def,
          });
          if (profile.kind === "viola") violaSpawnCue += 1;
          if (profile.kind === "cowcome") cowComeSpawnCue += 1;
          if (profile.kind === "dingdong") dingdongSpawnCue += 1;
          if (profile.kind === "shuodedaoli") shuodedaoliSpawnCue += 1;
          if (profile.kind === "lanlao") lanlaoSpawnCue += 1;
          spawnedInWave += 1;
          spawned += 1;
        }

        // viola 阶段：一阶段（燃烧瓶）→ 转阶段（5 秒，0.5s 内回满、不可选中）→ 二阶段（笑声、立绘切换、攻击翻倍）
        for (const enemy of enemies) {
          if (enemy.kind !== "viola") continue;
          if (enemy.phase === 1) {
            // 转阶段：先在 0.5s 内把血量从 1 回满；所有我方选敌与伤害入口都会跳过该状态。
            if (enemy.hp < enemy.maxHp) {
              enemy.hp = Math.min(
                enemy.maxHp,
                enemy.hp + (enemy.maxHp - 1) * (dt / VIOLA_PHASE2.healDuration),
              );
            }
            enemy.phaseTimer -= dt;
            if (enemy.phaseTimer <= 0) {
              enemy.phase = 2;
              enemy.attack *= VIOLA_PHASE2.attackMultiplier;
              enemy.attackInterval = VIOLA_PHASE2.attackInterval;
              enemy.def += VIOLA_PHASE2.defBonus;
              violaPhase2Cue += 1; // 进入二阶段播放笑声语音
            }
          }
        }

        const units = current.units.map((unit) => {
          const unitSkill = UNIT_DATA[unit.kind].skill;
          const timeChargeSkill = unitSkill?.chargeMode === "time" ? unitSkill : null;
          let skillCharges = unit.skillCharges;
          let skillChargeTimer = Math.max(0, unit.skillChargeTimer - dt);
          if (
            timeChargeSkill &&
            unit.hp > 0 &&
            skillCharges < timeChargeSkill.maxCharges &&
            skillChargeTimer <= 0
          ) {
            skillCharges += 1;
            skillChargeTimer = timeChargeSkill.chargeInterval;
          }
          let skillActiveTimer = Math.max(0, unit.skillActiveTimer - dt);
          let skillNameTimer = Math.max(0, unit.skillNameTimer - dt);
          // 奶妈【坚毅祝福】自动开启：充能满且未生效时自动释放（无需玩家点击）
          if (
            unit.kind === "elf" &&
            unit.hp > 0 &&
            timeChargeSkill &&
            skillActiveTimer <= 0 &&
            skillCharges >= (timeChargeSkill.maxCharges ?? 1)
          ) {
            skillCharges -= 1;
            skillChargeTimer = timeChargeSkill.chargeInterval;
            skillActiveTimer = timeChargeSkill.duration;
            skillNameTimer = SKILL_NAME_LABEL_DURATION;
          }
          return {
            ...unit,
            cooldown: Math.max(0, unit.cooldown - dt),
            shotTimer: Math.max(0, unit.shotTimer - dt),
            hitTimer: Math.max(0, unit.hitTimer - dt),
            healTimer: Math.max(0, unit.healTimer - dt),
            defBuffTimer: Math.max(0, unit.defBuffTimer - dt),
            skillActiveTimer,
            skillNameTimer,
            skillCharges,
            skillChargeTimer,
            // 持续回复技能（RiNG红茶）：开启期间每 healInterval 秒回复 healAmount HP
            skillHealClock: (() => {
              const healSkill = UNIT_DATA[unit.kind].skill as
                | (Record<string, unknown> & { healInterval?: number })
                | null;
              if (
                unit.hp > 0 &&
                unit.skillActiveTimer > 0 &&
                healSkill &&
                typeof healSkill.healInterval === "number"
              ) {
                const next = unit.skillHealClock - dt;
                return next <= 0 ? healSkill.healInterval : next;
              }
              return 0;
            })(),
            // 自然回血：存活单位每秒恢复 FRIENDLY_HP_REGEN（上限为最大生命）
            hp: (() => {
              if (unit.hp <= 0) return unit.hp;
              let restored = FRIENDLY_HP_REGEN * dt;
              const healSkill = UNIT_DATA[unit.kind].skill as
                | (Record<string, unknown> & { healInterval?: number; healAmount?: number })
                | null;
              if (
                unit.skillActiveTimer > 0 &&
                healSkill &&
                typeof healSkill.healInterval === "number" &&
                unit.skillHealClock - dt <= 0
              ) {
                restored += typeof healSkill.healAmount === "number" ? healSkill.healAmount : 0;
              }
              return Math.min(unit.maxHp, unit.hp + restored);
            })(),
          };
        });

        let burningTiles = current.burningTiles.map((fire) => ({ ...fire }));
        for (const fire of burningTiles) {
          const activeDt = Math.min(dt, fire.remaining);
          fire.remaining = Math.max(0, fire.remaining - activeDt);
          fire.damageClock += activeDt;
          const damageTicks = Math.floor(fire.damageClock + 1e-9);
          if (damageTicks <= 0) continue;
          fire.damageClock -= damageTicks;
          for (const unit of units) {
            if (unit.hp <= 0 || unit.x !== fire.x || unit.y !== fire.y) continue;
            unit.hp = Math.max(0, unit.hp - damageTicks * applyFriendlyDamage(VIOLA_MOLOTOV.burnDamagePerSecond, unitEffectiveDef(unit)));
            unit.hitTimer = Math.max(unit.hitTimer, 0.22);
          }
        }
        burningTiles = burningTiles.filter((fire) => fire.remaining > 0);

        const landedMolotovs: MolotovProjectile[] = [];
        let molotovs = current.molotovs
          .map((projectile) => ({ ...projectile, remaining: Math.max(0, projectile.remaining - dt) }))
          .filter((projectile) => {
            if (projectile.remaining > 0) return true;
            landedMolotovs.push(projectile);
            return false;
          });
        for (const projectile of landedMolotovs) {
          const x = Math.floor(projectile.toX);
          const y = Math.floor(projectile.toY);
          // 落地冲击：对落点格上的我方单位造成 50 点伤害
          for (const unit of units) {
            if (unit.hp <= 0 || unit.x !== x || unit.y !== y) continue;
            unit.hp = Math.max(0, unit.hp - applyFriendlyDamage(VIOLA_MOLOTOV.impactDamage, unitEffectiveDef(unit)));
            unit.hitTimer = Math.max(unit.hitTimer, 0.22);
          }
          // 着火范围：落点及上下左右共 5 格（十字格），特效与现有着火一致
          const crossCells: ReadonlyArray<readonly [number, number]> = [
            [x, y],
            [x + 1, y],
            [x - 1, y],
            [x, y + 1],
            [x, y - 1],
          ];
          for (const [cellX, cellY] of crossCells) {
            if (cellX < 0 || cellX >= level.cols || cellY < 0 || cellY >= level.rows) continue;
            const existingFire = burningTiles.find((fire) => fire.x === cellX && fire.y === cellY);
            if (existingFire) {
              existingFire.remaining = VIOLA_MOLOTOV.burnDuration;
              existingFire.damageClock = 0;
            } else {
              burningTiles.push({
                x: cellX,
                y: cellY,
                atk_type: projectile.atk_type,
                remaining: VIOLA_MOLOTOV.burnDuration,
                damageClock: 0,
              });
            }
          }
        }

        // 治疗光球：飞行到目标后回复生命（先于攻击结算，治疗量 = 施法者 ATK）
        const heals = current.heals
          .map((proj) => ({ ...proj, remaining: Math.max(0, proj.remaining - dt) }))
          .filter((proj) => {
            if (proj.remaining > 0) return true;
            const target = units.find((unit) => unit.id === proj.targetId);
            if (target && target.hp > 0 && target.hp < target.maxHp) {
              target.hp = Math.min(target.maxHp, target.hp + proj.amount);
              target.healTimer = 0.35;
              target.defBuffTimer = TENACITY_BUFF_DURATION;
            }
            return false;
          });
        const kimchiProjectiles = current.kimchiProjectiles.flatMap((projectile) => {
          const target = enemies.find((enemy) => enemy.id === projectile.targetId);
          const targetPosition = target
            ? pointAt(enemyPath(level, target), target.progress)
            : null;
          const nextProjectile = {
            ...projectile,
            toX: targetPosition?.x ?? projectile.toX,
            toY: target && targetPosition
              ? enemyProjectileTargetY(target, targetPosition.y)
              : projectile.toY,
            remaining: Math.max(0, projectile.remaining - dt),
          };
          if (nextProjectile.remaining > 0) return [nextProjectile];
          if (
            target &&
            isEnemyTargetable(target) &&
            canCharacterTargetEnemy(projectile.sourceKind, target, projectile.atk_type)
          ) {
            const dealt = applyEnemyDamage(projectile.damage, target.def);
            target.hp = Math.max(0, target.hp - dealt);
            target.hitNumbers.push({ id: effectId.current++, value: dealt, timer: DAMAGE_NUMBER_DURATION });
          }
          return [];
        });

        for (const unit of units) {
          if (unit.hp <= 0 || unit.cooldown > 0) continue;
          const stats = unitStats(unit.kind, unit.level);
          const canTargetGround = canCharacterTargetArea(unit.kind, "ground");

          if (unit.kind === "elf") {
            if (!canTargetGround) continue;
            // 精灵奶妈：范围内按当前生命绝对值从低到高选择；相同生命时按单位 ID 稳定选择。Lv.3 同时选择两个不同目标。
            const range = healRangeFor(unit.direction);
            const healTargets = units
              .filter((other) => other.hp > 0 && other.hp < other.maxHp)
              .map((other) => ({
                other,
                xOffset: other.x - unit.x,
                yOffset: other.y - unit.y,
              }))
              .filter(({ xOffset, yOffset }) =>
                range.some(([rangeX, rangeY]) => rangeX === xOffset && rangeY === yOffset),
              )
              .sort((a, b) => a.other.hp - b.other.hp || a.other.id - b.other.id)
              .slice(0, stats.healTargetCount ?? 1);
            if (healTargets.length > 0) {
              for (const healTarget of healTargets) {
                heals.push({
                  id: effectId.current++,
                  // 发射/落点取单位身体视觉中心（单位格中心向逻辑 Y 正方向偏移 0.28 格）。
                  fromX: unit.x,
                  fromY: unit.y + 0.28,
                  toX: healTarget.other.x,
                  toY: healTarget.other.y + 0.28,
                  targetId: healTarget.other.id,
                  amount: stats.damage * (unit.skillActiveTimer > 0 ? ELF_SKILL_HEAL_MULTIPLIER : 1),
                  remaining: HEAL_PROJECTILE_DURATION,
                  duration: HEAL_PROJECTILE_DURATION,
                });
              }
              unit.cooldown = stats.interval;
              unit.shotTimer = HEAL_CAST_DURATION;
              unit.shotX = healTargets[0].other.x;
              unit.shotY = healTargets[0].other.y;
            }
            continue;
          }

          let target: Enemy | undefined;
          let bestAreaPriority = Infinity;
          let bestProgress = -1;
          const gridAttackRange =
            unit.kind === "tower"
              ? TOWER_ATTACK_RANGE
              : isDirectionalGridAttackKind(unit.kind)
                ? directionalGridAttackRangeFor(unit.kind, unit.direction)
                : null;
          for (const enemy of enemies) {
            if (!isEnemyTargetable(enemy) || !canCharacterTargetEnemy(unit.kind, enemy)) continue;
            const path = enemyPath(level, enemy);
            const pos = pointAt(path, enemy.progress);
            const routeProgress = enemy.progress / Math.max(1, path.length - 1);
            const inRange = gridAttackRange
              ? isEnemyBodyInGridRange(pos, unit.x, unit.y, gridAttackRange)
              : isEnemyBodyInCircularRange(pos, unit.x, unit.y, stats.range);
            const areaPriority = characterTargetAreaPriority(unit.kind, enemy);
            if (
              inRange &&
              (areaPriority < bestAreaPriority ||
                (areaPriority === bestAreaPriority && routeProgress > bestProgress))
            ) {
              target = enemy;
              bestAreaPriority = areaPriority;
              bestProgress = routeProgress;
            }
          }
          if (target) {
            const targetPosition = pointAt(enemyPath(level, target), target.progress);
            const usesSelfBlockMelee =
              unit.kind === "soyo" ||
              (unit.kind === "korea_army" && target.blockedByUnitId === unit.id);
            const usesKimchiProjectile = unit.kind === "korea_army" && !usesSelfBlockMelee;
            const dealt = applyEnemyDamage(stats.damage, target.def);
            if (!usesKimchiProjectile) {
              target.hp = Math.max(0, target.hp - dealt);
              target.hitNumbers.push({ id: effectId.current++, value: dealt, timer: DAMAGE_NUMBER_DURATION });
            }
            let splashTargetPosition: { x: number; y: number } | null = null;
            if (unit.kind === "tower" && unit.level >= 2) {
              const splashTarget = enemies
                .filter(
                  (enemy) =>
                    enemy.id !== target.id &&
                    isEnemyTargetable(enemy) &&
                    canCharacterTargetEnemy(unit.kind, enemy),
                )
                .map((enemy) => {
                  const position = pointAt(enemyPath(level, enemy), enemy.progress);
                  return {
                    enemy,
                    position,
                    distance: Math.hypot(
                      position.x - targetPosition.x,
                      position.y - targetPosition.y,
                    ),
                  };
                })
                .filter(
                  (candidate) =>
                    candidate.distance <=
                    TOWER_SPLASH_RADIUS + ENEMY_HITBOX_RADIUS + GEOMETRY_EPSILON,
                )
                .sort((a, b) => a.distance - b.distance)[0];
              if (splashTarget) {
                const splashDealt = applyEnemyDamage(
                  stats.damage * TOWER_SPLASH_DAMAGE_MULTIPLIER,
                  splashTarget.enemy.def,
                );
                splashTarget.enemy.hp = Math.max(0, splashTarget.enemy.hp - splashDealt);
                splashTarget.enemy.hitNumbers.push({ id: effectId.current++, value: splashDealt, timer: DAMAGE_NUMBER_DURATION });
                splashTargetPosition = splashTarget.position;
              }
            }
            const unitSkill = UNIT_DATA[unit.kind].skill;
            const attackSpeedSkill = unitSkill?.chargeMode === "attack" ? unitSkill : null;
            const attackSpeedMultiplier =
              attackSpeedSkill && unit.skillActiveTimer > 0
                ? attackSpeedSkill.attackSpeedMultiplier
                : 1;
            unit.cooldown = stats.interval / attackSpeedMultiplier;
            unit.shotTimer = unit.kind === "tower" ? 0.22 : 0.28;
            unit.attackVisualMode = usesSelfBlockMelee
              ? "melee"
              : usesKimchiProjectile
                ? "ranged"
                : "none";
            unit.shotX = targetPosition.x;
            unit.shotY = targetPosition.y;
            unit.splashShotX = splashTargetPosition?.x ?? null;
            unit.splashShotY = splashTargetPosition?.y ?? null;
            if (usesKimchiProjectile) {
              kimchiProjectiles.push({
                id: effectId.current++,
                sourceKind: unit.kind,
                atk_type: UNIT_DATA[unit.kind].atk_type,
                targetId: target.id,
                fromX: unit.x,
                fromY: unit.y + 0.2,
                toX: targetPosition.x,
                toY: enemyProjectileTargetY(target, targetPosition.y),
                remaining: KIMCHI_PROJECTILE_DURATION,
                duration: KIMCHI_PROJECTILE_DURATION,
                damage: stats.damage,
                variant: kimchiVariantRef.current % 3,
              });
              kimchiVariantRef.current += 1;
            }
            if (
              attackSpeedSkill &&
              unit.skillActiveTimer <= 0 &&
              unit.skillCharges < attackSpeedSkill.maxCharges
            ) {
              unit.skillAttackProgress = Math.min(
                attackSpeedSkill.attacksPerCharge,
                unit.skillAttackProgress + 1,
              );
              if (unit.skillAttackProgress >= attackSpeedSkill.attacksPerCharge) {
                unit.skillCharges = attackSpeedSkill.maxCharges;
              }
            }
          }
        }

        // 糖果：沿红门方向飞行，碰撞怪物造成伤害（穿透，5 格后消失）
        const candies = current.candies
          .map((candy) => ({
            ...candy,
            x: candy.x + candy.dirX * CANDY_SPEED * dt,
            y: candy.y + candy.dirY * CANDY_SPEED * dt,
            remaining: candy.remaining - CANDY_SPEED * dt,
          }))
          .filter((candy) => candy.remaining > 0);
        for (const candy of candies) {
          for (const enemy of enemies) {
            if (
              !isEnemyTargetable(enemy) ||
              candy.hitIds.includes(enemy.id) ||
              !canAttackTypeTargetArea(
                candy.atk_type,
                ["ground"],
                ENEMY_STATS[enemy.kind].character_area,
              )
            ) continue;
            const pos = pointAt(enemyPath(level, enemy), enemy.progress);
            if (
              Math.hypot(pos.x - candy.x, pos.y - candy.y) <=
              CANDY_HIT_RADIUS + ENEMY_HITBOX_RADIUS + GEOMETRY_EPSILON
            ) {
              const dealt = applyEnemyDamage(CANDY_ATTACK.damage, enemy.def);
              enemy.hp = Math.max(0, enemy.hp - dealt);
              enemy.hitNumbers.push({ id: effectId.current++, value: dealt, timer: DAMAGE_NUMBER_DURATION });
              candy.hitIds.push(enemy.id);
            }
          }
        }

        let defeated = current.defeated;
        const alive = enemies.filter((enemy) => {
          if (enemy.kind === "viola" && enemy.phase === 1) {
            // 转场阶段的不可选中是主保护；锁血作为状态切换的最后防线。
            enemy.hp = Math.max(1, enemy.hp);
            return true;
          }
          if (enemy.hp <= 0 && enemy.kind === "viola" && enemy.phase === 0) {
            // viola 首次濒死：锁血 1 进入转阶段（5 秒），生命上限 +1000 并回满、期间不可选中。
            enemy.hp = 1;
            enemy.maxHp += VIOLA_PHASE2.hpBonus;
            enemy.phase = 1;
            enemy.phaseTimer = VIOLA_PHASE2.transformingDuration;
            return true;
          }
          if (enemy.hp <= 0) {
            defeated += 1;
            money += enemy.reward;
            if (enemy.kind === "cowcome") cowComeDeathCue += 1;
            // 死亡特效：立绘在死亡位置保留 0.3s 闪烁
            const deathPos = pointAt(enemyPath(level, enemy), enemy.progress);
            dying.push({
              id: enemy.id,
              side: "enemy",
              kind: enemy.kind,
              x: deathPos.x,
              y: deathPos.y,
              direction: null,
              facing: enemyFacing(level, enemy),
              variant: enemy.variant,
              phase: enemy.phase,
              timer: UNIT_DEATH_FLASH_DURATION,
            });
            return false;
          }
          return true;
        });

        for (const enemy of alive) {
          if (enemy.kind !== "viola" || enemy.molotovCooldown > 0 || enemy.phase === 1) continue;
          const position = pointAt(enemyPath(level, enemy), enemy.progress);
          // 攻击优先级：被阻挡时优先攻击阻挡自己的目标
          let target: { unit: Unit; distance: number; highGround: boolean } | undefined;
          const blockerUnit =
            enemy.blockedByUnitId === null
              ? undefined
              : units.find(
                  (unit) =>
                    unit.id === enemy.blockedByUnitId &&
                    unit.hp > 0 &&
                    Math.hypot(unit.x - position.x, unit.y - position.y) <= VIOLA_MOLOTOV.range,
                );
          if (blockerUnit) {
            target = {
              unit: blockerUnit,
              distance: Math.hypot(blockerUnit.x - position.x, blockerUnit.y - position.y),
              highGround: level.high.has(keyOf(blockerUnit.x, blockerUnit.y)),
            };
          } else {
            target = units
              .filter(
                (unit) =>
                  unit.hp > 0 &&
                  Math.hypot(unit.x - position.x, unit.y - position.y) <= VIOLA_MOLOTOV.range,
              )
              .map((unit) => ({
                unit,
                distance: Math.hypot(unit.x - position.x, unit.y - position.y),
                highGround: level.high.has(keyOf(unit.x, unit.y)),
              }))
              .sort((a, b) => Number(b.highGround) - Number(a.highGround) || a.distance - b.distance)[0];
          }
          if (!target) continue;

          molotovs.push({
            id: effectId.current++,
            atk_type: VIOLA_MOLOTOV.atk_type,
            fromX: position.x,
            fromY: position.y + 0.26,
            toX: target.unit.x,
            toY: target.unit.y,
            remaining: VIOLA_MOLOTOV.projectileDuration,
            duration: VIOLA_MOLOTOV.projectileDuration,
          });
          enemy.molotovCooldown = VIOLA_MOLOTOV.interval;
          enemy.skillTimer = VIOLA_MOLOTOV.throwAnimationDuration;
        }

        const blockers: Unit[] = [];
        for (const unit of units) {
          if (unit.hp <= 0 || unit.block <= 0) continue;
          const isOnEnemyRoute = level.waves.some((candidateWave) =>
            candidateWave.routes.some((route) =>
              route.path.some(([x, y]) => x === unit.x && y === unit.y),
            ),
          );
          if (isOnEnemyRoute) blockers.push(unit);
        }

        const blockedBy = new Map<number, { unit: Unit; occupied: number; pathIndex: number }>();
        const blockerCandidates = new Map<number, Array<{ enemy: Enemy; unit: Unit; pathIndex: number }>>();

        // 每个敌人先选择其路径上最靠后的可接敌单位；敌我中心距离进入 0.4 格时触发阻挡。
        // 容量不在这里先到先占，而是在收集完整组后统一按阻挡占用、当前 HP 和随机仲裁值分配。
        for (const enemy of alive) {
          if (enemy.terrainBlocked) continue;
          if (!ENEMY_STATS[enemy.kind].blockable) continue;
          const path = enemyPath(level, enemy);
          const enemyPosition = pointAt(path, enemy.progress);
          const candidates = blockers
            .map((unit) => ({
              unit,
              pathIndex: path.findIndex(([x, y]) => x === unit.x && y === unit.y),
              centerDistance: Math.hypot(unit.x - enemyPosition.x, unit.y - enemyPosition.y),
            }))
            .filter(
              (candidate) =>
                candidate.pathIndex >= 0 &&
                enemy.progress <= candidate.pathIndex + GEOMETRY_EPSILON &&
                candidate.centerDistance <= BLOCK_TRIGGER_DISTANCE + GEOMETRY_EPSILON,
            )
            .sort((a, b) => b.pathIndex - a.pathIndex);
          const retainedBlocker = enemy.blockedByUnitId === null
            ? undefined
            : candidates.find(
                (candidate) => candidate.unit.id === enemy.blockedByUnitId,
              );
          const blocker = retainedBlocker ?? candidates[0];
          if (blocker) {
            const group = blockerCandidates.get(blocker.unit.id);
            const candidate = { enemy, unit: blocker.unit, pathIndex: blocker.pathIndex };
            if (group) group.push(candidate);
            else blockerCandidates.set(blocker.unit.id, [candidate]);
          }
        }

        for (const unit of blockers) {
          const candidates = blockerCandidates.get(unit.id) ?? [];
          const { retained } = selectEnemiesForBlockCapacity(
            candidates.map((candidate) => candidate.enemy),
            unit.block,
          );
          const candidatesByEnemyId = new Map(candidates.map((candidate) => [candidate.enemy.id, candidate]));
          let occupied = 0;

          for (const enemy of retained) {
            const candidate = candidatesByEnemyId.get(enemy.id)!;
            occupied += enemy.blockCost;
            if (enemy.blockedByUnitId !== unit.id) {
              enemy.blockArrivalOrder = enemyBlockArrivalOrder.current++;
            }
            blockedBy.set(enemy.id, { unit, occupied, pathIndex: candidate.pathIndex });
          }
        }

        // 未入选（包括被更高占用或更高 HP 敌人顶掉）的敌人立即解除阻挡并继续前进。
        for (const enemy of alive) {
          if (blockedBy.has(enemy.id)) continue;
          enemy.blockedByUnitId = null;
          enemy.blockArrivalOrder = 0;
        }

        let leaked = 0;
        const moved = alive.filter((enemy) => {
          const blocker = blockedBy.get(enemy.id);
          if (enemy.terrainBlocked) {
            enemy.blockedByUnitId = null;
            enemy.blockArrivalOrder = 0;
          } else if (blocker) {
            const stopProgress = blocker.pathIndex - BLOCK_TRIGGER_DISTANCE;
            const newlyBlocked = enemy.blockedByUnitId !== blocker.unit.id;
            if (newlyBlocked) {
              enemy.progress = stopProgress;
              enemy.blockedByUnitId = blocker.unit.id;
            } else if (enemy.progress < stopProgress) {
              enemy.progress = Math.min(stopProgress, enemy.progress + enemy.speed * dt);
            } else {
              enemy.progress = stopProgress;
            }

            const reachedBlocker = enemy.progress >= stopProgress - 0.005;
            if (reachedBlocker && enemy.attackCooldown <= 0 && blocker.unit.hp > 0 && enemy.phase !== 1) {
              const enemyStats = ENEMY_STATS[enemy.kind];
              let damage = enemy.attack;
              let attackAnimationDuration = enemyStats.attackAnimationDuration;
              if (enemy.kind === "dingdong") {
                const nextAttackCount = enemy.attackCount + 1;
                const isKangarooStrike = nextAttackCount >= enemyStats.skillEveryAttacks;
                enemy.attackCount = isKangarooStrike ? 0 : nextAttackCount;
                if (isKangarooStrike) {
                  damage *= enemyStats.skillDamageMultiplier;
                  enemy.skillTimer = enemyStats.skillAnimationDuration;
                  attackAnimationDuration = enemyStats.skillAnimationDuration;
                }
              }
              blocker.unit.hp = Math.max(0, blocker.unit.hp - applyFriendlyDamage(damage, unitEffectiveDef(blocker.unit)));
              blocker.unit.hitTimer = 0.22;
              enemy.attackCooldown = enemy.attackInterval;
              enemy.attackTimer = attackAnimationDuration;
            }
          } else {
            enemy.blockedByUnitId = null;
            enemy.blockArrivalOrder = 0;
            const path = enemyPath(level, enemy);
            const nextProgress = enemy.progress + enemy.speed * dt;
            const terrainCollision = terrainCollisionProgress(
              path,
              enemy.progress,
              nextProgress,
              level.high,
              level.sea,
              ENEMY_STATS[enemy.kind].character_area !== "air",
            );
            if (terrainCollision === null) {
              enemy.progress = nextProgress;
            } else {
              enemy.progress = Math.max(0, terrainCollision - TERRAIN_KNOCKBACK_DISTANCE);
              enemy.terrainBlocked = true;
            }
          }
          if (enemy.progress >= enemyPath(level, enemy).length - 1) {
            leaked += 1;
            return false;
          }
          return true;
        });

        // 技能雷区：持续显示在锁定的精确地面坐标，并按固定间隔结算 AOE 伤害。
        const skillStrikes = current.skillStrikes
          .map((strike) => {
            const nextStrike = {
              ...strike,
              remainingDuration: Math.max(0, strike.remainingDuration - dt),
              timer: strike.timer - dt,
            };
            if (nextStrike.timer > 0 || nextStrike.ticksRemaining <= 0) return nextStrike;
            nextStrike.timer += nextStrike.interval;
            nextStrike.fired += 1;
            nextStrike.ticksRemaining -= 1;
            for (const enemy of moved) {
              if (
                !isEnemyTargetable(enemy) ||
                !canCharacterTargetEnemy(nextStrike.sourceKind, enemy, nextStrike.atk_type)
              ) continue;
              const pos = pointAt(enemyPath(level, enemy), enemy.progress);
              if (isEnemyBodyInCircularRange(pos, nextStrike.x, nextStrike.y, nextStrike.radius)) {
                const dealt = applyEnemyDamage(nextStrike.damage, enemy.def);
                enemy.hp = Math.max(0, enemy.hp - dealt);
                enemy.hitNumbers.push({ id: effectId.current++, value: dealt, timer: DAMAGE_NUMBER_DURATION });
              }
            }
            return nextStrike;
          })
          .filter((strike) => strike.remainingDuration > 0);

        const survivingUnits = units.filter((unit) => {
          if (unit.hp > 0) return true;
          // 死亡特效：立绘在死亡位置保留 0.3s 闪烁
          dying.push({
            id: unit.id,
            side: "friendly",
            kind: unit.kind,
            x: unit.x,
            y: unit.y,
            direction: unit.direction,
            facing: "front",
            variant: 0,
            phase: 0,
            timer: UNIT_DEATH_FLASH_DURATION,
          });
          return false;
        });

        const lives = Math.max(0, current.lives - leaked);
        if (leaked > 0) gateBreachCue += 1;
        let phase: Phase = current.phase;
        if (lives <= 0) phase = "defeat";
        else if (spawned >= level.enemyCount && moved.length === 0) phase = "victory";
        else if (spawnedInWave >= wave.spawns.length && moved.length === 0) {
          waveBreak += dt;
          if (waveBreak >= wave.breakAfter && currentWave < level.waves.length - 1) {
            currentWave += 1;
            spawnedInWave = 0;
            spawnClock = 0;
            waveBreak = 0;
            routePreview = 0;
            molotovs = [];
            burningTiles = [];
          }
        } else {
          waveBreak = 0;
        }

        return {
          ...current,
          phase,
          elapsedTime,
          dp,
          money,
          lives,
          spawned,
          defeated,
          violaSpawnCue,
          violaPhase2Cue,
          cowComeSpawnCue,
          cowComeDeathCue,
          dingdongSpawnCue,
          shuodedaoliSpawnCue,
          lanlaoSpawnCue,
          gateBreachCue,
          currentWave,
          spawnedInWave,
          spawnClock,
          waveBreak,
          routePreview,
          units: survivingUnits,
          enemies: moved,
          molotovs,
          burningTiles,
          candies,
          heals,
          kimchiProjectiles,
          skillStrikes,
          dying,
        };
      });
    }, tickMs);
    return () => window.clearInterval(timer);
  }, [battle.phase, battlePlaybackRate, difficulty, level, screen]);

  const chooseKind = (kind: UnitKind) => {
    if (battle.phase === "victory" || battle.phase === "defeat") return;
    if (battle.units.length >= maxDeployments) {
      setSelectedUnit(null);
      setSelectedKind(null);
      setPendingDeployment(null);
      pendingDeploymentRef.current = null;
      setDraggingKind(null);
      setDragCell(null);
      setDragPointer(null);
      draggingKindRef.current = null;
      dragOriginRef.current = null;
      setSkillPanelOpen(false);
      setNotice(`已达到本地图最大部署量 ${maxDeployments}`);
      return;
    }
    if (battle.dp < UNIT_DATA[kind].cost) {
      setSelectedUnit(null);
      setSelectedKind(null);
      setPendingDeployment(null);
      pendingDeploymentRef.current = null;
      setDraggingKind(null);
      setDragCell(null);
      setDragPointer(null);
      draggingKindRef.current = null;
      dragOriginRef.current = null;
      setSkillPanelOpen(false);
      setNotice(`部署点不足，部署${UNIT_DATA[kind].name}需要 ${UNIT_DATA[kind].cost} DP`);
      playDeploymentError();
      return;
    }
    const nextKind = selectedKind === kind ? null : kind;
    setSelectedUnit(null);
    setPendingDeployment(null);
    setSelectedKind(nextKind);
    if (!nextKind) {
      setNotice("已收起单位资料");
    } else if (!canDeployDuring(battle.phase)) {
      setNotice("可查看基础资料；开始行动后才能拖拽部署");
    } else {
      setNotice(`拖拽至${deploymentTerrainPrompt(kind)}，落位后确认部署`);
    }
  };

  const onTileClick = (x: number, y: number) => {
    const occupied = battle.units.find((unit) => unit.x === x && unit.y === y);
    if (occupied) {
      setSelectedKind(null);
      setPendingDeployment(null);
      setSelectedUnit((current) => (current === occupied.id ? null : occupied.id));
      setSkillPanelOpen(true);
      setNotice(
        `${UNIT_DATA[occupied.kind].name} Lv.${occupied.level} · HP ${Math.round(occupied.hp)}/${occupied.maxHp} · 阻挡 ${occupied.block}`,
      );
      return;
    }
    if (!selectedKind) {
      if (selectedUnit !== null) {
        setSelectedUnit(null);
        setNotice("已取消单位检视");
      }
      return;
    }

    // 待部署阶段：点击格子不改变位置，提示必须从预览角色所在格开始调整朝向。
    if (pendingDeployment) {
      setNotice("按住待部署角色所在格并拖动调整朝向，然后点击确认部署");
      return;
    }

    if (!canDeployDuring(battle.phase)) {
      setNotice("行动尚未开始，当前仅可查看单位资料");
      return;
    }
    if (!isValidPlacement(level, battle, selectedKind, x, y, maxDeployments)) {
      const isSea = level.sea.has(keyOf(x, y));
      const isHigh = level.high.has(keyOf(x, y));
      setNotice(
        battle.units.length >= maxDeployments
          ? `已达到本地图最大部署量 ${maxDeployments}`
          : battle.dp < UNIT_DATA[selectedKind].cost
          ? "部署点不足，请等待 DP 恢复"
          : isSea
            ? "海面为不可部署障碍地块"
            : isHigh
            ? "此处仅能预部署高台单位"
            : "此处仅能预部署地面单位",
      );
      return;
    }

    setPendingDeployment({
      kind: selectedKind,
      x,
      y,
      direction: null,
    });
    setSelectedUnit(null);
    setNotice("已生成部署预览；检查攻击范围后点击确认部署");
  };

  const confirmDeployment = () => {
    if (!pendingDeployment) return;
    const { kind, x, y, direction } = pendingDeployment;
    const baseStats = unitStats(kind);
    if (!isValidPlacement(level, battle, kind, x, y, maxDeployments)) {
      setPendingDeployment(null);
      setNotice(
        battle.units.length >= maxDeployments
          ? `已达到本地图最大部署量 ${maxDeployments}`
          : "该位置已失效或 DP 不足，请重新拖拽部署",
      );
      return;
    }

    setBattle((current) => {
      if (!isValidPlacement(level, current, kind, x, y, maxDeployments)) return current;
      return {
        ...current,
        dp: current.dp - UNIT_DATA[kind].cost,
        units: [
          ...current.units,
          {
            id: unitId.current++,
            kind,
            level: 1,
            x,
            y,
            direction,
            hp: baseStats.maxHp,
            maxHp: baseStats.maxHp,
            block: baseStats.block,
            def: baseStats.def,
            healTimer: 0,
            skillCharges: UNIT_DATA[kind].skill?.initialCharges ?? 0,
            skillAttackProgress: 0,
            skillChargeTimer: 0,
            skillActiveTimer: 0,
            skillNameTimer: 0,
            skillHealClock: 0,
            defBuffTimer: 0,
            attackVisualMode: "none",
            cooldown: 0,
            shotTimer: 0,
            hitTimer: 0,
            shotX: x,
            shotY: y,
            splashShotX: null,
            splashShotY: null,
          },
        ],
      };
    });
    setNotice(`${UNIT_DATA[kind].name}部署完成`);
    setPendingDeployment(null);
    setSelectedKind(null);
  };

  const beginDragCandidate = (event: ReactPointerEvent<HTMLButtonElement>, kind: UnitKind) => {
    if (event.pointerType === "mouse" && event.button !== 0) return;
    if (battleRef.current.dp < UNIT_DATA[kind].cost) return;
    if (battleRef.current.units.length >= maxDeployments) return;
    dragOriginRef.current = {
      kind,
      x: event.clientX,
      y: event.clientY,
      pointerId: event.pointerId,
    };
    event.currentTarget.setPointerCapture(event.pointerId);
  };

  useEffect(() => {
    const tileAt = (clientX: number, clientY: number) => {
      const element = document
        .elementFromPoint(clientX, clientY)
        ?.closest<HTMLElement>("[data-grid-x][data-grid-y]");
      if (!element) return null;
      const x = Number(element.dataset.gridX);
      const y = Number(element.dataset.gridY);
      return Number.isInteger(x) && Number.isInteger(y) ? { x, y } : null;
    };

    const toGamePoint = (clientX: number, clientY: number) => {
      const canvas = document.querySelector<HTMLElement>(".game-viewport-canvas");
      const rect = canvas?.getBoundingClientRect();
      if (!rect || rect.width === 0 || rect.height === 0) {
        return { x: clientX, y: clientY };
      }
      return {
        x: ((clientX - rect.left) / rect.width) * 1920,
        y: ((clientY - rect.top) / rect.height) * 1080,
      };
    };

    const clearDrag = () => {
      if (dragFrameRef.current !== null) {
        window.cancelAnimationFrame(dragFrameRef.current);
        dragFrameRef.current = null;
      }
      dragOriginRef.current = null;
      draggingKindRef.current = null;
      directionPointerIdRef.current = null;
      latestDragPointerRef.current = null;
      lastDragCellKeyRef.current = null;
      setDraggingKind(null);
      setDragCell(null);
      setDragPointer(null);
    };

    const updateDragFeedback = () => {
      dragFrameRef.current = null;
      const pointer = latestDragPointerRef.current;
      const origin = dragOriginRef.current;
      if (!pointer || !origin || !draggingKindRef.current) return;

      const gamePoint = toGamePoint(pointer.clientX, pointer.clientY);
      setDragPointer((current) =>
        current && Math.abs(current.x - gamePoint.x) < 0.25 && Math.abs(current.y - gamePoint.y) < 0.25
          ? current
          : gamePoint,
      );

      const cell = tileAt(pointer.clientX, pointer.clientY);
      if (!cell) {
        if (lastDragCellKeyRef.current !== null) {
          lastDragCellKeyRef.current = null;
          setDragCell(null);
        }
        return;
      }

      const valid = isValidPlacement(
        levelRef.current,
        battleRef.current,
        origin.kind,
        cell.x,
        cell.y,
        maxDeployments,
      );
      const nextKey = `${cell.x},${cell.y},${valid ? 1 : 0}`;
      if (nextKey === lastDragCellKeyRef.current) return;
      lastDragCellKeyRef.current = nextKey;
      setDragCell({ ...cell, valid });
    };

    const scheduleDragFeedback = (clientX: number, clientY: number) => {
      latestDragPointerRef.current = { clientX, clientY };
      if (dragFrameRef.current === null) {
        dragFrameRef.current = window.requestAnimationFrame(updateDragFeedback);
      }
    };

    const onPointerDown = (event: PointerEvent) => {
      if (event.pointerType === "mouse" && event.button !== 0) return;
      if (dragOriginRef.current) return;
      const pending = pendingDeploymentRef.current;
      if (!pending) return;
      const cell = tileAt(event.clientX, event.clientY);
      const supportsDirection = UNIT_DATA[pending.kind].tachie_left !== null;
      // 只有具备方向立绘的单位从待部署格按下时才进入朝向调整；磁暴线圈始终使用主图。
      if (supportsDirection && cell?.x === pending.x && cell.y === pending.y) {
        directionPointerIdRef.current = event.pointerId;
        event.preventDefault();
      }
    };

    const onPointerMove = (event: PointerEvent) => {
      const origin = dragOriginRef.current;
      const pending = pendingDeploymentRef.current;

      if (!origin && pending && directionPointerIdRef.current === event.pointerId) {
        const cell = tileAt(event.clientX, event.clientY);
        if (!cell) return;
        const dx = cell.x - pending.x;
        const dy = cell.y - pending.y;
        // 回到原格时保留已选朝向，消除中心格附近反复跳回正面的抖动。
        let next = pending.direction;
        if (dx !== 0 || dy !== 0) {
          next = Math.abs(dx) >= Math.abs(dy)
            ? dx < 0 ? "left" : "right"
            : dy < 0 ? "front" : "back";
        }
        if (next !== pending.direction) {
          const updated = { ...pending, direction: next };
          pendingDeploymentRef.current = updated;
          setPendingDeployment(updated);
        }
        return;
      }

      if (!origin || origin.pointerId !== event.pointerId) return;

      if (!draggingKindRef.current) {
        const distance = Math.hypot(event.clientX - origin.x, event.clientY - origin.y);
        if (distance < 4) return;

        const snapshot = battleRef.current;
        if (!canDeployDuring(snapshot.phase)) {
          setNotice("行动尚未开始，不能部署单位");
          clearDrag();
          return;
        }
        if (snapshot.dp < UNIT_DATA[origin.kind].cost) {
          setNotice("部署点不足，请等待 DP 恢复");
          clearDrag();
          return;
        }
        if (snapshot.units.length >= maxDeployments) {
          setNotice(`已达到本地图最大部署量 ${maxDeployments}`);
          clearDrag();
          return;
        }

        draggingKindRef.current = origin.kind;
        setDraggingKind(origin.kind);
        setSelectedKind(origin.kind);
        setSelectedUnit(null);
        pendingDeploymentRef.current = null;
        setPendingDeployment(null);
      }

      event.preventDefault();
      scheduleDragFeedback(event.clientX, event.clientY);
    };

    const onPointerUp = (event: PointerEvent) => {
      if (directionPointerIdRef.current === event.pointerId) {
        directionPointerIdRef.current = null;
        return;
      }
      const origin = dragOriginRef.current;
      if (!origin || origin.pointerId !== event.pointerId) return;
      const kind = draggingKindRef.current;
      if (!kind) {
        dragOriginRef.current = null;
        return;
      }

      suppressCardClickRef.current = true;
      window.setTimeout(() => {
        suppressCardClickRef.current = false;
      }, 250);
      const cell = tileAt(event.clientX, event.clientY);
      const snapshot = battleRef.current;
      if (cell && isValidPlacement(levelRef.current, snapshot, kind, cell.x, cell.y, maxDeployments)) {
        setPendingDeployment({
          kind,
          x: cell.x,
          y: cell.y,
          direction: null,
        });
        setNotice("落位成功；查看攻击范围并点击确认部署");
      } else {
        setNotice("未落在合法地形，未进行部署");
      }
      clearDrag();
    };

    const onPointerCancel = (event: PointerEvent) => {
      if (directionPointerIdRef.current === event.pointerId) {
        directionPointerIdRef.current = null;
      }
      if (dragOriginRef.current?.pointerId === event.pointerId) clearDrag();
    };

    window.addEventListener("pointermove", onPointerMove, { passive: false });
    window.addEventListener("pointerdown", onPointerDown);
    window.addEventListener("pointerup", onPointerUp);
    window.addEventListener("pointercancel", onPointerCancel);
    return () => {
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("pointerup", onPointerUp);
      window.removeEventListener("pointercancel", onPointerCancel);
      if (dragFrameRef.current !== null) window.cancelAnimationFrame(dragFrameRef.current);
    };
  }, [maxDeployments]);

  // 同步待部署状态到 ref（供拖拽 pointermove 读取朝向选择）
  useEffect(() => {
    pendingDeploymentRef.current = pendingDeployment;
  });

  const retreatUnit = () => {
    const unit = battle.units.find((item) => item.id === selectedUnit);
    if (!unit) return;
    setBattle((current) => ({
      ...current,
      dp: Math.min(MAX_DP, current.dp + UNIT_DATA[unit.kind].cost * 0.5),
      units: current.units.filter((item) => item.id !== selectedUnit),
    }));
    setSelectedUnit(null);
    setNotice("单位已撤离，返还部分部署点");
  };

  const activateSkill = () => {
    const unit = battle.units.find((item) => item.id === selectedUnit);
    if (!unit) return;
    const skill = UNIT_DATA[unit.kind].skill;
    if (!skill) return;
    if (battle.phase === "ready" || battle.phase === "victory" || battle.phase === "defeat") {
      setNotice("战斗尚未进行，无法释放技能");
      return;
    }
    if (unit.skillActiveTimer > 0) {
      setNotice("技能正在生效中");
      return;
    }
    if (unit.skillCharges <= 0) {
      setNotice("技能充能中，暂不可用");
      return;
    }
    if (skill.chargeMode === "attack") {
      const speedSkill = skill;
      setBattle((current) => ({
        ...current,
        units: current.units.map((item) =>
          item.id === unit.id && item.skillCharges > 0
            ? {
                ...item,
                skillCharges: 0,
                skillAttackProgress: 0,
                skillActiveTimer: speedSkill.duration,
                skillNameTimer: SKILL_NAME_LABEL_DURATION,
              }
            : item,
        ),
      }));
      setNotice(`【${speedSkill.name}】已开启：攻速翻倍，持续 ${speedSkill.duration} 秒`);
      return;
    }
    if (skill.chargeMode !== "time") return;
    // RiNG红茶：无需选敌的持续回复技能，直接开启
    if (unit.kind === "soyo") {
      const healSkill = skill as Record<string, unknown> & {
        duration: number;
        healInterval: number;
        healAmount: number;
        chargeInterval: number;
      };
      setBattle((current) => ({
        ...current,
        units: current.units.map((item) =>
          item.id === unit.id && item.skillCharges > 0
            ? {
                ...item,
                skillCharges: Math.max(0, item.skillCharges - 1),
                skillChargeTimer: healSkill.chargeInterval,
                skillActiveTimer: healSkill.duration,
                skillHealClock: healSkill.healInterval,
                skillNameTimer: SKILL_NAME_LABEL_DURATION,
              }
            : item,
        ),
      }));
      setNotice(
        `【${healSkill.name}】已开启：每 ${healSkill.healInterval} 秒回复 ${healSkill.healAmount} HP，持续 ${healSkill.duration} 秒`,
      );
      return;
    }
    // 精灵奶妈【坚毅祝福】：充能满自动释放，无需手动点击
    if (unit.kind === "elf") {
      setNotice("【坚毅祝福】充能满自动释放，无需手动开启");
      return;
    }
    const stormSkill = skill;
    const stats = unitStats(unit.kind, unit.level);
    // 技能使用自身 atk_type；显式 character_atk_area 保留优先级，远程技能自动允许对空。
    let target: Enemy | null = null;
    let bestAreaPriority = Infinity;
    let bestDistance = Infinity;
    for (const enemy of battle.enemies) {
      if (
        !isEnemyTargetable(enemy) ||
        !canCharacterTargetEnemy(unit.kind, enemy, stormSkill.atk_type)
      ) continue;
      const pos = pointAt(enemyPath(level, enemy), enemy.progress);
      const distance = Math.hypot(pos.x - unit.x, pos.y - unit.y);
      const inAttackRange = unit.kind === "tower"
        ? isEnemyBodyInGridRange(pos, unit.x, unit.y, TOWER_ATTACK_RANGE)
        : isEnemyBodyInCircularRange(pos, unit.x, unit.y, stats.range);
      const areaPriority = characterTargetAreaPriority(unit.kind, enemy, stormSkill.atk_type);
      if (
        inAttackRange &&
        (areaPriority < bestAreaPriority ||
          (areaPriority === bestAreaPriority && distance < bestDistance))
      ) {
        target = enemy;
        bestAreaPriority = areaPriority;
        bestDistance = distance;
      }
    }
    if (!target) {
      setNotice("攻击范围内没有敌军，无法释放【" + stormSkill.name + "】");
      return;
    }
    const locked = pointAt(enemyPath(level, target), target.progress);
    const lockedX = roundWorldCoordinate(locked.x);
    const lockedY = roundWorldCoordinate(locked.y);
    setBattle((current) => ({
      ...current,
      units: current.units.map((item) =>
        item.id === unit.id
          ? {
              ...item,
              skillCharges: Math.max(0, item.skillCharges - 1),
              skillChargeTimer: stormSkill.chargeInterval,
              skillNameTimer: SKILL_NAME_LABEL_DURATION,
            }
          : item,
      ),
      skillStrikes: [
        ...current.skillStrikes,
        {
          id: effectId.current++,
          sourceKind: unit.kind,
          atk_type: stormSkill.atk_type,
          x: lockedX,
          y: lockedY,
          fired: 0,
          ticksRemaining: Math.round(stormSkill.duration / stormSkill.strikeInterval),
          remainingDuration: stormSkill.duration,
          timer: 0,
          interval: stormSkill.strikeInterval,
          damage: stats.damage * stormSkill.damageMultiplier,
          radius: stormSkill.radius,
        },
      ],
    }));
    setNotice(
      `${UNIT_DATA[unit.kind].name} 释放【${stormSkill.name}】· 锁定 (${lockedX.toFixed(2)}, ${lockedY.toFixed(2)})`,
    );
  };

  // 点击技能面板以外的任意位置关闭技能面板（地图格子点击由 onTileClick 处理选中/打开逻辑）
  useEffect(() => {
    if (!skillPanelOpen) return;
    const onDocumentClick = (event: MouseEvent) => {
      if (skillPanelRef.current && !skillPanelRef.current.contains(event.target as Node)) {
        const target = event.target as HTMLElement | null;
        const onTile = target?.closest?.("[data-grid-x]");
        if (!onTile) setSkillPanelOpen(false);
      }
    };
    document.addEventListener("click", onDocumentClick);
    return () => document.removeEventListener("click", onDocumentClick);
  }, [skillPanelOpen]);

  const upgradeSelectedUnit = () => {
    const unit = battle.units.find((item) => item.id === selectedUnit);
    if (!unit) return;
    const currentStats = unitStats(unit.kind, unit.level);
    const cost = currentStats.upgradeCost;
    if (cost === null) {
      setNotice(`${UNIT_DATA[unit.kind].name}已达到 Lv.3`);
      return;
    }
    if (battle.money < cost) {
      setNotice(`资金不足，升级需要 ${cost} 资金`);
      return;
    }

    const nextLevel = (unit.level + 1) as UnitLevel;
    const nextStats = unitStats(unit.kind, nextLevel);
    setBattle((current) => ({
      ...current,
      money: current.money - cost,
      units: current.units.map((item) => {
        if (item.id !== unit.id) return item;
        const maxHpIncrease = nextStats.maxHp - item.maxHp;
        return {
          ...item,
          level: nextLevel,
          hp: Math.min(nextStats.maxHp, item.hp + maxHpIncrease),
          maxHp: nextStats.maxHp,
          block: nextStats.block,
          def: nextStats.def,
        };
      }),
    }));
    setNotice(`${UNIT_DATA[unit.kind].name}已升级至 Lv.${nextLevel} · 消耗 ${cost} 资金`);
    playCoinDrop();
  };

  const beginOrPause = () => {
    setBattle((current) => {
      if (current.phase === "ready") {
        return { ...current, phase: "playing", routePreview: 0, spawnClock: 0 };
      }
      if (current.phase === "playing") return { ...current, phase: "paused" };
      if (current.phase === "paused") return { ...current, phase: "playing" };
      return current;
    });
  };

  // 战斗右上角齿轮：进入设置并暂停游戏，返回时回到暂停中的战斗
  const openBattleSettings = () => {
    setSettingsReturnTo("battle");
    setSelectedKind(null);
    setSelectedUnit(null);
    setPendingDeployment(null);
    setDraggingKind(null);
    setDragCell(null);
    setDragPointer(null);
    setBattle((current) =>
      current.phase === "playing" ? { ...current, phase: "paused" } : current,
    );
    setScreen("settings");
  };

  if (screen === "menu") {
    return (
      <GameViewport>
        <MainMenu
          onNewGame={() => setScreen("hub")}
          onArchive={() => setScreen("archive")}
          onSettings={() => {
            setSettingsReturnTo("menu");
            setScreen("settings");
          }}
        />
      </GameViewport>
    );
  }

  if (screen === "hub") {
    return (
      <GameViewport>
        <HubScreen onEnterBattle={() => setScreen("levels")} onBack={() => setScreen("menu")} />
      </GameViewport>
    );
  }

  if (screen === "archive") {
    return (
      <GameViewport>
        <ArchiveScreen onBack={() => setScreen("menu")} />
      </GameViewport>
    );
  }

  if (screen === "settings") {
    return (
      <GameViewport>
        <SettingsMenu
          onAudioSettings={() => setScreen("audio-settings")}
          onDisplaySettings={() => setScreen("display-settings")}
          onBack={() => setScreen(settingsReturnTo)}
        />
      </GameViewport>
    );
  }

  if (screen === "audio-settings") {
    return (
      <GameViewport>
        <AudioSettingsScreen
          settings={audioSettings}
          onChange={setAudioSettings}
          onBack={() => setScreen("settings")}
        />
      </GameViewport>
    );
  }

  if (screen === "display-settings") {
    return (
      <GameViewport>
        <DisplaySettingsScreen
          resolution={displayResolution}
          onChange={setDisplayResolution}
          onBack={() => setScreen("settings")}
        />
      </GameViewport>
    );
  }

  if (screen === "levels") {
    return (
      <GameViewport>
        <LevelSelect onSelect={enterLevel} onBack={() => setScreen("menu")} />
      </GameViewport>
    );
  }

  const selectedUnitData = battle.units.find((unit) => unit.id === selectedUnit);
  const selectedUnitStats = selectedUnitData
    ? unitStats(selectedUnitData.kind, selectedUnitData.level)
    : null;
  const selectedSkill = selectedUnitData ? UNIT_DATA[selectedUnitData.kind].skill : null;
  const skillPanelSide = selectedUnitData && selectedUnitData.x < level.cols / 2 ? "right" : "left";
  const skillPanelUnitCenterX = selectedUnitData
    ? worldLeftPercent(selectedUnitData.x, level.cols)
    : 0;
  const skillPanelUnitCenterY = selectedUnitData
    ? worldTopPercent(selectedUnitData.y, level.rows)
    : 0;
  const skillPanelAnchorX = skillPanelUnitCenterX + (
    skillPanelSide === "right"
      ? SKILL_PANEL_HORIZONTAL_GAP_PERCENT
      : -SKILL_PANEL_HORIZONTAL_GAP_PERCENT
  );
  const remaining = Math.max(
    0,
    level.enemyCount - battle.defeated - (level.lives - battle.lives),
  );
  const battleTimeLabel = formatBattleTime(battle.elapsedTime);

  return (
    <GameViewport>
      <main
        ref={battleScreenRef}
        className={`battle-screen screen-enter battle-phase-${battle.phase}`}
        data-game-speed={speed}
        data-tactical-slow-motion={tacticalSlowMotionActive || undefined}
        data-animation-playback-rate={battleAnimationPlaybackRate}
        style={battleArtStyleFor(level.rows)}
      >
      {draggingKind && dragPointer && (
        <div
          className={`deploy-drag-ghost ghost-${draggingKind}`}
          style={{ left: dragPointer.x, top: dragPointer.y }}
          aria-hidden="true"
        >
          <i style={{ backgroundImage: `url("${UNIT_DATA[draggingKind].main_tachie}")` }} />
          <span>{UNIT_DATA[draggingKind].name}</span>
        </div>
      )}
      {battle.phase === "paused" && (
        <div
          className="pause-overlay"
          data-battle-hud="pause-dialog"
          data-animation-clock="realtime"
          role="dialog"
          aria-label="游戏已暂停"
        >
          <div className="pause-content">
            <p className="pause-title">已暂停</p>
            <button className="pause-resume" onClick={beginOrPause} aria-label="继续游戏">▶</button>
          </div>
        </div>
      )}
      <header className="battle-header" data-battle-hud="screen-header">
        <div className="battle-title">
          <button
            className="back-button battle-back"
            onClick={leaveBattle}
            aria-label="返回关卡选择"
          >
            ←
          </button>
          <div>
            <span>{level.code} · {DIFFICULTY_LABEL[difficulty]}</span>
            <h1>{level.name}</h1>
          </div>
        </div>
        <div className="battle-metrics">
          <div className="metric metric-dp">
            <span>
              部署点 DP
              <small>+{(DP_REGEN_PER_SECOND * battlePlaybackRate).toFixed(2)}/秒</small>
            </span>
            <strong>
              {Math.floor(battle.dp)}
              <i className="dp-gauge"><b style={{ width: `${(battle.dp / MAX_DP) * 100}%` }} /></i>
            </strong>
          </div>
          <div className="metric metric-money">
            <span>资金 CREDIT</span>
            <strong className="currency-value"><i className="currency-coin" />{Math.floor(battle.money)}</strong>
          </div>
          <div className="metric metric-deployment">
            <span>部署量</span>
            <strong>{battle.units.length}<small> / {maxDeployments}</small></strong>
          </div>
          <div className="metric"><span>剩余敌人</span><strong>{remaining}<small> / {level.enemyCount}</small></strong></div>
          <div className="metric metric-life"><span>防线耐久</span><strong>◆ {battle.lives}</strong></div>
        </div>
        <div className="battle-controls">
          {tacticalSlowMotionActive && (
            <span className="deploy-slow-badge" aria-live="polite">
              {selectedUnit !== null ? "UNIT FOCUS" : "PRE-DEPLOY"} <b>10%</b>
            </span>
          )}
          <button
            onClick={() => setSpeed(nextGameSpeed)}
            aria-label={`切换游戏速度，当前 ${speed} 倍`}
          >
            ×{speed}
          </button>
          <button onClick={beginOrPause} aria-label={battle.phase === "playing" ? "暂停" : "继续"}>
            {battle.phase === "playing" ? "Ⅱ" : "▶"}
          </button>
          <button onClick={openBattleSettings} aria-label="打开设置">{"\u2699\uFE0E"}</button>
        </div>
      </header>

      <section className="battle-stage" style={battleStageStyleFor(level)}>
        <div className="map-status-line" data-battle-hud="battle-status">
          <span>{level.name} · WAVE {battle.currentWave + 1}/{level.waves.length}</span>
        </div>
        <time
          className="battle-time-record"
          data-battle-hud="battle-clock"
          dateTime={`PT${Math.floor(battle.elapsedTime)}S`}
          aria-label={`战斗时间 ${battleTimeLabel}`}
        >
          <small>OPERATION TIME</small>
          <strong>{battleTimeLabel}</strong>
        </time>
        <GameMap
          level={level}
          battle={battle}
          selectedKind={selectedKind}
          selectedUnit={selectedUnit}
          pendingDeployment={pendingDeployment}
          dragCell={dragCell}
          placementEnabled={canDeployDuring(battle.phase)}
          animationPlaybackRate={battleAnimationPlaybackRate}
          guardianPlaying={guardianPlaying}
          maxDeployments={maxDeployments}
          skillPanel={selectedUnitData && selectedSkill && skillPanelOpen ? (
            <aside
              ref={skillPanelRef}
              className={`skill-panel skill-panel-${skillPanelSide}`}
              data-battle-hud="skill-panel"
              data-animation-clock="realtime"
              data-anchor-side={skillPanelSide}
              data-unit-center-x={skillPanelUnitCenterX.toFixed(3)}
              data-unit-center-y={skillPanelUnitCenterY.toFixed(3)}
              data-horizontal-gap={`${SKILL_PANEL_HORIZONTAL_GAP_PERCENT}%`}
              style={{
                left: `${skillPanelAnchorX}%`,
                top: `${skillPanelUnitCenterY}%`,
              }}
              role="dialog"
              aria-label="单位技能"
            >
              <div className="skill-panel-head">
                <i
                  className="skill-icon"
                  style={{ backgroundImage: `url("${selectedSkill.icon}")` }}
                />
                <strong>{selectedSkill.name}</strong>
              </div>
              <p className="skill-panel-desc">{selectedSkill.description}</p>
              <button
                className="skill-cast-btn"
                onClick={activateSkill}
                disabled={selectedUnitData.kind === "elf" || selectedUnitData.skillCharges <= 0 || selectedUnitData.skillActiveTimer > 0}
              >
                {selectedUnitData.kind === "elf"
                  ? selectedUnitData.skillActiveTimer > 0
                    ? `技能生效中（${selectedUnitData.skillActiveTimer.toFixed(1)}s）`
                    : "自动释放"
                  : selectedUnitData.skillActiveTimer > 0
                    ? `技能生效中（${selectedUnitData.skillActiveTimer.toFixed(1)}s）`
                    : selectedUnitData.skillCharges > 0
                      ? selectedSkill.chargeMode === "attack"
                        ? "开启技能"
                        : `开启技能（可用 ${selectedUnitData.skillCharges} 次）`
                      : selectedSkill.chargeMode === "attack"
                        ? `开启技能（${selectedUnitData.skillAttackProgress}/${selectedSkill.attacksPerCharge}）`
                        : "开启技能（充能中）"}
              </button>
            </aside>
          ) : null}
          onTileClick={onTileClick}
          onBlueGateClick={playGuardianLaugh}
        />
        {battle.phase === "ready" && (
          <button className="start-operation" onClick={beginOrPause}>
            <span className="start-operation-icon">▶</span>
            <span className="start-operation-copy">
              <strong>开始行动</strong>
              <small>START OPERATION</small>
            </span>
          </button>
        )}
      </section>

      {(selectedKind || selectedUnitData) && (
        <aside
          className="battle-unit-panel"
          data-battle-hud="unit-inspector"
          data-animation-clock="realtime"
          aria-label="单位战术资料"
        >
          {selectedKind && !selectedUnitData && (
            <div className="unit-inspector preview-inspector" aria-live="polite">
              <div className="inspector-heading">
                <span>PRE-DEPLOY // DATA</span>
                <strong>{UNIT_DATA[selectedKind].name} · Lv.1</strong>
              </div>
              <div className="inspector-stats">
                <span><i>HP</i>{unitStats(selectedKind).maxHp}</span>
                <span><i>ATK</i>{unitStats(selectedKind).damage}</span>
                <span><i>DEF</i>{unitStats(selectedKind).def}</span>
                <span><i>攻击类型</i>{attackTypeLabel(UNIT_DATA[selectedKind].atk_type)}</span>
                <span><i>生命恢复</i>{FRIENDLY_HP_REGEN}/s</span>
                <span><i>阻挡</i>{unitStats(selectedKind).block}</span>
              </div>
              {selectedKind === "tower" && (
                <div className="inspector-traits">
                  <p className="inspector-trait">
                    <strong>Lv.2 解锁 · 电弧溅射</strong>
                    {TOWER_SPLASH_DESCRIPTION}
                  </p>
                  <p className="inspector-trait">
                    <strong>Lv.3 解锁 · 大雷暴</strong>
                    {TOWER_STORM_DESCRIPTION}
                  </p>
                </div>
              )}
              {selectedKind === "elf" && (
                <div className="inspector-traits">
                  <p className="inspector-trait">
                    <strong>Lv.3 解锁 · 双重治疗</strong>
                    {ELF_DUAL_HEAL_DESCRIPTION}
                  </p>
                </div>
              )}
              {pendingDeployment ? (
                <button
                  type="button"
                  className="preview-state preview-state-ready preview-confirm-button"
                  onClick={confirmDeployment}
                >
                  <strong>确认部署</strong>
                  <small>{UNIT_DATA[pendingDeployment.kind].cost} DP · CONFIRM</small>
                </button>
              ) : (
                <div className="preview-state">
                  <strong>{!canDeployDuring(battle.phase) ? "行动未开始" : "拖拽部署"}</strong>
                  <small>{!canDeployDuring(battle.phase) ? "LOCKED" : "DRAG TO GRID"}</small>
                </div>
              )}
            </div>
          )}
          {selectedUnitData && selectedUnitStats && (
            <div className="unit-inspector" aria-live="polite">
              <div className="inspector-heading">
                <span>SELECTED // LV.{selectedUnitData.level}</span>
                <strong>{UNIT_DATA[selectedUnitData.kind].name} · Lv.{selectedUnitData.level}</strong>
              </div>
              <div className="inspector-stats">
                <span><i>HP</i>{Math.round(selectedUnitData.hp)} / {selectedUnitData.maxHp}</span>
                <span><i>ATK</i>{selectedUnitStats.damage}</span>
                <span><i>DEF</i>{selectedUnitData.def}</span>
                <span><i>攻击类型</i>{attackTypeLabel(UNIT_DATA[selectedUnitData.kind].atk_type)}</span>
                <span><i>生命恢复</i>{FRIENDLY_HP_REGEN}/s</span>
                <span><i>阻挡</i>{selectedUnitData.block}</span>
                <span><i>攻速</i>{(1 / selectedUnitStats.interval).toFixed(2)}/s</span>
              </div>
              {selectedUnitData.kind === "tower" && (
                <div className="inspector-traits">
                  <p className={`inspector-trait ${selectedUnitData.level >= 2 ? "inspector-trait-active" : ""}`}>
                    <strong>{selectedUnitData.level >= 2 ? "电弧溅射 · 已启用" : "Lv.2 解锁 · 电弧溅射"}</strong>
                    {TOWER_SPLASH_DESCRIPTION}
                  </p>
                  <p className={`inspector-trait ${selectedUnitData.level >= 3 ? "inspector-trait-active" : ""}`}>
                    <strong>{selectedUnitData.level >= 3 ? "大雷暴 · 已启用" : "Lv.3 解锁 · 大雷暴"}</strong>
                    {TOWER_STORM_DESCRIPTION}
                  </p>
                </div>
              )}
              {selectedUnitData.kind === "elf" && (
                <div className="inspector-traits">
                  <p className={`inspector-trait ${selectedUnitData.level >= 3 ? "inspector-trait-active" : ""}`}>
                    <strong>{selectedUnitData.level >= 3 ? "双重治疗 · 已启用" : "Lv.3 解锁 · 双重治疗"}</strong>
                    {ELF_DUAL_HEAL_DESCRIPTION}
                  </p>
                </div>
              )}
              <div className="inspector-info">
                <span>UNIT INFO</span>
                <p>{UNIT_DATA[selectedUnitData.kind].trait}</p>
              </div>
              <div className="inspector-actions">
                <button
                  className="upgrade-button"
                  onClick={upgradeSelectedUnit}
                  disabled={selectedUnitStats.upgradeCost === null || battle.money < selectedUnitStats.upgradeCost}
                >
                  <strong>
                    {selectedUnitStats.upgradeCost === null
                      ? "已满级"
                      : `升级至 Lv.${selectedUnitData.level + 1}`}
                  </strong>
                  <small>
                    {selectedUnitStats.upgradeCost === null
                      ? "MAX"
                      : <span className="currency-value"><i className="currency-coin" />{selectedUnitStats.upgradeCost}</span>}
                  </small>
                </button>
                <button className="retreat-button" onClick={retreatUnit}>
                  撤退 <small>返还 {UNIT_DATA[selectedUnitData.kind].cost / 2} DP</small>
                </button>
              </div>
            </div>
          )}
        </aside>
      )}

      <div className="battle-left-rail" data-battle-hud="left-rail">
        <aside className={`battle-brief ${briefOpen ? "" : "brief-collapsed"}`} data-battle-hud="mission-brief">
          <button
            className="brief-toggle"
            onClick={() => setBriefOpen((open) => !open)}
            aria-expanded={briefOpen}
            aria-label={briefOpen ? "收起任务" : "展开任务"}
          >
            任务
          </button>
          {briefOpen && <p>阻止敌人进入蓝色防线</p>}
        </aside>
        <div className="battle-notice" data-battle-hud="battle-notice" role="status" aria-live="polite">
          <p>{notice}</p>
        </div>
      </div>

      <section className="deploy-dock" data-battle-hud="deployment-dock" aria-label="可部署单位">
        {(Object.keys(UNIT_DATA) as UnitKind[]).map((kind) => {
          const data = UNIT_DATA[kind];
          const disabled = battle.dp < data.cost || battle.units.length >= maxDeployments;
          const locked = !canDeployDuring(battle.phase);
          return (
            <button
              key={kind}
              className={`unit-card ${selectedKind === kind ? "unit-card-active" : ""} ${
                disabled ? "unit-card-disabled" : ""
              } ${locked ? "unit-card-locked" : ""}`}
              onPointerDown={(event) => beginDragCandidate(event, kind)}
              onClick={() => {
                if (suppressCardClickRef.current) {
                  suppressCardClickRef.current = false;
                  return;
                }
                chooseKind(kind);
              }}
              aria-disabled={disabled}
              aria-pressed={selectedKind === kind}
            >
              <span className={`unit-portrait portrait-${kind}`}>
                <i
                  className="unit-card-art"
                  style={{ backgroundImage: `url("${UNIT_DATA[kind].main_tachie}")` }}
                />
              </span>
              <span className="unit-card-copy">
                <strong>{data.name}</strong>
                <small>{data.role}</small>
              </span>
              <b className="unit-cost"><i>DP</i>{data.cost}</b>
            </button>
          );
        })}
      </section>

      {battle.phase === "victory" && (
        <button
          type="button"
          className="mission-completed-overlay"
          onClick={leaveBattle}
          aria-label="任务完成，点击继续下一步"
        >
          <span className="mission-completed-panel">
            <i className="mission-completed-art" aria-hidden="true" />
            <small>点击继续下一步</small>
          </span>
        </button>
      )}

      {battle.phase === "defeat" && (
        <div className="result-overlay" role="dialog" aria-modal="true" aria-label="行动结果">
          <div className="result-card result-defeat">
            <span>LINE BREACHED</span>
            <h2>防线失守</h2>
            <p>敌人突破了蓝色防线。调整部署位置后再试一次。</p>
            <div className="result-actions">
              <button onClick={() => enterLevel(level, difficulty)}>再次行动</button>
              <button onClick={leaveBattle}>返回地图</button>
            </div>
          </div>
        </div>
      )}
      </main>
    </GameViewport>
  );
}
