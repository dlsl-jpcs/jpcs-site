"use client";
import { useEffect, useRef } from "react";
import { useMotionValueEvent, useReducedMotion, useScroll } from "framer-motion";

const CELL = 32;
const ROWS = 7;

// A fixed scatter, so the pattern is the same on every visit.
const noise = (x: number, y: number) => {
  const n = Math.sin(x * 127.1 + y * 311.7) * 43758.5453;
  return n - Math.floor(n);
};

/** A band of the colour above that breaks into pixels as it is scrolled up the screen. */
export default function PixelDivider({ from = "#0b132b", to = "#ffffff" }: { from?: string; to?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });

  const draw = () => {
    const canvas = ref.current;
    const context = canvas?.getContext("2d");
    if (!canvas || !context) return;
    const width = canvas.clientWidth;
    const ratio = window.devicePixelRatio || 1;
    if (canvas.width !== Math.round(width * ratio)) {
      canvas.width = Math.round(width * ratio);
      canvas.height = Math.round(CELL * ROWS * ratio);
    }
    context.setTransform(ratio, 0, 0, ratio, 0, 0);
    // 0 while entering from below, 1 once it has climbed most of the screen.
    const progress = reduce ? 1 : Math.min(1, Math.max(0, (scrollYProgress.get() - 0.1) / 0.55));
    context.clearRect(0, 0, width, CELL * ROWS);
    context.fillStyle = from;
    for (let y = 0; y < ROWS; y++) {
      for (let x = 0; x * CELL < width; x++) {
        // Pixels that stay form the ragged edge left behind: a solid top row, thinning below.
        const stays = y === 0 || noise(x, y) > y / 4;
        // The rest leave one by one, lowest rows first.
        const leavesAt = ((ROWS - 1 - y) / ROWS) * 0.65 + noise(y, x) * 0.35;
        if (stays || progress < leavesAt) context.fillRect(x * CELL, y * CELL, CELL, CELL);
      }
    }
  };

  useMotionValueEvent(scrollYProgress, "change", draw);
  useEffect(() => {
    draw();
    window.addEventListener("resize", draw);
    return () => window.removeEventListener("resize", draw);
  });

  return (
    <canvas ref={ref} aria-hidden="true" className="block w-full" style={{ height: CELL * ROWS, background: `linear-gradient(${from} ${CELL}px, ${to} ${CELL}px)` }} />
  );
}
