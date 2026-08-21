#!/usr/bin/env node
/**
 * 帧图拼GIF工具（无第三方依赖）
 *
 * 用法：
 *   node "便利小工具/帧图拼GIF.mjs" <输出.gif> "<帧1.png>|<延迟毫秒>" "<帧2.png>|<延迟毫秒>" ...
 *
 * 例：
 *   node "便利小工具/帧图拼GIF.mjs" out.gif "a.png|200" "b.png|200" "c.png|100"
 *
 * 说明：
 *   - PNG 解码支持 8bit 的 RGB / RGBA / 调色板 / 灰度（含 filter 还原）
 *   - GIF 为 89a：全局调色板 256 色（不透明像素颜色收集，超限自动量化到低位），
 *     透明像素映射到独立透明索引；每帧 Graphic Control Extension 携带延迟（1/100s 单位）
 *   - 输出 GIF 循环播放
 */
import { promises as fs } from "node:fs";
import zlib from "node:zlib";
import path from "node:path";

/** ---------- PNG 解码 ---------- */
function decodePng(buf) {
  if (buf.readUInt32BE(0) !== 0x89504e47) throw new Error("不是 PNG 文件");
  let off = 8;
  let width = 0, height = 0, bitDepth = 0, colorType = 0;
  let palette = null;
  const idat = [];
  while (off < buf.length) {
    const len = buf.readUInt32BE(off);
    const type = buf.toString("ascii", off + 4, off + 8);
    const data = buf.subarray(off + 8, off + 8 + len);
    if (type === "IHDR") {
      width = data.readUInt32BE(0);
      height = data.readUInt32BE(4);
      bitDepth = data[8];
      colorType = data[9];
    } else if (type === "PLTE") {
      palette = [];
      for (let i = 0; i < len; i += 3) palette.push([data[i], data[i + 1], data[i + 2]]);
    } else if (type === "IDAT") {
      idat.push(data);
    } else if (type === "IEND") break;
    off += 12 + len;
  }
  if (bitDepth !== 8) throw new Error(`仅支持 8bit PNG，当前 ${bitDepth}bit`);
  const bpp = colorType === 6 ? 4 : colorType === 2 ? 3 : colorType === 3 ? 1 : colorType === 0 ? 1 : colorType === 4 ? 2 : 0;
  const raw = zlib.inflateSync(Buffer.concat(idat));
  const stride = width * bpp;
  const out = Buffer.alloc(width * height * 4);
  const prev = Buffer.alloc(stride);
  let pos = 0;
  for (let y = 0; y < height; y++) {
    const filter = raw[pos++];
    const line = Buffer.alloc(stride);
    raw.copy(line, 0, pos, pos + stride);
    pos += stride;
    for (let x = 0; x < stride; x++) {
      const a = x >= bpp ? line[x - bpp] : 0;
      const b = prev[x];
      const c = x >= bpp ? prev[x - bpp] : 0;
      let v = line[x];
      if (filter === 1) v = (v + a) & 0xff;
      else if (filter === 2) v = (v + b) & 0xff;
      else if (filter === 3) v = (v + ((a + b) >> 1)) & 0xff;
      else if (filter === 4) {
        const p = a + b - c;
        const pa = Math.abs(p - a), pb = Math.abs(p - b), pc = Math.abs(p - c);
        const pr = pa <= pb && pa <= pc ? a : pb <= pc ? b : c;
        v = (v + pr) & 0xff;
      }
      line[x] = v;
    }
    line.copy(prev);
    for (let x = 0; x < width; x++) {
      const o = (y * width + x) * 4;
      if (colorType === 6) {
        out[o] = line[x * 4]; out[o + 1] = line[x * 4 + 1]; out[o + 2] = line[x * 4 + 2]; out[o + 3] = line[x * 4 + 3];
      } else if (colorType === 2) {
        out[o] = line[x * 3]; out[o + 1] = line[x * 3 + 1]; out[o + 2] = line[x * 3 + 2]; out[o + 3] = 255;
      } else if (colorType === 3) {
        const c = palette[line[x]];
        out[o] = c[0]; out[o + 1] = c[1]; out[o + 2] = c[2]; out[o + 3] = 255;
      } else if (colorType === 0) {
        out[o] = line[x]; out[o + 1] = line[x]; out[o + 2] = line[x]; out[o + 3] = 255;
      }
    }
  }
  return { width, height, pixels: out };
}

/** ---------- GIF LZW 压缩（最小码长 minCodeSize） ---------- */
function lzwEncode(indices, minCodeSize) {
  const clear = 1 << minCodeSize;
  const end = clear + 1;
  let codeSize = minCodeSize + 1;
  let next = end + 1;
  const dict = new Map();
  const bytes = [];
  let byteAcc = 0, bitCount = 0;
  const emit = (code) => {
    for (let b = 0; b < codeSize; b++) {
      byteAcc |= ((code >> b) & 1) << bitCount;
      if (++bitCount === 8) {
        bytes.push(byteAcc);
        byteAcc = 0;
        bitCount = 0;
      }
    }
  };
  emit(clear);
  let prefix = indices[0];
  for (let i = 1; i < indices.length; i++) {
    const k = indices[i];
    const key = prefix * 4096 + k;
    if (dict.has(key)) {
      prefix = dict.get(key);
    } else {
      emit(prefix);
      if (next < 4096) {
        dict.set(key, next++);
        if (next > (1 << codeSize) && codeSize < 12) codeSize++;
      }
      prefix = k;
    }
  }
  emit(prefix);
  emit(end);
  if (bitCount > 0) bytes.push(byteAcc);
  return bytes;
}

