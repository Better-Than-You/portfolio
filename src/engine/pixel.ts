import { PROFILE_CONFIG } from "../data/profile";
import { store } from "./state";

export const TOKENS = {
  sodium: "#F3ACF0",
  ink: "#0A0A0A",
  paper: "#FFFFFF",
  blue: "#2370E8",
  pink: "#D873B3",
  green: "#2BA676",
  lavender: "#A98BF7",
  coral: "#FF5A5A",
  mint: "#22C98A",
  amber: "#F5B700"
};

const SPARKLE_COLORS = [TOKENS.pink, TOKENS.green, TOKENS.lavender, TOKENS.blue];

export function esc(str: string): string {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

// 7x9 Bold Bitmap Glyphs (A-Z, 0-9, symbols)
const GLYPHS: Record<string, string[]> = {
  "0": [".#####.", "#######", "##...##", "##..###", "##.#.##", "###..##", "##...##", "#######", ".#####."],
  "1": ["...##..", "..###..", ".####..", "...##..", "...##..", "...##..", "...##..", "#######", "#######"],
  "2": [".#####.", "#######", "##...##", "....###", "..####.", ".###...", "##.....", "#######", "#######"],
  "3": [".#####.", "#######", ".....##", "..####.", "..####.", ".....##", "##...##", "#######", ".#####."],
  "4": ["....##.", "...###.", "..####.", ".##.##.", "##..##.", "#######", "#######", "....##.", "....##."],
  "5": ["#######", "#######", "##.....", "######.", "#######", ".....##", "##...##", "#######", ".#####."],
  "6": ["..####.", ".######", "##.....", "######.", "#######", "##...##", "##...##", "#######", ".#####."],
  "7": ["#######", "#######", ".....##", "....##.", "...##..", "..##...", "..##...", "..##...", "..##..."],
  "8": [".#####.", "#######", "##...##", ".#####.", ".#####.", "##...##", "##...##", "#######", ".#####."],
  "9": [".#####.", "#######", "##...##", "##...##", "#######", ".######", ".....##", "######.", ".#####."],
  "A": ["..###..", ".#####.", "##...##", "##...##", "#######", "#######", "##...##", "##...##", "##...##"],
  "B": ["######.", "#######", "##...##", "######.", "######.", "##...##", "##...##", "#######", "######."],
  "C": [".#####.", "#######", "##...##", "##.....", "##.....", "##.....", "##...##", "#######", ".#####."],
  "D": ["#####..", "######.", "##...##", "##...##", "##...##", "##...##", "##...##", "######.", "#####.."],
  "E": ["#######", "#######", "##.....", "######.", "######.", "##.....", "##.....", "#######", "#######"],
  "F": ["#######", "#######", "##.....", "######.", "######.", "##.....", "##.....", "##.....", "##....."],
  "G": [".#####.", "#######", "##.....", "##..###", "##..###", "##...##", "##...##", "#######", ".#####."],
  "H": ["##...##", "##...##", "##...##", "#######", "#######", "##...##", "##...##", "##...##", "##...##"],
  "I": ["######.", "######.", "..##...", "..##...", "..##...", "..##...", "..##...", "######.", "######."],
  "J": ["..#####", "..#####", "....##.", "....##.", "....##.", "##..##.", "##..##.", "######.", ".####.."],
  "K": ["##...##", "##..##.", "##.##..", "####...", "####...", "##.##..", "##..##.", "##...##", "##...##"],
  "L": ["##.....", "##.....", "##.....", "##.....", "##.....", "##.....", "##.....", "#######", "#######"],
  "M": ["##...##", "###.###", "#######", "##.#.##", "##...##", "##...##", "##...##", "##...##", "##...##"],
  "N": ["##...##", "###..##", "####.##", "#######", "##.####", "##..###", "##...##", "##...##", "##...##"],
  "O": [".#####.", "#######", "##...##", "##...##", "##...##", "##...##", "##...##", "#######", ".#####."],
  "P": ["######.", "#######", "##...##", "##...##", "#######", "######.", "##.....", "##.....", "##....."],
  "Q": [".#####.", "#######", "##...##", "##...##", "##...##", "##.#.##", "##..###", "#######", ".####.#"],
  "R": ["######.", "#######", "##...##", "##...##", "#######", "##.##..", "##..##.", "##...##", "##...##"],
  "S": [".#####.", "#######", "##.....", ".#####.", "..#####", ".....##", "##...##", "#######", ".#####."],
  "T": ["#######", "#######", "..###..", "..###..", "..###..", "..###..", "..###..", "..###..", "..###.."],
  "U": ["##...##", "##...##", "##...##", "##...##", "##...##", "##...##", "##...##", "#######", ".#####."],
  "V": ["##...##", "##...##", "##...##", "##...##", "##...##", ".##.##.", "..###..", "...#...", "...#..."],
  "W": ["##...##", "##...##", "##...##", "##...##", "##.#.##", "#######", "###.###", "##...##", "##...##"],
  "X": ["##...##", "##...##", ".##.##.", "..###..", "..###..", ".##.##.", "##...##", "##...##", "##...##"],
  "Y": ["##...##", "##...##", ".##.##.", "..###..", "..###..", "..###..", "..###..", "..###..", "..###.."],
  "Z": ["#######", "#######", "....##.", "...##..", "..##...", ".##....", "##.....", "#######", "#######"],
  "/": ["....##", "....##", "...##.", "...##.", "..##..", "..##..", ".##...", "##....", "##...."],
  "+": [".......", "...#...", "...#...", ".#####.", ".#####.", "...#...", "...#...", ".......", "......."],
  "-": [".....", ".....", ".....", "#####", "#####", ".....", ".....", ".....", "....."],
  ":": [".", ".", "##", "##", ".", ".", "##", "##", "."],
  ".": [".", ".", ".", ".", ".", ".", ".", "##", "##"],
  " ": ["...", "...", "...", "...", "...", "...", "...", "...", "..."]
};

interface Cell {
  x: number;
  y: number;
}

export function layoutGlyphLines(lines: string[], gap = 1): { cols: number; rows: number; cells: Cell[] } {
  const cells: Cell[] = [];
  let maxCols = 0;
  let yOffset = 0;
  lines.forEach((rawLine, lineIdx) => {
    const line = rawLine.toUpperCase();
    let xCursor = 0;
    for (let i = 0; i < line.length; i++) {
      const ch = line[i];
      const glyph = GLYPHS[ch] || GLYPHS[" "];
      const gw = glyph[0].length;
      for (let r = 0; r < glyph.length; r++) {
        for (let c = 0; c < gw; c++) {
          if (glyph[r][c] === "#") {
            cells.push({ x: xCursor + c, y: yOffset + r });
          }
        }
      }
      xCursor += gw + gap;
    }
    maxCols = Math.max(maxCols, Math.max(1, xCursor - gap));
    if (lineIdx < lines.length - 1) yOffset += 11;
  });
  return { cols: maxCols, rows: yOffset + 9, cells };
}

export function svgBitmapText(
  text: string,
  cellSize: number,
  color: string,
  opts: { className?: string; ariaHidden?: boolean } = {}
): string {
  const { cols, rows, cells } = layoutGlyphLines([text], 1);
  const w = cols * cellSize;
  const h = rows * cellSize;
  const byRow = new Map<number, number[]>();
  for (const cell of cells) {
    if (!byRow.has(cell.y)) byRow.set(cell.y, []);
    byRow.get(cell.y)!.push(cell.x);
  }
  let rects = "";
  byRow.forEach((xs, y) => {
    xs.sort((a, b) => a - b);
    let start = xs[0];
    let prev = xs[0];
    for (let i = 1; i <= xs.length; i++) {
      if (i < xs.length && xs[i] === prev + 1) {
        prev = xs[i];
      } else {
        rects += `<rect x="${start * cellSize}" y="${y * cellSize}" width="${(prev - start + 1) * cellSize}" height="${cellSize}" fill="${color}"/>`;
        if (i < xs.length) {
          start = xs[i];
          prev = xs[i];
        }
      }
    }
  });
  const cls = opts.className ? ` class="${esc(opts.className)}"` : "";
  const ah = opts.ariaHidden ? ' aria-hidden="true"' : "";
  return `<svg${cls}${ah} width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" shape-rendering="crispEdges">${rects}</svg>`;
}

export function spriteToSvg(
  sprite: string[],
  palette: Record<string, string>,
  opts: { silhouette?: boolean; silhouetteColor?: string; className?: string } = {}
): string {
  const rows = sprite.length;
  const cols = sprite[0]?.length || 16;
  let rects = "";
  for (let y = 0; y < rows; y++) {
    const row = sprite[y];
    for (let x = 0; x < cols; x++) {
      const ch = row[x];
      if (ch === "." || ch === " ") continue;
      const fill = opts.silhouette
        ? opts.silhouetteColor || TOKENS.ink
        : palette[ch] || TOKENS.ink;
      rects += `<rect x="${x}" y="${y}" width="1" height="1" fill="${fill}"/>`;
    }
  }
  const cls = opts.className ? ` class="${esc(opts.className)}"` : "";
  return `<svg${cls} viewBox="0 0 ${cols} ${rows}" shape-rendering="crispEdges" aria-hidden="true">${rects}</svg>`;
}

export function renderSpriteToCanvas(
  canvas: HTMLCanvasElement,
  sprite: string[],
  palette: Record<string, string>,
  opts: { silhouette?: boolean; silhouetteColor?: string } = {}
): void {
  const rows = sprite.length;
  const cols = sprite[0]?.length || 16;
  const scale = 8;
  canvas.width = cols * scale;
  canvas.height = rows * scale;
  const ctx = canvas.getContext("2d");
  if (!ctx) return;
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  for (let y = 0; y < rows; y++) {
    const row = sprite[y];
    for (let x = 0; x < cols; x++) {
      const ch = row[x];
      if (ch === "." || ch === " ") continue;
      ctx.fillStyle = opts.silhouette
        ? opts.silhouetteColor || TOKENS.ink
        : palette[ch] || TOKENS.ink;
      ctx.fillRect(x * scale, y * scale, scale, scale);
    }
  }
}

// Generative pixel weave functions (preserved from RASTER/27)
export function weavePlus(x: number, y: number, phase: number): number {
  const px = (x + phase) % 6;
  const py = (y + phase) % 6;
  const inA = (px === 1 && py <= 2) || (py === 1 && px <= 2);
  const inB = (px === 4 && py >= 3) || (py === 4 && px >= 3);
  return inA || inB ? 1 : 0;
}

export function weaveCross(x: number, y: number, phase: number): number {
  const px = (x + phase) % 4;
  const py = (y + phase) % 4;
  return px === 1 || py === 1 ? 1 : 0;
}

export function weaveTartan(x: number, y: number, phase: number): number {
  const px = (x + phase) % 4;
  const py = (y + phase) % 4;
  return (px < 2) !== (py < 2) || (px === 1 && py === 1) ? 1 : 0;
}

export function weaveBasket(x: number, y: number, phase: number): number {
  const px = (x + phase) % 4;
  const py = (y + phase) % 4;
  const block = (Math.floor((x + phase) / 4) + Math.floor((y + phase) / 4)) % 2 === 0;
  return block ? (py % 2 === 0 ? 1 : 0) : (px % 2 === 0 ? 1 : 0);
}

export function getWeaveFn(name: "plus" | "cross" | "basket" | "tartan"): (x: number, y: number, p: number) => number {
  if (name === "plus") return weavePlus;
  if (name === "cross") return weaveCross;
  if (name === "basket") return weaveBasket;
  return weaveTartan;
}

// Deterministic PRNG
function makeRng(seed: number): () => number {
  let s = seed >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

function easeOutCubic(t: number): number {
  return 1 - Math.pow(1 - t, 3);
}

// Particle Hero Display Canvas
interface HeroParticle {
  sx: number;
  sy: number;
  tx: number;
  ty: number;
  x: number;
  y: number;
  vx: number;
  vy: number;
  delay: number;
  color: string;
  sparkle: boolean;
}

export function initHeroCanvas(
  canvas: HTMLCanvasElement,
  captionEl: HTMLElement,
  onFullCycle?: () => void
): () => void {
  const ctx = canvas.getContext("2d");
  if (!ctx) return () => {};

  let cssW = 0;
  let cssH = 0;
  let dpr = 1;
  let isMobile = window.innerWidth < 768;
  let cycleIdx = 0;
  let clickCycles = 0;
  let particles: HeroParticle[] = [];
  let morphStart = 0;
  let morphDuration = 1000;
  let holdTimer = 0;
  let rafId = 0;
  let inView = true;
  let pointerX = -9999;
  let pointerY = -9999;

  function getTargetLayout(idx: number) {
    const item = PROFILE_CONFIG.heroCycle[idx];
    const lines = isMobile ? item.mobile : [item.desktop];
    const layout = layoutGlyphLines(lines, 1);
    const totalCols = Math.max(isMobile ? 31 : 45, layout.cols);
    const totalRows = Math.max(isMobile ? 20 : 9, layout.rows);
    const offsetX = Math.floor((totalCols - layout.cols) / 2);
    const offsetY = Math.floor((totalRows - layout.rows) / 2);
    return {
      totalCols,
      totalRows,
      cells: layout.cells.map((c) => ({ x: c.x + offsetX, y: c.y + offsetY }))
    };
  }

  function sizeCanvas(): void {
    const rect = canvas.getBoundingClientRect();
    isMobile = window.innerWidth < 768;
    cssW = rect.width;
    cssH = rect.height;
    if (cssW <= 0 || cssH <= 0) return;
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(cssW * dpr);
    canvas.height = Math.round(cssH * dpr);
    ctx!.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function buildParticles(idx: number, fromRandom: boolean): void {
    const t = getTargetLayout(idx);
    const rng = makeRng(idx * 9173 + 42);
    const next: HeroParticle[] = [];
    if (fromRandom || particles.length === 0) {
      for (const tc of t.cells) {
        next.push({
          sx: fromRandom ? rng() * t.totalCols : tc.x,
          sy: fromRandom ? rng() * t.totalRows : tc.y,
          tx: tc.x,
          ty: tc.y,
          x: tc.x,
          y: tc.y,
          vx: 0,
          vy: 0,
          delay: fromRandom ? rng() * 320 : 0,
          color: TOKENS.ink,
          sparkle: false
        });
      }
      morphDuration = 1000;
    } else {
      const count = Math.max(particles.length, t.cells.length);
      for (let i = 0; i < count; i++) {
        const src = particles[i % particles.length];
        const dst = t.cells[i % t.cells.length];
        const isSparkle = rng() < 0.14;
        next.push({
          sx: src.x,
          sy: src.y,
          tx: dst.x,
          ty: dst.y,
          x: src.x,
          y: src.y,
          vx: 0,
          vy: 0,
          delay: (dst.x / t.totalCols) * 240,
          color: isSparkle ? SPARKLE_COLORS[Math.floor(rng() * SPARKLE_COLORS.length)] : TOKENS.ink,
          sparkle: isSparkle
        });
      }
      morphDuration = 820;
    }
    particles = next;
    morphStart = performance.now();
    captionEl.textContent = PROFILE_CONFIG.heroCycle[idx].caption;
  }

  function drawStatic(idx = cycleIdx): void {
    sizeCanvas();
    if (cssW <= 0 || cssH <= 0) return;
    const t = getTargetLayout(idx);
    const cellW = cssW / t.totalCols;
    const cellH = Math.min(cssH / t.totalRows, cellW / 1.15);
    const yPad = (cssH - t.totalRows * cellH) / 2;
    ctx!.fillStyle = TOKENS.sodium;
    ctx!.fillRect(0, 0, cssW, cssH);
    ctx!.fillStyle = TOKENS.ink;
    for (const c of t.cells) {
      const x0 = Math.round(c.x * cellW * dpr) / dpr;
      const y0 = Math.round((yPad + c.y * cellH) * dpr) / dpr;
      const x1 = Math.round((c.x + 1) * cellW * dpr) / dpr;
      const y1 = Math.round((yPad + (c.y + 1) * cellH) * dpr) / dpr;
      ctx!.fillRect(x0, y0, x1 - x0, y1 - y0);
    }
    captionEl.textContent = PROFILE_CONFIG.heroCycle[idx].caption;
  }

  function frame(now: number): void {
    if (!store.persisted.motionOn || !inView) {
      rafId = 0;
      if (!store.persisted.motionOn) drawStatic(cycleIdx);
      return;
    }
    if (cssW <= 0) sizeCanvas();
    if (cssW > 0 && cssH > 0) {
      const t = getTargetLayout(cycleIdx);
      const cellW = cssW / t.totalCols;
      const cellH = Math.min(cssH / t.totalRows, cellW / 1.15);
      const yPad = (cssH - t.totalRows * cellH) / 2;
      const elapsed = now - morphStart;
      const repelRadius = cellW * 3;
      const maxDisp = 1.6;

      ctx!.fillStyle = TOKENS.sodium;
      ctx!.fillRect(0, 0, cssW, cssH);

      for (const p of particles) {
        const localT = Math.min(1, Math.max(0, (elapsed - p.delay) / morphDuration));
        const e = easeOutCubic(localT);
        const baseX = p.sx + (p.tx - p.sx) * e;
        const baseY = p.sy + (p.ty - p.sy) * e;

        let targetDx = 0;
        let targetDy = 0;
        if (pointerX > -5000) {
          const px = (baseX + 0.5) * cellW;
          const py = yPad + (baseY + 0.5) * cellH;
          const dx = px - pointerX;
          const dy = py - pointerY;
          const dist = Math.hypot(dx, dy);
          if (dist > 0.001 && dist < repelRadius) {
            const push = (1 - dist / repelRadius) * maxDisp;
            targetDx = (dx / dist) * push;
            targetDy = (dy / dist) * push;
          }
        }
        p.vx = (p.vx + (targetDx - (p.x - baseX)) * 0.14) * 0.78;
        p.vy = (p.vy + (targetDy - (p.y - baseY)) * 0.14) * 0.78;
        p.x = baseX + (p.x - baseX) + p.vx;
        p.y = baseY + (p.y - baseY) + p.vy;

        ctx!.fillStyle = p.sparkle && elapsed < 420 ? p.color : TOKENS.ink;
        const x0 = Math.round(p.x * cellW * dpr) / dpr;
        const y0 = Math.round((yPad + p.y * cellH) * dpr) / dpr;
        const x1 = Math.round((p.x + 1) * cellW * dpr) / dpr;
        const y1 = Math.round((yPad + (p.y + 1) * cellH) * dpr) / dpr;
        ctx!.fillRect(x0, y0, x1 - x0, y1 - y0);
      }
    }
    rafId = window.requestAnimationFrame(frame);
  }

  function scheduleNext(): void {
    window.clearTimeout(holdTimer);
    if (!store.persisted.motionOn || !inView) return;
    holdTimer = window.setTimeout(() => {
      if (!store.persisted.motionOn || !inView || document.hidden) return;
      cycleIdx = (cycleIdx + 1) % PROFILE_CONFIG.heroCycle.length;
      buildParticles(cycleIdx, false);
      scheduleNext();
    }, 4500);
  }

  function start(): void {
    if (!store.persisted.motionOn) {
      drawStatic(cycleIdx);
      return;
    }
    if (!rafId) rafId = window.requestAnimationFrame(frame);
    scheduleNext();
  }

  function stop(): void {
    window.clearTimeout(holdTimer);
    if (rafId) {
      window.cancelAnimationFrame(rafId);
      rafId = 0;
    }
  }

  sizeCanvas();
  if (store.persisted.motionOn) {
    buildParticles(0, true);
    start();
  } else {
    drawStatic(0);
  }

  const onClick = () => {
    cycleIdx = (cycleIdx + 1) % PROFILE_CONFIG.heroCycle.length;
    clickCycles++;
    if (store.persisted.motionOn) {
      buildParticles(cycleIdx, false);
      scheduleNext();
    } else {
      drawStatic(cycleIdx);
    }
    if (clickCycles >= 3 && cycleIdx === PROFILE_CONFIG.heroCycle.length - 1 && onFullCycle) {
      onFullCycle();
    }
  };
  canvas.addEventListener("click", onClick);

  const onMove = (e: PointerEvent) => {
    const r = canvas.getBoundingClientRect();
    pointerX = e.clientX - r.left;
    pointerY = e.clientY - r.top;
  };
  const onLeave = () => {
    pointerX = -9999;
    pointerY = -9999;
  };
  canvas.addEventListener("pointermove", onMove, { passive: true });
  canvas.addEventListener("pointerleave", onLeave);

  const io = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        inView = entry.intersectionRatio >= 0.08;
        if (inView && store.persisted.motionOn) start();
        else stop();
      }
    },
    { threshold: [0, 0.08] }
  );
  io.observe(canvas);

  const ro = new ResizeObserver(() => {
    sizeCanvas();
    if (!store.persisted.motionOn) drawStatic(cycleIdx);
    else buildParticles(cycleIdx, false);
  });
  ro.observe(canvas);

  const unsub = store.subscribe((ev) => {
    if (ev !== "motion") return;
    if (store.persisted.motionOn) {
      buildParticles(cycleIdx, true);
      start();
    } else {
      stop();
      drawStatic(cycleIdx);
    }
  });

  return () => {
    stop();
    canvas.removeEventListener("click", onClick);
    canvas.removeEventListener("pointermove", onMove);
    canvas.removeEventListener("pointerleave", onLeave);
    io.disconnect();
    ro.disconnect();
    unsub();
  };
}

