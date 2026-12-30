import Image from "next/image";
import Link from "next/link";
import type { Project } from "@/types/projects";

/** The phone view: a native swipe row. Posters are shown whole, with the title under each one. */
export default function ProjectsSwipe({ projects }: { projects: Project[] }) {
  return (
    <ul className="flex snap-x snap-mandatory items-start gap-4 overflow-x-auto overscroll-x-contain px-[9%] pt-4 pb-6 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
      {projects.map((p) => (
        <li key={p.id} className="w-full shrink-0 snap-center">
          <Link href={`/projects/${p.id}`} className="block rounded-[1.25rem] text-center focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-navy">
            <div className="relative aspect-square overflow-hidden rounded-[1.25rem] bg-navy/[0.06]">
              <Image src={p.image || "/jpcslogo.png"} alt="" fill sizes="82vw" className="object-contain" />
            </div>
            <p className="mt-4 text-lg font-bold leading-snug text-navy">{p.name}</p>
            <p className="mt-1 text-sm text-navy/60">{p.date}</p>
          </Link>
        </li>
      ))}
    </ul>
  );
}