/** ---------- GIF 组装 ---------- */
function encodeGif(width, height, frames) {
  // frames: [{ pixels: RGBA Buffer, delayMs: number }]
  // 收集调色板（不透明色；超 256 自动降位量化）
  let palette = null;
  let mask = 0xff;
  for (let bits = 8; bits >= 3; bits--) {
    mask = 0xff << (8 - bits) & 0xff;
    const seen = new Map();
    const pal = [];
    for (const f of frames) {
      for (let i = 0; i < f.pixels.length; i += 4) {
        if (f.pixels[i + 3] < 128) continue;
        const r = f.pixels[i] & mask, g = f.pixels[i + 1] & mask, b = f.pixels[i + 2] & mask;
        const key = (r << 16) | (g << 8) | b;
        if (!seen.has(key)) {
          seen.set(key, pal.length);
          pal.push([r, g, b]);
        }
      }
    }
    if (pal.length <= 255) {
      palette = pal;
      break;
    }
  }
  if (!palette) palette = [];
  const transparentIndex = palette.length; // 未用调色板项作透明索引
  // 填满 256 项全局调色板
  const gct = Buffer.alloc(256 * 3);
  palette.forEach((c, i) => {
    gct[i * 3] = c[0]; gct[i * 3 + 1] = c[1]; gct[i * 3 + 2] = c[2];
  });
  const indexOf = new Map(palette.map((c, i) => [((c[0]) << 16) | (c[1] << 8) | c[2], i]));

  const parts = [Buffer.from("GIF89a", "ascii")];
  // 逻辑屏幕描述：全局调色板 256 色（size 7）
  const lsd = Buffer.alloc(7);
  lsd.writeUInt16LE(width, 0);
  lsd.writeUInt16LE(height, 2);
  lsd[4] = 0xf6; // GCT flag + 256 色
  lsd[5] = 0;
  lsd[6] = 0;
  parts.push(lsd, gct);

  for (const f of frames) {
    // 像素 → 索引
    const indices = Buffer.alloc(width * height);
    for (let i = 0, p = 0; i < f.pixels.length; i += 4, p++) {
      const a = f.pixels[i + 3];
      if (a < 128) {
        indices[p] = transparentIndex;
      } else {
        const r = f.pixels[i] & mask, g = f.pixels[i + 1] & mask, b = f.pixels[i + 2] & mask;
        indices[p] = indexOf.get((r << 16) | (g << 8) | b) ?? transparentIndex;
      }
    }
    // Graphic Control Extension：延迟（1/100s）、透明索引、disposal=2（恢复背景）
    const delay = Math.max(1, Math.round(f.delayMs / 10));
    const gce = Buffer.from([0x21, 0xf9, 0x04, 0x0d, delay & 0xff, (delay >> 8) & 0xff, transparentIndex, 0x00]);
    // Image Descriptor（全帧，无局部调色板）
    const desc = Buffer.alloc(10);
    desc[0] = 0x2c;
    desc.writeUInt16LE(0, 1);
    desc.writeUInt16LE(0, 3);
    desc.writeUInt16LE(width, 5);
    desc.writeUInt16LE(height, 7);
    desc[9] = 0;
    // LZW 数据（子块）
    const compressed = lzwEncode([...indices], 8);
    const chunks = [Buffer.from([8])]; // 最小码长 8
    for (let o = 0; o < compressed.length; o += 255) {
      const chunk = compressed.slice(o, o + 255);
      chunks.push(Buffer.from([chunk.length]), Buffer.from(chunk));
    }
    chunks.push(Buffer.from([0]));
    parts.push(gce, desc, ...chunks);
  }
  parts.push(Buffer.from([0x3b])); // 结尾
  return Buffer.concat(parts);
}

/** ---------- 主流程 ---------- */
const [outPath, ...frameSpecs] = process.argv.slice(2);
if (!outPath || frameSpecs.length === 0) {
  console.error(
    '用法: node "便利小工具/帧图拼GIF.mjs" <输出.gif> "<帧1.png>|<延迟ms>" "<帧2.png>|<延迟ms>" ...',
  );
  process.exit(1);
}
const frames = [];
let width = 0, height = 0;
for (const spec of frameSpecs) {
  const [file, delayStr] = spec.split("|");
  const delayMs = Number(delayStr || "100");
  const png = await fs.readFile(path.resolve(file));
  const decoded = decodePng(png);
  if (frames.length === 0) {
    width = decoded.width;
    height = decoded.height;
  } else if (decoded.width !== width || decoded.height !== height) {
    console.error(`✗ 帧尺寸不一致: ${file} (${decoded.width}x${decoded.height})`);
    process.exit(1);
  }
  frames.push({ pixels: decoded.pixels, delayMs });
  console.log(`  ✓ ${file}  ${decoded.width}x${decoded.height}  delay ${delayMs}ms`);
}
const gif = encodeGif(width, height, frames);
await fs.mkdir(path.dirname(path.resolve(outPath)), { recursive: true });
await fs.writeFile(path.resolve(outPath), gif);
console.log(`\n✓ 已生成: ${path.resolve(outPath)} (${(gif.length / 1024).toFixed(1)} KB, ${frames.length} 帧, 循环播放)`);
