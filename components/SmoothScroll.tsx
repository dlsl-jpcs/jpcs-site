"use client";

import { useEffect } from "react";
import Lenis from "lenis";
import "lenis/dist/lenis.css";

/** Eases wheel scrolling site-wide. Renders nothing. */
export default function SmoothScroll() {
  useEffect(() => {
    const lenis = new Lenis({
      autoRaf: true,
      autoToggle: true, // pauses while a modal sets overflow: hidden on <html>
      allowNestedScroll: true, // chat, modals and admin lists keep their own scroll
    });
    return () => lenis.destroy();
  }, []);

  return null;
}
