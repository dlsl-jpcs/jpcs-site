"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { stagger } from "@/lib/reveal";
import { programs } from "@/data/programs";
import ScrambleText from "@/components/tech/ScrambleText";

// Where each still is centred inside its narrow panel.
const FOCUS: Record<string, string> = {
  bscs: "object-center",
  bsit: "object-[36%_50%]",
  act: "object-[44%_50%]",
};

// Muted clip that only downloads and plays while its panel is expanded.
const play = (panel: HTMLElement) => {
  panel.querySelector("video")?.play().catch(() => {});
};
const stop = (panel: HTMLElement) => {
  const video = panel.querySelector("video");
  if (!video) return;
  video.pause();
  video.currentTime = 0;
};

const ProgramsUnder = () => {
  return (
    <section className="relative overflow-hidden bg-navy">
      <div className="group/row flex flex-col lg:h-[100svh] lg:min-h-[44rem] lg:flex-row">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="flex shrink-0 flex-col justify-center px-4 py-10 md:px-8 lg:w-[29%] lg:py-0 lg:pl-12 lg:pr-0 xl:w-[calc(max(3rem,(100%-90rem)/2)+23rem)] xl:pl-[max(3rem,calc((100%-90rem)/2))]"
        >
          <h2 className="text-step-4 font-extrabold text-white tracking-tight mb-6 leading-tight">
            Degree{" "}
            <span className="bg-neon text-navy px-5 py-2 rounded-full inline-block transform -rotate-2">
              <ScrambleText text="Programs" />
            </span>
          </h2>
          <p className="max-w-xs text-white/70 text-lg font-medium">
            Three programs, one community. Find the one that takes you where you want to go.
          </p>
        </motion.div>

        {programs.map((prog, index) => (
          // The panel being pointed at grows, and flexbox pushes the others aside.
          <MotionLink
            key={prog.slug}
            {...stagger(index)}
            href={`/programs/${prog.slug}`}
            aria-label={`Explore ${prog.title} track`}
            // Touch has no expand step, so only a mouse or keyboard focus starts the clip.
            onPointerEnter={(e) => e.pointerType === "mouse" && play(e.currentTarget)}
            onPointerLeave={(e) => stop(e.currentTarget)}
            onFocus={(e) => e.currentTarget.matches(":focus-visible") && play(e.currentTarget)}
            onBlur={(e) => stop(e.currentTarget)}
            className="slant-panel group relative block h-[23rem] overflow-hidden bg-charcoal outline-none lg:h-full lg:min-w-0 lg:flex-[1_1_0%] lg:transition-[flex-grow] lg:duration-700 lg:ease-[cubic-bezier(0.22,1,0.36,1)] lg:hover:flex-[2.2_1_0%] lg:focus-visible:flex-[2.2_1_0%] motion-reduce:transition-none"
          >
            <Image
              src={`/programs/${{ bscs: "bscs-center", bsit: "bsit-82", act: "act-center" }[prog.slug] ?? `${prog.slug}-thumb`}.webp`}
              alt=""
              fill
              sizes="(min-width: 1024px) 45vw, 100vw"
              className={`object-cover ${FOCUS[prog.slug] ?? ""} grayscale transition duration-700 group-hover:grayscale-0 group-hover:scale-105 group-focus-visible:grayscale-0`}
            />
            <video
              src={`/programs/${prog.slug}.mp4`}
              muted
              loop
              playsInline
              preload="none"
              aria-hidden="true"
              tabIndex={-1}
              disablePictureInPicture
              className={`absolute inset-0 h-full w-full object-cover ${FOCUS[prog.slug] ?? ""} opacity-0 transition-opacity duration-500 group-hover:opacity-100 group-focus-visible:opacity-100`}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-navy via-navy/40 to-transparent" />

            <div className="absolute inset-x-0 bottom-0 pb-10 pl-8 pr-6 text-white transition-[padding] duration-500 lg:pl-10 lg:group-hover:pl-20 lg:group-focus-visible:pl-20 xl:pl-14 xl:group-hover:pl-24 xl:group-focus-visible:pl-24">
              <span className="block text-6xl font-light leading-none tracking-tight transition-colors duration-300 group-hover:text-neon group-focus-visible:text-neon xl:text-7xl">
                {String(index + 1).padStart(2, "0")}
              </span>
              <h3 className="mt-2 max-w-[9rem] xl:max-w-[14rem] text-2xl lg:text-xl xl:text-2xl font-extrabold uppercase leading-tight transition duration-300 group-hover:text-neon group-focus-visible:text-neon lg:group-has-[a:hover]/row:opacity-0 lg:group-hover:opacity-100!">
                {prog.title}
              </h3>
              {/* Fixed width so the text does not rewrap while the panel is growing. */}
              <div className="grid transition-all duration-500 lg:grid-rows-[0fr] lg:opacity-0 lg:group-hover:grid-rows-[1fr] lg:group-hover:opacity-100 lg:group-focus-visible:grid-rows-[1fr] lg:group-focus-visible:opacity-100">
                <div className="overflow-hidden">
                  <p className="mt-3 w-[16rem] max-w-full text-sm font-medium leading-relaxed text-white/75 lg:w-[15rem] lg:max-w-none xl:w-[20rem]">
                    {prog.tagline}
                  </p>
                  <span className="mt-4 inline-block text-xs font-bold uppercase tracking-widest text-neon">
                    Explore track →
                  </span>
                </div>
              </div>
            </div>
          </MotionLink>
        ))}
        {/* Room for the last slant, so it ends on the page colour. */}
        <div aria-hidden="true" className="hidden w-10 shrink-0 lg:block" />
      </div>
    </section>
  );
};

const MotionLink = motion.create(Link);

export default ProgramsUnder;
