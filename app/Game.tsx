"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";

type Screen = "menu" | "levels" | "battle";
type Phase = "ready" | "playing" | "paused" | "victory" | "defeat";
type UnitKind = "tower" | "guard";
type Point = readonly [number, number];

type Level = {
  id: number;
  code: string;
  name: string;
  subtitle: string;
  difficulty: string;
  enemyCount: number;
  spawnRate: number;
  lives: number;
  path: Point[];
  high: Set<string>;
};

type Enemy = {
  id: number;
  progress: number;
  hp: number;
  maxHp: number;
  speed: number;
  variant: number;
};

type Unit = {
  id: number;
  kind: UnitKind;
  x: number;
  y: number;
  cooldown: number;
  shotTimer: number;
};

type Battle = {
  phase: Phase;
  dp: number;
  lives: number;
  spawned: number;
  defeated: number;
  spawnClock: number;
  units: Unit[];
  enemies: Enemy[];
};

const COLS = 12;
const ROWS = 7;
const keyOf = (x: number, y: number) => `${x},${y}`;

const LEVELS: Level[] = [
  {
    id: 1,
    code: "OP-01",
    name: "灰港入口",
    subtitle: "单线推进 / 基础防守",
    difficulty: "训练",
    enemyCount: 12,
    spawnRate: 1.35,
    lives: 5,
    path: [
      [0, 3], [1, 3], [2, 3], [3, 3], [3, 2], [4, 2], [5, 2],
      [6, 2], [6, 3], [7, 3], [8, 3], [9, 3], [10, 3], [11, 3],
    ],
    high: new Set([
      "1,1", "2,1", "4,1", "5,1", "7,1", "8,1", "10,1",
      "1,5", "2,5", "4,4", "5,4", "7,5", "8,5", "10,5",
    ]),
  },
  {
    id: 2,
    code: "OP-02",
    name: "折返货场",
    subtitle: "复合路线 / 长线拦截",
    difficulty: "普通",
    enemyCount: 16,
    spawnRate: 1.08,
    lives: 4,
    path: [
      [0, 1], [1, 1], [2, 1], [3, 1], [4, 1], [4, 2], [4, 3],
      [4, 4], [4, 5], [5, 5], [6, 5], [7, 5], [8, 5], [8, 4],
      [8, 3], [8, 2], [9, 2], [10, 2], [11, 2],
    ],
    high: new Set([
      "1,3", "2,3", "3,3", "5,1", "6,1", "6,3", "7,3",
      "9,4", "10,4", "2,5", "6,6", "10,6",
    ]),
  },
];

const UNIT_DATA = {
  tower: {
    name: "脉冲塔",
    role: "高台 · 远程",
    cost: 20,
    damage: 22,
    range: 2.65,
    interval: 0.72,
    icon: "⌁",
  },
  guard: {
    name: "边防卫士",
    role: "低地 · 阻挡",
    cost: 15,
    damage: 15,
    range: 1.28,
    interval: 0.56,
    icon: "◆",
  },
} as const;

function freshBattle(level: Level): Battle {
  return {
    phase: "ready",
    dp: 35,
    lives: level.lives,
    spawned: 0,
    defeated: 0,
    spawnClock: 0.85,
    units: [],
    enemies: [],
  };
}

function pointAt(level: Level, progress: number) {
  const max = level.path.length - 1;
  const safe = Math.max(0, Math.min(progress, max));
  const index = Math.floor(safe);
  const next = Math.min(index + 1, max);
  const mix = safe - index;
  const [x1, y1] = level.path[index];
  const [x2, y2] = level.path[next];
  return { x: x1 + (x2 - x1) * mix, y: y1 + (y2 - y1) * mix };
}