// Quantized Pixel Cursor Trail
export function initPixelTrail(): void {
  const canvas = document.getElementById("trail-canvas") as HTMLCanvasElement | null;
  if (!canvas) return;
  if (window.matchMedia && !window.matchMedia("(pointer: fine)").matches) return;
  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  interface TrailDot {
    x: number;
    y: number;
    born: number;
    color: string;
  }

  let dots: TrailDot[] = [];
  let lastX = -999;
  let lastY = -999;
  let rafId = 0;

  const resize = () => {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  };
  resize();
  window.addEventListener("resize", resize, { passive: true });

  const draw = (now: number) => {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    if (!store.persisted.motionOn) {
      dots = [];
      rafId = 0;
      return;
    }
    dots = dots.filter((d) => now - d.born < 320);
    for (const d of dots) {
      const age = (now - d.born) / 320;
      const size = age < 0.5 ? 8 : 4;
      ctx.fillStyle = d.color;
      ctx.globalAlpha = Math.max(0, 1 - age);
      ctx.fillRect(d.x - size / 2, d.y - size / 2, size, size);
    }
    ctx.globalAlpha = 1;
    if (dots.length > 0) rafId = window.requestAnimationFrame(draw);
    else rafId = 0;
  };

  window.addEventListener(
    "pointermove",
    (e) => {
      if (!store.persisted.motionOn) return;
      const gx = Math.round(e.clientX / 12) * 12;
      const gy = Math.round(e.clientY / 12) * 12;
      if (Math.hypot(gx - lastX, gy - lastY) < 18) return;
      lastX = gx;
      lastY = gy;
      dots.push({
        x: gx,
        y: gy,
        born: performance.now(),
        color: SPARKLE_COLORS[dots.length % SPARKLE_COLORS.length]
      });
      if (!rafId) rafId = window.requestAnimationFrame(draw);
    },
    { passive: true }
  );
}

