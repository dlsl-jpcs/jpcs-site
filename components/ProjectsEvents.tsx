// ProjectsEvents.tsx
"use client";
import { useState, useEffect } from "react";
import "swiper/css";
import ProjectsShowcase from "./events/ProjectsShowcase";
import { Project } from "@/types/projects";
import { motion } from "framer-motion";
import ScrambleText from "./tech/ScrambleText";
import PixelDivider from "./PixelDivider";

export default function ProjectsEvents() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProjects = async () => {
      try {
        const response = await fetch("/api/projects");
        if (!response.ok) throw new Error("Failed to load projects");
        const data = await response.json();
        setProjects(data.data ?? []);
      } catch (error) {
        console.error("Error fetching projects:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchProjects();
  }, []);

  return (
    <section id="projects" className="relative -mt-px bg-white overflow-hidden pb-32 min-[401px]:pb-36">

      <PixelDivider />

      {/* Heading block in normal flow, so the carousel below never overlaps it. */}
      <div className="relative z-10 px-4 pt-2 pb-8 text-center min-[401px]:px-6 sm:pb-10 lg:pb-12">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="mx-auto flex max-w-2xl flex-col items-center"
        >
          <h2 className="text-step-4 font-extrabold text-navy tracking-tight mb-6">
            Our Projects and{" "}
            <span className="mt-3 bg-neon px-5 py-2 rounded-full inline-block transform rotate-2">
              <ScrambleText text="Initiatives" />
            </span>
          </h2>
          <p className="text-navy/60 text-lg md:text-xl font-medium">
            See what we've built, hosted, and celebrated together.
          </p>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: -30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, delay: 0.2 }}
        className="relative z-10 w-full min-w-0"
      >
        {loading ? (
          <div role="status" className="flex h-[30rem] items-center justify-center md:h-[38rem]">
            <span className="sr-only">Loading projects</span>
            <div aria-hidden="true" className="h-[62%] w-[min(30rem,80%)] animate-pulse rounded-[1.25rem] bg-navy/[0.06]" />
          </div>
        ) : projects.length === 0 ? (
          <div className="flex w-full flex-col items-center justify-center px-6 py-16 text-center">
            <p className="font-bold text-navy">The next one is in the making</p>
            <p className="mt-1 max-w-sm text-sm text-navy/60">
              Check back soon for photos and recaps from our activities.
            </p>
          </div>
        ) : (
          <ProjectsShowcase projects={projects} />
        )}
      </motion.div>
    </section>
  );
}
