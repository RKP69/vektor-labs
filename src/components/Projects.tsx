"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { motion, useInView } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import {
  ACHIEVEMENT_STATS,
  CLIENT_SUCCESS_PROFILES,
  PROJECTS,
  type ProjectCaseStudy,
} from "@/config/company";
import { cn } from "@/lib/utils";
import { ProjectModal } from "./ProjectModal";

const CATEGORIES = [
  "All",
  "AI & Data",
  "Cloud Platforms",
  "Spatial 3D",
  "Enterprise Systems",
] as const;

function AnimatedCounter({
  value,
  suffix,
}: {
  value: number;
  suffix: string;
}) {
  const ref = useRef<HTMLSpanElement | null>(null);
  const inView = useInView(ref, { once: true, amount: 0.1 });
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion) {
      setDisplay(value);
      return;
    }

    const duration = 1100;
    const start = performance.now();
    let frame = 0;

    const tick = (now: number) => {
      const progress = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay(Math.round(eased * value));
      if (progress < 1) frame = requestAnimationFrame(tick);
    };

    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [inView, value]);

  return (
    <span ref={ref}>
      {display}
      {suffix}
    </span>
  );
}

interface ProjectsProps {
  onStartSimilar: (serviceLabel: string) => void;
}

export function Projects({ onStartSimilar }: ProjectsProps) {
  const [activeCategory, setActiveCategory] =
    useState<(typeof CATEGORIES)[number]>("All");
  const [selectedProject, setSelectedProject] =
    useState<ProjectCaseStudy | null>(null);

  const visibleProjects =
    activeCategory === "All"
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === activeCategory);

  const mapCategoryToService = (category: ProjectCaseStudy["category"]) => {
    switch (category) {
      case "AI & Data":
        return "AI Systems & Automation";
      case "Cloud Platforms":
        return "Cloud & Platform Engineering";
      case "Spatial 3D":
        return "Spatial 3D & Interactive Web";
      default:
        return "Enterprise Data Architecture";
    }
  };

  return (
    <section
      id="projects"
      className="relative overflow-hidden border-t border-white/[0.06] bg-[#08080b] py-24 sm:py-28 lg:py-32"
    >
      <div
        className="pointer-events-none absolute -left-24 bottom-24 h-[420px] w-[420px] rounded-full bg-electric/10 blur-[140px]"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        {/* Engaging animated stats banner */}
        <div className="grid grid-cols-2 gap-4 rounded-3xl border border-white/[0.08] bg-obsidian-900/70 p-6 sm:p-8 lg:grid-cols-4">
          {ACHIEVEMENT_STATS.map((stat) => (
            <div key={stat.label} className="flex flex-col">
              <span className="font-display text-3xl font-semibold tracking-tight text-white sm:text-4xl">
                <AnimatedCounter value={stat.value} suffix={stat.suffix} />
              </span>
              <span className="mt-1.5 text-xs font-medium text-zinc-300">
                {stat.label}
              </span>
              <span className="mt-0.5 font-mono text-[10px] uppercase tracking-[0.14em] text-zinc-600">
                {stat.note} benchmark
              </span>
            </div>
          ))}
        </div>

        {/* Section header & interactive filter tabs */}
        <div className="mt-20 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-electric">
              04 / Projects & Achievements
            </p>
            <h2 className="mt-3 font-display text-3xl font-semibold tracking-[-0.03em] text-white sm:text-4xl lg:text-5xl">
              Selected blueprints &{" "}
              <span className="text-gradient-platinum">case studies.</span>
            </h2>
            <p className="mt-3 text-sm text-zinc-400">
              Clearly identified sample case studies illustrating architecture depth,
              interface craft, and measurable outcomes.
            </p>
          </div>

          <div
            className="flex flex-wrap gap-1.5 rounded-2xl border border-white/[0.08] bg-[#101014] p-1.5"
            role="tablist"
            aria-label="Filter projects by category"
          >
            {CATEGORIES.map((category) => {
              const active = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveCategory(category)}
                  className={cn(
                    "relative rounded-xl px-3.5 py-2 text-xs font-medium transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-electric",
                    active ? "text-obsidian-950" : "text-zinc-400 hover:text-white"
                  )}
                >
                  {active && (
                    <motion.span
                      layoutId="projects-filter-pill"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                      className="absolute inset-0 z-0 rounded-xl bg-white"
                    />
                  )}
                  <span className="relative z-10">{category}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Project cards grid */}
        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
          {visibleProjects.map((project, idx) => (
            <motion.article
              key={project.id}
              layout
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: idx * 0.05 }}
              onClick={() => setSelectedProject(project)}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  setSelectedProject(project);
                }
              }}
              tabIndex={0}
              role="button"
              aria-label={`Open case study: ${project.title}`}
              className="group cursor-pointer overflow-hidden rounded-[26px] border border-white/[0.08] bg-[#101014] transition-all duration-300 hover:-translate-y-1 hover:border-electric/40 focus:outline-none focus-visible:ring-2 focus-visible:ring-electric"
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-white/[0.06]">
                <Image
                  src={project.image}
                  alt={project.imageAlt}
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#101014]/90 via-transparent to-transparent"
                  aria-hidden="true"
                />
                <div className="absolute left-4 top-4 flex items-center gap-2">
                  <span className="rounded-full border border-white/15 bg-obsidian-950/75 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.14em] text-zinc-200 backdrop-blur-md">
                    {project.category}
                  </span>
                </div>
                <div className="absolute bottom-4 right-4 rounded-xl border border-white/15 bg-obsidian-950/80 px-3 py-1.5 text-right backdrop-blur-md">
                  <p className="font-display text-lg font-semibold leading-none text-electric">
                    {project.headlineMetric}
                  </p>
                  <p className="mt-0.5 text-[9px] text-zinc-400">
                    {project.headlineLabel.replace(" (Sample)", "")}
                  </p>
                </div>
              </div>

              <div className="p-6 sm:p-7">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-zinc-500">
                      {project.sector}
                    </p>
                    <h3 className="mt-1.5 font-display text-xl font-semibold text-white transition-colors group-hover:text-electric sm:text-2xl">
                      {project.title}
                    </h3>
                  </div>
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/10 bg-white/[0.03] text-zinc-300 transition-all group-hover:border-electric/50 group-hover:bg-electric group-hover:text-white">
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </span>
                </div>

                <p className="mt-3 text-sm leading-relaxed text-zinc-400">
                  {project.summary}
                </p>

                <div className="mt-5 flex flex-wrap gap-1.5 border-t border-white/[0.06] pt-4">
                  {project.stack.slice(0, 4).map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md bg-white/[0.04] px-2.5 py-1 font-mono text-[10px] text-zinc-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </motion.article>
          ))}
        </div>

        {/* Client Impact Profiles (honestly labeled as editable sample profiles — no fake testimonials) */}
        <div className="mt-20">
          <div className="mb-6 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-zinc-500">
                Illustrative Success Snapshots
              </p>
              <h3 className="mt-1 font-display text-2xl font-semibold text-white">
                How technical teams measure impact
              </h3>
            </div>
            <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-zinc-500">
              Replace with verified client quotes in src/config/company.ts
            </span>
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            {CLIENT_SUCCESS_PROFILES.map((profile) => (
              <div
                key={profile.headline}
                className="rounded-2xl border border-white/[0.07] bg-obsidian-900/70 p-6 transition-colors hover:border-white/15"
              >
                <p className="font-mono text-[10px] uppercase tracking-[0.15em] text-electric">
                  {profile.tag}
                </p>
                <h4 className="mt-3 font-display text-base font-semibold leading-snug text-white">
                  {profile.headline}
                </h4>
                <p className="mt-2.5 text-xs leading-relaxed text-zinc-400">
                  {profile.outcome}
                </p>
                <div className="mt-5 border-t border-white/[0.06] pt-3">
                  <span className="font-mono text-xs font-semibold text-zinc-200">
                    {profile.metric}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
        onStartSimilar={(proj) => {
          setSelectedProject(null);
          onStartSimilar(mapCategoryToService(proj.category));
        }}
      />
    </section>
  );
}
