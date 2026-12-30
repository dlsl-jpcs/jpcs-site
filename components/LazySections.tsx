"use client";

import { useEffect, useRef, useState } from "react";
import BlindsTransition from "@/components/about/BlindsTransition";
import About from "@/components/about/About";
import ProgramsUnder from "@/components/about/ProgramsUnder";

export default function LazySections() {
  const [isVisible, setIsVisible] = useState(false);
  const sentinelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Disable browser scroll restoration so the page always starts at the
    // top on refresh. Without this, the browser tries to restore the saved
    // scroll position while lazy sections are still unmounted, causing the
    // page to land in the wrong section once they mount.
    if ("scrollRestoration" in history) {
      history.scrollRestoration = "manual";
    }

    // If an explicit scroll target was set (e.g. from the back link on a
    // program detail page), load the lazy sections immediately.
    if (sessionStorage.getItem("scrollTo")) {
      setIsVisible(true);
      return;
    }

    const sentinel = sentinelRef.current;
    if (!sentinel) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (entry?.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      {
        threshold: 0,
        rootMargin: "200px 0px",
      },
    );

    observer.observe(sentinel);
    return () => observer.disconnect();
  }, []);

  // A nav link to a section that isn't mounted yet asks for it here.
  useEffect(() => {
    const load = () => setIsVisible(true);
    window.addEventListener("load-sections", load);
    return () => window.removeEventListener("load-sections", load);
  }, []);

  // After lazy sections mount, scroll to the intended target and clear the flag.
  useEffect(() => {
    if (!isVisible) return;
    const target = sessionStorage.getItem("scrollTo");
    if (!target) return;
    sessionStorage.removeItem("scrollTo");
    const timer = setTimeout(() => {
      document.querySelector(target)?.scrollIntoView({ behavior: "smooth" });
    }, 100);
    return () => clearTimeout(timer);
  }, [isVisible]);

  return (
    <>
      <div ref={sentinelRef} className="h-px w-full" aria-hidden="true" />
      {isVisible && (
        <BlindsTransition anchor="programs" from={<About />} to={<ProgramsUnder />} />
      )}
    </>
  );
}
