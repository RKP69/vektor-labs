"use client";

import { useEffect } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, CheckCircle2, Clock, Layers, X } from "lucide-react";
import type { ProjectCaseStudy } from "@/config/company";

interface ProjectModalProps {
  project: ProjectCaseStudy | null;
  onClose: () => void;
  onStartSimilar: (project: ProjectCaseStudy) => void;
}

export function ProjectModal({
  project,
  onClose,
  onStartSimilar,
}: ProjectModalProps) {
  useEffect(() => {
    if (!project) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22 }}
          className="fixed inset-0 z-[70] flex items-center justify-center bg-black/80 p-4 backdrop-blur-md sm:p-6"
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-labelledby="case-study-title"
        >
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 18, scale: 0.96 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-[28px] border border-white/15 bg-[#0e0e13] shadow-[0_40px_120px_-20px_rgba(0,0,0,0.95)]"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close case study details"
              className="absolute right-4 top-4 z-10 flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-obsidian-950/80 text-white backdrop-blur-md transition-colors hover:border-electric/50 hover:text-electric focus:outline-none focus-visible:ring-2 focus-visible:ring-electric"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="relative aspect-[16/9] w-full overflow-hidden border-b border-white/[0.08]">
              <Image
                src={project.image}
                alt={project.imageAlt}
                fill
                sizes="(max-width: 768px) 100vw, 768px"
                className="object-cover"
              />
              <div
                className="absolute inset-0 bg-gradient-to-t from-[#0e0e13] via-[#0e0e13]/25 to-transparent"
                aria-hidden="true"
              />
              <div className="absolute bottom-5 left-6 right-6 flex flex-wrap items-end justify-between gap-4">
                <div>
                  <span className="inline-block rounded-full border border-electric/40 bg-obsidian-950/75 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.16em] text-electric backdrop-blur-md">
                    {project.category} · {project.year}
                  </span>
                  <h3
                    id="case-study-title"
                    className="mt-2 font-display text-2xl font-semibold text-white sm:text-3xl"
                  >
                    {project.title}
                  </h3>
                </div>
                <div className="rounded-2xl border border-white/15 bg-obsidian-950/80 px-4 py-2.5 text-right backdrop-blur-md">
                  <p className="font-display text-2xl font-semibold text-electric">
                    {project.headlineMetric}
                  </p>
                  <p className="text-[10px] text-zinc-400">{project.headlineLabel}</p>
                </div>
              </div>
            </div>

            <div className="space-y-7 p-6 sm:p-8">
              <div className="flex flex-wrap items-center gap-4 border-b border-white/[0.08] pb-5 text-xs text-zinc-400">
                <span className="inline-flex items-center gap-1.5">
                  <Layers className="h-3.5 w-3.5 text-electric" aria-hidden="true" />
                  {project.sector}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Clock className="h-3.5 w-3.5 text-electric" aria-hidden="true" />
                  {project.timeline}
                </span>
              </div>

              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                <div>
                  <h4 className="font-mono text-[10px] uppercase tracking-[0.16em] text-zinc-500">
                    Challenge
                  </h4>
                  <p className="mt-2 text-sm leading-relaxed text-zinc-300">
                    {project.challenge}
                  </p>
                </div>
                <div>
                  <h4 className="font-mono text-[10px] uppercase tracking-[0.16em] text-electric">
                    Solution Architecture
                  </h4>
                  <p className="mt-2 text-sm leading-relaxed text-zinc-300">
                    {project.architecture}
                  </p>
                </div>
              </div>

              <div>
                <h4 className="font-mono text-[10px] uppercase tracking-[0.16em] text-zinc-500">
                  Illustrative Outcomes
                </h4>
                <ul className="mt-3 space-y-2.5">
                  {project.outcomes.map((outcome) => (
                    <li
                      key={outcome}
                      className="flex items-start gap-2.5 rounded-xl border border-white/[0.06] bg-white/[0.02] p-3 text-sm text-zinc-300"
                    >
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0 text-electric"
                        aria-hidden="true"
                      />
                      <span>{outcome}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h4 className="font-mono text-[10px] uppercase tracking-[0.16em] text-zinc-500">
                  Core Stack
                </h4>
                <div className="mt-2.5 flex flex-wrap gap-2">
                  {project.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full border border-white/10 bg-obsidian-800 px-3 py-1 font-mono text-[11px] text-zinc-200"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex flex-col justify-between gap-4 border-t border-white/[0.08] pt-6 sm:flex-row sm:items-center">
                <p className="text-xs text-zinc-500">{project.engagementNote}</p>
                <button
                  type="button"
                  onClick={() => onStartSimilar(project)}
                  className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-white px-5 py-2.5 text-xs font-semibold text-obsidian-950 transition-all hover:bg-electric hover:text-white hover:shadow-glow-sm"
                >
                  <span>Start a Similar Project</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
