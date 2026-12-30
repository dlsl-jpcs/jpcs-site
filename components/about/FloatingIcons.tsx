"use client";
import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import {
  motion,
  MotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
} from "framer-motion";

// depth: px travelled over the scroll (negative moves against the page). spin: degrees turned.
const ICONS = [
  { name: "laptop", pct: 0.62, depth: 60, spin: 8, time: 6, className: "left-[18%] top-[26%] z-10 w-[62%]" },
  { name: "bot-blue", pct: 0.38, depth: -130, spin: -14, time: 6.5, className: "right-0 top-0 z-20 w-[38%]" },
  { name: "code", pct: 0.34, depth: 160, spin: 22, time: 5.5, className: "left-0 top-[2%] w-[34%]" },
  { name: "invader", pct: 0.31, depth: -90, spin: 24, time: 7, className: "left-[2%] bottom-0 z-20 w-[31%]" },
  { name: "chip", pct: 0.33, depth: 140, spin: -28, time: 5, className: "right-[3%] bottom-[2%] z-20 w-[33%]" },
];

type IconProps = (typeof ICONS)[number] & {
  index: number;
  progress: MotionValue<number>;
  lean: MotionValue<number>;
  reduce: boolean;
};

// Each motion layer owns its own element, so scroll, idle float and hover never fight over one transform.
function Icon({ name, pct, depth, spin, time, className, index, progress, lean, reduce }: IconProps) {
  const y = useTransform(progress, [0, 1], reduce ? [0, 0] : [depth, -depth]);
  const rotate = useTransform(progress, [0, 1], reduce ? [0, 0] : [-spin, spin]);
  // Each piece swells as it passes the middle of the screen.
  const scale = useTransform(progress, [0, 0.5, 1], reduce ? [1, 1, 1] : [0.8, 1.08, 0.9]);

  return (
    <motion.div style={{ y, rotate, scale }} className={`absolute ${className}`}>
      <motion.div style={{ rotate: lean }}>
        <motion.div
          initial={{ opacity: 0, scale: 0.4 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ type: "spring", stiffness: 180, damping: 14, delay: 0.15 + index * 0.12 }}
        >
          <motion.div
            animate={reduce ? undefined : { y: [0, -14, 0] }}
            transition={{ duration: time, repeat: Infinity, ease: "easeInOut" }}
          >
            <motion.div
              whileHover={reduce ? undefined : { scale: 1.15, rotate: 6 }}
              whileTap={reduce ? undefined : { scale: 0.9 }}
              // whileTap would make this focusable, inside an aria-hidden block.
              tabIndex={-1}
              transition={{ type: "spring", stiffness: 300, damping: 10 }}
              className="pointer-events-auto cursor-pointer drop-shadow-[0_18px_22px_rgba(11,19,43,0.18)]"
            >
              <Image src={`/about/${name}.webp`} alt="" width={560} height={560} sizes={`(min-width: 1024px) ${Math.round(550 * pct)}px, (min-width: 640px) ${Math.round(358 * pct)}px, ${Math.round(206 * pct)}px`} draggable={false} className="h-auto w-full select-none" />
            </motion.div>
          </motion.div>
        </motion.div>
      </motion.div>
    </motion.div>
  );
}

export default function FloatingIcons() {
  const ref = useRef<HTMLDivElement>(null);
  // The pieces are smaller on phones, so they travel less too.
  const [travel, setTravel] = useState(1);
  useEffect(() => {
    const phone = window.matchMedia("(max-width: 639px)");
    const apply = () => setTravel(phone.matches ? 0.3 : 1);
    apply();
    phone.addEventListener("change", apply);
    return () => phone.removeEventListener("change", apply);
  }, []);
  const reduce = useReducedMotion() ?? false;
  const { scrollY } = useScroll();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  // Springs let the pieces coast and settle after the user stops scrolling.
  const progress = useSpring(scrollYProgress, { stiffness: 60, damping: 18 });
  const velocity = useSpring(useVelocity(scrollY), { stiffness: 200, damping: 20 });
  const lean = useTransform(velocity, [-2000, 2000], reduce ? [0, 0] : [-20, 20]);

  return (
    <div ref={ref} aria-hidden="true" className="relative mx-auto aspect-square w-full max-w-[15rem] sm:max-w-[26rem] lg:max-w-[40rem]">
      {ICONS.map((icon, index) => (
        <Icon key={icon.name} {...icon} depth={icon.depth * travel} index={index} progress={progress} lean={lean} reduce={reduce} />
      ))}
    </div>
  );
}
