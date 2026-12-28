"use client";

import { useEffect } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import type { Project } from "@/lib/projects";
import type { Content } from "@/lib/content";
import { Icon } from "@/components/ui/Icon";

export function ProjectModal({
  project,
  onClose,
  labels,
}: {
  project: Project | null;
  onClose: () => void;
  labels: Content["projects"];
}) {
  const reduce = useReducedMotion();

  useEffect(() => {
    if (!project) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project ? (
        <motion.div
          className="fixed inset-0 z-[70] flex items-end justify-center sm:items-center sm:p-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <button
            type="button"
            aria-label={labels.close}
            onClick={onClose}
            className="absolute inset-0 bg-ink/45 backdrop-blur-sm"
          />

          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={project.title}
            initial={reduce ? false : { y: 48, opacity: 0, scale: 0.99 }}
            animate={{ y: 0, opacity: 1, scale: 1 }}
            exit={reduce ? { opacity: 0 } : { y: 32, opacity: 0 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="relative max-h-[92vh] w-full max-w-3xl overflow-y-auto rounded-t-3xl bg-[#f8fbfa] shadow-2xl sm:rounded-3xl"
          >
            <div className="relative h-56 w-full overflow-hidden sm:h-64">
              <Image
                src={project.image}
                alt={project.title}
                fill
                sizes="(max-width: 768px) 100vw, 768px"
                className="object-cover object-top"
                priority
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#f8fbfa] via-[#f8fbfa]/30 to-transparent" />
              <button
                type="button"
                onClick={onClose}
                aria-label={labels.close}
                className="absolute right-4 top-4 inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/90 text-ink shadow-md backdrop-blur transition-colors hover:bg-white"
              >
                <Icon name="close" size={18} />
              </button>
              <div className="absolute bottom-4 left-6 right-6">
                <span className="text-[0.68rem] font-bold uppercase tracking-[0.16em] text-brand">
                  {labels.modalNote}
                </span>
                <h2 className="font-display text-2xl font-extrabold text-ink sm:text-3xl">
                  {project.title}
                </h2>
              </div>
            </div>

            <div className="px-6 pb-8 pt-2 sm:px-8">
              <p className="text-sm font-medium text-brand">{project.subtitle}</p>
              <p className="mt-3 leading-relaxed text-muted">{project.description}</p>

              <div className="mt-5 grid grid-cols-3 gap-3">
                {project.metrics.map((m) => (
                  <div
                    key={m.label}
                    className="rounded-2xl border border-line/70 bg-white/70 px-3 py-3 text-center"
                  >
                    <div className="text-[0.65rem] font-semibold uppercase tracking-wide text-muted">
                      {m.label}
                    </div>
                    <div className="mt-1 text-sm font-bold text-ink">{m.value}</div>
                  </div>
                ))}
              </div>

              <div className="mt-6">
                <h3 className="text-xs font-bold uppercase tracking-[0.14em] text-brand">
                  {labels.stack}
                </h3>
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {project.stack.map((s) => (
                    <span
                      key={s}
                      className="rounded-full border border-line/80 bg-white/60 px-2.5 py-1 text-xs font-semibold text-muted"
                    >
                      {s}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-6 grid gap-6 sm:grid-cols-2">
                <div>
                  <h3 className="text-xs font-bold uppercase tracking-[0.14em] text-brand">
                    {labels.architecture}
                  </h3>
                  <ul className="mt-3 space-y-2.5">
                    {project.architecture.map((a) => (
                      <li key={a} className="flex gap-2.5 text-sm leading-relaxed text-muted">
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-brand" />
                        {a}
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h3 className="text-xs font-bold uppercase tracking-[0.14em] text-brand">
                    {labels.highlights}
                  </h3>
                  <ul className="mt-3 space-y-2.5">
                    {project.highlights.map((h) => (
                      <li key={h} className="flex gap-2.5 text-sm leading-relaxed text-muted">
                        <span className="mt-0.5 inline-flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-accent/20 text-accent">
                          <Icon name="check" size={11} />
                        </span>
                        {h}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="mt-6 rounded-2xl border border-brand/15 bg-brand/5 p-4">
                <h3 className="text-xs font-bold uppercase tracking-[0.14em] text-brand">
                  {labels.challenge}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  {project.challenges}
                </p>
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-3">
                {project.demoUrl ? (
                  <a
                    href={project.demoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full bg-brand px-5 py-2.5 text-sm font-bold text-white transition-colors hover:bg-brand-deep"
                  >
                    {labels.visitDemo}
                    <Icon name="arrow-up-right" size={16} />
                  </a>
                ) : null}
                {project.githubUrl ? (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full border border-line bg-white/70 px-5 py-2.5 text-sm font-bold text-ink transition-colors hover:bg-white"
                  >
                    {labels.visitCode}
                    <Icon name="arrow-up-right" size={16} />
                  </a>
                ) : null}
                <span className="ml-auto text-xs font-medium text-muted">
                  {labels.role}: <span className="font-bold text-ink">{project.role}</span>
                </span>
              </div>
            </div>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
