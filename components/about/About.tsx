"use client";
import React from "react";
import Antigravity from "@/components/reactbits/Antigravity";
import Main from "./Main";
import MissionVision from "./MissionVision";

const About = () => {
  return (
    // overflow-clip, not hidden: hidden would stop the particle layer from sticking.
    <div
      id="about"
      className="relative h-full w-full bg-white text-charcoal overflow-clip selection:bg-neon selection:text-navy"
    >
      {/* One screen-sized canvas that follows the scroll, behind both sections. */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="sticky top-0 h-[100svh]">
          <Antigravity
            lightMode
            colors={["#2563eb", "#0b132b", "#7cb518"]}
            count={700}
            opacity={0.85}
            autoAnimate
            particleSize={2.4}
            ringRadius={9}
            magnetRadius={14}
          />
        </div>
      </div>
      <Main />
      <MissionVision />
    </div>
  );
};

export default About;
