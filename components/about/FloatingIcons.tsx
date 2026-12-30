"use client";
import { useRef } from "react";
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

// depth: how far the icon travels on scroll (negative moves against the page).
const ICONS = [
  { name: "code", depth: 14, tilt: -10, time: 5.5, className: "left-[74%] -top-[34%] w-24 lg:left-[82%] lg:-top-[18%] lg:w-28 xl:left-[102%] xl:-top-[6%] xl:w-36" },
  { name: "bot", depth: -14, tilt: 8, time: 6.5, className: "left-[76%] top-[20%] w-28 lg:left-[76%] lg:top-[16%] lg:w-36 xl:left-[103%] xl:top-[50%] xl:w-40" },
];

type IconProps = (typeof ICONS)[number] & {
  index: number;
  progress: MotionValue<number>;
  lean: MotionValue<number>;
  reduce: boolean;
};

// Each motion layer owns its own element, so scroll, idle float and hover never fight over one transform.
function Icon({ name, depth, tilt, time, className, index, progress, lean, reduce }: IconProps) {
  const y = useTransform(progress, [0, 1], reduce ? [0, 0] : [depth, -depth]);

  return (
    <motion.div style={{ y, rotate: lean }} className={`absolute ${className}`}>
      <motion.div
        initial={{ opacity: 0, scale: 0.4 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ type: "spring", stiffness: 200, damping: 14, delay: 0.2 + index * 0.1 }}
      >
        <motion.div
          animate={reduce ? undefined : { y: [0, -12, 0], rotate: [tilt, -tilt / 2, tilt] }}
          transition={{ duration: time, repeat: Infinity, ease: "easeInOut" }}
        >
          <motion.div
            whileHover={reduce ? undefined : { scale: 1.25, rotate: -tilt * 1.5 }}
            whileTap={reduce ? undefined : { scale: 0.85 }}
            transition={{ type: "spring", stiffness: 300, damping: 10 }}
            className="pointer-events-auto cursor-pointer drop-shadow-[0_12px_14px_rgba(11,19,43,0.18)]"
          >
            <Image src={`/about/${name}.webp`} alt="" width={560} height={560} sizes="(min-width: 1024px) 256px, 144px" draggable={false} className="w-full h-auto select-none" />
          </motion.div>
        </motion.div>
      </motion.div>
    </motion.div>
  );
}

export default function FloatingIcons() {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion() ?? false;
  const { scrollY } = useScroll();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  // Springs let the icons coast and settle after the user stops scrolling.
  const progress = useSpring(scrollYProgress, { stiffness: 60, damping: 18 });
  const velocity = useSpring(useVelocity(scrollY), { stiffness: 200, damping: 20 });
  const lean = useTransform(velocity, [-2000, 2000], reduce ? [0, 0] : [-25, 25]);

  return (
    <div ref={ref} aria-hidden="true" className="absolute inset-0 pointer-events-none">
      {ICONS.map((icon, index) => (
        <Icon key={icon.name} {...icon} index={index} progress={progress} lean={lean} reduce={reduce} />
      ))}
    </div>
  );
}
