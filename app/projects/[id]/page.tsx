import { cache } from "react";
import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import SubpageShell from "@/components/SubpageShell";
import { createClient } from "@/utils/supabase/server";
import { toProject } from "@/lib/projects";
import type { ProjectRow } from "@/types/database";
import BackToProjects from "./BackToProjects";

// Cached per request, so the title and the page share one query.
const getProject = cache(async (id: string) => {
  if (!/^\d{1,9}$/.test(id)) return null;
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("projects_and_events")
    .select("*, projects_and_events_images(id, image_url, display_order)")
    .eq("id", Number(id))
    .returns<ProjectRow[]>()
    .maybeSingle();
  if (error) throw new Error(`Project query failed: ${error.message}`);
  return data ? toProject(data as ProjectRow) : null;
});

type Props = { params: Promise<{ id: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const project = await getProject((await params).id);
  if (!project) return {};
  return { title: `${project.name} | JPCS DLSL`, description: project.description.slice(0, 160) };
}

const socialClass =
  "rounded-full border border-white/20 px-5 py-2 text-sm font-bold transition-colors hover:border-neon hover:bg-neon hover:text-navy";

export default async function ProjectPage({ params }: Props) {
  const project = await getProject((await params).id);
  if (!project) notFound();
  const links = [
    { label: "Facebook", href: project.facebook },
    { label: "Instagram", href: project.instagram },
  ].filter((l) => l.href);

  return (
    <SubpageShell>
      <article className="mx-auto max-w-7xl px-4 pb-24 pt-28 text-white min-[401px]:px-6 md:px-16">
        <BackToProjects />

        <div className="mt-8 grid items-start gap-10 lg:grid-cols-2 lg:gap-16">
          {project.image && (
            <Image
              src={project.image}
              alt={`${project.name} cover`}
              width={1200}
              height={900}
              sizes="(min-width: 1024px) 600px, 100vw"
              priority
              className="h-auto w-full rounded-[1.5rem] border border-white/10"
            />
          )}

          <div>
            {project.date && (
              <p className="mb-4 inline-block rounded-full bg-neon px-4 py-1.5 text-sm font-bold text-navy">
                {project.date}
              </p>
            )}
            <h1 className="break-words text-step-4 font-extrabold leading-tight">{project.name}</h1>
            {project.org && <p className="mt-3 text-base font-semibold text-white/60">{project.org}</p>}
            <p className="mt-6 max-w-prose whitespace-pre-line text-base leading-relaxed text-white/80">
              {project.description}
            </p>
            {links.length > 0 && (
              <div className="mt-8 flex flex-wrap gap-3">
                {links.map((l) => (
                  <a key={l.label} href={l.href} target="_blank" rel="noopener noreferrer" className={socialClass}>
                    {l.label}
                    <span className="sr-only"> (opens in new window)</span>
                  </a>
                ))}
              </div>
            )}
          </div>
        </div>

        {project.gallery.length > 0 && (
          <section aria-label="Project photos" className="mt-16">
            <h2 className="mb-6 text-step-2 font-extrabold">Photos</h2>
            <ul className="grid gap-4 sm:grid-cols-2">
              {project.gallery.map((src, i) => (
                <li key={src} className="relative aspect-video overflow-hidden rounded-[1.25rem] bg-white/5">
                  <Image
                    src={src}
                    alt={`${project.name} photo ${i + 1}`}
                    fill
                    sizes="(min-width: 640px) 50vw, 100vw"
                    className="object-contain"
                  />
                </li>
              ))}
            </ul>
          </section>
        )}
      </article>
    </SubpageShell>
  );
}
