"use client";

import { useEffect, useRef } from "react";

/* The glitch trail from CJ's portfolio, in JPCS neon: square tiles snap to a grid behind the
   cursor, flicker, tear and die. Drop it inside a positioned section; tiles only appear in open space,
   never on text, pictures, cards or buttons. Mouse only, and off under reduced motion. */

type Glyph = [path: string, filled?: boolean]; // SVG path data on a 24x24 grid

const GLYPHS: Glyph[] = [
  ["M9 6l-6 6 6 6M15 6l6 6-6 6"],
  ["M15 3L9 21"],
  ["M10 3c-5 0-1 9-6 9 5 0 1 9 6 9M14 3c5 0 1 9 6 9-5 0-1 9-6 9"],
  ["M10 3L8 21M17 3l-2 18M4 9h17M3 15h17"],
  ["M3 4h18v16H3zM3 9h18"],
  ["M6 3v16l4-4 3 6 3-2-3-5h6z", true],
];

const NEON = "#c4ff47";
const NAVY = "#0b132b";
const WHITE = "#ffffff";

const MAX_TILES = 140;

type Tile = { col: number; row: number; born: number; life: number; glyph: number; invert: boolean };

const chance = (p: number) => Math.random() < p;

export default function GlitchTrail() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current!;
    const face = canvas.parentElement!;
    const glyphs = GLYPHS.map(([d, filled]) => ({ path: new Path2D(d), filled }));
    const ctx = canvas.getContext("2d");
    if (!ctx || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let tiles: Tile[] = [];
    let frame = 0;
    let last: { x: number; y: number } | null = null;
    let w = 0;
    let h = 0;
    let size = 46;

    const fit = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = face.clientWidth;
      h = face.clientHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      size = w < 768 ? 34 : 46;
    };

    const add = (col: number, row: number, now: number) => {
      if (tiles.some((t) => t.col === col && t.row === row)) return;
      tiles.push({
        col,
        row,
        born: now + Math.random() * 90,
        life: 380 + Math.random() * 450,
        glyph: Math.floor(Math.random() * glyphs.length),
        invert: chance(0.09),
      });
      if (tiles.length > MAX_TILES) tiles.shift();
    };

    // The cell under the point, and a neighbour or two, so the trail is ragged.
    const spawn = (x: number, y: number, extra: number) => {
      const col = Math.floor(x / size);
      const row = Math.floor(y / size);
      const now = performance.now();
      add(col, row, now);
      for (let i = 0; i < extra; i++) {
        if (chance(0.6)) add(col + Math.round(Math.random() * 2 - 1), row + Math.round(Math.random() * 2 - 1), now);
      }
    };

    const mark = (t: Tile, x: number, y: number, color: string) => {
      const { path, filled } = glyphs[t.glyph];
      ctx.save();
      ctx.translate(x + size * 0.2, y + size * 0.2);
      ctx.scale((size * 0.6) / 24, (size * 0.6) / 24);
      ctx.lineWidth = 2.2;
      ctx.strokeStyle = ctx.fillStyle = color;
      if (filled) ctx.fill(path, "evenodd");
      else ctx.stroke(path);
      ctx.restore();
    };

    // Where the page has something to read or press, in canvas coordinates. Cached briefly, since
    // the carousels move.
    let taken: DOMRect[] = [];
    let measured = 0;
    const measure = () => {
      const rects = [...face.querySelectorAll("img, button, article, [role=tablist]")].map((el) => el.getBoundingClientRect());
      const walker = document.createTreeWalker(face, NodeFilter.SHOW_TEXT);
      const range = document.createRange();
      while (walker.nextNode()) {
        if (!walker.currentNode.textContent?.trim()) continue;
        range.selectNodeContents(walker.currentNode);
        rects.push(...range.getClientRects());
      }
      const box = canvas.getBoundingClientRect();
      taken = rects.filter((r) => r.width > 1).map((r) => new DOMRect(r.x - box.x, r.y - box.y, r.width, r.height));
    };
    const blocked = (x: number, y: number, width: number, height: number) =>
      taken.some((r) => x < r.right && x + width > r.left && y < r.bottom && y + height > r.top);

    const draw = () => {
      const now = performance.now();
      ctx.clearRect(0, 0, w, h);
      if (now - measured > 120) {
        measure();
        measured = now;
      }
      tiles = tiles.filter((t) => now - t.born < t.life);

      for (const t of tiles) {
        const age = (now - t.born) / t.life;
        if (age < 0 || ((age < 0.12 || age > 0.7) && chance(0.35))) continue; // flicker in and out
        if (chance(0.06)) t.glyph = Math.floor(Math.random() * glyphs.length);

        const jolt = chance(0.07) ? (Math.random() - 0.5) * size * 0.6 : 0;
        const x = t.col * size + jolt;
        const y = t.row * size;
        if (blocked(x, y, size, size)) continue;
        const block = t.invert ? WHITE : NEON;

        ctx.fillStyle = block;
        ctx.fillRect(x, y, size + 0.5, size + 0.5);
        if (jolt) mark(t, x + 4, y, WHITE); // colour split while it jumps
        mark(t, x, y, NAVY);

        if (chance(0.025) && !blocked(x - size, y, size * 5, size)) {
          // a torn scanline
          ctx.fillStyle = NEON;
          ctx.fillRect(x - size, y + Math.random() * size, size * 5, 2 + Math.random() * 4);
        }
      }

      frame = tiles.length ? requestAnimationFrame(draw) : 0;
    };

    const at = (e: PointerEvent) => {
      const box = canvas.getBoundingClientRect();
      return { x: e.clientX - box.left, y: e.clientY - box.top };
    };
    const move = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      const p = at(e);
      // fill the gaps a fast pointer leaves
      const steps = last ? Math.min(12, Math.ceil(Math.hypot(p.x - last.x, p.y - last.y) / (size * 0.8))) : 1;
      for (let i = 1; i <= steps; i++) {
        const k = i / steps;
        spawn(last ? last.x + (p.x - last.x) * k : p.x, last ? last.y + (p.y - last.y) * k : p.y, 2);
      }
      last = p;
      if (!frame) frame = requestAnimationFrame(draw);
    };

    const down = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      const p = at(e);
      for (let i = 0; i < 5; i++) spawn(p.x + (Math.random() - 0.5) * size * 3, p.y + (Math.random() - 0.5) * size * 3, 2);
      if (!frame) frame = requestAnimationFrame(draw);
    };

    const leave = () => {
      last = null;
    };

    fit();
    const ro = new ResizeObserver(fit);
    ro.observe(face);
    face.addEventListener("pointermove", move);
    face.addEventListener("pointerdown", down);
    face.addEventListener("pointerleave", leave);
    return () => {
      cancelAnimationFrame(frame);
      ro.disconnect();
      face.removeEventListener("pointermove", move);
      face.removeEventListener("pointerdown", down);
      face.removeEventListener("pointerleave", leave);
    };
  }, []);

  return <canvas ref={ref} aria-hidden className="pointer-events-none absolute inset-0 z-[1] h-full w-full" />;
}
