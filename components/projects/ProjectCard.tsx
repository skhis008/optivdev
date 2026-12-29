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
    <article className="tm-card tm-card-hover group flex h-full flex-col overflow-hidden">
      <button
        type="button"
        onClick={onOpen}
        className="relative block h-52 w-full overflow-hidden border-b border-line-2"
        aria-label={`${viewCase}: ${project.title}`}
      >
        <Image
          src={project.image}
          alt={project.title}
          fill
          sizes="(max-width: 767px) 100vw, (max-width: 1023px) 50vw, 360px"
          className="object-cover object-top transition-transform duration-700 group-hover:scale-[1.04]"
        />
        <span className="tm-pill absolute left-3 top-3 bg-white/90 text-brand shadow-[var(--shadow-sm)] backdrop-blur">
          {categoryLabel[project.category]}
        </span>
      </button>

      <div className="flex flex-1 flex-col p-6 sm:p-7">
        <h3 className="font-display text-[22px] font-semibold leading-[1.15] tracking-[-0.03em] text-ink">
          {project.title}
        </h3>
        <p className="mt-1.5 text-sm font-semibold text-brand">{project.subtitle}</p>
        <p className="mt-3 text-[15px] leading-[1.45] text-muted">{project.summary}</p>

        <div className="mt-5 flex flex-wrap gap-1.5">
          {project.stack.slice(0, 4).map((s) => (
            <span key={s} className="tm-pill">
              {s}
            </span>
          ))}
        </div>

        <button
          type="button"
          onClick={onOpen}
          className="mt-auto inline-flex items-center gap-1.5 self-start pt-6 text-sm font-semibold text-brand transition-colors hover:text-brand-deep"
        >
          {viewCase}
          <Icon name="arrow-right" size={16} />
        </button>
      </div>
    </article>
  );
}
