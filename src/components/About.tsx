"use client";

import { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { ABOUT_PILLARS, SITE_CONFIG } from "@/config/company";
import { cn } from "@/lib/utils";

export function About() {
  const [activeKey, setActiveKey] = useState<(typeof ABOUT_PILLARS)[number]["key"]>("vision");
  const activePillar =
    ABOUT_PILLARS.find((p) => p.key === activeKey) ?? ABOUT_PILLARS[0];

  return (
    <section
      id="about"
      className="relative overflow-hidden border-t border-white/[0.06] bg-obsidian-950 py-24 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Editorial architectural imagery */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
            className="relative lg:col-span-6"
          >
            <div className="relative overflow-hidden rounded-[28px] border border-white/10 bg-obsidian-900 shadow-[0_30px_80px_-24px_rgba(0,0,0,0.95)]">
              <div className="relative aspect-[16/10] w-full">
                <Image
                  src={`${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}/images/about-studio.jpg`}
                  alt="Minimalist dark basalt and smoked glass architectural studio interior with subtle electric blue linear lighting"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover transition-transform duration-700 hover:scale-[1.03]"
                />
                <div
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-obsidian-950/75 via-transparent to-transparent"
                  aria-hidden="true"
                />
              </div>

              <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between gap-4 rounded-2xl border border-white/10 bg-[#0c0c10]/82 px-4 py-3 backdrop-blur-xl sm:bottom-5 sm:left-5 sm:right-5">
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-electric">
                    Studio Philosophy
                  </p>
                  <p className="mt-0.5 text-xs font-medium text-white sm:text-sm">
                    Precision engineering shaped like industrial architecture.
                  </p>
                </div>
                <span className="hidden shrink-0 rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-1 font-mono text-[10px] text-zinc-400 sm:inline-block">
                  EST. 2026 (Sample)
                </span>
              </div>
            </div>
          </motion.div>

          {/* Editorial copy & interactive pillars */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6"
          >
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-electric">
              03 / About Us
            </p>
            <h2 className="mt-3 font-display text-3xl font-semibold tracking-[-0.03em] text-white sm:text-4xl lg:text-5xl">
              Restrained aesthetics.{" "}
              <span className="text-gradient-platinum">Uncompromising systems.</span>
            </h2>
            <p className="mt-5 text-sm leading-relaxed text-zinc-400 sm:text-base">
              {SITE_CONFIG.brandName} is an editable sample technology studio profile
              representing how a multidisciplinary engineering team bridges high-reliability
              infrastructure with world-class digital craft.
            </p>

            {/* Interactive tab switcher */}
            <div
              className="mt-8 flex flex-wrap gap-2 border-b border-white/[0.08] pb-4"
              role="tablist"
              aria-label="Company foundation pillars"
            >
              {ABOUT_PILLARS.map((pillar) => {
                const isActive = activeKey === pillar.key;
                return (
                  <button
                    key={pillar.key}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveKey(pillar.key)}
                    className={cn(
                      "relative rounded-full px-4 py-2 text-xs font-medium transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-electric",
                      isActive ? "text-obsidian-950" : "text-zinc-400 hover:text-white"
                    )}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="about-pillar-pill"
                        transition={{ type: "spring", stiffness: 380, damping: 32 }}
                        className="absolute inset-0 z-0 rounded-full bg-white"
                      />
                    )}
                    <span className="relative z-10">{pillar.label}</span>
                  </button>
                );
              })}
            </div>

            <motion.div
              key={activePillar.key}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
              className="mt-6 min-h-[132px]"
            >
              <h3 className="font-display text-xl font-semibold leading-snug text-white sm:text-2xl">
                {activePillar.headline}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-zinc-400">
                {activePillar.body}
              </p>
            </motion.div>

            {/* Compact 4-pillar summary strip */}
            <div className="mt-8 grid grid-cols-2 gap-3 border-t border-white/[0.08] pt-6 sm:grid-cols-4">
              {ABOUT_PILLARS.map((pillar) => (
                <button
                  key={pillar.key}
                  type="button"
                  onClick={() => setActiveKey(pillar.key)}
                  className={cn(
                    "rounded-xl border px-3 py-2.5 text-left transition-colors",
                    activeKey === pillar.key
                      ? "border-electric/45 bg-electric/10"
                      : "border-white/[0.06] bg-white/[0.02] hover:border-white/15"
                  )}
                >
                  <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-zinc-400">
                    {pillar.label}
                  </p>
                  <span
                    className={cn(
                      "mt-2 block h-0.5 w-8 rounded-full transition-colors",
                      activeKey === pillar.key ? "bg-electric" : "bg-white/15"
                    )}
                  />
                </button>
              ))}
            </div>

            <p className="mt-5 font-mono text-[11px] text-zinc-500">
              {SITE_CONFIG.sampleNotice}
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