function MiniMap({ level }: { level: Level }) {
  const pathSet = useMemo(
    () => new Set(level.path.map(([x, y]) => keyOf(x, y))),
    [level],
  );

  return (
    <div className="mini-map" aria-hidden="true">
      {Array.from({ length: COLS * ROWS }, (_, index) => {
        const x = index % COLS;
        const y = Math.floor(index / COLS);
        const key = keyOf(x, y);
        const isStart = x === level.path[0][0] && y === level.path[0][1];
        const end = level.path[level.path.length - 1];
        const isEnd = x === end[0] && y === end[1];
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

function MainMenu({ onNewGame }: { onNewGame: () => void }) {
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
          <p>TACTICAL DEFENSE SYSTEM // 01</p>
          <h1>边界协议</h1>
          <span>BLOCK / LINE</span>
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

function LevelSelect({
  onSelect,
  onBack,
}: {
  onSelect: (level: Level) => void;
  onBack: () => void;
}) {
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
            onClick={() => onSelect(level)}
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
            <span className="level-enter">进入部署区 →</span>
          </button>
        ))}
      </section>

      <footer className="level-footer">
        <span><i className="legend-red" /> 红色入口：敌人出现</span>
        <span><i className="legend-blue" /> 蓝色目标：我方防线</span>
        <span>选择一张行动记录开始作战</span>
      </footer>
    </main>
  );
}

function GameMap({
  level,
  battle,
  selectedKind,
  selectedUnit,
  onTileClick,
}: {
  level: Level;
  battle: Battle;
  selectedKind: UnitKind | null;
  selectedUnit: number | null;
  onTileClick: (x: number, y: number) => void;
}) {
  const pathSet = useMemo(
    () => new Set(level.path.map(([x, y]) => keyOf(x, y))),
    [level],
  );
  const start = level.path[0];
  const end = level.path[level.path.length - 1];

  return (
    <div className={`map-frame ${selectedKind ? "deploying" : ""}`}>
      <div className="map-corner map-corner-a" />
      <div className="map-corner map-corner-b" />
      <div className="battle-map">
        {Array.from({ length: COLS * ROWS }, (_, index) => {
          const x = index % COLS;
          const y = Math.floor(index / COLS);
          const key = keyOf(x, y);
          const isHigh = level.high.has(key);
          const isPath = pathSet.has(key);
          const isStart = x === start[0] && y === start[1];
          const isEnd = x === end[0] && y === end[1];
          const unit = battle.units.find((item) => item.x === x && item.y === y);
          const valid = selectedKind
            ? !unit && !isStart && !isEnd && (selectedKind === "tower" ? isHigh : !isHigh)
            : false;
          return (
            <button
              key={key}
              className={`map-tile ${isHigh ? "tile-high" : "tile-low"} ${
                isPath ? "tile-path" : ""
              } ${isStart ? "tile-red-gate" : ""} ${isEnd ? "tile-blue-gate" : ""} ${
                valid ? "tile-valid" : ""
              } ${unit?.id === selectedUnit ? "tile-unit-selected" : ""}`}
              onClick={() => onTileClick(x, y)}
              aria-label={`第 ${y + 1} 行第 ${x + 1} 列，${
                isHigh ? "高台" : "低地"
              }${unit ? `，已部署${UNIT_DATA[unit.kind].name}` : ""}`}
            >
              <span className="tile-grid-mark" />
              {isStart && <span className="gate gate-red"><i />敌</span>}
              {isEnd && <span className="gate gate-blue"><i />守</span>}
              {unit && (
                <span className={`unit unit-${unit.kind} ${unit.shotTimer > 0 ? "unit-firing" : ""}`}>
                  {unit.kind === "tower" ? (
                    <>
                      <i className="tower-base" />
                      <i className="tower-core" />
                      <i className="tower-barrel" />
                    </>
                  ) : (
                    <>
                      <i className="guard-body" />
                      <i className="guard-head" />
                      <i className="guard-shield">◆</i>
                    </>
                  )}
                  <b className="unit-level">1</b>
                </span>
              )}
            </button>
          );
        })}

        <div className="enemy-layer" aria-hidden="true">
          {battle.enemies.map((enemy) => {
            const pos = pointAt(level, enemy.progress);
            return (
              <span
                key={enemy.id}
                className={`enemy enemy-${enemy.variant}`}
                style={{
                  left: `${((pos.x + 0.5) / COLS) * 100}%`,
                  top: `${((pos.y + 0.5) / ROWS) * 100}%`,
                }}
              >
                <i className="enemy-antenna" />
                <i className="enemy-body"><b /></i>
                <span className="enemy-hp"><i style={{ width: `${(enemy.hp / enemy.maxHp) * 100}%` }} /></span>
              </span>
            );
          })}
        </div>
      </div>
    </div>
  );
}

export function Game() {
  const [screen, setScreen] = useState<Screen>("menu");
  const [level, setLevel] = useState<Level>(LEVELS[0]);
  const [battle, setBattle] = useState<Battle>(() => freshBattle(LEVELS[0]));
  const [selectedKind, setSelectedKind] = useState<UnitKind | null>(null);
  const [selectedUnit, setSelectedUnit] = useState<number | null>(null);
  const [speed, setSpeed] = useState<1 | 2>(1);
  const [notice, setNotice] = useState("请选择单位并部署至对应地形");
  const enemyId = useRef(1);
  const unitId = useRef(1);

  const enterLevel = useCallback((nextLevel: Level) => {
    setLevel(nextLevel);
    setBattle(freshBattle(nextLevel));
    setSelectedKind(null);
    setSelectedUnit(null);
    setSpeed(1);
    setNotice("部署干员，然后开始行动");
    enemyId.current = 1;
    unitId.current = 1;
    setScreen("battle");
  }, []);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setSelectedKind(null);
        setSelectedUnit(null);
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
    if (battle.phase !== "playing") return;
    const tickMs = 80;
    const timer = window.setInterval(() => {
      const dt = (tickMs / 1000) * speed;
      setBattle((current) => {
        if (current.phase !== "playing") return current;

        let dp = Math.min(99, current.dp + dt * 1.65);
        let spawnClock = current.spawnClock + dt;
        let spawned = current.spawned;
        const enemies = current.enemies.map((enemy) => ({ ...enemy }));

        if (spawned < level.enemyCount && spawnClock >= level.spawnRate) {
          spawnClock = 0;
          const heavy = (spawned + 1) % 5 === 0;
          const hp = heavy ? 175 + level.id * 20 : 92 + level.id * 16;
          enemies.push({
            id: enemyId.current++,
            progress: 0,
            hp,
            maxHp: hp,
            speed: heavy ? 0.58 : 0.82 + level.id * 0.04,
            variant: heavy ? 2 : (spawned % 2),
          });
          spawned += 1;
        }

        const units = current.units.map((unit) => ({
          ...unit,
          cooldown: Math.max(0, unit.cooldown - dt),
          shotTimer: Math.max(0, unit.shotTimer - dt),
        }));

        for (const unit of units) {
          if (unit.cooldown > 0) continue;
          let target: Enemy | undefined;
          let bestProgress = -1;
          for (const enemy of enemies) {
            if (enemy.hp <= 0) continue;
            const pos = pointAt(level, enemy.progress);
            const distance = Math.hypot(pos.x - unit.x, pos.y - unit.y);
            if (distance <= UNIT_DATA[unit.kind].range && enemy.progress > bestProgress) {
              target = enemy;
              bestProgress = enemy.progress;
            }
          }
          if (target) {
            target.hp -= UNIT_DATA[unit.kind].damage;
            unit.cooldown = UNIT_DATA[unit.kind].interval;
            unit.shotTimer = 0.13;
          }
        }

        let defeated = current.defeated;
        const alive = enemies.filter((enemy) => {
          if (enemy.hp <= 0) {
            defeated += 1;
            dp = Math.min(99, dp + 1.8);
            return false;
          }
          return true;
        });

        const blockers = new Set<number>();
        for (const unit of units) {
          if (unit.kind !== "guard") continue;
          const index = level.path.findIndex(([x, y]) => x === unit.x && y === unit.y);
          if (index >= 0) blockers.add(index);
        }

        let leaked = 0;
        const moved = alive.filter((enemy) => {
          let blocked = false;
          for (const index of blockers) {
            if (enemy.progress >= index - 0.12 && enemy.progress <= index + 0.05) {
              blocked = true;
              break;
            }
          }
          if (!blocked) enemy.progress += enemy.speed * dt;
          if (enemy.progress >= level.path.length - 1) {
            leaked += 1;
            return false;
          }
          return true;
        });

        const lives = Math.max(0, current.lives - leaked);
        let phase: Phase = current.phase;
        if (lives <= 0) phase = "defeat";
        else if (spawned >= level.enemyCount && moved.length === 0) phase = "victory";

        return {
          ...current,
          phase,
          dp,
          lives,
          spawned,
          defeated,
          spawnClock,
          units,
          enemies: moved,
        };
      });
    }, tickMs);
    return () => window.clearInterval(timer);
  }, [battle.phase, level, speed]);

  const chooseKind = (kind: UnitKind) => {
    if (battle.phase === "victory" || battle.phase === "defeat") return;
    if (battle.dp < UNIT_DATA[kind].cost) {
      setNotice("部署点不足，请稍候");
      return;
    }
    setSelectedUnit(null);
    setSelectedKind((current) => (current === kind ? null : kind));
    setNotice(kind === "tower" ? "请选择一处高台" : "请选择一处低地");
  };

  const onTileClick = (x: number, y: number) => {
    const occupied = battle.units.find((unit) => unit.x === x && unit.y === y);
    if (occupied && !selectedKind) {
      setSelectedUnit((current) => (current === occupied.id ? null : occupied.id));
      setNotice(`${UNIT_DATA[occupied.kind].name} · 作战状态正常`);
      return;
    }
    if (!selectedKind) return;

    const isHigh = level.high.has(keyOf(x, y));
    const start = level.path[0];
    const end = level.path[level.path.length - 1];
    const isGate = (x === start[0] && y === start[1]) || (x === end[0] && y === end[1]);
    const correctTerrain = selectedKind === "tower" ? isHigh : !isHigh;
    const cost = UNIT_DATA[selectedKind].cost;
    if (occupied || isGate || !correctTerrain || battle.dp < cost) {
      setNotice(isHigh ? "此处仅能部署高台单位" : "此处仅能部署地面单位");
      return;
    }

    setBattle((current) => ({
      ...current,
      dp: current.dp - cost,
      units: [
        ...current.units,
        { id: unitId.current++, kind: selectedKind, x, y, cooldown: 0, shotTimer: 0 },
      ],
    }));
    setNotice(`${UNIT_DATA[selectedKind].name}部署完成`);
    setSelectedKind(null);
  };

  const retreatUnit = () => {
    const unit = battle.units.find((item) => item.id === selectedUnit);
    if (!unit) return;
    setBattle((current) => ({
      ...current,
      dp: Math.min(99, current.dp + UNIT_DATA[unit.kind].cost * 0.5),
      units: current.units.filter((item) => item.id !== selectedUnit),
    }));
    setSelectedUnit(null);
    setNotice("单位已撤离，返还部分部署点");
  };

  const beginOrPause = () => {
    setBattle((current) => {
      if (current.phase === "ready") return { ...current, phase: "playing" };
      if (current.phase === "playing") return { ...current, phase: "paused" };
      if (current.phase === "paused") return { ...current, phase: "playing" };
      return current;
    });
  };

  if (screen === "menu") {
    return <MainMenu onNewGame={() => setScreen("levels")} />;
  }

  if (screen === "levels") {
    return <LevelSelect onSelect={enterLevel} onBack={() => setScreen("menu")} />;
  }

  const selectedUnitData = battle.units.find((unit) => unit.id === selectedUnit);
  const remaining = Math.max(
    0,
    level.enemyCount - battle.defeated - (level.lives - battle.lives),
  );

  return (
    <main className="battle-screen screen-enter">
      <header className="battle-header">
        <div className="battle-title">
          <button
            className="back-button battle-back"
            onClick={() => setScreen("levels")}
            aria-label="返回关卡选择"
          >
            ←
          </button>
          <div>
            <span>{level.code}</span>
            <h1>{level.name}</h1>
          </div>
        </div>
        <div className="battle-metrics">
          <div className="metric metric-dp"><span>DP</span><strong>{Math.floor(battle.dp)}</strong></div>
          <div className="metric"><span>剩余敌人</span><strong>{remaining}<small> / {level.enemyCount}</small></strong></div>
          <div className="metric metric-life"><span>防线耐久</span><strong>◆ {battle.lives}</strong></div>
        </div>
        <div className="battle-controls">
          <button onClick={() => setSpeed((current) => (current === 1 ? 2 : 1))} aria-label="切换游戏速度">
            ×{speed}
          </button>
          <button onClick={beginOrPause} aria-label={battle.phase === "playing" ? "暂停" : "继续"}>
            {battle.phase === "playing" ? "Ⅱ" : "▶"}
          </button>
        </div>
      </header>

      <section className="battle-stage">
        <div className="map-status-line">
          <span>AREA / {level.code}</span>
          <p><i /> {battle.phase === "ready" ? "等待行动开始" : battle.phase === "paused" ? "行动已暂停" : "战术链路稳定"}</p>
          <span>GRID {COLS}×{ROWS}</span>
        </div>
        <GameMap
          level={level}
          battle={battle}
          selectedKind={selectedKind}
          selectedUnit={selectedUnit}
          onTileClick={onTileClick}
        />
        {battle.phase === "ready" && (
          <button className="start-operation" onClick={beginOrPause}>
            <span>▶</span>
            <strong>开始行动</strong>
            <small>START OPERATION</small>
          </button>
        )}
      </section>

      <aside className="battle-brief">
        <span>任务</span>
        <p>阻止敌人进入蓝色防线</p>
        <div><i className="legend-low" /> 低地</div>
        <div><i className="legend-high" /> 高台</div>
      </aside>

      <section className="deploy-dock" aria-label="可部署单位">
        <div className="dock-message">
          <span>TACTICAL LINK</span>
          <p>{notice}</p>
        </div>
        {(Object.keys(UNIT_DATA) as UnitKind[]).map((kind) => {
          const data = UNIT_DATA[kind];
          const disabled = battle.dp < data.cost;
          return (
            <button
              key={kind}
              className={`unit-card ${selectedKind === kind ? "unit-card-active" : ""} ${disabled ? "unit-card-disabled" : ""}`}
              onClick={() => chooseKind(kind)}
              aria-pressed={selectedKind === kind}
            >
              <span className={`unit-portrait portrait-${kind}`}>{data.icon}</span>
              <span className="unit-card-copy">
                <strong>{data.name}</strong>
                <small>{data.role}</small>
              </span>
              <b className="unit-cost"><i>DP</i>{data.cost}</b>
            </button>
          );
        })}
        {selectedUnitData && (
          <button className="retreat-button" onClick={retreatUnit}>
            撤退 <small>返还 {UNIT_DATA[selectedUnitData.kind].cost / 2} DP</small>
          </button>
        )}
      </section>

      {(battle.phase === "victory" || battle.phase === "defeat") && (
        <div className="result-overlay" role="dialog" aria-modal="true" aria-label="行动结果">
          <div className={`result-card result-${battle.phase}`}>
            <span>{battle.phase === "victory" ? "OPERATION COMPLETE" : "LINE BREACHED"}</span>
            <h2>{battle.phase === "victory" ? "行动完成" : "防线失守"}</h2>
            <p>
              {battle.phase === "victory"
                ? `已歼灭 ${battle.defeated} 名敌人，灰港区域恢复稳定。`
                : "敌人突破了蓝色防线。调整部署位置后再试一次。"}
            </p>
            <div className="result-actions">
              <button onClick={() => enterLevel(level)}>再次行动</button>
              <button onClick={() => setScreen("levels")}>返回地图</button>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
