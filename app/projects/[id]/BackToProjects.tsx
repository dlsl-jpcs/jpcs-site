"use client";
import Link from "next/link";

export default function BackToProjects() {
  return (
    <Link
      href="/#projects"
      // Tells the home page to mount the sections above Projects before scrolling there.
      onClick={() => sessionStorage.setItem("scrollTo", "#projects")}
      className="inline-flex items-center gap-2 text-sm font-semibold text-white/60 transition-colors hover:text-neon"
    >
      <span aria-hidden="true">←</span> Back to Projects
    </Link>
  );
}