// Quantized Pixel Block Route Wipe
export function playPixelWipe(onMidpoint: () => void): void {
  const canvas = document.getElementById("wipe-canvas") as HTMLCanvasElement | null;
  if (!canvas || !store.persisted.motionOn) {
    onMidpoint();
    return;
  }
  const ctx = canvas.getContext("2d");
  if (!ctx) {
    onMidpoint();
    return;
  }

  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
  canvas.classList.add("is-active");

  const cell = Math.max(48, Math.round(window.innerWidth / 16));
  const cols = Math.ceil(canvas.width / cell);
  const rows = Math.ceil(canvas.height / cell);
  const cells: Array<{ x: number; y: number; order: number }> = [];
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      cells.push({ x: c * cell, y: r * cell, order: (c + r) / (cols + rows) + ((c * 7 + r * 13) % 5) * 0.04 });
    }
  }

  let step = 0;
  const totalSteps = 8;
  let swapped = false;

  const timer = window.setInterval(() => {
    step++;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    if (step <= 4) {
      const thresh = step / 4;
      ctx.fillStyle = TOKENS.ink;
      for (const b of cells) {
        if (b.order <= thresh + 0.15) ctx.fillRect(b.x, b.y, cell + 1, cell + 1);
      }
      if (step === 4 && !swapped) {
        swapped = true;
        onMidpoint();
      }
    } else {
      const thresh = (step - 4) / 4;
      ctx.fillStyle = TOKENS.ink;
      for (const b of cells) {
        if (b.order > thresh) ctx.fillRect(b.x, b.y, cell + 1, cell + 1);
      }
    }
    if (step >= totalSteps) {
      window.clearInterval(timer);
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      canvas.classList.remove("is-active");
    }
  }, 34);
}
