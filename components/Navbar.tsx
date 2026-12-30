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
  { name: "Gallery", link: "#gallery" },
  { name: "Officers", link: "#officers" },
];

const SOCIAL_ITEMS = [
  { label: "Facebook", link: "https://www.facebook.com/JPCS.DLSL" },
  { label: "Instagram", link: "https://www.instagram.com/jpcsdlsl" },
];

// Sections tracked for the active nav pill; #contact has no pill, so none is highlighted there.
const SPY_TARGETS = [...NAV_ITEMS.map((item) => item.link), "#contact"];

const Navbar = () => {
  // Past the first few pixels the bar turns from see-through to solid white.
  const [scrolled, setScrolled] = useState(false);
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
      router.push(`/${sectionId}`);
      return;
    }
    const element = document.querySelector(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "start" });
    } else {
      sessionStorage.setItem("scrollTo", sectionId);
      window.dispatchEvent(new Event("load-sections"));
    }
  };

  useEffect(() => {
    const updateNavbar = () => {
      setScrolled(window.scrollY > 24);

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
    };
  }, [isHome]);

  const linkClass = (active: boolean) =>
    `relative py-2 text-xs font-bold uppercase tracking-[0.12em] whitespace-nowrap after:absolute after:inset-x-0 after:bottom-0 after:h-0.5 after:origin-left after:scale-x-0 after:transition-transform hover:after:scale-x-100 focus-visible:outline-2 focus-visible:outline-offset-4 ${
      scrolled
        ? "text-navy after:bg-navy focus-visible:outline-navy"
        : "text-white after:bg-neon focus-visible:outline-neon"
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
      className={linkClass(activeLink === link)}
    >
      {name}
    </a>
  );

  return (
    <>
      <header
        className={`fixed top-0 left-0 z-40 hidden w-full px-6 transition-[background-color,box-shadow] duration-300 xl:block 2xl:px-12 ${
          scrolled
            ? "bg-white/95 shadow-[0_10px_30px_-15px_rgba(11,19,43,0.35)] backdrop-blur-md"
            : "bg-gradient-to-b from-black/60 to-transparent"
        }`}
      >
        {/* Equal side columns keep the logo in the true centre. */}
        <div className="mx-auto grid h-14 max-w-7xl grid-cols-[1fr_auto_1fr] items-center gap-6">
          <nav aria-label="Sections" className="flex items-center gap-5 2xl:gap-7">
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
                scrolled ? "text-navy" : "text-white"
              }`}
            >
              JPCS<span className="text-neon">.</span>
            </p>
          </button>

          <div className="flex items-center justify-end gap-6">
            {navItems.filter((item) => item.link === "#officers").map(sectionLink)}
            <Link href="/calendar" className={linkClass(pathname === "/calendar")}>
              Calendar
            </Link>
            <button
              type="button"
              onClick={() => scrollToSection("#contact")}
              className={`border px-4 py-1.5 text-xs font-extrabold uppercase tracking-[0.12em] whitespace-nowrap transition-colors duration-300 focus-visible:outline-2 focus-visible:outline-offset-4 ${
                scrolled
                  ? "border-navy bg-navy text-white hover:bg-navy-light focus-visible:outline-navy"
                  : "border-white text-white hover:bg-white hover:text-navy focus-visible:outline-neon"
              }`}
            >
              Contact Us
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Menu */}
      <div
        className="fixed top-0 left-0 z-50 w-full xl:hidden"
        data-scrolled={scrolled}
      >
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute inset-x-0 top-0 h-14 bg-white/95 shadow-[0_10px_30px_-15px_rgba(11,19,43,0.35)] transition-opacity duration-300 ${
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
          menuButtonColor={scrolled ? "#0B132B" : "#C4FF47"}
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
