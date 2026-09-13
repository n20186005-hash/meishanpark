/**
 * 產生 PWA 圖示（純 Node.js，無需額外套件）
 * 用法： npm run icons
 * 產出： public/icons/icon-192.png、icon-512.png、maskable-512.png、apple-touch-icon.png
 *
 * 圖形：松綠底 + 五瓣梅花（與站內 favicon.svg 同一組色票）。
 */
import { deflateSync } from "node:zlib";
import { mkdirSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";
import { fileURLToPath } from "node:url";

const OUT_DIR = resolve(fileURLToPath(new URL("../public/icons", import.meta.url)));

const COLORS = {
  pine: [0x31, 0x58, 0x43],
  cream: [0xf7, 0xf3, 0xea],
  plum: [0xe9, 0xc9, 0xcf],
};

/* ---------- PNG 編碼 ---------- */
const CRC_TABLE = (() => {
  const table = new Int32Array(256);
  for (let n = 0; n < 256; n += 1) {
    let c = n;
    for (let k = 0; k < 8; k += 1) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
    table[n] = c;
  }
  return table;
})();

function crc32(buf) {
  let c = -1;
  for (let i = 0; i < buf.length; i += 1) c = CRC_TABLE[(c ^ buf[i]) & 0xff] ^ (c >>> 8);
  return (c ^ -1) >>> 0;
}

function chunk(type, data) {
  const length = Buffer.alloc(4);
  length.writeUInt32BE(data.length, 0);
  const typeBuf = Buffer.from(type, "ascii");
  const crc = Buffer.alloc(4);
  crc.writeUInt32BE(crc32(Buffer.concat([typeBuf, data])), 0);
  return Buffer.concat([length, typeBuf, data, crc]);
}

function encodePng(width, height, rgba) {
  const stride = width * 4 + 1;
  const raw = Buffer.alloc(stride * height);
  for (let y = 0; y < height; y += 1) {
    raw[y * stride] = 0; // filter: none
    rgba.copy(raw, y * stride + 1, y * width * 4, (y + 1) * width * 4);
  }
  const ihdr = Buffer.alloc(13);
  ihdr.writeUInt32BE(width, 0);
  ihdr.writeUInt32BE(height, 4);
  ihdr[8] = 8; // bit depth
  ihdr[9] = 6; // RGBA
  return Buffer.concat([
    Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]),
    chunk("IHDR", ihdr),
    chunk("IDAT", deflateSync(raw, { level: 9 })),
    chunk("IEND", Buffer.alloc(0)),
  ]);
}

/* ---------- 繪圖 ---------- */
function insideRoundedRect(x, y, size, radius) {
  const cx = Math.min(Math.max(x, radius), size - radius);
  const cy = Math.min(Math.max(y, radius), size - radius);
  return (x - cx) ** 2 + (y - cy) ** 2 <= radius ** 2;
}

/** 五瓣梅花：5 個圓花瓣 + 中心花心 */
function flowerCoverage(u, v, scale) {
  const petalDistance = 0.40 * scale;
  const petalRadius = 0.345 * scale;
  let petal = false;
  for (let i = 0; i < 5; i += 1) {
    const angle = ((-90 + i * 72) * Math.PI) / 180;
    const px = Math.cos(angle) * petalDistance;
    const py = Math.sin(angle) * petalDistance;
    if ((u - px) ** 2 + (v - py) ** 2 <= petalRadius ** 2) {
      petal = true;
      break;
    }
  }
  const core = u ** 2 + v ** 2 <= (0.175 * scale) ** 2;
  return { petal, core };
}

function renderIcon(size, { rounded, scale = 1 }) {
  const rgba = Buffer.alloc(size * size * 4);
  const radius = rounded ? size * 0.22 : 0;
  const samples = 3; // 3x3 超取樣抗鋸齒
  const total = samples * samples;

  for (let y = 0; y < size; y += 1) {
    for (let x = 0; x < size; x += 1) {
      let bg = 0;
      let petal = 0;
      let core = 0;

      for (let sy = 0; sy < samples; sy += 1) {
        for (let sx = 0; sx < samples; sx += 1) {
          const px = x + (sx + 0.5) / samples;
          const py = y + (sy + 0.5) / samples;
          if (!rounded || insideRoundedRect(px, py, size, radius)) bg += 1;
          const u = (px - size / 2) / (size / 2);
          const v = (py - size / 2) / (size / 2);
          const cov = flowerCoverage(u, v, scale);
          if (cov.petal) petal += 1;
          if (cov.core) core += 1;
        }
      }

      const aBg = bg / total;
      const aPetal = petal / total;
      const aCore = core / total;

      const offset = (y * size + x) * 4;
      // Standard "over" alpha compositing (back to front: bg → petals → core)
      let A = aBg;
      if (A <= 0 && aPetal <= 0 && aCore <= 0) {
        rgba[offset + 3] = 0;
        continue;
      }

      for (let c = 0; c < 3; c += 1) {
        let C = COLORS.pine[c];
        // petals over bg
        if (A > 0 || aPetal > 0) {
          const aOut = A + aPetal * (1 - A);
          C = aOut === 0 ? 0 : (COLORS.cream[c] * aPetal + C * A * (1 - aPetal)) / aOut;
          A = aOut;
        }
        // core over petals/bg
        if (A > 0 || aCore > 0) {
          const aOut = A + aCore * (1 - A);
          C = aOut === 0 ? 0 : (COLORS.plum[c] * aCore + C * A * (1 - aCore)) / aOut;
          A = aOut;
        }
        rgba[offset + c] = Math.round(Math.min(255, Math.max(0, C)));
      }
      rgba[offset + 3] = Math.round(A * 255);
    }
  }

  return encodePng(size, size, rgba);
}

/* ---------- 輸出 ---------- */
mkdirSync(OUT_DIR, { recursive: true });

const targets = [
  { file: "icon-192.png", size: 192, rounded: true, scale: 1 },
  { file: "icon-512.png", size: 512, rounded: true, scale: 1 },
  // maskable 圖示需留安全邊界，背景滿版不留透明
  { file: "maskable-512.png", size: 512, rounded: false, scale: 0.72 },
  // iOS 自行裁切圓角，這裡輸出滿版方形
  { file: "apple-touch-icon.png", size: 180, rounded: false, scale: 0.84 },
];

for (const target of targets) {
  const png = renderIcon(target.size, { rounded: target.rounded, scale: target.scale });
  writeFileSync(resolve(OUT_DIR, target.file), png);
  console.log(`generated public/icons/${target.file} (${target.size}x${target.size}, ${(png.length / 1024).toFixed(1)}KB)`);
}
