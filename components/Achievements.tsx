"use client";
import { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import useEmblaCarousel from "embla-carousel-react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { ACHIEVEMENTS } from "@/data/achievements";

const arrowClass =
  "flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-white/20 text-white transition-colors hover:border-neon hover:bg-neon hover:text-navy focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-neon";

export default function Achievements() {
  // No autoplay: it would have moved past the first slide before anyone scrolled here.
  const [viewport, embla] = useEmblaCarousel({ loop: true, align: "start" });
  const [selected, setSelected] = useState(0);
  const onSelect = useCallback(() => embla && setSelected(embla.selectedScrollSnap()), [embla]);

  useEffect(() => {
    if (!embla) return;
    onSelect();
    embla.on("select", onSelect).on("reInit", onSelect);
    return () => {
      embla.off("select", onSelect).off("reInit", onSelect);
    };
  }, [embla, onSelect]);

  return (
    // Extra bottom padding: the Officers section's rounded top overlaps this one.
    <section id="achievements" className="relative bg-navy px-4 pb-24 pt-14 text-white min-[401px]:px-6 md:px-16 md:pb-28 md:pt-20">
      <div className="mx-auto max-w-7xl">
        <div className="mb-10 text-center">
          <h2 className="mb-5 text-step-4 font-extrabold tracking-tight">
            Our <span className="inline-block rotate-2 rounded-full bg-neon px-5 py-2 text-navy">Achievements</span>
          </h2>
          <p className="text-lg font-medium text-white/60 md:text-xl">Where our members have competed and placed.</p>
        </div>

        <div role="region" aria-roledescription="carousel" aria-label="Achievements">
          <div ref={viewport} className="overflow-hidden">
            <ul className="-ml-5 flex">
              {ACHIEVEMENTS.map((a, i) => (
                <li
                  key={a.image}
                  aria-roledescription="slide"
                  aria-label={`${i + 1} of ${ACHIEVEMENTS.length}`}
                  className="min-w-0 shrink-0 grow-0 basis-full pl-5 sm:basis-1/2 lg:basis-1/3"
                >
                  <figure>
                    {/* Contained, not cropped: posters carry names right to their edges. */}
                    <div className="relative aspect-square overflow-hidden rounded-[1.5rem] bg-white/5">
                      <Image
                        src={`/achievements/${a.image}.webp`}
                        alt={`${a.title}, ${a.event}`}
                        fill
                        sizes="(min-width: 1024px) 400px, (min-width: 640px) 50vw, 100vw"
                        className="object-contain"
                      />
                    </div>
                    <figcaption className="mt-4 text-center">
                      <p className="text-base font-bold">{a.title}</p>
                      <p className="text-sm text-white/60">{a.event}</p>
                    </figcaption>
                  </figure>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-8 flex items-center justify-center gap-4">
            <button type="button" aria-label="Previous achievement" onClick={() => embla?.scrollPrev()} className={arrowClass}>
              <ChevronLeft className="h-5 w-5" aria-hidden="true" />
            </button>
            <p aria-live="polite" className="min-w-20 text-center text-sm tabular-nums text-white/70">
              {selected + 1} / {ACHIEVEMENTS.length}
            </p>
            <button type="button" aria-label="Next achievement" onClick={() => embla?.scrollNext()} className={arrowClass}>
              <ChevronRight className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
