"use client";

import Image from "next/image";
import type { Project } from "@/lib/projects";
import { Icon } from "@/components/ui/Icon";

const categoryLabel: Record<Project["category"], string> = {
  backend: "Backend + AI",
  fullstack: "Fullstack",
  frontend: "Frontend",
};

export function ProjectCard({
  project,
  onOpen,
  viewCase,
}: {
  project: Project;
  onOpen: () => void;
  viewCase: string;
}) {
  return (
    <article className="glass group flex h-full flex-col overflow-hidden rounded-3xl transition-transform duration-500 hover:-translate-y-1.5">
      <button
        type="button"
        onClick={onOpen}
        className="relative block h-52 w-full overflow-hidden"
        aria-label={`${viewCase}: ${project.title}`}
      >
        <Image
          src={project.image}
          alt={project.title}
          fill
          sizes="(max-width: 768px) 100vw, 380px"
          className="object-cover object-top transition-transform duration-700 group-hover:scale-105"
        />
        <span className="absolute left-3 top-3 rounded-full bg-white/85 px-3 py-1 text-[0.68rem] font-bold uppercase tracking-wide text-brand backdrop-blur">
          {categoryLabel[project.category]}
        </span>
      </button>

      <div className="flex flex-1 flex-col p-6">
        <h3 className="font-display text-xl font-bold text-ink">{project.title}</h3>
        <p className="mt-1 text-sm font-medium text-brand">{project.subtitle}</p>
        <p className="mt-3 text-sm leading-relaxed text-muted">{project.summary}</p>

        <div className="mt-4 flex flex-wrap gap-1.5">
          {project.stack.slice(0, 4).map((s) => (
            <span
              key={s}
              className="rounded-full border border-line/80 bg-white/50 px-2.5 py-1 text-[0.7rem] font-semibold text-muted"
            >
              {s}
            </span>
          ))}
        </div>

        <button
          type="button"
          onClick={onOpen}
          className="mt-5 inline-flex items-center gap-1.5 self-start text-sm font-bold text-brand transition-colors hover:text-brand-deep"
        >
          {viewCase}
          <Icon name="arrow-right" size={16} />
        </button>
      </div>
    </article>
  );
}
