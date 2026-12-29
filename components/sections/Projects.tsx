"use client";

import { useState } from "react";
import { useLang } from "@/lib/i18n";
import { projects, type Project } from "@/lib/projects";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { ProjectCard } from "@/components/projects/ProjectCard";
import { ProjectModal } from "@/components/projects/ProjectModal";

export function Projects() {
  const { lang, t } = useLang();
  const [selected, setSelected] = useState<Project | null>(null);
  const list = projects[lang];

  return (
    <section id="proyek" className="mx-auto max-w-[1600px] px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
      <SectionHeading
        eyebrow={t.projects.eyebrow}
        title={t.projects.title}
        subtitle={t.projects.subtitle}
      />
      <Reveal delay={0.06}>
        <p className="mx-auto mt-4 max-w-2xl text-center text-[13px] leading-relaxed text-muted">
          {t.projects.note}
        </p>
      </Reveal>

      <div className="mt-10 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
        {list.map((project, i) => (
          <Reveal key={project.id} delay={(i % 3) * 0.08} className="h-full">
            <ProjectCard
              project={project}
              onOpen={() => setSelected(project)}
              viewCase={t.projects.viewCase}
            />
          </Reveal>
        ))}
      </div>

      <ProjectModal
        project={selected}
        onClose={() => setSelected(null)}
        labels={t.projects}
      />
    </section>
  );
}
