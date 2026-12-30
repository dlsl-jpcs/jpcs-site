"use client";
import { useMemo, useState, useSyncExternalStore } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import FlexCarousel from "@/components/reactbits/FlexCarousel";
import type { Project } from "@/types/projects";
import ProjectsSwipe from "./ProjectsSwipe";

// Same-origin resized copies, so the carousel's textures aren't the full-size uploads.
const resized = (src: string) => `/_next/image?url=${encodeURIComponent(src)}&w=1080&q=75`;

const PHONE = "(max-width: 767px)";
const subscribe = (change: () => void) => {
  const media = window.matchMedia(PHONE);
  media.addEventListener("change", change);
  return () => media.removeEventListener("change", change);
};

/** FlexCarousel of project covers; picking the centred one opens its page. */
export default function ProjectsShowcase({ projects }: { projects: Project[] }) {
  const router = useRouter();
  const [active, setActive] = useState(0);
  // Kept stable: a new array would make the carousel reload every image.
  const items = useMemo(
    () =>
      projects.map((p) => ({
        src: resized(p.image || "/jpcslogo.png"),
        alt: p.name,
        title: p.name,
        subtitle: p.date,
      })),
    [projects],
  );
  const current = projects[active] ?? projects[0];
  const phone = useSyncExternalStore(subscribe, () => window.matchMedia(PHONE).matches, () => false);
  if (phone) return <ProjectsSwipe projects={projects} />;

  return (
    <div className="text-navy">
      <div className="h-[30rem] w-full md:h-[38rem]">
        <FlexCarousel
          items={items}
          cardHeight={0.62}
          gap={20}
          radius={18}
          // The wheel keeps scrolling the page; drag, swipe or arrow keys move the row.
          captureWheel={false}
          focusOnClick={false}
          onChange={setActive}
          onSelect={(index) => router.push(`/projects/${projects[index].id}`)}
        />
      </div>
      {/* A real link: the carousel is a canvas, so this is what screen readers and new tabs use. */}
      <div className="mt-2 flex justify-center">
        <Link
          href={`/projects/${current.id}`}
          className="rounded-full bg-navy px-6 py-2.5 text-sm font-bold text-white transition-colors hover:bg-neon hover:text-navy focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-navy"
        >
          View project<span className="sr-only">: {current.name}</span>
        </Link>
      </div>
    </div>
  );
}
