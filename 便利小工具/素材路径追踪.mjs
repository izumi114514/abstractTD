#!/usr/bin/env node
/**
 * 素材路径追踪工具
 *
 * 用途：扫描项目中 Art Materials / Sound Materials 素材被哪些代码引用；
 *       移动素材时自动更新所有引用；校验引用是否失效。
 *
 * 用法（在项目根目录执行）：
 *   node "便利小工具/素材路径追踪.mjs" scan
 *       列出全部素材及引用它们的代码位置（文件:行）
 *   node "便利小工具/素材路径追踪.mjs" check
 *       校验所有引用路径对应的素材文件是否存在，报告失效引用
 *   node "便利小工具/素材路径追踪.mjs" move "Art Materials/xxx/a.png" "Art Materials/xxx/sub/a.png"
 *       移动素材文件并自动更新项目内全部引用（保持 ?url 等后缀）
 *
 * 说明：只扫描源代码目录（自动跳过 node_modules / dist / desktop-dist / release / .git / .next）。
 */
import { promises as fs } from "node:fs";
import path from "node:path";

const PROJECT_ROOT = process.cwd();

// 扫描的代码/资源目录（相对项目根）
const SCAN_DIRS = [
  "app",
  "Friend Units data",
  "Enemy data",
  "map",
  "combat",
  "desktop",
  "Art Materials",
  "Sound Materials",
  "tests",
];
const SKIP_DIRS = new Set(["node_modules", "dist", "desktop-dist", "release", ".git", ".next"]);
// 引用素材的常见文件类型
const CODE_EXTENSIONS = new Set([".ts", ".tsx", ".js", ".jsx", ".mjs", ".cjs", ".css", ".html", ".md"]);

// 匹配相对前缀 + "Art Materials/..." 或 "Sound Materials/..."（到引号/空格/反引号/右括号前结束；支持双扩展名如 .png.png）
const REF_REGEX = /((?:\.\.?\/)*)(Art Materials|Sound Materials)\/[^\s"'`）)+]*?(?:\.[\w-]+)+/g;

function normalizeSlashes(p) {
  return p.replace(/\\/g, "/");
}

/** 收集所有应扫描的代码文件 */
async function collectFiles(dir, out = []) {
  let entries;
  try {
    entries = await fs.readdir(dir, { withFileTypes: true });
  } catch {
    return out;
  }
  for (const entry of entries) {
    if (SKIP_DIRS.has(entry.name)) continue;
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      await collectFiles(full, out);
    } else if (CODE_EXTENSIONS.has(path.extname(entry.name))) {
      out.push(full);
    }
  }
  return out;
}

/** 扫描全部引用：返回 Map<素材相对路径, 引用列表> 与 Map<引用文件, 行列表> */
async function scanRefs() {
  const files = [];
  for (const dir of SCAN_DIRS) {
    await collectFiles(path.join(PROJECT_ROOT, dir), files);
  }
  /** 素材路径(相对项目根, 正斜杠) -> [{file, line, ref}] */
  const refsByAsset = new Map();
  /** 用于 check：每条引用 -> 素材相对路径 */
  const refRecords = [];

  for (const file of files) {
    const content = await fs.readFile(file, "utf8");
    const lines = content.split("\n");
    for (let i = 0; i < lines.length; i++) {
      const line = lines[i];
      REF_REGEX.lastIndex = 0;
      let m;
      while ((m = REF_REGEX.exec(line)) !== null) {
        const prefix = m[1];
        // 去掉尾部的 query（?url 等）与多余符号
        let ref = m[0].replace(/[?].*$/, "");
        ref = ref.replace(/[.]{0,2}$/, "");
        // 引用是相对该文件的路径：带回相对前缀解析回项目相对路径；无前缀则视为项目根相对路径
        const absolute =
          prefix.length > 0
            ? path.resolve(path.dirname(file), ref)
            : path.resolve(PROJECT_ROOT, ref);
        const rel = normalizeSlashes(path.relative(PROJECT_ROOT, absolute));
        const record = { file: normalizeSlashes(path.relative(PROJECT_ROOT, file)), line: i + 1, ref };
        refRecords.push({ rel, record });
        if (!refsByAsset.has(rel)) refsByAsset.set(rel, []);
        refsByAsset.get(rel).push(record);
      }
    }
  }
  return { refsByAsset, refRecords };
}

