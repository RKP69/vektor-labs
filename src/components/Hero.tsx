"use client";

import dynamic from "next/dynamic";
import { motion } from "framer-motion";
import { ArrowDown, ArrowUpRight, Sparkles } from "lucide-react";
import { HERO_METRICS } from "@/config/company";
import { AmbientParticles } from "./AmbientParticles";

const HeroScene = dynamic(
  () => import("./HeroScene").then((mod) => mod.HeroScene),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-[380px] w-full items-center justify-center sm:h-[460px] lg:h-[540px]">
        <div className="h-56 w-56 animate-pulse rounded-full border border-white/10 bg-white/[0.03]" />
      </div>
    ),
  }
);

interface HeroProps {
  onConsultationClick: () => void;
}

export function Hero({ onConsultationClick }: HeroProps) {
  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center overflow-hidden bg-obsidian-950 pb-16 pt-28 sm:pt-32 lg:pb-20"
    >
      {/* Subtle architectural grid & cinematic radial lights */}
      <div
        className="pointer-events-none absolute inset-0 bg-grid-subtle bg-[size:64px_64px] opacity-60 [mask-image:radial-gradient(ellipse_75%_65%_at_50%_35%,#000_35%,transparent_100%)]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -top-40 left-1/4 h-[520px] w-[520px] rounded-full bg-electric/15 blur-[130px]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute bottom-0 right-0 h-[420px] w-[420px] rounded-full bg-blue-700/10 blur-[120px]"
        aria-hidden="true"
      />

      <AmbientParticles />

      <div className="relative z-10 mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-10 px-5 sm:px-8 lg:grid-cols-12 lg:gap-6">
        {/* Left editorial column */}
        <div className="lg:col-span-6">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-3.5 py-1.5 backdrop-blur-md"
          >
            <Sparkles className="h-3.5 w-3.5 text-electric" aria-hidden="true" />
            <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-zinc-300">
              Next-Gen Systems · Editable Sample Profile
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="font-display text-4xl font-semibold leading-[1.03] tracking-[-0.035em] text-white sm:text-5xl md:text-6xl lg:text-[64px]"
          >
            <span className="text-gradient-platinum">Engineering the</span>
            <br />
            <span className="text-gradient-blue">architecture</span>{" "}
            <span className="text-gradient-platinum">of tomorrow.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
            className="mt-6 max-w-xl text-base leading-relaxed text-zinc-400 sm:text-lg"
          >
            We design and build resilient AI platforms, cloud infrastructure, executive
            data systems, and interactive 3D web experiences engineered for speed,
            security, and enduring clarity.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.24, ease: [0.22, 1, 0.36, 1] }}
            className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center"
          >
            <button
              type="button"
              onClick={onConsultationClick}
              className="group inline-flex items-center justify-center gap-2 rounded-full bg-white px-6 py-3.5 text-sm font-semibold text-obsidian-950 transition-all hover:bg-electric hover:text-white hover:shadow-glow focus:outline-none focus-visible:ring-2 focus-visible:ring-electric focus-visible:ring-offset-2 focus-visible:ring-offset-obsidian-950"
            >
              <span>Get a Free Consultation</span>
              <ArrowUpRight
                className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            </button>
            <a
              href="#projects"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-white/15 bg-white/[0.03] px-6 py-3.5 text-sm font-medium text-white backdrop-blur-md transition-all hover:border-electric/50 hover:bg-electric/10 focus:outline-none focus-visible:ring-2 focus-visible:ring-electric"
            >
              <span>Explore Case Studies</span>
            </a>
          </motion.div>

          {/* Compact architectural metric bar */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.34, ease: [0.22, 1, 0.36, 1] }}
            className="mt-12 grid grid-cols-3 gap-4 border-t border-white/[0.08] pt-6 sm:gap-6"
          >
            {HERO_METRICS.map((metric) => (
              <div key={metric.label}>
                <p className="font-display text-2xl font-semibold tracking-tight text-white sm:text-3xl">
                  {metric.value}
                </p>
                <p className="mt-1 text-xs leading-snug text-zinc-400">{metric.label}</p>
                <p className="mt-0.5 font-mono text-[10px] uppercase tracking-[0.14em] text-zinc-600">
                  {metric.note}
                </p>
              </div>
            ))}
          </motion.div>
        </div>

        {/* Right interactive 3D visual */}
        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-6"
        >
          <HeroScene />
        </motion.div>
      </div>

      {/* Subtle scroll cue */}
      <a
        href="#services"
        className="absolute bottom-5 left-1/2 hidden -translate-x-1/2 items-center gap-2 font-mono text-[10px] uppercase tracking-[0.22em] text-zinc-500 transition-colors hover:text-zinc-200 md:inline-flex"
        aria-label="Scroll to Business Services"
      >
        <span>Scroll</span>
        <ArrowDown className="h-3.5 w-3.5 animate-bounce" aria-hidden="true" />
      </a>
    </section>
  );
}
