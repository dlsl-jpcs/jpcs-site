"use client";
import { useState, useEffect, useRef } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import Events from "./events/Events";

interface UpcomingEvent {
  org: string;
  title: string;
  date: string;
  time: string;
  location: string;
  description: string;
  link: string;
  image: string;
  facebook: string;
  instagram: string;
}

export default function Hero({ initialEvents }: { initialEvents: UpcomingEvent[] | null }) {
  const [isMobile, setIsMobile] = useState(false);
  // null until the first response, so the empty message doesn't flash while loading.
  const [upcomingEvents, setUpcomingEvents] = useState<UpcomingEvent[] | null>(initialEvents);

  // Background drifts slower than the content, and the content lifts away as the hero scrolls off.
  const sectionRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });
  // Flat ranges for reduced motion; the styles stay bound so server and client markup match.
  const bgY = useTransform(
    scrollYProgress,
    [0, 1],
    ["0%", reduce ? "0%" : "30%"],
  );
  const contentY = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : -80]);
  const contentOpacity = useTransform(
    scrollYProgress,
    [0, 0.85],
    [1, reduce ? 1 : 0],
  );

  useEffect(() => {
    const fetchUpcomingEvents = async () => {
      try {
        const response = await fetch("/api/upcomingEvents");
        if (!response.ok) throw new Error("Failed to load upcoming events");
        const data = await response.json();
        setUpcomingEvents(data.data ?? []);
      } catch (error) {
        console.error("Error fetching upcoming events:", error);
        setUpcomingEvents((previous) => previous ?? []);
      }
    };

    fetchUpcomingEvents();
  }, []);

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 1024);
    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  // Background video never stays paused: browsers can block autoplay or suspend it in a hidden tab.
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    // React doesn't reliably set the muted attribute, and autoplay requires it.
    video.muted = true;
    const play = () => {
      if (!document.hidden) video.play().catch(() => {});
    };
    // A blocked autoplay (e.g. phone battery saver) starts on the first touch or click.
    video.addEventListener("pause", play);
    document.addEventListener("visibilitychange", play);
    window.addEventListener("pointerdown", play);

    // The video is fetched only after the page has loaded, so it never competes with first paint.
    // Phones held upright get a narrower, far smaller cut; data-saver visitors keep the poster.
    let timer = 0;
    const load = () => {
      const saveData = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData;
      if (saveData || video.getAttribute("src")) return;
      video.src = window.matchMedia("(max-width: 767px) and (orientation: portrait)").matches
        ? "/hero/jpcs-loop-mobile.mp4"
        : "/hero/jpcs-loop.mp4";
      play();
    };
    const schedule = () => (timer = window.setTimeout(load, 200));
    if (document.readyState === "complete") schedule();
    else window.addEventListener("load", schedule, { once: true });
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("load", schedule);
      video.removeEventListener("pause", play);
      document.removeEventListener("visibilitychange", play);
      window.removeEventListener("pointerdown", play);
    };
  }, []);

  const events = [
    ...(upcomingEvents ?? []).map((event) => ({
      org: event.org,
      title: event.title,
      date: event.date,
      time: event.time,
      location: event.location,
      description: event.description,
      link: event.link,
      image: event.image,
      facebook: event.facebook,
      instagram: event.instagram,
    })),
  ];

  return (
    <section
      ref={sectionRef}
      id="home"
      className="relative min-h-screen w-full bg-navy flex items-center justify-center overflow-hidden z-0"
    >
      {/* Video background: 1:23–2:28 of the org video, pre-cut so it loops natively. */}
      <motion.div
        aria-hidden="true"
        className="absolute inset-0 z-0 pointer-events-none select-none"
        style={{ y: bgY }}
      >
        <video
          ref={videoRef}
          className="h-full w-full object-cover"
          poster="/hero/jpcs-loop.jpg"
          autoPlay
          muted
          loop
          playsInline
          preload="none"
          tabIndex={-1}
          disablePictureInPicture
          disableRemotePlayback
        />
        {/* Flat shade so the text stays readable over bright frames. */}
        <div className="absolute inset-0 bg-black/40" />
      </motion.div>

      <motion.div
        style={{ y: contentY, opacity: contentOpacity }}
        className="max-w-[95%] sm:max-w-[95%] md:max-w-6xl lg:max-w-7xl xl:max-w-8xl mx-auto px-3 min-[401px]:px-5 sm:px-6 relative z-10 w-full pt-20 min-[401px]:pt-24 lg:pt-14 pb-12 min-[401px]:pb-16"
      >
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 min-[401px]:gap-8 lg:gap-8 items-center">
          <div
            className="hero-rise flex flex-col items-center text-center lg:items-start lg:text-left order-1 lg:order-1 ml-0 lg:ml-3"
          >
            <h1 className="text-hero font-extrabold leading-[1.1] text-white tracking-tight mb-3 min-[401px]:mb-4">
              Junior Philippine
              <br />
              Computer Society
              <br />
              <span className="inline-block bg-neon text-navy px-3 min-[401px]:px-4 sm:px-6 py-1.5 min-[401px]:py-2 mt-3 min-[401px]:mt-4 sm:mt-5 rounded-full shadow-[0_0_40px_rgba(196,255,71,0.25)] transform -rotate-2">
                De La Salle Lipa
              </span>
            </h1>

            <p className="inline-flex gap-2 text-left text-xs min-[401px]:text-sm md:text-base text-white/60 max-w-md mt-3 min-[401px]:mt-2 leading-relaxed md:ml-6 lg:ml-2">
              Exploring limitless opportunities through innovation
            </p>
          </div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.6, ease: "easeOut" }}
            className="flex items-center justify-center order-2 lg:order-2 w-full"
          >
            <Events
              events={events}
              isMobile={isMobile}
              loading={upcomingEvents === null}
            />
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}