async function cmdScan() {
  const { refsByAsset } = await scanRefs();
  const assets = [...refsByAsset.keys()].sort();
  console.log(`共 ${assets.length} 个素材被引用：\n`);
  for (const asset of assets) {
    const refs = refsByAsset.get(asset);
    console.log(`■ ${asset}  (${refs.length} 处引用)`);
    for (const r of refs) {
      console.log(`    ${r.file}:${r.line}  ← ${r.ref}`);
    }
    console.log("");
  }
}

async function cmdCheck() {
  const { refRecords } = await scanRefs();
  const missing = [];
  for (const { rel, record } of refRecords) {
    const abs = path.join(PROJECT_ROOT, rel);
    try {
      const stat = await fs.stat(abs);
      if (!stat.isFile()) missing.push({ rel, record, reason: "不是文件" });
    } catch {
      missing.push({ rel, record, reason: "文件不存在" });
    }
  }
  if (missing.length === 0) {
    console.log("✓ 全部引用有效：所有素材文件均存在。");
  } else {
    console.log(`✗ 发现 ${missing.length} 条失效引用：\n`);
    for (const { rel, record, reason } of missing) {
      console.log(`  ${rel}  (${reason})`);
      console.log(`    引用处: ${record.file}:${record.line}  ← ${record.ref}`);
    }
    process.exitCode = 1;
  }
}

/** 移动素材并自动更新引用。oldPath/newPath 为相对项目根的路径（可带/不带 Art Materials 前缀）。 */
async function cmdMove(oldPath, newPath) {
  const norm = (p) => normalizeSlashes(p).replace(/^[.\\/]+/, "");
  const oldRel = norm(oldPath);
  const newRel = norm(newPath);

  const oldAbs = path.join(PROJECT_ROOT, oldRel);
  const newAbs = path.join(PROJECT_ROOT, newRel);
  try {
    await fs.access(oldAbs);
  } catch {
    console.error(`✗ 源文件不存在: ${oldRel}`);
    process.exitCode = 1;
    return;
  }
  if (oldRel === newRel) {
    console.error("✗ 新旧路径相同，无需移动。");
    return;
  }
  await fs.mkdir(path.dirname(newAbs), { recursive: true });
  await fs.rename(oldAbs, newAbs);
  console.log(`✓ 已移动: ${oldRel} → ${newRel}`);

  // 自动更新引用（按素材根相对路径的字符串替换，保留 ../ 前缀与 ?url 后缀）
  const from = oldRel;
  const to = newRel;
  const files = [];
  for (const dir of SCAN_DIRS) {
    await collectFiles(path.join(PROJECT_ROOT, dir), files);
  }
  let changedCount = 0;
  let touchedFiles = 0;
  for (const file of files) {
    const content = await fs.readFile(file, "utf8");
    if (!content.includes(from)) continue;
    const updated = content.split(from).join(to);
    await fs.writeFile(file, updated, "utf8");
    changedCount += (content.match(new RegExp(from.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), "g")) || []).length;
    touchedFiles++;
    console.log(`  ✎ 更新引用: ${normalizeSlashes(path.relative(PROJECT_ROOT, file))} (${from} → ${to})`);
  }
  console.log(`\n完成：移动 1 个素材，更新 ${touchedFiles} 个文件、共 ${changedCount} 处引用。`);
  console.log("提示：请用 git add -A 纳入版本管理（素材移动 git 视为重命名）。");
}

const [cmd, ...args] = process.argv.slice(2);
if (cmd === "scan") {
  await cmdScan();
} else if (cmd === "check") {
  await cmdCheck();
} else if (cmd === "move") {
  if (args.length !== 2) {
    console.error("用法: node \"便利小工具/素材路径追踪.mjs\" move \"旧路径\" \"新路径\"");
    process.exitCode = 1;
  } else {
    await cmdMove(args[0], args[1]);
  }
} else {
  console.log(
    "素材路径追踪工具\n\n" +
      "用法:\n" +
      "  node \"便利小工具/素材路径追踪.mjs\" scan                   列出素材与引用\n" +
      "  node \"便利小工具/素材路径追踪.mjs\" check                  校验引用有效性\n" +
      "  node \"便利小工具/素材路径追踪.mjs\" move 旧路径 新路径      移动素材并自动更新引用",
  );
}
