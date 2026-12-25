"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, X } from "lucide-react";
import { NAV_LINKS, SERVICES, SITE_CONFIG } from "@/config/company";
import { BrandMark } from "./BrandMark";

interface FooterProps {
  onConsultationClick: () => void;
}

type LegalTopic = "privacy" | "terms" | null;

export function Footer({ onConsultationClick }: FooterProps) {
  const [legalTopic, setLegalTopic] = useState<LegalTopic>(null);

  return (
    <footer className="relative border-t border-white/[0.07] bg-[#060608] text-zinc-400">
      <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <a href="#home" className="inline-flex items-center gap-2.5 text-white">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-obsidian-850">
                <BrandMark className="h-5 w-5 text-white" />
              </span>
              <span className="font-display text-base font-semibold tracking-tight">
                {SITE_CONFIG.brandName}
              </span>
            </a>
            <p className="mt-4 max-w-sm text-xs leading-relaxed text-zinc-400">
              {SITE_CONFIG.tagline}. Futuristic dark-studio design paired with clean,
              production-grade React, Next.js, TypeScript, and Three.js architecture.
            </p>
            <button
              type="button"
              onClick={onConsultationClick}
              className="mt-6 inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.04] px-4 py-2 text-xs font-semibold text-white transition-all hover:border-electric/50 hover:bg-electric hover:text-white"
            >
              <span>Get a Free Consultation</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>

          <div className="lg:col-span-2">
            <h3 className="font-mono text-[10px] uppercase tracking-[0.18em] text-zinc-500">
              Navigation
            </h3>
            <ul className="mt-4 space-y-2.5 text-xs">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="transition-colors hover:text-white"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h3 className="font-mono text-[10px] uppercase tracking-[0.18em] text-zinc-500">
              Capabilities
            </h3>
            <ul className="mt-4 space-y-2.5 text-xs">
              {SERVICES.map((service) => (
                <li key={service.id}>
                  <a
                    href="#services"
                    className="transition-colors hover:text-white"
                  >
                    {service.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h3 className="font-mono text-[10px] uppercase tracking-[0.18em] text-zinc-500">
              Contact (Sample)
            </h3>
            <ul className="mt-4 space-y-2.5 text-xs">
              <li>
                <a
                  href={`mailto:${SITE_CONFIG.email}`}
                  className="transition-colors hover:text-white"
                >
                  {SITE_CONFIG.email}
                </a>
              </li>
              <li>
                <a
                  href={`tel:${SITE_CONFIG.phone.replace(/[^+\d]/g, "")}`}
                  className="transition-colors hover:text-white"
                >
                  {SITE_CONFIG.phone}
                </a>
              </li>
              <li className="text-zinc-500">
                {SITE_CONFIG.locations.map((l) => l.city).join(" · ")}
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-white/[0.06] pt-6 text-[11px] text-zinc-500 sm:flex-row sm:items-center">
          <p>
            © {new Date().getFullYear()} {SITE_CONFIG.legalName}. All sample data is
            editable in <code className="text-zinc-400">src/config/company.ts</code>.
          </p>
          <div className="flex items-center gap-5">
            <button
              type="button"
              onClick={() => setLegalTopic("privacy")}
              className="transition-colors hover:text-zinc-200"
            >
              Privacy Notice
            </button>
            <button
              type="button"
              onClick={() => setLegalTopic("terms")}
              className="transition-colors hover:text-zinc-200"
            >
              Terms of Use
            </button>
          </div>
        </div>
      </div>

      {/* Inline Legal Modal so there are zero broken footer links */}
      <AnimatePresence>
        {legalTopic && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLegalTopic(null)}
            className="fixed inset-0 z-[70] flex items-center justify-center bg-black/80 p-4 backdrop-blur-md"
            role="dialog"
            aria-modal="true"
            aria-labelledby="legal-modal-title"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-lg rounded-3xl border border-white/15 bg-[#101015] p-6 text-zinc-300 shadow-2xl sm:p-7"
            >
              <div className="flex items-center justify-between border-b border-white/[0.08] pb-4">
                <h3
                  id="legal-modal-title"
                  className="font-display text-lg font-semibold text-white"
                >
                  {legalTopic === "privacy"
                    ? "Privacy Notice (Editable Template)"
                    : "Terms of Use (Editable Template)"}
                </h3>
                <button
                  type="button"
                  onClick={() => setLegalTopic(null)}
                  aria-label="Close legal dialog"
                  className="flex h-8 w-8 items-center justify-center rounded-full border border-white/10 text-zinc-400 hover:text-white"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
              <p className="mt-4 text-sm leading-relaxed text-zinc-400">
                {legalTopic === "privacy"
                  ? "This sample website validates contact form submissions via a server-side API route (/api/contact) with rate limiting and input sanitization. Enquiries submitted locally are written to data/enquiries.json when enabled. Replace this notice with your organization's legal privacy policy before production launch."
                  : "All brand names, metrics, case studies, dashboard figures, and contact channels presented in this starter template are clearly labeled editable sample content defined in src/config/company.ts. Replace with verified company terms prior to public deployment."}
              </p>
              <button
                type="button"
                onClick={() => setLegalTopic(null)}
                className="mt-6 rounded-full bg-white px-5 py-2 text-xs font-semibold text-obsidian-950 transition-colors hover:bg-electric hover:text-white"
              >
                Close
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </footer>
  );
}
