"use client";
import { motion } from "framer-motion";
import { ABOUT_INTRO } from "@/data/about";
import ScrambleText from "@/components/tech/ScrambleText";
import FloatingIcons from "./FloatingIcons";

const Main = () => {
  return (
    <section className="relative z-10 -mt-10 flex min-h-[100svh] items-center overflow-hidden rounded-t-[3rem] px-4 py-20 min-[401px]:px-6 md:px-16">
      <div className="relative z-10 mx-auto grid w-full max-w-7xl items-center gap-10 lg:grid-cols-2 lg:gap-16">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          {/* Larger than the shared section title: this headline fills its own screen. */}
          <h2 className="text-[length:clamp(2.4rem,1rem+4.6vw,5.4rem)] font-extrabold leading-[1.08] tracking-tight text-navy">
            Shaping the <br />
            future of <br />
            <span className="mt-4 inline-block -rotate-2 rounded-full bg-neon px-5 py-2 text-navy shadow-lg min-[401px]:px-7">
              <ScrambleText text="Technology" />
            </span>
          </h2>
          <div className="mt-8 max-w-xl space-y-5 md:mt-10">
            <p className="text-lg font-semibold leading-relaxed text-charcoal md:text-2xl">
              {ABOUT_INTRO[0]}
            </p>
            <p className="text-base font-medium leading-relaxed text-navy/60 md:text-xl">
              {ABOUT_INTRO[1]}
            </p>
          </div>
        </motion.div>

        <FloatingIcons />
      </div>
    </section>
  );
};

export default Main;
