"use client";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { motion, useMotionValueEvent, useScroll, useTransform } from "framer-motion";

const COLUMNS = 5;
// Scroll progress at which the columns are all full.
const OPEN_AT = 0.85;
// Each column starts this far after the one to its left, and takes SPAN of the scroll to fill.
const STEP = 0.15;
const SPAN = 1 - STEP * (COLUMNS - 1);
// Columns sit edge to edge; the extra 0.2% hides hairline seams.
const COLUMN_SIZE = `${100 / COLUMNS + 0.2}% 100%`;
const COLUMN_POSITIONS = Array.from({ length: COLUMNS }, (_, i) => `${(i * 100) / (COLUMNS - 1)}% 0`).join(", ");
// Desktop only: the incoming section has to fit on one screen to be held there.
const QUERY = "(min-width: 1024px) and (min-height: 620px) and (prefers-reduced-motion: no-preference)";

/** Holds `from` on its last screen while `to` opens over it in vertical blinds. */
export default function BlindsTransition({ from, to, anchor }: { from: ReactNode; to: ReactNode; anchor: string }) {
  const fromRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const [on, setOn] = useState(false);
  const [top, setTop] = useState(0);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const media = window.matchMedia(QUERY);
    const el = fromRef.current!;
    // A negative top lets `from` scroll to its end and then stick there.
    const measure = () => {
      setOn(media.matches);
      setTop(Math.min(0, window.innerHeight - el.offsetHeight));
    };
    const observer = new ResizeObserver(measure);
    observer.observe(el);
    media.addEventListener("change", measure);
    window.addEventListener("resize", measure);
    return () => {
      observer.disconnect();
      media.removeEventListener("change", measure);
      window.removeEventListener("resize", measure);
    };
  }, []);

  const { scrollYProgress } = useScroll({ target: stageRef, offset: ["start start", "end end"] });
  const mask = useTransform(scrollYProgress, (p) => {
    // Finish a little early so the open section rests before it moves on.
    const done = Math.min(1, p / OPEN_AT);
    if (done >= 1) return "none";
    // Every column fills from its bottom edge upward, left column first.
    return Array.from({ length: COLUMNS }, (_, i) => {
      const height = Math.min(1, Math.max(0, (done - i * STEP) / SPAN)) * 100;
      return `linear-gradient(to top, #000 ${height}%, transparent ${height}%)`;
    }).join(", ");
  });
  useMotionValueEvent(scrollYProgress, "change", (p) => setOpen(p > 0.4));

  return (
    <div className="relative">
      <div ref={fromRef} style={on ? { position: "sticky", top } : undefined}>
        {from}
      </div>
      <div ref={stageRef} className={`relative z-20 ${on ? "-mt-[100svh] h-[250svh] pointer-events-none" : ""}`}>
        {/* Where nav links land: the point at which the blinds are fully open. */}
        <span id={anchor} className={`absolute left-0 ${on ? "top-[150svh]" : "top-0"}`} />
        <motion.div
          className={on ? "sticky top-0 h-[100svh] overflow-hidden" : ""}
          style={
            on
              ? { maskImage: mask, WebkitMaskImage: mask, maskSize: COLUMN_SIZE, WebkitMaskSize: COLUMN_SIZE, maskPosition: COLUMN_POSITIONS, WebkitMaskPosition: COLUMN_POSITIONS, maskRepeat: "no-repeat", WebkitMaskRepeat: "no-repeat", pointerEvents: open ? "auto" : "none" }
              : { maskImage: "none", WebkitMaskImage: "none" }
          }
        >
          {to}
        </motion.div>
      </div>
    </div>
  );
}
