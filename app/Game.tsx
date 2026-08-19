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
import violaMolotovArtUrl from "../Art Materials/effects/viola-molotov.png?url";
import fire01ArtUrl from "../Art Materials/effects/fire01.png?url";
import fire02ArtUrl from "../Art Materials/effects/fire02.png?url";
import fire03ArtUrl from "../Art Materials/effects/fire03.png?url";
import healingBallArtUrl from "../Art Materials/effects/healing ball.png?url";
import lighteningEffectArtUrl from "../Art Materials/effects/lightening_effect.png?url";
import sugarPixArtUrl from "../Art Materials/effects/sugar_pix.png.png?url";
import missionCompletedArtUrl from "../Art Materials/effects/mission completed.png?url";
import upgradePromptArtUrl from "../Art Materials/effects/upgrade-prompt.png?url";
import highTileArtUrl from "../Art Materials/environment/tile-high-metal.png?url";
import lowTileArtUrl from "../Art Materials/environment/tile-low-concrete.png?url";
import coinArtUrl from "../Art Materials/ui/coin.png?url";
import anonSugarLaughArtUrl from "../Art Materials/Friend Units/anon_sugar_laugh.png?url";
import anonSugarLaughAudioUrl from "../Sound Materials/爱音唐笑七秒钟.MP3?url";
import anonSugarCryAudioUrl from "../Sound Materials/爱音唐哭.MP3?url";
import violaSpawnAudioUrl from "../Sound Materials/Viola语音1.MP3?url";
import violaLaughVoiceAudioUrl from "../Sound Materials/viola_laugh_voice.MP3?url";
import cowComeSpawnAudioUrl from "../Sound Materials/牛来.MP3?url";
import cowComeDeathAudioUrl from "../Sound Materials/牛来妈妈.MP3?url";
import shuodedaoliSpawnAudioUrl from "../Sound Materials/说的道理1.MP3?url";
import victoryJingleAudioUrl from "../Sound Materials/胜利结算音效.MP3?url";
import defeatAudioUrl from "../Sound Materials/失败音效.MP3?url";
import { ENEMY_STATS, VIOLA_MOLOTOV, VIOLA_PHASE2, type EnemyKind } from "../Enemy data";
import {
  ELF_HEAL_RANGE,
  FRIENDLY_DEF,
  FRIENDLY_HP_REGEN,
  UNIT_DATA,
  UNIT_LEVEL_STATS,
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

type Screen = "menu" | "settings" | "audio-settings" | "display-settings" | "levels" | "archive" | "battle";
type Phase = "ready" | "playing" | "paused" | "victory" | "defeat";
type Difficulty = "normal" | "strike" | "hopeless";
const DIFFICULTY_MULTIPLIER: Record<Difficulty, { hp: number; attack: number }> = {
  normal: { hp: 0.8, attack: 0.8 },
  strike: { hp: 1, attack: 1 },
  hopeless: { hp: 1.5, attack: 1.5 },
};
const DIFFICULTY_LABEL: Record<Difficulty, string> = {
  normal: "一般作战",
  strike: "突袭作战",
  hopeless: "绝境作战",
};
type AudioSettings = { bgm: number; character: number; system: number; bgmTrack: string };
type DisplayResolution = "1280x720" | "1920x1080" | "2560x1440";
type EnemyArchetype = "scout" | "raider" | "shuodedaoli" | "shuodedaoli_stone" | "viola" | "dagou";
type PendingDeployment = { kind: UnitKind; x: number; y: number; direction: UnitDirection | null };
type DragCell = { x: number; y: number; valid: boolean };
type MolotovProjectile = {
  id: number;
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
  remaining: number;
  damageClock: number;
};

type CandyProjectile = {
  id: number;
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
  /** 锁定坐标（施法时目标所在格子） */
  x: number;
  y: number;
  /** 已落雷次数（用于特效重放） */
  fired: number;
  /** 剩余落雷次数 */
  remaining: number;
  /** 距下一次落雷 */
  timer: number;
  /** 落雷特效显示剩余时间 */
  flash: number;
  /** 落雷间隔 */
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
  blockedByUnitId: number | null;
  reward: number;
  /** viola 二阶段：0 普通、1 转场（锁血 1）、2 二阶段（回满并强化） */
  phase: 0 | 1 | 2;
  phaseTimer: number;
  /** 受击红字：最近一次受到的实际伤害与剩余显示时间 */
  hitDamage: number;
  hitDamageTimer: number;
  /** 个体防御力（默认 ENEMY_DEF；viola 二阶段额外 +10） */
  def: number;
  /** 高度 z 坐标（伪 3D：脚底贴地图平面 z=0，正值为抬升高度） */
  z: number;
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
  /** 高度 z 坐标（伪 3D：脚底贴地图平面 z=0，正值为抬升高度） */
  z: number;
  /** 受到治疗后短暂显示绿色治愈闪光 */
  healTimer: number;
  /** 技能可用次数与充能剩余时间 */
  skillCharges: number;
  skillChargeTimer: number;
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
  dp: number;
  money: number;
  lives: number;
  spawned: number;
  defeated: number;
  violaSpawnCue: number;
  violaPhase2Cue: number;
  cowComeSpawnCue: number;
  cowComeDeathCue: number;
  shuodedaoliSpawnCue: number;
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
  skillStrikes: SkillStrike[];
};

const COLS = 12;
const ROWS = 7;
const INITIAL_DP = 35;
const MAX_DP = 99;
const DP_REGEN = 1.65;
const MONEY_REGEN = 2;
const GAME_SPEED_UNIT = 0.5;
const PRE_DEPLOY_TIME_SCALE = 0.1;
const ROUTE_PREVIEW_DURATION = 1.45;
const BLOCK_MIN_DISTANCE = 0.2;
const BLOCK_KNOCKBACK_DISTANCE = 0.1;
// 怪物碰撞体积半径（0.4 格 ≈ 38 逻辑像素）：阻挡判定与停止位置按怪物前缘计算，避免中心点判定导致漏怪
const ENEMY_BODY_RADIUS = 0.4;
const CANDY_DAMAGE = 100;
const CANDY_SPEED = 6;
const CANDY_DISTANCE = 5;
const CANDY_HIT_RADIUS = 0.55;
// 精灵奶妈治疗光球飞行时间（秒）
const HEAL_PROJECTILE_DURATION = 0.45;
// 伪 3D 视角：立绘抬升量（px，让立绘平面移到地图前方避免被地图遮挡）
const TILT_LIFT = 60;
// 精灵奶妈施法动作时长（射击动画）
const HEAL_CAST_DURATION = 0.3;
// 敌方防御力：我方对其造成伤害时按 ATK - DEF 结算（下限 5，避免打不动）；受击红字停留时长
const ENEMY_DEF = 10;
const DAMAGE_NUMBER_DURATION = 0.3;
const applyEnemyDamage = (atk: number, def: number = ENEMY_DEF) =>
  Math.max(5, atk - (Number.isFinite(def) ? def : ENEMY_DEF));
// 我方防御力：敌方对我方造成伤害时同样按 ATK - DEF 结算（下限 5）；数值见 Friend Units data/
const applyFriendlyDamage = (atk: number, def: number = FRIENDLY_DEF) =>
  Math.max(5, atk - def);
const AUDIO_SETTINGS_STORAGE_KEY = "border-protocol-audio-settings";
const DISPLAY_SETTINGS_STORAGE_KEY = "abstract-tower-defence-display-resolution";
const DEFAULT_AUDIO_SETTINGS: AudioSettings = {
  bgm: 36,
  character: 100,
  system: 100,
  bgmTrack: Object.keys(BGM_TRACKS)[0] ?? "",
};
// 说的道理语音单独音量系数（角色音效基础上再缩小，因为原素材偏大）
const SHUODEDAOLI_VOLUME_SCALE = 0.6;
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
const BATTLE_LAYERS = {
  map: 1,
  enemy: 2,
  friendly: 3,
  effects: 999,
  interface: 1000,
} as const;
// 行级图层步进：z = 层基准 + 行号(y) × ROW_Z_STEP，保证下方行的单位/特效不会被上方行覆盖
const ROW_Z_STEP = 1000;
const keyOf = (x: number, y: number) => `${x},${y}`;
const BATTLE_ART_STYLE = {
  "--art-environment-high": `url("${highTileArtUrl}")`,
  "--art-environment-low": `url("${lowTileArtUrl}")`,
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
  "--art-effect-viola-molotov": `url("${violaMolotovArtUrl}")`,
  "--art-effect-fire-01": `url("${fire01ArtUrl}")`,
  "--art-effect-fire-02": `url("${fire02ArtUrl}")`,
  "--art-effect-fire-03": `url("${fire03ArtUrl}")`,
  "--art-effect-healing-ball": `url("${healingBallArtUrl}")`,
  "--art-effect-lightening": `url("${lighteningEffectArtUrl}")`,
  "--art-effect-sugar-pix": `url("${sugarPixArtUrl}")`,
  "--art-effect-mission-completed": `url("${missionCompletedArtUrl}")`,
  "--art-effect-upgrade-prompt": `url("${upgradePromptArtUrl}")`,
  "--art-friend-anon": `url("${anonSugarLaughArtUrl}")`,
  "--art-ui-coin": `url("${coinArtUrl}")`,
  "--layer-map": BATTLE_LAYERS.map,
  "--layer-enemy": BATTLE_LAYERS.enemy,
  "--layer-friendly": BATTLE_LAYERS.friendly,
  "--layer-effects": BATTLE_LAYERS.effects,
  "--layer-interface": BATTLE_LAYERS.interface,
} as CSSProperties;

type BattleAudioCueState = {
  lastCue: number;
  pausedByBattle: boolean;
};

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

const ENEMY_BLUEPRINTS = [
  {
    id: "scout",
    kind: "cowcome",
    name: "牛来",
    role: "基础单位",
    icon: "牛",
    skillName: null,
    skillDescription: null,
    trait: "基础敌军，移动轻快，生命与攻击较低。",
  },
  {
    id: "raider",
    kind: "dingdong",
    name: "叮咚鸡",
    role: "强化单位",
    icon: "鸡",
    skillName: "袋鼠击",
    skillDescription: `每第 ${ENEMY_STATS.dingdong.skillEveryAttacks} 次攻击召唤袋鼠虚影发动头槌，造成普通攻击 ${ENEMY_STATS.dingdong.skillDamageMultiplier} 倍伤害（${Math.round(
      ENEMY_STATS.dingdong.attack * ENEMY_STATS.dingdong.skillDamageMultiplier
    )} ATK）。`,
    trait: "普通攻击较轻但出手更快；通过连续攻击积蓄强化头槌。",
  },
  {
    id: "shuodedaoli",
    kind: "shuodedaoli",
    name: "说的道理",
    role: "重型扭行单位",
    icon: "理",
    skillName: null,
    skillDescription: null,
    trait: "体型沉重，以左右扭动的姿态推进，拥有更高生命和单次攻击力。",
  },
  {
    id: "shuodedaoli_stone",
    kind: "shuodedaoli_stone",
    name: "说的道理-石",
    role: "重型单位",
    icon: "石",
    skillName: null,
    skillDescription: null,
    trait: "石化形态的说的道理，行动沉重，生命更高且更加坚硬。",
  },
  {
    id: "viola",
    kind: "viola",
    name: "Viola",
    role: "BOSS单位",
    icon: "V",
    skillName: VIOLA_MOLOTOV.name,
    skillDescription: `向 ${VIOLA_MOLOTOV.range} 格内的我方单位投掷燃烧瓶，可锁定高台。落地时对落点格造成 ${VIOLA_MOLOTOV.impactDamage} 点冲击伤害，并使落点及上下左右共 5 格燃烧 ${VIOLA_MOLOTOV.burnDuration} 秒，每秒造成 ${VIOLA_MOLOTOV.burnDamagePerSecond} HP 伤害。`,
    trait: `每波最后登场的 BOSS，生命与赏金更高，并会优先威胁高台单位。濒死后进入锁血阶段：生命上限 +${VIOLA_PHASE2.hpBonus} 并回满、无敌 ${VIOLA_PHASE2.transformingDuration} 秒；随后进入二阶段：攻击 ×${VIOLA_PHASE2.attackMultiplier}、攻速 ${(1 / VIOLA_PHASE2.attackInterval).toFixed(2)}/s（${VIOLA_PHASE2.attackInterval} 秒一次），继续投掷燃烧瓶。`,
  },
  {
    id: "dagou",
    kind: "dagou",
    name: "大狗",
    role: "高速猛攻",
    icon: "犬",
    skillName: null,
    skillDescription: null,
    trait: "高速接近阻挡单位，张嘴后发动连续咬击。",
  },
] as const;

// 敌人中文名拼音排序键：首字母即拼音首字母，同首字母按完整拼音排（Viola 直接用英文）
const ENEMY_PINYIN_KEY: Record<EnemyKind, string> = {
  cowcome: "niu lai",
  dingdong: "ding dong ji",
  shuodedaoli: "shuo de dao li",
  shuodedaoli_stone: "shuo de dao li shi",
  viola: "viola",
  dagou: "da gou",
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

// 按朝向变换技能/治疗范围形状（基础形状以"无朝向/朝左"定义：长边朝左）
function transformRange(
  offset: readonly [number, number],
  direction: UnitDirection | null,
): readonly [number, number] {
  const [rr, cc] = offset;
  switch (direction) {
    case "right":
      return [rr, -cc];
    case "front":
      return [-cc, rr];
    case "back":
      return [cc, rr];
    default:
      return [rr, cc];
  }
}

function healRangeFor(direction: UnitDirection | null): ReadonlyArray<readonly [number, number]> {
  return ELF_HEAL_RANGE.map((offset) => transformRange(offset, direction));
}

function freshBattle(level: Level): Battle {
  return {
    phase: "ready",
    dp: INITIAL_DP,
    money: 0,
    lives: level.lives,
    spawned: 0,
    defeated: 0,
    violaSpawnCue: 0,
    violaPhase2Cue: 0,
    cowComeSpawnCue: 0,
    cowComeDeathCue: 0,
    shuodedaoliSpawnCue: 0,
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
    skillStrikes: [],
  };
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

function enemyPath(level: Level, enemy: Enemy) {
  return level.waves[enemy.waveIndex]?.path ?? level.waves[0].path;
}

function canDeployDuring(phase: Phase) {
  return phase === "playing" || phase === "paused";
}

function isValidPlacement(
  level: Level,
  battle: Battle,
  kind: UnitKind,
  x: number,
  y: number,
) {
  if (!canDeployDuring(battle.phase)) return false;
  if (battle.dp < UNIT_DATA[kind].cost) return false;
  if (x < 0 || x >= COLS || y < 0 || y >= ROWS) return false;
  if (battle.units.some((unit) => unit.x === x && unit.y === y)) return false;

  const isHigh = level.high.has(keyOf(x, y));
  const isGate = level.waves.some((wave) => {
    const start = wave.path[0];
    const end = wave.path[wave.path.length - 1];
    return (x === start[0] && y === start[1]) || (x === end[0] && y === end[1]);
  });

  // 磁暴线圈仅高台，soyo 仅低地，精灵奶妈高台/低地均可
  const placementOk =
    kind === "tower"
      ? isHigh
      : kind === "soyo"
        ? !isHigh
        : true;
  return !isGate && placementOk;
}

function MiniMap({ level }: { level: Level }) {
  const pathSet = useMemo(
    () => new Set(level.waves.flatMap((wave) => wave.path.map(([x, y]) => keyOf(x, y)))),
    [level],
  );
  const startSet = useMemo(
    () => new Set(level.waves.map((wave) => keyOf(wave.path[0][0], wave.path[0][1]))),
    [level],
  );
  const endSet = useMemo(
    () => new Set(level.waves.map((wave) => {
      const end = wave.path[wave.path.length - 1];
      return keyOf(end[0], end[1]);
    })),
    [level],
  );

  return (
    <div className="mini-map" aria-hidden="true">
      {Array.from({ length: COLS * ROWS }, (_, index) => {
        const x = index % COLS;
        const y = Math.floor(index / COLS);
        const key = keyOf(x, y);
        const isStart = startSet.has(key);
        const isEnd = endSet.has(key);
        return (
          <span
            key={key}
            className={`${level.high.has(key) ? "mini-high" : "mini-low"} ${
              pathSet.has(key) ? "mini-path" : ""
            } ${isStart ? "mini-start" : ""} ${isEnd ? "mini-end" : ""}`}
          />
        );
      })}
    </div>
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
                  className={`archive-cell ${selectedId === enemy.id ? "archive-cell-active" : ""}`}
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
                {selectedFriendly.stats.map((stats, index) => (
                  <span key={index}>
                    <i>Lv.{index + 1}</i>
                    <b>HP {stats.maxHp} / ATK {stats.damage} / 阻挡 {stats.block}</b>
                  </span>
                ))}
              </div>
              <p className="archive-trait">{selectedFriendly.data.trait}</p>
            </>
          ) : selectedEnemy ? (
            <>
              <figure className="archive-portrait">
                <i style={{ backgroundImage: `url("${selectedEnemy.portrait}")` }} aria-hidden="true" />
              </figure>
              <h3>{selectedEnemy.name}</h3>
              <span className="archive-role">{selectedEnemy.role}</span>
              <div className="archive-stats">
                <span><i>HP</i><b>{selectedEnemy.hp}</b></span>
                <span><i>ATK</i><b>{selectedEnemy.attack}</b></span>
                <span><i>DEF</i><b>{selectedEnemy.def}</b></span>
                <span><i>移速</i><b>{selectedEnemy.speed.toFixed(2)}</b></span>
                <span><i>攻速</i><b>{(1 / selectedEnemy.attackInterval).toFixed(2)}/s</b></span>
                <span><i>赏金</i><b>{selectedEnemy.reward}</b></span>
              </div>
              {selectedEnemy.skillName && selectedEnemy.skillDescription && (
                <section className="archive-skill">
                  <span>ENEMY SKILL</span>
                  <strong>【{selectedEnemy.skillName}】</strong>
                  <p>{selectedEnemy.skillDescription}</p>
                </section>
              )}
              <p className="archive-trait">{selectedEnemy.trait}</p>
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
  const setVolume = (channel: keyof AudioSettings, value: number) => {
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
  }, []);

  useEffect(() => {
    if (!previewLevel) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") closePreview();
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

      {previewLevel && selectedEnemyProfile && (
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
                      <span><i>攻速</i><b>{(1 / selectedEnemyProfile.attackInterval).toFixed(2)}/s</b></span>
                      <span><i>攻击间隔</i><b>{selectedEnemyProfile.attackInterval.toFixed(2)}s</b></span>
                      <span>
                        <i>击杀赏金</i>
                        <b className="currency-value"><i className="currency-coin" />{selectedEnemyProfile.reward}</b>
                      </span>
                    </div>
                    {selectedEnemyProfile.skillName && selectedEnemyProfile.skillDescription && (
                      <section className="enemy-skill-note">
                        <span>ENEMY SKILL</span>
                        <strong>【{selectedEnemyProfile.skillName}】</strong>
                        <p>{selectedEnemyProfile.skillDescription}</p>
                      </section>
                    )}
                    <p>{selectedEnemyProfile.trait}</p>
                  </article>
                </div>
              ) : (
                <p className="level-preview-hint">展开敌军情报，查看本关所有敌人的具体数值与特性。</p>
              )}

              <div className="preview-enter-row">
                <button className="preview-enter-battle" onClick={() => onSelect(previewLevel, "normal")}>
                  <span><strong>一般作战</strong><small>Normal</small></span>
                  <b>→</b>
                </button>
                <button className="preview-enter-battle" onClick={() => onSelect(previewLevel, "strike")}>
                  <span><strong>突袭作战</strong><small>Strike</small></span>
                  <b>→</b>
                </button>
                <button className="preview-enter-battle" onClick={() => onSelect(previewLevel, "hopeless")}>
                  <span><strong>绝境作战</strong><small>Hopeless</small></span>
                  <b>→</b>
                </button>
              </div>
            </aside>
          </div>
        </section>
      )}
    </main>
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
  guardianPlaying,
  onTileClick,
  onBlueGateClick,
  onConfirmDeployment,
  onCancelDeployment,
}: {
  level: Level;
  battle: Battle;
  selectedKind: UnitKind | null;
  selectedUnit: number | null;
  pendingDeployment: PendingDeployment | null;
  dragCell: DragCell | null;
  placementEnabled: boolean;
  guardianPlaying: boolean;
  onTileClick: (x: number, y: number) => void;
  onBlueGateClick: () => void;
  onConfirmDeployment: () => void;
  onCancelDeployment: () => void;
}) {
  const pathSet = useMemo(
    () => new Set(level.waves.flatMap((wave) => wave.path.map(([x, y]) => keyOf(x, y)))),
    [level],
  );
  const startSet = useMemo(
    () => new Set(level.waves.map((wave) => keyOf(wave.path[0][0], wave.path[0][1]))),
    [level],
  );
  const endSet = useMemo(
    () => new Set(level.waves.map((wave) => {
      const end = wave.path[wave.path.length - 1];
      return keyOf(end[0], end[1]);
    })),
    [level],
  );
  const previewPath = level.waves[battle.currentWave]?.path ?? level.waves[0].path;
  const focusedUnit = battle.units.find((unit) => unit.id === selectedUnit);
  const rangeFocus = pendingDeployment
    ? pendingDeployment
    : focusedUnit
      ? { kind: focusedUnit.kind, x: focusedUnit.x, y: focusedUnit.y }
      : null;
  const rangeLevel: UnitLevel = pendingDeployment ? 1 : focusedUnit?.level ?? 1;
  const rangeStats = rangeFocus ? unitStats(rangeFocus.kind, rangeLevel) : null;
  // 精灵奶妈预部署：形状范围预览锚点（拖拽时跟随拖拽格，放下后跟随待部署格）
  const elfPreviewAnchor =
    pendingDeployment?.kind === "elf"
      ? {
          x: pendingDeployment.x,
          y: pendingDeployment.y,
          direction: pendingDeployment.direction,
        }
      : dragCell && selectedKind === "elf"
        ? { x: dragCell.x, y: dragCell.y, direction: null }
        : null;

  return (
    <div className={`map-frame ${selectedKind && placementEnabled ? "deploying" : ""}`}>
      <div className="map-corner map-corner-a" />
      <div className="map-corner map-corner-b" />
      <div className="battle-map">
        {Array.from({ length: COLS * ROWS }, (_, index) => {
          const x = index % COLS;
          const y = Math.floor(index / COLS);
          const key = keyOf(x, y);
          const isHigh = level.high.has(key);
          const isPath = pathSet.has(key);
          const isStart = startSet.has(key);
          const isEnd = endSet.has(key);
          const unit = battle.units.find((item) => item.x === x && item.y === y);
          const valid = selectedKind && placementEnabled
            ? !unit && !isStart && !isEnd && (selectedKind === "tower" ? isHigh : !isHigh)
            : false;
          const isDragCell = dragCell?.x === x && dragCell?.y === y;
          const isPendingCell = pendingDeployment?.x === x && pendingDeployment?.y === y;
          return (
            <button
              key={key}
              data-grid-x={x}
              data-grid-y={y}
              className={`map-tile ${isHigh ? "tile-high" : "tile-low"} ${
                isPath ? "tile-path" : ""
              } ${isStart ? "tile-red-gate" : ""} ${isEnd ? "tile-blue-gate" : ""} ${
                valid ? "tile-valid" : ""
              } ${unit?.id === selectedUnit ? "tile-unit-selected" : ""} ${
                isDragCell ? (dragCell.valid ? "tile-drag-hover" : "tile-drag-invalid") : ""
              } ${isPendingCell ? "tile-pending" : ""}`}
              onClick={() => (isEnd ? onBlueGateClick() : onTileClick(x, y))}
              aria-label={isEnd
                ? "蓝门防守点，爱音唐笑，点击播放语音"
                : `第 ${y + 1} 行第 ${x + 1} 列，${
                    isHigh ? "高台" : "低地"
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
            {previewPath.map(([x, y], index) => {
              const cursor = battle.routePreview! * (previewPath.length - 1);
              const trailDistance = cursor - index;
              const opacity = trailDistance < -0.8 || trailDistance > 4.5
                ? 0
                : trailDistance < 0
                  ? 0.9 * (1 + trailDistance / 0.8)
                  : 0.16 + 0.74 * (1 - trailDistance / 4.5);
              return (
                <span
                  key={`route-preview-${battle.currentWave}-${index}`}
                  className={`route-preview-cell ${Math.abs(trailDistance) < 0.58 ? "route-preview-head" : ""}`}
                  style={{
                    left: `${((x + 0.5) / COLS) * 100}%`,
                    top: `${((y + 0.5) / ROWS) * 100}%`,
                    opacity: Math.max(0, opacity),
                  }}
                />
              );
            })}
          </div>
        )}

        {rangeFocus && rangeStats && rangeFocus.kind !== "elf" && (
          <div
            className={`attack-range range-${rangeFocus.kind} ${pendingDeployment ? "range-pending" : ""}`}
            style={{
              left: `${((rangeFocus.x + 0.5) / COLS) * 100}%`,
              top: `${((rangeFocus.y + 0.5) / ROWS) * 100}%`,
              width: `${(rangeStats.range * 2 * 100) / COLS}%`,
              height: `${(rangeStats.range * 2 * 100) / ROWS}%`,
            }}
            aria-hidden="true"
          >
            <span>攻击范围 · {rangeStats.range.toFixed(1)}</span>
          </div>
        )}

        {elfPreviewAnchor &&
          healRangeFor(elfPreviewAnchor.direction).map(([rr, cc], index) => {
            const x = elfPreviewAnchor.x + cc;
            const y = elfPreviewAnchor.y + rr;
            if (x < 0 || x >= COLS || y < 0 || y >= ROWS) return null;
            return (
              <span
                key={`elf-heal-shape-${index}`}
                className="elf-heal-shape-cell"
                style={{
                  left: `${((x + 0.5) / COLS) * 100}%`,
                  top: `${((y + 0.5) / ROWS) * 100}%`,
                  zIndex: BATTLE_LAYERS.map + Math.round(y) * ROW_Z_STEP,
                }}
                aria-hidden="true"
              />
            );
          })}

        {pendingDeployment && (
          <>
            <div
              className={`pending-unit-marker pending-${pendingDeployment.kind}`}
              style={{
                left: `${((pendingDeployment.x + 0.5) / COLS) * 100}%`,
                top: `${((pendingDeployment.y + 0.5) / ROWS) * 100}%`,
              }}
              aria-hidden="true"
            >
              <i
                className="pending-tachie"
                style={{
                  backgroundImage: `url("${tachieFor(pendingDeployment.kind, pendingDeployment.direction)}")`,
                }}
              />
              <small>
                {UNIT_DATA[pendingDeployment.kind].tachie_left !== null
                  ? "待确认 · 移动鼠标调整朝向"
                  : "待确认"}
              </small>
            </div>
            <div className="pending-deploy-panel" role="dialog" aria-label="确认部署">
              <span>DEPLOYMENT PREVIEW</span>
              <strong>{UNIT_DATA[pendingDeployment.kind].name}</strong>
              <p>
                HP {unitStats(pendingDeployment.kind).maxHp} · ATK {unitStats(pendingDeployment.kind).damage} ·
                阻挡 {unitStats(pendingDeployment.kind).block}
              </p>
              <div>
                <button onClick={onCancelDeployment}>取消</button>
                <button onClick={onConfirmDeployment}>确认部署 · {UNIT_DATA[pendingDeployment.kind].cost} DP</button>
              </div>
            </div>
          </>
        )}

        <div className="attack-effect-layer" aria-hidden="true">
          {battle.units
            .filter((unit) => {
              const upgradeCost = unitStats(unit.kind, unit.level).upgradeCost;
              return upgradeCost !== null && battle.money >= upgradeCost;
            })
            .map((unit) => (
              <span
                key={`upgrade-prompt-${unit.id}`}
                className="unit-upgrade-prompt"
                style={{
                  left: `${((unit.x + 0.93) / COLS) * 100}%`,
                  top: `${((unit.y + 0.47) / ROWS) * 100}%`,
                  zIndex: BATTLE_LAYERS.effects + unit.y * ROW_Z_STEP,
                }}
              />
            ))}
          {battle.burningTiles.map((fire) => (
            <span
              key={`burning-tile-${fire.x}-${fire.y}`}
              className="burning-tile-effect"
              style={{
                left: `${((fire.x + 0.5) / COLS) * 100}%`,
                top: `${((fire.y + 0.5) / ROWS) * 100}%`,
                zIndex: BATTLE_LAYERS.effects + fire.y * ROW_Z_STEP,
              }}
            />
          ))}
          {battle.molotovs.map((projectile) => {
            const progress = 1 - projectile.remaining / projectile.duration;
            const x = projectile.fromX + (projectile.toX - projectile.fromX) * progress;
            const y = projectile.fromY + (projectile.toY - projectile.fromY) * progress
              - Math.sin(Math.PI * progress) * 1.15;
            return (
              <span
                key={`molotov-${projectile.id}`}
                className="molotov-projectile"
                style={{
                  left: `${(x / COLS) * 100}%`,
                  top: `${(y / ROWS) * 100}%`,
                  zIndex: BATTLE_LAYERS.effects + Math.round(y) * ROW_Z_STEP,
                }}
              >
                <i />
              </span>
            );
          })}
          {battle.candies.map((candy) => (
            <span
              key={`candy-${candy.id}`}
              className="candy-projectile"
              style={{
                left: `${(candy.x / COLS) * 100}%`,
                top: `${(candy.y / ROWS) * 100}%`,
                zIndex: BATTLE_LAYERS.effects + Math.round(candy.y) * ROW_Z_STEP,
              }}
            />
          ))}
          {battle.heals.map((heal) => {
            const progress = 1 - heal.remaining / heal.duration;
            const x = heal.fromX + (heal.toX - heal.fromX) * progress;
            const y = heal.fromY + (heal.toY - heal.fromY) * progress;
            return (
              <span
                key={`heal-${heal.id}`}
                className="heal-projectile"
                style={{
                  left: `${(x / COLS) * 100}%`,
                  top: `${(y / ROWS) * 100}%`,
                  zIndex: BATTLE_LAYERS.effects + Math.round(y) * ROW_Z_STEP,
                }}
              />
            );
          })}
          {battle.skillStrikes
            .filter((strike) => strike.flash > 0)
            .map((strike) => (
              <span
                key={`skill-strike-${strike.id}-${strike.fired}`}
                className="skill-lightning"
                style={{
                  left: `${((strike.x + 0.5) / COLS) * 100}%`,
                  top: `${((strike.y + 0.5) / ROWS) * 100}%`,
                  zIndex: BATTLE_LAYERS.effects + Math.round(strike.y) * ROW_Z_STEP,
                }}
              >
                <i />
              </span>
            ))}
          {battle.enemies
            .filter((enemy) => enemy.hitDamageTimer > 0)
            .map((enemy) => {
              const pos = pointAt(enemyPath(level, enemy), enemy.progress);
              return (
                <span
                  key={`damage-number-${enemy.id}`}
                  className="damage-number"
                  style={{
                    left: `${((pos.x + 0.5) / COLS) * 100}%`,
                    top: `${((pos.y + 0.12) / ROWS) * 100}%`,
                    // 后刷新的红字 z 更高，显示在上层
                    zIndex:
                      BATTLE_LAYERS.effects +
                      Math.round(pos.y) * ROW_Z_STEP +
                      Math.round(enemy.hitDamageTimer * 1000),
                  }}
                >
                  -{enemy.hitDamage} HP
                </span>
              );
            })}
          {battle.units
            .filter((unit) => unit.shotTimer > 0)
            .map((unit) => {
              const startX = unit.x + 0.5;
              const startY = unit.y + (unit.kind === "tower" ? 0.18 : 0.5);
              const targetX = unit.shotX + 0.5;
              const targetY = unit.shotY + 0.5;
              const dx = targetX - startX;
              const dy = targetY - startY;
              const distance = Math.hypot(dx, dy);
              const hasSplashTrace =
                unit.kind === "tower" &&
                unit.level >= 2 &&
                unit.splashShotX !== null &&
                unit.splashShotY !== null;
              const splashTargetX = (unit.splashShotX ?? unit.shotX) + 0.5;
              const splashTargetY = (unit.splashShotY ?? unit.shotY) + 0.5;
              const splashDx = splashTargetX - targetX;
              const splashDy = splashTargetY - targetY;
              const splashDistance = Math.hypot(splashDx, splashDy);
              return (
                <Fragment key={`shot-${unit.id}`}>
                  <span
                    className={`attack-trace trace-${unit.kind} ${unit.level >= 3 ? "trace-storm" : ""}`}
                    style={{
                      left: `${(startX / COLS) * 100}%`,
                      top: `${(startY / ROWS) * 100}%`,
                      width: `${(distance * 100) / COLS}%`,
                      transform: `rotate(${Math.atan2(dy, dx)}rad)`,
                      zIndex: BATTLE_LAYERS.effects + Math.round(startY) * ROW_Z_STEP,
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
                        left: `${(targetX / COLS) * 100}%`,
                        top: `${(targetY / ROWS) * 100}%`,
                        width: `${(splashDistance * 100) / COLS}%`,
                        transform: `rotate(${Math.atan2(splashDy, splashDx)}rad)`,
                        zIndex: BATTLE_LAYERS.effects + Math.round(targetY) * ROW_Z_STEP,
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
              const pos = pointAt(enemyPath(level, enemy), enemy.progress);
              return (
                <span
                  key={`enemy-skill-${enemy.id}`}
                  className="enemy-skill-effect"
                  style={{
                    left: `${((pos.x + 0.5) / COLS) * 100}%`,
                    top: `${((pos.y + 0.5) / ROWS) * 100}%`,
                    zIndex: BATTLE_LAYERS.effects + Math.round(pos.y) * ROW_Z_STEP,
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

        <div className="enemy-layer" aria-hidden="true">
          {battle.enemies.map((enemy) => {
            const pos = pointAt(enemyPath(level, enemy), enemy.progress);
            return (
              <span
                key={enemy.id}
                className={`enemy enemy-${enemy.variant} enemy-kind-${enemy.kind} ${enemy.attackTimer > 0 ? "enemy-attacking" : ""} ${enemy.skillTimer > 0 ? "enemy-skill-active" : ""}`}
                data-enemy-kind={enemy.kind}
                style={{
                  left: `${((pos.x + 0.5) / COLS) * 100}%`,
                  top: `${((pos.y + 0.5) / ROWS) * 100}%`,
                  zIndex: BATTLE_LAYERS.enemy + Math.round(pos.y) * ROW_Z_STEP,
                  // z 高度：脚底 z=0 贴地图平面，正值为抬升；translateZ 置于 rotateX 之后，抬升方向朝观察者
                  transform: `translate(-50%, -56%) rotateX(-55deg) translateZ(${TILT_LIFT + enemy.z}px)`,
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
                ) : (
                  <>
                    <i className="enemy-antenna" />
                    <i className="enemy-body"><b /></i>
                  </>
                )}
                <span className="enemy-hp">
                  <i style={{ width: `${Math.max(0, (enemy.hp / enemy.maxHp) * 100)}%` }} />
                </span>
              </span>
            );
          })}
        </div>

        <div className="friendly-unit-layer" aria-hidden="true">
          {battle.units.map((unit) => {
            const unitSkill = UNIT_DATA[unit.kind].skill;
            return (
              <span
                key={`friendly-unit-${unit.id}`}
                className="friendly-unit-slot"
                style={{
                  left: `${((unit.x + 0.5) / COLS) * 100}%`,
                  top: `${((unit.y + 0.5) / ROWS) * 100}%`,
                  zIndex: BATTLE_LAYERS.friendly + unit.y * ROW_Z_STEP,
                  // z 高度：脚底 z=0 贴地图平面，正值为抬升；translateZ 置于 rotateX 之后，抬升方向朝观察者
                  transform: `translate(-50%, -50%) rotateX(-55deg) translateZ(${TILT_LIFT + unit.z}px)`,
                }}
              >
                <span
                  className={`unit unit-${unit.kind} unit-level-${unit.level} ${unit.shotTimer > 0 ? "unit-firing" : ""} ${
                    unit.hitTimer > 0 ? "unit-hit" : ""
                  } ${unit.healTimer > 0 ? "unit-heal" : ""}`}
                >
                  {unit.kind === "tower" ? (
                    <>
                      <i
                        className="magnetic-storm-coil"
                        style={{ backgroundImage: `url("${tachieFor(unit.kind, unit.direction)}")` }}
                      />
                      <i className="coil-charge" />
                    </>
                  ) : unit.kind === "elf" ? (
                    <i
                      className="elf-sprite"
                      style={{ backgroundImage: `url("${tachieFor(unit.kind, unit.direction)}")` }}
                    />
                  ) : (
                    <>
                      <i
                        className="soyo-sprite"
                        style={{ backgroundImage: `url("${tachieFor(unit.kind, unit.direction)}")` }}
                      />
                    </>
                  )}
                  <b className="unit-level">{unit.level}</b>
                  {unitSkill && (
                    <span className="skill-charge-dots" aria-hidden="true">
                      {Array.from({ length: unitSkill.maxCharges }).map((_, index) => (
                        <i
                          key={index}
                          className={index < unit.skillCharges ? "charge-filled" : "charge-empty"}
                        />
                      ))}
                    </span>
                  )}
                </span>
              </span>
            );
          })}
        </div>

        <div className="friendly-hp-layer" aria-hidden="true">
          {battle.units.map((unit) => (
            <span
              key={`friendly-hp-${unit.id}`}
              className="friendly-hp"
              style={{
                left: `${((unit.x + 0.5) / COLS) * 100}%`,
                top: `${((unit.y + 0.85) / ROWS) * 100}%`,
                zIndex: BATTLE_LAYERS.effects + unit.y * ROW_Z_STEP,
                // 血条跟随单位高度；translateZ 置于 rotateX 之后，抬升方向朝观察者
                transform: `translate(-50%, -50%) rotateX(-55deg) translateZ(${TILT_LIFT + unit.z}px)`,
              }}
            >
              <i style={{ width: `${Math.max(0, (unit.hp / unit.maxHp) * 100)}%` }} />
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

export function Game() {
  const [screen, setScreen] = useState<Screen>("menu");
  const [audioSettings, setAudioSettings] = useState<AudioSettings>(initialAudioSettings);
  const [displayResolution, setDisplayResolution] = useState<DisplayResolution>(initialDisplayResolution);
  const [level, setLevel] = useState<Level>(LEVELS[0]);
  const [difficulty, setDifficulty] = useState<Difficulty>("normal");
  const [battle, setBattle] = useState<Battle>(() => freshBattle(LEVELS[0]));
  const [selectedKind, setSelectedKind] = useState<UnitKind | null>(null);
  const [selectedUnit, setSelectedUnit] = useState<number | null>(null);
  const [skillPanelOpen, setSkillPanelOpen] = useState(false);
  const skillPanelRef = useRef<HTMLElement | null>(null);
  const [pendingDeployment, setPendingDeployment] = useState<PendingDeployment | null>(null);
  const [settingsReturnTo, setSettingsReturnTo] = useState<"menu" | "battle">("menu");
  const [briefOpen, setBriefOpen] = useState(true);
  const [draggingKind, setDraggingKind] = useState<UnitKind | null>(null);
  const [dragCell, setDragCell] = useState<DragCell | null>(null);
  const [dragPointer, setDragPointer] = useState<{ x: number; y: number } | null>(null);
  const [speed, setSpeed] = useState<1 | 2>(1);
  const [guardianPlaying, setGuardianPlaying] = useState(false);
  const [notice, setNotice] = useState(
    `初始 ${INITIAL_DP} DP · ×1 每秒恢复 ${(DP_REGEN * GAME_SPEED_UNIT).toFixed(2)} DP · 击杀敌人获得资金`,
  );
  const enemyId = useRef(1);
  const unitId = useRef(1);
  const effectId = useRef(1);
  const guardianAudioRef = useRef<HTMLAudioElement | null>(null);
  const guardianCryAudioRef = useRef<HTMLAudioElement | null>(null);
  const violaAudioRef = useRef<HTMLAudioElement | null>(null);
  const violaPhase2AudioRef = useRef<HTMLAudioElement | null>(null);
  const cowComeSpawnAudioRef = useRef<HTMLAudioElement | null>(null);
  const cowComeDeathAudioRef = useRef<HTMLAudioElement | null>(null);
  const shuodedaoliSpawnAudioRef = useRef<HTMLAudioElement | null>(null);
  const battleBgmAudioRef = useRef<HTMLAudioElement | null>(null);
  const victoryAudioRef = useRef<HTMLAudioElement | null>(null);
  const defeatAudioRef = useRef<HTMLAudioElement | null>(null);
  const guardianAudioPausedByBattleRef = useRef(false);
  const violaAudioCueStateRef = useRef<BattleAudioCueState>({ lastCue: 0, pausedByBattle: false });
  const violaPhase2AudioCueStateRef = useRef<BattleAudioCueState>({ lastCue: 0, pausedByBattle: false });
  const cowComeSpawnAudioCueStateRef = useRef<BattleAudioCueState>({ lastCue: 0, pausedByBattle: false });
  const cowComeDeathAudioCueStateRef = useRef<BattleAudioCueState>({ lastCue: 0, pausedByBattle: false });
  const shuodedaoliSpawnAudioCueStateRef = useRef<BattleAudioCueState>({ lastCue: 0, pausedByBattle: false });
  const gateBreachAudioCueStateRef = useRef<BattleAudioCueState>({ lastCue: 0, pausedByBattle: false });
  const battleRef = useRef(battle);
  const levelRef = useRef(level);
  const dragOriginRef = useRef<{ kind: UnitKind; x: number; y: number } | null>(null);
  const draggingKindRef = useRef<UnitKind | null>(null);
  const pendingDeploymentRef = useRef<PendingDeployment | null>(null);
  /** 待部署朝向调整：仅按住鼠标拖拽时跟随格子偏移 */
  const directionDraggingRef = useRef(false);
  const suppressCardClickRef = useRef(false);

  const stopBattleAudio = useCallback(() => {
    [
      guardianAudioRef.current,
      guardianCryAudioRef.current,
      violaAudioRef.current,
      violaPhase2AudioRef.current,
      cowComeSpawnAudioRef.current,
      cowComeDeathAudioRef.current,
      shuodedaoliSpawnAudioRef.current,
      battleBgmAudioRef.current,
      victoryAudioRef.current,
      defeatAudioRef.current,
    ].forEach((audio) => {
      if (!audio) return;
      audio.pause();
      audio.currentTime = 0;
    });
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
    const shuodedaoliSpawnAudio = new Audio(shuodedaoliSpawnAudioUrl);
    const battleBgmAudio = new Audio(BGM_TRACKS[DEFAULT_AUDIO_SETTINGS.bgmTrack] ?? "");
    const victoryAudio = new Audio(victoryJingleAudioUrl);
    const defeatAudio = new Audio(defeatAudioUrl);
    guardianAudio.preload = "auto";
    guardianCryAudio.preload = "auto";
    violaAudio.preload = "auto";
    violaPhase2Audio.preload = "auto";
    cowComeSpawnAudio.preload = "auto";
    cowComeDeathAudio.preload = "auto";
    shuodedaoliSpawnAudio.preload = "auto";
    battleBgmAudio.preload = "auto";
    victoryAudio.preload = "auto";
    defeatAudio.preload = "auto";
    battleBgmAudio.loop = true;
    battleBgmAudio.volume = DEFAULT_AUDIO_SETTINGS.bgm / 100;
    victoryAudio.volume = DEFAULT_AUDIO_SETTINGS.system / 100;
    defeatAudio.volume = DEFAULT_AUDIO_SETTINGS.system / 100;
    [
      guardianAudio,
      guardianCryAudio,
      violaAudio,
      violaPhase2Audio,
      cowComeSpawnAudio,
      cowComeDeathAudio,
    ].forEach((audio) => {
      audio.volume = DEFAULT_AUDIO_SETTINGS.character / 100;
    });
    shuodedaoliSpawnAudio.volume = (DEFAULT_AUDIO_SETTINGS.character / 100) * SHUODEDAOLI_VOLUME_SCALE;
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
    shuodedaoliSpawnAudioRef.current = shuodedaoliSpawnAudio;
    battleBgmAudioRef.current = battleBgmAudio;
    victoryAudioRef.current = victoryAudio;
    defeatAudioRef.current = defeatAudio;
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
      shuodedaoliSpawnAudio.pause();
      battleBgmAudio.pause();
      battleBgmAudio.currentTime = 0;
      victoryAudio.pause();
      defeatAudio.pause();
      guardianAudioRef.current = null;
      guardianCryAudioRef.current = null;
      violaAudioRef.current = null;
      violaPhase2AudioRef.current = null;
      cowComeSpawnAudioRef.current = null;
      cowComeDeathAudioRef.current = null;
      shuodedaoliSpawnAudioRef.current = null;
      battleBgmAudioRef.current = null;
      victoryAudioRef.current = null;
      defeatAudioRef.current = null;
    };
  }, []);

  useEffect(() => {
    if (battleBgmAudioRef.current) {
      battleBgmAudioRef.current.volume = audioSettings.bgm / 100;
    }
    if (victoryAudioRef.current) {
      victoryAudioRef.current.volume = audioSettings.system / 100;
    }
    if (defeatAudioRef.current) {
      defeatAudioRef.current.volume = audioSettings.system / 100;
    }
    [
      guardianAudioRef.current,
      guardianCryAudioRef.current,
      violaAudioRef.current,
      violaPhase2AudioRef.current,
      cowComeSpawnAudioRef.current,
      cowComeDeathAudioRef.current,
    ].forEach((audio) => {
      if (audio) audio.volume = audioSettings.character / 100;
    });
    if (shuodedaoliSpawnAudioRef.current) {
      shuodedaoliSpawnAudioRef.current.volume = (audioSettings.character / 100) * SHUODEDAOLI_VOLUME_SCALE;
    }
  }, [audioSettings]);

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

  useEffect(() => {
    const playbackRate = screen === "battle" ? speed : 1;
    [
      guardianAudioRef.current,
      violaAudioRef.current,
      violaPhase2AudioRef.current,
      cowComeSpawnAudioRef.current,
      cowComeDeathAudioRef.current,
      shuodedaoliSpawnAudioRef.current,
      battleBgmAudioRef.current,
    ].forEach((audio) => {
      if (!audio) return;
      audio.defaultPlaybackRate = playbackRate;
      audio.playbackRate = playbackRate;
    });
  }, [screen, speed]);

  useEffect(() => {
    const audio = battleBgmAudioRef.current;
    if (!audio) return;

    if (
      screen !== "battle" ||
      battle.phase === "victory" ||
      battle.phase === "defeat"
    ) {
      if (!audio.paused) {
        audio.pause();
        audio.currentTime = 0;
      }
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
  const battleTimeScale = tacticalSlowMotionActive ? PRE_DEPLOY_TIME_SCALE : 1;

  useEffect(() => {
    const audio = guardianCryAudioRef.current;
    if (!audio) return;
    const cryPlaybackRate = screen === "battle" ? speed * battleTimeScale : 1;
    audio.defaultPlaybackRate = cryPlaybackRate;
    audio.playbackRate = cryPlaybackRate;
  }, [battleTimeScale, screen, speed]);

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
    setNotice(`初始 ${INITIAL_DP} DP · ×1 每秒恢复 ${(DP_REGEN * GAME_SPEED_UNIT).toFixed(2)} DP · 击杀敌人获得资金`);
    guardianAudioPausedByBattleRef.current = false;
    violaAudioCueStateRef.current = { lastCue: 0, pausedByBattle: false };
    violaPhase2AudioCueStateRef.current = { lastCue: 0, pausedByBattle: false };
    cowComeSpawnAudioCueStateRef.current = { lastCue: 0, pausedByBattle: false };
    cowComeDeathAudioCueStateRef.current = { lastCue: 0, pausedByBattle: false };
    shuodedaoliSpawnAudioCueStateRef.current = { lastCue: 0, pausedByBattle: false };
    gateBreachAudioCueStateRef.current = { lastCue: 0, pausedByBattle: false };
    stopBattleAudio();
    enemyId.current = 1;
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
    shuodedaoliSpawnAudioCueStateRef.current = { lastCue: 0, pausedByBattle: false };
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
    const [spawnX, spawnY] = candyWave.path[0];
    const gatePath = candyWave.path[candyWave.path.length - 1];
    const fromX = gatePath[0] + 0.5;
    const fromY = gatePath[1] + 0.5;
    const toX = spawnX + 0.5;
    const toY = spawnY + 0.5;
    const travelLength = Math.hypot(toX - fromX, toY - fromY);
    if (travelLength > 0) {
      const candy: CandyProjectile = {
        id: effectId.current++,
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
      const dt = realDt * speed * GAME_SPEED_UNIT * battleTimeScale;
      setBattle((current) => {
        if (current.phase !== "playing") return current;

        const dp = Math.min(MAX_DP, current.dp + dt * DP_REGEN);
        if (current.routePreview !== null) {
          const routePreview = current.routePreview + realDt / ROUTE_PREVIEW_DURATION;
          if (routePreview < 1) return { ...current, dp, routePreview };
          return {
            ...current,
            dp,
            routePreview: null,
            spawnClock: 0,
          };
        }

        let currentWave = current.currentWave;
        let spawnedInWave = current.spawnedInWave;
        let spawnClock = current.spawnClock + dt;
        let waveBreak = current.waveBreak;
        let routePreview = current.routePreview;
        let spawned = current.spawned;
        let money = current.money + dt * MONEY_REGEN;
        let violaSpawnCue = current.violaSpawnCue;
        let violaPhase2Cue = current.violaPhase2Cue;
        let cowComeSpawnCue = current.cowComeSpawnCue;
        let cowComeDeathCue = current.cowComeDeathCue;
        let shuodedaoliSpawnCue = current.shuodedaoliSpawnCue;
        let gateBreachCue = current.gateBreachCue;
        const enemies = current.enemies.map((enemy) => ({
          ...enemy,
          attackCooldown: Math.max(0, enemy.attackCooldown - dt),
          attackTimer: Math.max(0, enemy.attackTimer - dt),
          skillTimer: Math.max(0, enemy.skillTimer - dt),
          molotovCooldown: Math.max(0, enemy.molotovCooldown - dt),
          hitDamageTimer: Math.max(0, enemy.hitDamageTimer - dt),
        }));

        const wave = level.waves[currentWave];
        const scheduledSpawn = wave.spawns[spawnedInWave];
        if (scheduledSpawn && spawnClock >= scheduledSpawn.at) {
          const profile = enemyProfileFor(level, scheduledSpawn.enemy, difficulty);
          enemies.push({
            id: enemyId.current++,
            kind: profile.kind,
            waveIndex: currentWave,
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
            blockedByUnitId: null,
            reward: profile.reward,
            phase: 0,
            phaseTimer: 0,
            hitDamage: 0,
            hitDamageTimer: 0,
            def: profile.def,
            z: 0,
          });
          if (profile.kind === "viola") violaSpawnCue += 1;
          if (profile.kind === "cowcome") cowComeSpawnCue += 1;
          if (profile.kind === "shuodedaoli") shuodedaoliSpawnCue += 1;
          spawnedInWave += 1;
          spawned += 1;
        }

        // viola 阶段：一阶段（燃烧瓶）→ 锁血阶段（5 秒，0.5s 内回满、无敌）→ 二阶段（笑声、立绘切换、攻击翻倍）
        for (const enemy of enemies) {
          if (enemy.kind !== "viola") continue;
          if (enemy.phase === 1) {
            // 锁血阶段：先 0.5s 内把血量从 1 回满，期间无敌（alive 过滤钳血）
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
          const skill = UNIT_DATA[unit.kind].skill;
          let skillCharges = unit.skillCharges;
          let skillChargeTimer = Math.max(0, unit.skillChargeTimer - dt);
          if (skill && unit.hp > 0 && skillCharges < skill.maxCharges && skillChargeTimer <= 0) {
            skillCharges += 1;
            skillChargeTimer = skill.chargeInterval;
          }
          return {
            ...unit,
            cooldown: Math.max(0, unit.cooldown - dt),
            shotTimer: Math.max(0, unit.shotTimer - dt),
            hitTimer: Math.max(0, unit.hitTimer - dt),
            healTimer: Math.max(0, unit.healTimer - dt),
            skillCharges,
            skillChargeTimer,
            // 自然回血：存活单位每秒恢复 FRIENDLY_HP_REGEN（上限为最大生命）
            hp:
              unit.hp > 0
                ? Math.min(unit.maxHp, unit.hp + FRIENDLY_HP_REGEN * dt)
                : unit.hp,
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
            unit.hp = Math.max(0, unit.hp - damageTicks * applyFriendlyDamage(VIOLA_MOLOTOV.burnDamagePerSecond, unit.def));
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
            unit.hp = Math.max(0, unit.hp - applyFriendlyDamage(VIOLA_MOLOTOV.impactDamage, unit.def));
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
            if (cellX < 0 || cellX >= COLS || cellY < 0 || cellY >= ROWS) continue;
            const existingFire = burningTiles.find((fire) => fire.x === cellX && fire.y === cellY);
            if (existingFire) {
              existingFire.remaining = VIOLA_MOLOTOV.burnDuration;
              existingFire.damageClock = 0;
            } else {
              burningTiles.push({
                x: cellX,
                y: cellY,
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
            }
            return false;
          });

        for (const unit of units) {
          if (unit.hp <= 0 || unit.cooldown > 0) continue;
          const stats = unitStats(unit.kind, unit.level);

          if (unit.kind === "elf") {
            // 精灵奶妈：不攻击敌人，仅治疗朝向对应的形状范围内的我方单位（优先血量比例最低）
            const range = healRangeFor(unit.direction);
            const healTarget = units
              .filter((other) => other.hp > 0 && other.hp < other.maxHp)
              .map((other) => ({
                other,
                rowOffset: other.y - unit.y,
                colOffset: other.x - unit.x,
              }))
              .filter(({ rowOffset, colOffset }) =>
                range.some(([rr, cc]) => rr === rowOffset && cc === colOffset),
              )
              .sort(
                (a, b) => a.other.hp / a.other.maxHp - b.other.hp / b.other.maxHp,
              )[0];
            if (healTarget) {
              heals.push({
                id: effectId.current++,
                // 发射/落点取单位身体视觉中心（格子中心偏上，避免光球从脚底发出）
                fromX: unit.x + 0.5,
                fromY: unit.y + 0.22,
                toX: healTarget.other.x + 0.5,
                toY: healTarget.other.y + 0.22,
                targetId: healTarget.other.id,
                amount: stats.damage,
                remaining: HEAL_PROJECTILE_DURATION,
                duration: HEAL_PROJECTILE_DURATION,
              });
              unit.cooldown = stats.interval;
              unit.shotTimer = HEAL_CAST_DURATION;
              unit.shotX = healTarget.other.x;
              unit.shotY = healTarget.other.y;
            }
            continue;
          }

          let target: Enemy | undefined;
          let bestProgress = -1;
          for (const enemy of enemies) {
            if (enemy.hp <= 0) continue;
            const path = enemyPath(level, enemy);
            const pos = pointAt(path, enemy.progress);
            const distance = Math.hypot(pos.x - unit.x, pos.y - unit.y);
            const routeProgress = enemy.progress / Math.max(1, path.length - 1);
            if (distance <= stats.range && routeProgress > bestProgress) {
              target = enemy;
              bestProgress = routeProgress;
            }
          }
          if (target) {
            const targetPosition = pointAt(enemyPath(level, target), target.progress);
            const dealt = applyEnemyDamage(stats.damage, target.def);
            target.hp = Math.max(0, target.hp - dealt);
            target.hitDamage = dealt;
            target.hitDamageTimer = DAMAGE_NUMBER_DURATION;
            let splashTargetPosition: { x: number; y: number } | null = null;
            if (unit.kind === "tower" && unit.level >= 2) {
              const splashTarget = enemies
                .filter((enemy) => enemy.id !== target.id && enemy.hp > 0)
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
                .filter((candidate) => candidate.distance <= TOWER_SPLASH_RADIUS)
                .sort((a, b) => a.distance - b.distance)[0];
              if (splashTarget) {
                const splashDealt = applyEnemyDamage(
                  stats.damage * TOWER_SPLASH_DAMAGE_MULTIPLIER,
                  splashTarget.enemy.def,
                );
                splashTarget.enemy.hp = Math.max(0, splashTarget.enemy.hp - splashDealt);
                splashTarget.enemy.hitDamage = splashDealt;
                splashTarget.enemy.hitDamageTimer = DAMAGE_NUMBER_DURATION;
                splashTargetPosition = splashTarget.position;
              }
            }
            unit.cooldown = stats.interval;
            unit.shotTimer = unit.kind === "tower" ? 0.22 : 0.28;
            unit.shotX = targetPosition.x;
            unit.shotY = targetPosition.y;
            unit.splashShotX = splashTargetPosition?.x ?? null;
            unit.splashShotY = splashTargetPosition?.y ?? null;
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
            if (enemy.hp <= 0 || candy.hitIds.includes(enemy.id)) continue;
            const pos = pointAt(enemyPath(level, enemy), enemy.progress);
            if (Math.hypot(pos.x - candy.x, pos.y - candy.y) <= CANDY_HIT_RADIUS) {
              const dealt = applyEnemyDamage(CANDY_DAMAGE, enemy.def);
              enemy.hp = Math.max(0, enemy.hp - dealt);
              enemy.hitDamage = dealt;
              enemy.hitDamageTimer = DAMAGE_NUMBER_DURATION;
              candy.hitIds.push(enemy.id);
            }
          }
        }

        let defeated = current.defeated;
        const alive = enemies.filter((enemy) => {
          if (enemy.kind === "viola" && enemy.phase === 1) {
            // 转场阶段：锁血 1，不死亡
            enemy.hp = Math.max(1, enemy.hp);
            return true;
          }
          if (enemy.hp <= 0 && enemy.kind === "viola" && enemy.phase === 0) {
            // viola 首次濒死：锁血 1 进入锁血阶段（5 秒），生命上限 +1000 并回满、全程无敌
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
            fromX: position.x + 0.5,
            fromY: position.y + 0.24,
            toX: target.unit.x + 0.5,
            toY: target.unit.y + 0.5,
            remaining: VIOLA_MOLOTOV.projectileDuration,
            duration: VIOLA_MOLOTOV.projectileDuration,
          });
          enemy.molotovCooldown = VIOLA_MOLOTOV.interval;
          enemy.skillTimer = VIOLA_MOLOTOV.throwAnimationDuration;
        }

        const blockers: Array<{ unit: Unit; occupied: number }> = [];
        for (const unit of units) {
          if (unit.hp <= 0 || unit.block <= 0) continue;
          const isOnEnemyRoute = level.waves.some((candidateWave) =>
            candidateWave.path.some(([x, y]) => x === unit.x && y === unit.y),
          );
          if (isOnEnemyRoute) blockers.push({ unit, occupied: 0 });
        }

        const blockedBy = new Map<number, { unit: Unit; occupied: number; pathIndex: number }>();
        for (const enemy of [...alive].sort((a, b) => {
          const aPath = enemyPath(level, a);
          const bPath = enemyPath(level, b);
          return b.progress / Math.max(1, bPath.length - 1) - a.progress / Math.max(1, aPath.length - 1);
        })) {
          const path = enemyPath(level, enemy);
          const candidates = blockers
            .map((blocker) => ({
              ...blocker,
              pathIndex: path.findIndex(([x, y]) => x === blocker.unit.x && y === blocker.unit.y),
            }))
            .filter((blocker) => blocker.pathIndex >= 0)
            .sort((a, b) => b.pathIndex - a.pathIndex);
          const retainedBlocker = enemy.blockedByUnitId === null
            ? undefined
            : candidates.find(
                (candidate) =>
                  candidate.unit.id === enemy.blockedByUnitId &&
                  candidate.occupied < candidate.unit.block &&
                  enemy.progress >=
                    candidate.pathIndex - BLOCK_MIN_DISTANCE - BLOCK_KNOCKBACK_DISTANCE - 0.04 - ENEMY_BODY_RADIUS &&
                  enemy.progress <= candidate.pathIndex + 0.1,
              );
          const blocker = retainedBlocker ?? candidates.find(
            (candidate) =>
              candidate.occupied < candidate.unit.block &&
              enemy.progress >= candidate.pathIndex - BLOCK_MIN_DISTANCE - ENEMY_BODY_RADIUS &&
              enemy.progress <= candidate.pathIndex + 0.1,
          );
          if (blocker) {
            const sharedBlocker = blockers.find((candidate) => candidate.unit.id === blocker.unit.id)!;
            sharedBlocker.occupied += 1;
            blocker.occupied = sharedBlocker.occupied;
            blockedBy.set(enemy.id, blocker);
          } else {
            enemy.blockedByUnitId = null;
          }
        }

        let leaked = 0;
        const moved = alive.filter((enemy) => {
          const blocker = blockedBy.get(enemy.id);
          if (blocker) {
            const stopProgress = blocker.pathIndex - BLOCK_MIN_DISTANCE - ENEMY_BODY_RADIUS;
            const newlyBlocked = enemy.blockedByUnitId !== blocker.unit.id;
            if (newlyBlocked) {
              enemy.progress = Math.min(
                enemy.progress - BLOCK_KNOCKBACK_DISTANCE,
                stopProgress,
              );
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
              blocker.unit.hp = Math.max(0, blocker.unit.hp - applyFriendlyDamage(damage, blocker.unit.def));
              blocker.unit.hitTimer = 0.22;
              enemy.attackCooldown = enemy.attackInterval;
              enemy.attackTimer = attackAnimationDuration;
            }
          } else {
            enemy.blockedByUnitId = null;
            enemy.progress += enemy.speed * dt;
          }
          if (enemy.progress >= enemyPath(level, enemy).length - 1) {
            leaked += 1;
            return false;
          }
          return true;
        });

        // 技能落雷：锁定坐标，定时释放多道 AOE 闪电（对锁定点半径内敌军造成伤害）
        const skillStrikes = current.skillStrikes
          .map((strike) => ({
            ...strike,
            timer: Math.max(0, strike.timer - dt),
            flash: Math.max(0, strike.flash - dt),
          }))
          .filter((strike) => {
            if (strike.timer > 0) return true;
            strike.timer = strike.interval;
            strike.flash = 0.28;
            strike.fired += 1;
            strike.remaining -= 1;
            for (const enemy of moved) {
              if (enemy.hp <= 0) continue;
              const pos = pointAt(enemyPath(level, enemy), enemy.progress);
              if (Math.hypot(pos.x - (strike.x + 0.5), pos.y - (strike.y + 0.5)) <= strike.radius) {
                const dealt = applyEnemyDamage(strike.damage, enemy.def);
                enemy.hp = Math.max(0, enemy.hp - dealt);
                enemy.hitDamage = dealt;
                enemy.hitDamageTimer = DAMAGE_NUMBER_DURATION;
              }
            }
            return strike.remaining > 0;
          });

        const survivingUnits = units.filter((unit) => unit.hp > 0);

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
          dp,
          money,
          lives,
          spawned,
          defeated,
          violaSpawnCue,
          violaPhase2Cue,
          cowComeSpawnCue,
          cowComeDeathCue,
          shuodedaoliSpawnCue,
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
          skillStrikes,
        };
      });
    }, tickMs);
    return () => window.clearInterval(timer);
  }, [battle.phase, battleTimeScale, difficulty, level, screen, speed]);

  const chooseKind = (kind: UnitKind) => {
    if (battle.phase === "victory" || battle.phase === "defeat") return;
    const nextKind = selectedKind === kind ? null : kind;
    setSelectedUnit(null);
    setPendingDeployment(null);
    setSelectedKind(nextKind);
    if (!nextKind) {
      setNotice("已收起单位资料");
    } else if (!canDeployDuring(battle.phase)) {
      setNotice("可查看基础资料；开始行动后才能拖拽部署");
    } else if (battle.dp < UNIT_DATA[kind].cost) {
      setNotice("部署点不足，可先查看资料并等待 DP 恢复");
    } else {
      setNotice(kind === "tower" ? "拖拽至高台，落位后确认部署" : "拖拽至低地，落位后确认部署");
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

    // 待部署阶段：点击格子不改变位置，提示按住拖拽调整朝向
    if (pendingDeployment) {
      setNotice("按住并拖动鼠标调整朝向，然后点击确认部署");
      return;
    }

    if (!canDeployDuring(battle.phase)) {
      setNotice("行动尚未开始，当前仅可查看单位资料");
      return;
    }
    if (!isValidPlacement(level, battle, selectedKind, x, y)) {
      const isHigh = level.high.has(keyOf(x, y));
      setNotice(
        battle.dp < UNIT_DATA[selectedKind].cost
          ? "部署点不足，请等待 DP 恢复"
          : isHigh
            ? "此处仅能预部署高台单位"
            : "此处仅能预部署地面单位",
      );
      return;
    }

    setPendingDeployment({ kind: selectedKind, x, y });
    setSelectedUnit(null);
    setNotice("已生成部署预览；检查攻击范围后点击确认部署");
  };

  const confirmDeployment = () => {
    if (!pendingDeployment) return;
    const { kind, x, y, direction } = pendingDeployment;
    const baseStats = unitStats(kind);
    if (!isValidPlacement(level, battle, kind, x, y)) {
      setPendingDeployment(null);
      setNotice("该位置已失效或 DP 不足，请重新拖拽部署");
      return;
    }

    setBattle((current) => ({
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
          z: 0,
          healTimer: 0,
          skillCharges: UNIT_DATA[kind].skill ? UNIT_DATA[kind].skill.maxCharges : 0,
          skillChargeTimer: 0,
          cooldown: 0,
          shotTimer: 0,
          hitTimer: 0,
          shotX: x,
          shotY: y,
          splashShotX: null,
          splashShotY: null,
        },
      ],
    }));
    setNotice(`${UNIT_DATA[kind].name}部署完成`);
    setPendingDeployment(null);
    setSelectedKind(null);
  };

  const cancelDeployment = () => {
    setPendingDeployment(null);
    setNotice(selectedKind ? "部署预览已取消，可重新拖拽选择位置" : "部署预览已取消");
  };

  const beginDragCandidate = (event: ReactPointerEvent<HTMLButtonElement>, kind: UnitKind) => {
    if (event.pointerType === "mouse" && event.button !== 0) return;
    dragOriginRef.current = { kind, x: event.clientX, y: event.clientY };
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
      dragOriginRef.current = null;
      draggingKindRef.current = null;
      directionDraggingRef.current = false;
      setDraggingKind(null);
      setDragCell(null);
      setDragPointer(null);
    };

    const onPointerDown = () => {
      // 待部署状态下按住鼠标：开始朝向拖拽调整
      if (pendingDeploymentRef.current && !dragOriginRef.current) {
        directionDraggingRef.current = true;
      }
    };

    const onPointerMove = (event: PointerEvent) => {
      const origin = dragOriginRef.current;
      const pending = pendingDeploymentRef.current;

      // 待部署阶段：仅当按住鼠标（拖拽调整朝向）时，按鼠标所在格子相对原点格的位置决定朝向；
      // 被动移动不改变朝向，避免移动到确认按钮时被误判
      if (!origin && pending && directionDraggingRef.current) {
        const element = document
          .elementFromPoint(event.clientX, event.clientY)
          ?.closest<HTMLElement>("[data-grid-x]");
        if (element) {
          const hx = Number(element.dataset.gridX);
          const hy = Number(element.dataset.gridY);
          const dx = hx - pending.x;
          const dy = hy - pending.y;
          let next: UnitDirection | null = pending.direction;
          if (dx === 0 && dy === 0) {
            // 原点格内：不触发朝向，恢复无朝向（正视图立绘）
            next = null;
          } else if (Math.abs(dx) >= Math.abs(dy)) {
            next = dx < 0 ? "left" : "right";
          } else {
            next = dy < 0 ? "back" : "front";
          }
          if (next !== pending.direction) {
            setPendingDeployment({ ...pending, direction: next });
          }
        }
        return;
      }

      if (!origin) return;

      if (!draggingKindRef.current) {
        const distance = Math.hypot(event.clientX - origin.x, event.clientY - origin.y);
        if (distance < 7) return;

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

        draggingKindRef.current = origin.kind;
        setDraggingKind(origin.kind);
        setSelectedKind(origin.kind);
        setSelectedUnit(null);
        setPendingDeployment(null);
      }

      event.preventDefault();
      setDragPointer(toGamePoint(event.clientX, event.clientY));
      const cell = tileAt(event.clientX, event.clientY);
      if (!cell) {
        setDragCell(null);
        return;
      }
      const snapshot = battleRef.current;
      setDragCell({
        ...cell,
        valid: isValidPlacement(levelRef.current, snapshot, origin.kind, cell.x, cell.y),
      });
    };

    const onPointerUp = (event: PointerEvent) => {
      directionDraggingRef.current = false;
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
      if (cell && isValidPlacement(levelRef.current, snapshot, kind, cell.x, cell.y)) {
        setPendingDeployment({ kind, x: cell.x, y: cell.y, direction: null });
        setNotice("落位成功；查看攻击范围并点击确认部署");
      } else {
        setNotice("未落在合法地形，未进行部署");
      }
      clearDrag();
    };

    window.addEventListener("pointermove", onPointerMove, { passive: false });
    window.addEventListener("pointerdown", onPointerDown);
    window.addEventListener("pointerup", onPointerUp);
    window.addEventListener("pointercancel", clearDrag);
    return () => {
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("pointerup", onPointerUp);
      window.removeEventListener("pointercancel", clearDrag);
    };
  }, []);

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
    if (unit.skillCharges <= 0) {
      setNotice("技能充能中，暂不可用");
      return;
    }
    const stats = unitStats(unit.kind, unit.level);
    // 攻击范围内最近的敌军
    let target: Enemy | null = null;
    let bestDistance = Infinity;
    for (const enemy of battle.enemies) {
      if (enemy.hp <= 0) continue;
      const pos = pointAt(enemyPath(level, enemy), enemy.progress);
      const distance = Math.hypot(pos.x - unit.x, pos.y - unit.y);
      if (distance <= stats.range && distance < bestDistance) {
        target = enemy;
        bestDistance = distance;
      }
    }
    if (!target) {
      setNotice("攻击范围内没有敌军，无法释放【" + skill.name + "】");
      return;
    }
    const locked = pointAt(enemyPath(level, target), target.progress);
    const lockedX = Math.floor(locked.x);
    const lockedY = Math.floor(locked.y);
    setBattle((current) => ({
      ...current,
      units: current.units.map((item) =>
        item.id === unit.id
          ? {
              ...item,
              skillCharges: Math.max(0, item.skillCharges - 1),
              skillChargeTimer: skill.chargeInterval,
            }
          : item,
      ),
      skillStrikes: [
        ...current.skillStrikes,
        {
          id: effectId.current++,
          x: lockedX,
          y: lockedY,
          fired: 0,
          remaining: skill.hits,
          timer: 0,
          flash: 0,
          interval: skill.strikeInterval,
          damage: stats.damage * skill.damageMultiplier,
          radius: skill.radius,
        },
      ],
    }));
    setNotice(`${UNIT_DATA[unit.kind].name} 释放【${skill.name}】`);
    setSkillPanelOpen(false);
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
          onNewGame={() => setScreen("levels")}
          onArchive={() => setScreen("archive")}
          onSettings={() => {
            setSettingsReturnTo("menu");
            setScreen("settings");
          }}
        />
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
  const remaining = Math.max(
    0,
    level.enemyCount - battle.defeated - (level.lives - battle.lives),
  );
  const activeWave = level.waves[battle.currentWave];

  return (
    <GameViewport>
      <main
        className={`battle-screen screen-enter battle-phase-${battle.phase} battle-speed-${speed} ${tacticalSlowMotionActive ? "battle-slow-motion" : ""}`}
        style={BATTLE_ART_STYLE}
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
        <div className="pause-overlay" role="dialog" aria-label="游戏已暂停">
          <div className="pause-content">
            <p className="pause-title">已暂停</p>
            <button className="pause-resume" onClick={beginOrPause} aria-label="继续游戏">▶</button>
          </div>
        </div>
      )}
      <header className="battle-header">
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
              <small>+{(DP_REGEN * GAME_SPEED_UNIT * speed * battleTimeScale).toFixed(2)}/秒</small>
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
          <div className="metric"><span>剩余敌人</span><strong>{remaining}<small> / {level.enemyCount}</small></strong></div>
          <div className="metric metric-life"><span>防线耐久</span><strong>◆ {battle.lives}</strong></div>
        </div>
        <div className="battle-controls">
          {tacticalSlowMotionActive && (
            <span className="deploy-slow-badge" aria-live="polite">
              {selectedUnit !== null ? "UNIT FOCUS" : "PRE-DEPLOY"} <b>10%</b>
            </span>
          )}
          <button onClick={() => setSpeed((current) => (current === 1 ? 2 : 1))} aria-label="切换游戏速度">
            ×{speed}
          </button>
          <button onClick={beginOrPause} aria-label={battle.phase === "playing" ? "暂停" : "继续"}>
            {battle.phase === "playing" ? "Ⅱ" : "▶"}
          </button>
          <button onClick={openBattleSettings} aria-label="打开设置">{"\u2699\uFE0E"}</button>
        </div>
      </header>

      <section className="battle-stage">
        <div className="map-status-line">
          <span>AREA / {level.code} · WAVE {battle.currentWave + 1}/{level.waves.length}</span>
          <p><i /> {
            battle.phase === "ready"
              ? "等待行动开始"
              : battle.routePreview !== null
                ? `${activeWave.name}路线扫描 · 敌军即将出现`
              : battle.waveBreak > 0 && battle.currentWave < level.waves.length - 1
                ? `第 ${battle.currentWave + 1} 波完成 · 队伍整备中`
              : battle.phase === "paused"
                ? "行动已暂停"
                : selectedUnit !== null
                  ? "单位检视 · 时间流速 10%"
                  : tacticalSlowMotionActive
                    ? "预部署 · 时间流速 10%"
                  : "战术链路稳定"
          }</p>
        </div>
        <GameMap
          level={level}
          battle={battle}
          selectedKind={selectedKind}
          selectedUnit={selectedUnit}
          pendingDeployment={pendingDeployment}
          dragCell={dragCell}
          placementEnabled={canDeployDuring(battle.phase)}
          guardianPlaying={guardianPlaying}
          onTileClick={onTileClick}
          onBlueGateClick={playGuardianLaugh}
          onConfirmDeployment={confirmDeployment}
          onCancelDeployment={cancelDeployment}
        />
        {selectedUnitData && selectedSkill && skillPanelOpen && (
          <aside
            ref={skillPanelRef}
            className={`skill-panel skill-panel-${selectedUnitData.x < COLS / 2 ? "right" : "left"}`}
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
              disabled={selectedUnitData.skillCharges <= 0}
            >
              {selectedUnitData.skillCharges > 0
                ? `开启技能（可用 ${selectedUnitData.skillCharges} 次）`
                : "开启技能（充能中）"}
            </button>
          </aside>
        )}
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
        <aside className="battle-unit-panel" aria-label="单位战术资料">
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
                <span><i>范围</i>{selectedKind === "elf" ? `${ELF_HEAL_RANGE.length}格形状` : unitStats(selectedKind).range.toFixed(1)}</span>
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
                <span><i>范围</i>{selectedUnitData.kind === "elf" ? `${ELF_HEAL_RANGE.length}格形状` : selectedUnitStats.range.toFixed(1)}</span>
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

      <aside className={`battle-brief ${briefOpen ? "" : "brief-collapsed"}`}>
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

      <section className="deploy-dock" aria-label="可部署单位">
        <div className="dock-message">
          <span>TACTICAL LINK</span>
          <p>{notice}</p>
        </div>
        {(Object.keys(UNIT_DATA) as UnitKind[]).map((kind) => {
          const data = UNIT_DATA[kind];
          const disabled = battle.dp < data.cost;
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
