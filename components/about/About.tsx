"use client";
import React, { useEffect, useState } from "react";
import { useReducedMotion } from "framer-motion";
import PixelTrail from "@/components/reactbits/PixelTrail";
import ProgramsUnder from "./ProgramsUnder";
import Main from "./Main";
import MissionVision from "./MissionVision";

const About = () => {
  const reduce = useReducedMotion();
  // The trail follows a mouse, so it is left off touch screens.
  const [hasMouse, setHasMouse] = useState(false);
  useEffect(() => setHasMouse(window.matchMedia("(pointer: fine)").matches), []);

  return (
    <div
      id="about"
      className="relative h-full w-full bg-white text-charcoal overflow-hidden selection:bg-neon selection:text-navy"
    >
      <div className="relative">
        {/* Sits under both sections, so text and cards always paint over it. */}
        {hasMouse && !reduce && (
          <div aria-hidden="true" className="absolute inset-0 z-0 pointer-events-none">
            <PixelTrail color="#c4ff47" gridSize={70} trailSize={0.07} maxAge={450} gooeyFilter={false} glow={0.3} />
          </div>
        )}
        <Main />
        <MissionVision />
      </div>
      <ProgramsUnder />
    </div>
  );
};

export default About;
