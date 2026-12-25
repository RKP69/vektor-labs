"use client";

import type { MouseEvent } from "react";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  Box,
  CheckCircle2,
  Cloud,
  Cpu,
  Database,
  ShieldCheck,
} from "lucide-react";
import {
  COMPETITIVE_ADVANTAGES,
  SERVICES,
  type ServiceItem,
} from "@/config/company";
import { cn } from "@/lib/utils";

const ICON_MAP: Record<ServiceItem["icon"], typeof Cpu> = {
  cpu: Cpu,
  cloud: Cloud,
  box: Box,
  database: Database,
  shield: ShieldCheck,
};

interface ServicesProps {
  onSelectService: (serviceFormValue: string) => void;
}

export function Services({ onSelectService }: ServicesProps) {
  const handleSpotlightMove = (e: MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    e.currentTarget.style.setProperty("--spot-x", `${x}px`);
    e.currentTarget.style.setProperty("--spot-y", `${y}px`);
  };

  return (
    <section
      id="services"
      className="relative overflow-hidden border-t border-white/[0.06] bg-obsidian-950 py-24 sm:py-28 lg:py-32"
    >
      <div
        className="pointer-events-none absolute right-0 top-16 h-[420px] w-[420px] rounded-full bg-electric/10 blur-[140px]"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-electric">
              01 / Business Services
            </p>
            <h2 className="mt-3 font-display text-3xl font-semibold tracking-[-0.03em] text-white sm:text-4xl lg:text-5xl">
              Systems designed to solve{" "}
              <span className="text-gradient-platinum">real operational friction.</span>
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-zinc-400 sm:text-base">
            Every engagement pairs architectural rigor with crisp product execution —
            turning fragile bottlenecks into measurable competitive advantage.
          </p>
        </div>

        {/* Premium interactive bento grid */}
        <div className="mt-14 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((service, idx) => {
            const Icon = ICON_MAP[service.icon];
            const isFeatured = idx === 0;
            return (
              <motion.article
                key={service.id}
                onMouseMove={handleSpotlightMove}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.55,
                  delay: idx * 0.06,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className={cn(
                  "spotlight-card group flex flex-col justify-between rounded-3xl p-7 transition-transform duration-300 hover:-translate-y-1 sm:p-8",
                  isFeatured && "md:col-span-2 lg:col-span-2"
                )}
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="flex h-12 w-12 items-center justify-center rounded-2xl border border-white/10 bg-white/[0.04] text-electric transition-all duration-300 group-hover:scale-105 group-hover:border-electric/45 group-hover:bg-electric/15 group-hover:shadow-glow-sm">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <span className="font-mono text-xs tracking-[0.16em] text-zinc-500">
                      {service.index}
                    </span>
                  </div>

                  <h3 className="mt-6 font-display text-xl font-semibold tracking-tight text-white sm:text-2xl">
                    {service.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-zinc-400">
                    {service.summary}
                  </p>

                  <div
                    className={cn(
                      "mt-6 grid gap-4 border-t border-white/[0.07] pt-5",
                      isFeatured ? "sm:grid-cols-2" : "grid-cols-1"
                    )}
                  >
                    <div>
                      <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-zinc-500">
                        Problem Solved
                      </p>
                      <p className="mt-1.5 text-xs leading-relaxed text-zinc-300">
                        {service.problemSolved}
                      </p>
                    </div>
                    <div>
                      <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-electric">
                        Our Advantage
                      </p>
                      <p className="mt-1.5 text-xs leading-relaxed text-zinc-300">
                        {service.advantage}
                      </p>
                    </div>
                  </div>

                  <ul className="mt-5 flex flex-wrap gap-2">
                    {service.deliverables.map((item) => (
                      <li
                        key={item}
                        className="inline-flex items-center gap-1.5 rounded-full border border-white/[0.08] bg-obsidian-850 px-3 py-1 text-[11px] text-zinc-300"
                      >
                        <CheckCircle2
                          className="h-3 w-3 text-electric/80"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-7 flex items-center justify-between border-t border-white/[0.06] pt-5">
                  <button
                    type="button"
                    onClick={() => onSelectService(service.formValue)}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-white transition-colors hover:text-electric focus:outline-none focus-visible:ring-2 focus-visible:ring-electric"
                  >
                    <span>Discuss This Service</span>
                    <ArrowUpRight
                      className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      aria-hidden="true"
                    />
                  </button>
                  <span className="h-1.5 w-1.5 rounded-full bg-white/15 transition-colors group-hover:bg-electric" />
                </div>
              </motion.article>
            );
          })}
        </div>

        {/* Competitive advantage pillars */}
        <div className="mt-16 rounded-3xl border border-white/[0.08] bg-obsidian-900/70 p-6 sm:p-8 lg:p-10">
          <div className="mb-8 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-zinc-500">
                Why Choose {`Vektor Labs`}
              </p>
              <h3 className="mt-1 font-display text-2xl font-semibold tracking-tight text-white">
                Built for durability, not short-term demos.
              </h3>
            </div>
            <span className="font-mono text-[11px] text-zinc-500">
              Engineering standards applied to every engagement
            </span>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {COMPETITIVE_ADVANTAGES.map((adv) => (
              <div
                key={adv.title}
                className="border-t border-white/10 pt-4 sm:border-l sm:border-t-0 sm:pl-5 sm:pt-0 first:border-l-0 first:pl-0"
              >
                <span className="inline-block rounded-full border border-electric/25 bg-electric/10 px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-[0.14em] text-electric">
                  {adv.metric}
                </span>
                <h4 className="mt-3 text-sm font-semibold text-white">{adv.title}</h4>
                <p className="mt-1.5 text-xs leading-relaxed text-zinc-400">
                  {adv.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
