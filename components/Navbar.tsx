"use client";

// toggle once gallery ready

import React, { useState, useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import dynamic from "next/dynamic";
import { usePathname, useRouter } from "next/navigation";
import { ADMIN_LOGIN_PATH } from "@/lib/adminPath";

const StaggeredMenu = dynamic(
  () => import("./StaggeredMenu").then((mod) => mod.StaggeredMenu),
  { ssr: false },
);

const NAV_ITEMS = [
  { name: "Home", link: "#home" },
  { name: "About", link: "#about" },
  { name: "Programs", link: "#programs" },
  { name: "Projects", link: "#projects" },
  // { name: "Achievements", link: "#achievements" }, // hidden for now
  { name: "Officers", link: "#officers" },
];

const SOCIAL_ITEMS = [
  { label: "Facebook", link: "https://www.facebook.com/JPCS.DLSL" },
  { label: "Instagram", link: "https://www.instagram.com/jpcsdlsl" },
];

// Sections tracked for the active nav pill; #contact has no pill, so none is highlighted there.
const SPY_TARGETS = [...NAV_ITEMS.map((item) => item.link), "#contact"];

/** True when whatever is scrolled under the bar is light, so the text must be dark. */
const isLightBehind = (across: number) => {
  for (const hit of document.elementsFromPoint(window.innerWidth * across, 30)) {
    if (hit.closest("[data-navbar]")) continue;
    for (let el: Element | null = hit; el; el = el.parentElement) {
      if (el.tagName === "VIDEO" || el.tagName === "IMG") return false;
      const [r, g, b, a = 1] = getComputedStyle(el).backgroundColor.match(/[\d.]+/g)?.map(Number) ?? [0, 0, 0, 0];
      // Tailwind 4 can report oklab()/lab(); its first number is lightness.
      const color = getComputedStyle(el).backgroundColor;
      if (/^(ok)?l(ab|ch)\(/.test(color)) {
        const lightness = color.startsWith("ok") ? r : r / 100;
        if ((g === undefined ? 1 : color.includes("/") ? Number(color.split("/")[1].replace(")", "")) : 1) > 0.5) return lightness > 0.6;
      } else if (a > 0.5) return 0.299 * r + 0.587 * g + 0.114 * b > 150;
    }
  }
  return false;
};

const Navbar = () => {
  // Past the first few pixels the bar turns from see-through to solid white.
  const [scrolled, setScrolled] = useState(false);
  const [[leftLight, midLight, rightLight], setLight] = useState<boolean[]>([false, false, false]);
  const [activeLink, setActiveLink] = useState("#home");
  const tickingRef = useRef(false);
  const clickCountRef = useRef(0);
  const clickTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  const pathname = usePathname();
  const router = useRouter();
  const isHome = pathname === "/";

  const navItems = NAV_ITEMS;
  const socialItems = SOCIAL_ITEMS;
  const scrollToSection = (sectionId: string) => {
    if (!sectionId.startsWith("#")) return;
    if (pathname !== "/") {
      // Tells the home page to mount its lazy sections before scrolling.
      if (sectionId !== "#home") sessionStorage.setItem("scrollTo", sectionId);
      router.push(`/${sectionId}`);
      return;
    }
    // Sections above the target may not be mounted yet, and would push it down mid-scroll.
    window.dispatchEvent(new Event("load-sections"));
    window.setTimeout(() => {
      document.querySelector(sectionId)?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 150);
  };

  useEffect(() => {
    let settle = 0;
    const sample = () => {
      const next = [0.15, 0.5, 0.85].map((x) => window.scrollY > 24 && isLightBehind(x));
      setLight((prev) => (prev.every((v, i) => v === next[i]) ? prev : next));
    };
    const updateNavbar = () => {
      setScrolled(window.scrollY > 24);
      sample();
      // And once more after motion settles.
      window.clearTimeout(settle);
      settle = window.setTimeout(sample, 350);

      // Active section: the last one whose top has passed 35% of the viewport. Only the home
      // page has these sections; elsewhere nothing in the pill is highlighted.
      const probe = window.innerHeight * 0.35;
      let current = isHome ? SPY_TARGETS[0] : "";
      if (isHome) {
        for (const id of SPY_TARGETS) {
          const el = document.querySelector(id);
          if (el && el.getBoundingClientRect().top <= probe) current = id;
        }
      }
      setActiveLink((prev) => (prev === current ? prev : current));

      tickingRef.current = false;
    };

    const onScroll = () => {
      if (tickingRef.current) return;
      tickingRef.current = true;
      window.requestAnimationFrame(updateNavbar);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.clearTimeout(settle);
    };
  }, [isHome]);

  const linkClass = (active: boolean, light: boolean) =>
    `relative rounded-full px-3 py-1.5 text-xs font-bold uppercase tracking-[0.12em] whitespace-nowrap transition-[background-color,color,translate,scale] duration-200 hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 after:absolute after:inset-x-3 after:bottom-0 after:h-0.5 after:scale-x-0 after:transition-transform hover:after:scale-x-100 ${
      light
        ? "text-navy hover:bg-navy/10 after:bg-navy focus-visible:outline-navy"
        : "text-white hover:bg-white/15 after:bg-neon focus-visible:outline-neon"
    } ${active ? "after:scale-x-100" : ""}`;

  const sectionLink = ({ name, link }: (typeof NAV_ITEMS)[number]) => (
    <a
      key={name}
      href={link}
      aria-current={activeLink === link ? "location" : undefined}
      onClick={(e) => {
        e.preventDefault();
        scrollToSection(link);
      }}
      className={linkClass(activeLink === link, link === "#officers" ? rightLight : leftLight)}
    >
      {name}
    </a>
  );

  return (
    <>
      <header
        data-navbar
        className={`fixed top-0 left-0 z-40 hidden w-full px-6 transition-[background-color,box-shadow] duration-300 xl:block 2xl:px-12 ${
          scrolled
            ? "backdrop-blur-xl backdrop-saturate-150"
            : "bg-gradient-to-b from-black/60 to-transparent"
        }`}
      >
        {/* Equal side columns keep the logo in the true centre. */}
        <div className="mx-auto grid h-14 max-w-7xl grid-cols-[1fr_auto_1fr] items-center gap-6">
          <nav aria-label="Sections" className="flex items-center gap-1 2xl:gap-3">
            {navItems.filter((item) => item.link !== "#officers").map(sectionLink)}
          </nav>

          <button
            type="button"
            aria-label="JPCS, back to top"
            className="flex gap-2.5 items-center cursor-pointer group rounded-full focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-neon"
            onClick={() => {
              // A single click scrolls home; three quick clicks open the admin sign-in.
              clickCountRef.current += 1;
              if (clickTimeoutRef.current) clearTimeout(clickTimeoutRef.current);
              if (clickCountRef.current === 3) {
                clickCountRef.current = 0;
                router.push(ADMIN_LOGIN_PATH);
                return;
              }
              // On the home page scroll right away; elsewhere navigating would unmount
              // this navbar mid-sequence, so wait to see whether more clicks follow.
              const onHome = pathname === "/";
              if (onHome && clickCountRef.current === 1) scrollToSection("#home");
              clickTimeoutRef.current = setTimeout(() => {
                clickCountRef.current = 0;
                if (!onHome) scrollToSection("#home");
              }, 450);
            }}
          >
            <div className="relative bg-white rounded-full w-9 h-9 flex-shrink-0 group-hover:scale-105 transition-transform duration-300">
              <Image
                src="/jpcslogo.png"
                alt="JPCS Logo"
                width={36}
                height={36}
                className="rounded-full object-cover p-0.3"
                sizes="36px"
                quality={70}
              />
            </div>
            <p
              className={`font-extrabold text-xl tracking-tight transition-colors duration-500 ${
                midLight ? "text-navy" : "text-white"
              }`}
            >
              JPCS<span className="text-neon">.</span>
            </p>
          </button>

          <div className="flex items-center justify-end gap-2">
            {navItems.filter((item) => item.link === "#officers").map(sectionLink)}
            <Link href="/calendar" className={linkClass(pathname === "/calendar", rightLight)}>
              Calendar
            </Link>
            <button
              type="button"
              onClick={() => scrollToSection("#contact")}
              className={`ml-2 rounded-full border px-5 py-1.5 text-xs font-extrabold uppercase tracking-[0.12em] whitespace-nowrap transition-[background-color,border-color,color,translate,scale,box-shadow] duration-300 hover:-translate-y-0.5 hover:scale-105 hover:border-neon hover:bg-neon hover:text-navy hover:shadow-[0_8px_24px_-6px_rgba(196,255,71,0.6)] focus-visible:outline-2 focus-visible:outline-offset-4 ${
                rightLight
                  ? "border-navy bg-navy text-white focus-visible:outline-navy"
                  : "border-white text-white focus-visible:outline-neon"
              }`}
            >
              Contact Us
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Menu */}
      <div
        data-navbar
        className="fixed top-0 left-0 z-50 w-full xl:hidden"
        data-scrolled={midLight}
      >
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute inset-x-0 top-0 h-14 backdrop-blur-xl backdrop-saturate-150 transition-opacity duration-300 ${
            scrolled ? "opacity-100" : "opacity-0"
          }`}
        />
        <StaggeredMenu
          position="right"
          colors={["#0B132B", "#111111", "#1A1A1A"]}
          items={navItems.map((item) => ({
            label: item.name,
            ariaLabel: `Maps to ${item.name} section`,
            link: item.link,
            onClick: () => {
              scrollToSection(item.link);
            },
          }))}
          socialItems={socialItems}
          displaySocials={true}
          displayItemNumbering={true}
          logoUrl="/jpcslogo.png"
          menuButtonColor={rightLight ? "#0B132B" : "#C4FF47"}
          openMenuButtonColor="#0B132B"
          accentColor="#C4FF47"
          isFixed={true}
          changeMenuColorOnOpen={true}
        />
      </div>
    </>
  );
};

export default Navbar;
