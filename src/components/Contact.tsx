"use client";

import { useEffect, useState, type FormEvent } from "react";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  Calendar,
  Check,
  CheckCircle2,
  Copy,
  Loader2,
  Mail,
  MapPin,
  Phone,
  ShieldCheck,
} from "lucide-react";
import { SITE_CONFIG } from "@/config/company";
import {
  BUDGET_OPTIONS,
  CONSULTATION_TYPES,
  SERVICE_OPTIONS,
  contactSchema,
} from "@/lib/validation";
import { cn } from "@/lib/utils";

interface ContactProps {
  preselectedService: string;
}

interface SubmissionReceipt {
  referenceId: string;
  receivedAt: string;
  persisted: boolean;
  summary: {
    service: string;
    consultationType: string;
    preferredDate: string;
  };
  message: string;
}

export function Contact({ preselectedService }: ContactProps) {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [company, setCompany] = useState("");
  const [service, setService] = useState<string>(
    preselectedService || SERVICE_OPTIONS[0]
  );
  const [budget, setBudget] = useState<string>(BUDGET_OPTIONS[1]);
  const [consultationType, setConsultationType] = useState<string>(
    CONSULTATION_TYPES[0]
  );
  const [preferredDate, setPreferredDate] = useState("");
  const [message, setMessage] = useState("");
  const [consent, setConsent] = useState(false);
  const [website, setWebsite] = useState(""); // honeypot

  const [submitting, setSubmitting] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [receipt, setReceipt] = useState<SubmissionReceipt | null>(null);
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  useEffect(() => {
    if (preselectedService) {
      setService(preselectedService);
      setReceipt(null);
    }
  }, [preselectedService]);

  const handleCopy = async (key: string, value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedKey(key);
      window.setTimeout(() => setCopiedKey(null), 2000);
    } catch {
      // Clipboard API unavailable in restricted contexts
    }
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setFormError(null);
    setFieldErrors({});

    const payload = {
      fullName,
      email,
      company,
      service,
      budget,
      consultationType,
      preferredDate,
      message,
      consent,
      website,
    };

    const clientCheck = contactSchema.safeParse(payload);
    if (!clientCheck.success) {
      const nextErrors: Record<string, string> = {};
      for (const issue of clientCheck.error.issues) {
        const key = String(issue.path[0] ?? "form");
        if (!nextErrors[key]) nextErrors[key] = issue.message;
      }
      setFieldErrors(nextErrors);
      setFormError("Please check the highlighted fields before submitting.");
      return;
    }

    setSubmitting(true);
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const data = await response.json();
      if (!response.ok || !data?.ok) {
        if (data?.fieldErrors && typeof data.fieldErrors === "object") {
          setFieldErrors(data.fieldErrors);
        }
        setFormError(
          data?.error || "We could not submit your enquiry. Please try again."
        );
        return;
      }

      setReceipt({
        referenceId: data.referenceId,
        receivedAt: data.receivedAt,
        persisted: Boolean(data.persisted),
        summary: data.summary,
        message: data.message,
      });

      setFullName("");
      setEmail("");
      setCompany("");
      setPreferredDate("");
      setMessage("");
      setConsent(false);
      setWebsite("");
    } catch {
      setFormError("Network error while sending your enquiry. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section
      id="contact"
      className="relative overflow-hidden border-t border-white/[0.06] bg-obsidian-950 py-24 sm:py-28 lg:py-32"
    >
      <div
        className="pointer-events-none absolute right-1/4 top-0 h-[440px] w-[440px] rounded-full bg-electric/12 blur-[150px]"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left column: Consultation offer & contact details */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6 }}
            className="flex flex-col justify-between lg:col-span-5"
          >
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-electric">
                05 / Contact & Consultation
              </p>
              <h2 className="mt-3 font-display text-3xl font-semibold tracking-[-0.03em] text-white sm:text-4xl lg:text-5xl">
                Ready to architect{" "}
                <span className="text-gradient-blue">what’s next?</span>
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-zinc-400 sm:text-base">
                Book a complimentary technical briefing to align on architecture,
                timelines, and measurable outcomes — no sales pressure, just direct
                engineering clarity.
              </p>

              <button
                type="button"
                onClick={() => {
                  const input = document.getElementById("contact-fullname");
                  input?.focus();
                  input?.scrollIntoView({ behavior: "smooth", block: "center" });
                }}
                className="group mt-7 inline-flex items-center gap-2 rounded-full bg-electric px-6 py-3.5 text-sm font-semibold text-white shadow-glow-sm transition-all hover:bg-electric-bright hover:text-obsidian-950 focus:outline-none focus-visible:ring-2 focus-visible:ring-electric"
              >
                <Calendar className="h-4 w-4" aria-hidden="true" />
                <span>Get a Free Consultation</span>
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </button>

              {/* Contact Cards */}
              <div className="mt-10 space-y-3">
                <div className="flex items-center justify-between gap-3 rounded-2xl border border-white/[0.08] bg-obsidian-900/75 p-4">
                  <div className="flex items-center gap-3.5">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-electric">
                      <Mail className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <div>
                      <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-zinc-500">
                        Email (Editable Sample)
                      </p>
                      <a
                        href={`mailto:${SITE_CONFIG.email}`}
                        className="text-sm font-medium text-white transition-colors hover:text-electric"
                      >
                        {SITE_CONFIG.email}
                      </a>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleCopy("email", SITE_CONFIG.email)}
                    className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/[0.08] text-zinc-400 transition-colors hover:border-electric/40 hover:text-white"
                    aria-label="Copy sample email address"
                  >
                    {copiedKey === "email" ? (
                      <Check className="h-3.5 w-3.5 text-emerald-400" />
                    ) : (
                      <Copy className="h-3.5 w-3.5" />
                    )}
                  </button>
                </div>

                <div className="flex items-center justify-between gap-3 rounded-2xl border border-white/[0.08] bg-obsidian-900/75 p-4">
                  <div className="flex items-center gap-3.5">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-electric">
                      <Phone className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <div>
                      <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-zinc-500">
                        Phone (Editable Sample)
                      </p>
                      <a
                        href={`tel:${SITE_CONFIG.phone.replace(/[^+\d]/g, "")}`}
                        className="text-sm font-medium text-white transition-colors hover:text-electric"
                      >
                        {SITE_CONFIG.phone}
                      </a>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleCopy("phone", SITE_CONFIG.phone)}
                    className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/[0.08] text-zinc-400 transition-colors hover:border-electric/40 hover:text-white"
                    aria-label="Copy sample phone number"
                  >
                    {copiedKey === "phone" ? (
                      <Check className="h-3.5 w-3.5 text-emerald-400" />
                    ) : (
                      <Copy className="h-3.5 w-3.5" />
                    )}
                  </button>
                </div>

                <div className="rounded-2xl border border-white/[0.08] bg-obsidian-900/75 p-4">
                  <div className="flex items-start gap-3.5">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-electric">
                      <MapPin className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <div className="w-full">
                      <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-zinc-500">
                        Locations (Editable Samples)
                      </p>
                      <ul className="mt-2 space-y-1.5">
                        {SITE_CONFIG.locations.map((loc) => (
                          <li
                            key={loc.city}
                            className="flex items-baseline justify-between gap-2 text-xs"
                          >
                            <span className="font-medium text-zinc-200">
                              {loc.city} ·{" "}
                              <span className="font-normal text-zinc-400">
                                {loc.address}
                              </span>
                            </span>
                            <span className="shrink-0 font-mono text-[10px] text-zinc-500">
                              {loc.region.split(" · ")[0]}
                            </span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-8 border-t border-white/[0.08] pt-6">
              <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-zinc-500">
                Social Channels (Sample Handles — Copy or Edit in company.ts)
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                {SITE_CONFIG.social.map((item) => (
                  <button
                    key={item.label}
                    type="button"
                    onClick={() => handleCopy(item.label, `${item.label}: ${item.handle}`)}
                    className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-3.5 py-1.5 text-xs text-zinc-300 transition-colors hover:border-electric/45 hover:text-white"
                  >
                    <span>{item.label}</span>
                    {copiedKey === item.label ? (
                      <Check className="h-3 w-3 text-emerald-400" />
                    ) : (
                      <span className="font-mono text-[10px] text-zinc-500">
                        {item.handle}
                      </span>
                    )}
                  </button>
                ))}
              </div>
              <p className="mt-4 text-xs text-zinc-500">{SITE_CONFIG.responseSla}</p>
            </div>
          </motion.div>

          {/* Right column: Glassmorphic Contact Form */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, delay: 0.08 }}
            className="lg:col-span-7"
          >
            <div className="glass-panel rounded-[28px] p-6 sm:p-8 lg:p-10">
              {receipt ? (
                <div className="py-6 text-center sm:py-10" aria-live="polite">
                  <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl border border-emerald-500/30 bg-emerald-500/15 text-emerald-400">
                    <CheckCircle2 className="h-7 w-7" aria-hidden="true" />
                  </span>
                  <h3 className="mt-5 font-display text-2xl font-semibold text-white sm:text-3xl">
                    Enquiry Received
                  </h3>
                  <p className="mx-auto mt-2 max-w-md text-sm text-zinc-400">
                    Thank you. Your consultation request has been securely validated by our
                    backend API.
                  </p>

                  <div className="mx-auto mt-6 max-w-md rounded-2xl border border-white/10 bg-obsidian-950/70 p-4 text-left text-xs">
                    <div className="flex items-center justify-between border-b border-white/[0.06] pb-2.5">
                      <span className="text-zinc-500">Reference ID</span>
                      <span className="font-mono font-semibold text-electric">
                        {receipt.referenceId}
                      </span>
                    </div>
                    <div className="mt-2.5 flex items-center justify-between">
                      <span className="text-zinc-500">Session Type</span>
                      <span className="text-zinc-200">
                        {receipt.summary.consultationType}
                      </span>
                    </div>
                    <div className="mt-2 flex items-center justify-between">
                      <span className="text-zinc-500">Focus Area</span>
                      <span className="text-zinc-200">{receipt.summary.service}</span>
                    </div>
                    <div className="mt-2 flex items-center justify-between">
                      <span className="text-zinc-500">Preferred Date</span>
                      <span className="text-zinc-200">
                        {receipt.summary.preferredDate}
                      </span>
                    </div>
                    <div className="mt-2 flex items-center justify-between">
                      <span className="text-zinc-500">Storage Status</span>
                      <span className="text-emerald-400">
                        {receipt.persisted ? "Logged to local JSON store" : "Validated in memory"}
                      </span>
                    </div>
                  </div>

                  <p className="mx-auto mt-4 max-w-md text-[11px] text-zinc-500">
                    {receipt.message}
                  </p>

                  <button
                    type="button"
                    onClick={() => setReceipt(null)}
                    className="mt-7 inline-flex items-center justify-center rounded-full border border-white/15 bg-white/[0.04] px-6 py-2.5 text-xs font-semibold text-white transition-colors hover:border-electric/50 hover:bg-electric/15"
                  >
                    Send Another Enquiry
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <div>
                    <h3 className="font-display text-xl font-semibold text-white">
                      Project Enquiry & Consultation Request
                    </h3>
                    <p className="mt-1 text-xs text-zinc-400">
                      Protected with server-side Zod validation, rate limiting, and spam
                      filtering.
                    </p>
                  </div>

                  {/* Consultation Type Pills */}
                  <div>
                    <span className="mb-2 block text-xs font-medium text-zinc-300">
                      Session Format
                    </span>
                    <div className="flex flex-wrap gap-2">
                      {CONSULTATION_TYPES.map((type) => (
                        <button
                          key={type}
                          type="button"
                          onClick={() => setConsultationType(type)}
                          className={cn(
                            "rounded-full border px-3.5 py-2 text-xs font-medium transition-all",
                            consultationType === type
                              ? "border-electric bg-electric/15 text-white"
                              : "border-white/10 bg-white/[0.02] text-zinc-400 hover:border-white/25 hover:text-white"
                          )}
                          aria-pressed={consultationType === type}
                        >
                          {type}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Honeypot field hidden from real users */}
                  <div className="hidden" aria-hidden="true">
                    <label htmlFor="contact-website">Leave this field empty</label>
                    <input
                      id="contact-website"
                      name="website"
                      type="text"
                      tabIndex={-1}
                      autoComplete="off"
                      value={website}
                      onChange={(e) => setWebsite(e.target.value)}
                    />
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="contact-fullname"
                        className="mb-1.5 block text-xs font-medium text-zinc-300"
                      >
                        Full Name <span className="text-electric">*</span>
                      </label>
                      <input
                        id="contact-fullname"
                        name="fullName"
                        type="text"
                        required
                        autoComplete="name"
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        placeholder="Alex Morgan"
                        className={cn(
                          "w-full rounded-xl border bg-[#0b0b0f] px-4 py-3 text-sm text-white placeholder:text-zinc-600 focus:border-electric focus:outline-none focus:ring-1 focus:ring-electric",
                          fieldErrors.fullName ? "border-rose-500/70" : "border-white/10"
                        )}
                      />
                      {fieldErrors.fullName && (
                        <p className="mt-1 text-[11px] text-rose-400">
                          {fieldErrors.fullName}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="contact-email"
                        className="mb-1.5 block text-xs font-medium text-zinc-300"
                      >
                        Work Email <span className="text-electric">*</span>
                      </label>
                      <input
                        id="contact-email"
                        name="email"
                        type="email"
                        required
                        autoComplete="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="alex@company.com"
                        className={cn(
                          "w-full rounded-xl border bg-[#0b0b0f] px-4 py-3 text-sm text-white placeholder:text-zinc-600 focus:border-electric focus:outline-none focus:ring-1 focus:ring-electric",
                          fieldErrors.email ? "border-rose-500/70" : "border-white/10"
                        )}
                      />
                      {fieldErrors.email && (
                        <p className="mt-1 text-[11px] text-rose-400">
                          {fieldErrors.email}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="contact-company"
                        className="mb-1.5 block text-xs font-medium text-zinc-300"
                      >
                        Organization
                      </label>
                      <input
                        id="contact-company"
                        name="company"
                        type="text"
                        autoComplete="organization"
                        value={company}
                        onChange={(e) => setCompany(e.target.value)}
                        placeholder="Your company name"
                        className="w-full rounded-xl border border-white/10 bg-[#0b0b0f] px-4 py-3 text-sm text-white placeholder:text-zinc-600 focus:border-electric focus:outline-none focus:ring-1 focus:ring-electric"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="contact-date"
                        className="mb-1.5 block text-xs font-medium text-zinc-300"
                      >
                        Preferred Date (Optional)
                      </label>
                      <input
                        id="contact-date"
                        name="preferredDate"
                        type="date"
                        value={preferredDate}
                        onChange={(e) => setPreferredDate(e.target.value)}
                        className="w-full rounded-xl border border-white/10 bg-[#0b0b0f] px-4 py-3 text-sm text-white focus:border-electric focus:outline-none focus:ring-1 focus:ring-electric"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="contact-service"
                        className="mb-1.5 block text-xs font-medium text-zinc-300"
                      >
                        Service Interest <span className="text-electric">*</span>
                      </label>
                      <select
                        id="contact-service"
                        name="service"
                        value={service}
                        onChange={(e) => setService(e.target.value)}
                        className="w-full rounded-xl border border-white/10 bg-[#0b0b0f] px-4 py-3 text-sm text-white focus:border-electric focus:outline-none focus:ring-1 focus:ring-electric"
                      >
                        {SERVICE_OPTIONS.map((opt) => (
                          <option key={opt} value={opt}>
                            {opt}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="contact-budget"
                        className="mb-1.5 block text-xs font-medium text-zinc-300"
                      >
                        Estimated Scope <span className="text-electric">*</span>
                      </label>
                      <select
                        id="contact-budget"
                        name="budget"
                        value={budget}
                        onChange={(e) => setBudget(e.target.value)}
                        className="w-full rounded-xl border border-white/10 bg-[#0b0b0f] px-4 py-3 text-sm text-white focus:border-electric focus:outline-none focus:ring-1 focus:ring-electric"
                      >
                        {BUDGET_OPTIONS.map((opt) => (
                          <option key={opt} value={opt}>
                            {opt}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="mb-1.5 block text-xs font-medium text-zinc-300"
                    >
                      Project Goals & Technical Context{" "}
                      <span className="text-electric">*</span>
                    </label>
                    <textarea
                      id="contact-message"
                      name="message"
                      rows={4}
                      required
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Briefly describe what you're building, key constraints, and your target timeline..."
                      className={cn(
                        "w-full resize-none rounded-xl border bg-[#0b0b0f] px-4 py-3 text-sm text-white placeholder:text-zinc-600 focus:border-electric focus:outline-none focus:ring-1 focus:ring-electric",
                        fieldErrors.message ? "border-rose-500/70" : "border-white/10"
                      )}
                    />
                    {fieldErrors.message && (
                      <p className="mt-1 text-[11px] text-rose-400">
                        {fieldErrors.message}
                      </p>
                    )}
                  </div>

                  <div>
                    <label className="flex cursor-pointer items-start gap-2.5 text-xs text-zinc-400">
                      <input
                        type="checkbox"
                        checked={consent}
                        onChange={(e) => setConsent(e.target.checked)}
                        className="mt-0.5 h-4 w-4 rounded border-white/20 bg-obsidian-950 text-electric focus:ring-electric"
                      />
                      <span>
                        I consent to these details being processed solely to respond to my
                        enquiry. No third-party marketing.
                      </span>
                    </label>
                    {fieldErrors.consent && (
                      <p className="mt-1 text-[11px] text-rose-400">
                        {fieldErrors.consent}
                      </p>
                    )}
                  </div>

                  {formError && (
                    <div
                      role="alert"
                      className="rounded-xl border border-rose-500/35 bg-rose-500/10 px-4 py-3 text-xs text-rose-300"
                    >
                      {formError}
                    </div>
                  )}

                  <div className="flex flex-col items-start justify-between gap-4 pt-2 sm:flex-row sm:items-center">
                    <span className="inline-flex items-center gap-1.5 text-[11px] text-zinc-500">
                      <ShieldCheck className="h-3.5 w-3.5 text-electric" aria-hidden="true" />
                      Validated API · Rate Limited
                    </span>

                    <button
                      type="submit"
                      disabled={submitting}
                      className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-white px-7 py-3.5 text-sm font-semibold text-obsidian-950 transition-all hover:bg-electric hover:text-white hover:shadow-glow disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
                    >
                      {submitting ? (
                        <>
                          <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                          <span>Submitting...</span>
                        </>
                      ) : (
                        <>
                          <span>Send Enquiry</span>
                          <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                        </>
                      )}
                    </button>
                  </div>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
