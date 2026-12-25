"use client";

import { useMemo, useState, type FormEvent } from "react";
import { motion } from "framer-motion";
import {
  Activity,
  ArrowUpRight,
  Bell,
  Calendar as CalendarIcon,
  ChevronLeft,
  ChevronRight,
  Clock,
  FileText,
  Grid,
  Home,
  Info,
  List,
  Plus,
  Search,
  Send,
  Settings,
  Sparkles,
} from "lucide-react";
import { DASHBOARD_PREVIEW_DATA } from "@/config/company";
import { cn } from "@/lib/utils";
import { BrandMark } from "./BrandMark";

type Timeframe = keyof typeof DASHBOARD_PREVIEW_DATA.revenueSeries;
type SpendWindow = keyof typeof DASHBOARD_PREVIEW_DATA.spending;
type RailTab = "overview" | "analytics" | "ai" | "invoices";

const TIMEFRAMES: Timeframe[] = ["Weekly", "Monthly", "Yearly", "Range"];
const SPEND_WINDOWS: SpendWindow[] = ["Last 30 Days", "Last Quarter", "Full Year"];
const MONTHS = [
  { name: "January, 2026", days: 31, startOffset: 3, highlight: 11, blocked: [1, 2, 3, 30] },
  { name: "February, 2026", days: 28, startOffset: 6, highlight: 14, blocked: [7, 8, 22] },
  { name: "March, 2026", days: 31, startOffset: 6, highlight: 19, blocked: [1, 15, 29] },
];

const QUICK_AI_PROMPTS = [
  "Summarize revenue trend",
  "Where is top spend?",
  "Any pending invoices?",
];

interface SolutionsDashboardProps {
  onConsultationClick: () => void;
}

export function SolutionsDashboard({
  onConsultationClick,
}: SolutionsDashboardProps) {
  const [railTab, setRailTab] = useState<RailTab>("overview");
  const [timeframe, setTimeframe] = useState<Timeframe>("Yearly");
  const [activeBarIdx, setActiveBarIdx] = useState<number>(
    DASHBOARD_PREVIEW_DATA.revenueSeries.Yearly.activeDefault
  );
  const [monthIdx, setMonthIdx] = useState(0);
  const [selectedDay, setSelectedDay] = useState<number>(MONTHS[0].highlight);
  const [spendWindow, setSpendWindow] = useState<SpendWindow>("Last 30 Days");
  const [hoveredSegment, setHoveredSegment] = useState<number>(3);
  const [aiQuery, setAiQuery] = useState("");
  const [aiReply, setAiReply] = useState(
    "Your sample financial activity remains balanced. Revenue shows steady seasonal momentum, compute spending is aligned across core workloads, and no critical billing anomalies are flagged."
  );
  const [invoiceFilter, setInvoiceFilter] = useState<"All" | "Paid" | "Pending" | "Unpaid">("All");

  const currentSeries = DASHBOARD_PREVIEW_DATA.revenueSeries[timeframe];
  const currentBar =
    currentSeries.bars[Math.min(activeBarIdx, currentSeries.bars.length - 1)];
  const currentMonth = MONTHS[monthIdx];
  const currentSpending = DASHBOARD_PREVIEW_DATA.spending[spendWindow];

  const filteredInvoices = useMemo(() => {
    if (invoiceFilter === "All") return DASHBOARD_PREVIEW_DATA.invoices;
    return DASHBOARD_PREVIEW_DATA.invoices.filter((i) => i.status === invoiceFilter);
  }, [invoiceFilter]);

  const handleTimeframeChange = (tf: Timeframe) => {
    setTimeframe(tf);
    setActiveBarIdx(DASHBOARD_PREVIEW_DATA.revenueSeries[tf].activeDefault);
  };

  const handleMonthShift = (dir: -1 | 1) => {
    const next = (monthIdx + dir + MONTHS.length) % MONTHS.length;
    setMonthIdx(next);
    setSelectedDay(MONTHS[next].highlight);
  };

  const answerLocalPrompt = (prompt: string) => {
    const q = prompt.toLowerCase();
    if (q.includes("spend") || q.includes("cost") || q.includes("cloud")) {
      const top = currentSpending.segments[0];
      setAiReply(
        `Top allocation in ${spendWindow} (${currentSpending.total}) is ${top.name} at $${top.amount.toLocaleString()} (${top.pct}%). AI Inference and Security & Ops represent the next largest investments.`
      );
    } else if (q.includes("invoice") || q.includes("pending") || q.includes("unpaid")) {
      setAiReply(
        "Sample ledger status: 2 Paid invoices, 1 Pending ($2,080.00), and 1 Unpaid ($1,300.00). Overall Payment Score holds at 76 / 100."
      );
    } else if (q.includes("revenue") || q.includes("trend") || q.includes("peak")) {
      const peak = currentSeries.bars.reduce((best, b) =>
        b.value > best.value ? b : best
      );
      setAiReply(
        `In the ${timeframe} sample view, total revenue sits at ${currentSeries.total} (${currentSeries.delta} ${currentSeries.compare}). Peak period is ${peak.label} at $${peak.value.toLocaleString()} (${peak.delta}).`
      );
    } else {
      setAiReply(
        `Local preview summary for "${prompt.slice(0, 48)}": ${timeframe} revenue is ${currentSeries.total} (${currentSeries.delta}), selected milestone is ${currentMonth.name.split(",")[0]} ${selectedDay}, and top spend category is ${currentSpending.segments[0].name}.`
      );
    }
  };

  const handleAiSubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimmed = aiQuery.trim();
    if (!trimmed) return;
    answerLocalPrompt(trimmed);
    setAiQuery("");
  };

  // Compute SVG donut arc geometry
  const radius = 58;
  const circumference = 2 * Math.PI * radius;
  let runningOffset = 0;
  const donutArcs = currentSpending.segments.map((seg, i) => {
    const gap = 8;
    const rawLen = (seg.pct / 100) * circumference;
    const dashLen = Math.max(4, rawLen - gap);
    const offset = runningOffset;
    runningOffset += rawLen;
    return { ...seg, dashLen, offset, index: i };
  });

  const activeSeg =
    currentSpending.segments[
      Math.min(hoveredSegment, currentSpending.segments.length - 1)
    ];

  return (
    <section
      id="solutions"
      className="relative overflow-hidden border-t border-white/[0.06] bg-[#08080b] py-24 sm:py-28 lg:py-32"
    >
      <div
        className="pointer-events-none absolute left-1/2 top-0 h-[420px] w-[780px] -translate-x-1/2 rounded-full bg-electric/10 blur-[150px]"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-electric">
              02 / Solutions & Platform Preview
            </p>
            <h2 className="mt-3 font-display text-3xl font-semibold tracking-[-0.03em] text-white sm:text-4xl lg:text-5xl">
              Executive command interfaces,{" "}
              <span className="text-gradient-blue">built for instant clarity.</span>
            </h2>
          </div>
          <div className="flex flex-col items-start gap-2 lg:items-end">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 font-mono text-[10px] uppercase tracking-[0.16em] text-zinc-300">
              <span className="h-1.5 w-1.5 rounded-full bg-electric" />
              Interactive Demo · Sample Data
            </span>
            <p className="max-w-sm text-xs leading-relaxed text-zinc-500 lg:text-right">
              Click bars, switch timeframes, browse dates, inspect spend slices, or query
              the local summary panel.
            </p>
          </div>
        </div>

        {/* Sleek Obsidian Tablet Bezel Frame */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.12 }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          className="mt-12 rounded-[32px] border border-white/15 bg-gradient-to-b from-[#232329] via-[#131318] to-[#0a0a0d] p-2.5 shadow-[0_40px_110px_-30px_rgba(0,0,0,0.95),0_0_80px_-30px_rgba(99,155,255,0.22)] sm:p-3.5"
        >
          <div className="flex flex-col overflow-hidden rounded-[24px] border border-white/[0.06] bg-[#0c0c0f] lg:flex-row">
            {/* Slim left navigation rail */}
            <aside
              className="flex flex-row items-center justify-between border-b border-white/[0.06] bg-[#0a0a0d] px-4 py-3 lg:w-[70px] lg:flex-col lg:border-b-0 lg:border-r lg:px-0 lg:py-5"
              aria-label="Dashboard preview sections"
            >
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/[0.04] lg:mb-6">
                <BrandMark className="h-5 w-5 text-white" />
              </div>

              <div className="flex flex-row items-center gap-1.5 lg:flex-col lg:gap-3">
                {[
                  { id: "overview" as const, icon: Home, label: "Overview" },
                  { id: "analytics" as const, icon: Activity, label: "Revenue" },
                  { id: "ai" as const, icon: Sparkles, label: "AI Summary" },
                  { id: "invoices" as const, icon: FileText, label: "Invoices" },
                ].map((item) => {
                  const Icon = item.icon;
                  const active = railTab === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setRailTab(item.id)}
                      title={item.label}
                      aria-label={item.label}
                      className={cn(
                        "flex h-10 w-10 items-center justify-center rounded-xl transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-electric",
                        active
                          ? "bg-white text-obsidian-950 shadow-sm"
                          : "text-zinc-500 hover:bg-white/[0.06] hover:text-zinc-200"
                      )}
                    >
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </button>
                  );
                })}
                <span className="hidden h-10 w-10 items-center justify-center rounded-xl text-zinc-600 lg:flex" aria-hidden="true">
                  <List className="h-4 w-4" />
                </span>
                <span className="hidden h-10 w-10 items-center justify-center rounded-xl text-zinc-600 lg:flex" aria-hidden="true">
                  <Clock className="h-4 w-4" />
                </span>
                <span className="hidden h-10 w-10 items-center justify-center rounded-xl text-zinc-600 lg:flex" aria-hidden="true">
                  <Grid className="h-4 w-4" />
                </span>
              </div>

              <button
                type="button"
                onClick={onConsultationClick}
                title="Request custom platform build"
                aria-label="Request custom platform build"
                className="hidden h-10 w-10 items-center justify-center rounded-xl border border-white/[0.08] text-zinc-400 transition-colors hover:border-electric/50 hover:text-electric lg:mt-auto lg:flex"
              >
                <Settings className="h-4 w-4" />
              </button>
            </aside>

            {/* Main dashboard canvas */}
            <div className="flex-1 p-4 sm:p-6">
              {/* Top utility bar */}
              <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <h3 className="font-display text-xl font-semibold text-white sm:text-2xl">
                    Overview
                  </h3>
                  <span className="rounded-md border border-white/[0.07] bg-white/[0.03] px-2 py-0.5 font-mono text-[10px] uppercase tracking-[0.14em] text-zinc-400">
                    {railTab}
                  </span>
                </div>

                <div className="flex items-center gap-2.5">
                  <button
                    type="button"
                    onClick={() => {
                      const el = document.getElementById("dashboard-ai-input");
                      el?.focus();
                      setRailTab("ai");
                    }}
                    className="hidden items-center gap-2 rounded-full border border-white/[0.08] bg-[#141418] px-4 py-2 text-xs text-zinc-400 transition-colors hover:border-white/20 hover:text-zinc-200 sm:flex"
                  >
                    <Search className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Ask metrics or filter...</span>
                  </button>
                  <div className="flex items-center gap-2 rounded-full border border-white/[0.08] bg-[#141418] px-3 py-1.5">
                    <span className="flex h-6 w-6 items-center justify-center rounded-full bg-electric/20 font-mono text-[10px] font-semibold text-electric">
                      VL
                    </span>
                    <div className="hidden text-left leading-tight sm:block">
                      <p className="text-[11px] font-medium text-white">Sample Workspace</p>
                      <p className="text-[10px] text-zinc-500">demo@vektorlabs.example</p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={onConsultationClick}
                    aria-label="Schedule consultation"
                    className="flex h-9 w-9 items-center justify-center rounded-full border border-white/[0.08] bg-[#141418] text-zinc-300 transition-colors hover:border-electric/50 hover:text-electric"
                  >
                    <Bell className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>

              {/* Row 1: Revenue Bar Chart + Calendar Widget */}
              <div className="grid grid-cols-1 gap-4 xl:grid-cols-12">
                {/* Revenue Card */}
                <div
                  className={cn(
                    "rounded-2xl border bg-[#121216] p-5 transition-all xl:col-span-8",
                    railTab === "analytics"
                      ? "border-electric/50 shadow-[0_0_30px_-14px_rgba(99,155,255,0.45)]"
                      : "border-white/[0.06]"
                  )}
                >
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div>
                      <p className="text-sm font-medium text-zinc-300">Revenue</p>
                      <div className="mt-1.5 flex flex-wrap items-center gap-2.5">
                        <span className="font-display text-2xl font-semibold tracking-tight text-white sm:text-3xl">
                          {currentSeries.total}
                        </span>
                        <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/15 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-400">
                          ▲ {currentSeries.delta.replace("+", "")}
                        </span>
                        <span className="text-xs text-zinc-500">
                          {currentSeries.compare}
                        </span>
                      </div>
                    </div>

                    <div
                      className="flex items-center gap-1 rounded-full border border-white/[0.07] bg-[#0c0c10] p-1"
                      role="tablist"
                      aria-label="Revenue timeframe"
                    >
                      {TIMEFRAMES.map((tf) => (
                        <button
                          key={tf}
                          type="button"
                          role="tab"
                          aria-selected={timeframe === tf}
                          onClick={() => handleTimeframeChange(tf)}
                          className={cn(
                            "rounded-full px-3 py-1 text-[11px] font-medium transition-all",
                            timeframe === tf
                              ? "bg-white text-obsidian-950 font-semibold"
                              : "text-zinc-400 hover:text-white"
                          )}
                        >
                          {tf}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Hatched Bar Chart */}
                  <div className="mt-7 grid grid-cols-[42px_1fr] gap-3">
                    <div className="flex h-48 flex-col justify-between pb-6 text-right font-mono text-[10px] text-zinc-500">
                      <span>6000</span>
                      <span>4500</span>
                      <span>3000</span>
                      <span>1500</span>
                      <span>0</span>
                    </div>

                    <div className="flex h-48 items-end justify-between gap-1.5 sm:gap-2.5">
                      {currentSeries.bars.map((bar, idx) => {
                        const isSelected = idx === activeBarIdx;
                        return (
                          <button
                            key={`${timeframe}-${bar.label}`}
                            type="button"
                            onClick={() => setActiveBarIdx(idx)}
                            className="group flex h-full flex-1 flex-col items-center justify-end gap-2 focus:outline-none"
                            aria-label={`${bar.label}: $${bar.value.toLocaleString()} (${bar.delta})`}
                          >
                            <div className="relative flex h-[calc(100%-22px)] w-full items-end">
                              <motion.div
                                initial={false}
                                animate={{ height: `${bar.pct}%` }}
                                transition={{
                                  type: "spring",
                                  stiffness: 240,
                                  damping: 26,
                                }}
                                className={cn(
                                  "relative w-full rounded-t-xl transition-all",
                                  isSelected
                                    ? "bg-gradient-to-b from-[#7cb0ff] via-[#639bff] to-[#4b85f0] shadow-[0_0_28px_-4px_rgba(99,155,255,0.65)]"
                                    : "bar-hatched border border-white/[0.06] group-hover:border-white/20"
                                )}
                              >
                                {/* Subtle top cap on inactive bars matching reference */}
                                {!isSelected && (
                                  <span className="mx-auto mt-1.5 block h-1 w-4/6 max-w-[20px] rounded-full bg-zinc-400/70 transition-colors group-hover:bg-white" />
                                )}

                                {isSelected && (
                                  <>
                                    <span className="absolute left-1/2 top-2 -translate-x-1/2 whitespace-nowrap rounded-full bg-white/95 px-1.5 py-0.5 text-[9px] font-bold text-[#1d4ed8] shadow-sm sm:px-2 sm:text-[10px]">
                                      {bar.delta}
                                    </span>
                                    <span className="absolute bottom-2 left-1/2 -translate-x-1/2 whitespace-nowrap font-mono text-[9px] font-semibold text-white sm:text-[10px]">
                                      ${bar.value.toLocaleString()}
                                    </span>
                                  </>
                                )}
                              </motion.div>
                            </div>
                            <span
                              className={cn(
                                "text-[10px] font-medium transition-colors sm:text-[11px]",
                                isSelected ? "text-white" : "text-zinc-500 group-hover:text-zinc-300"
                              )}
                            >
                              {bar.label}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                  <p className="mt-3 text-right font-mono text-[10px] text-zinc-500">
                    Selected: <span className="text-zinc-200">{currentBar.label}</span> · $
                    {currentBar.value.toLocaleString()} ({currentBar.delta})
                  </p>
                </div>

                {/* Calendar Card */}
                <div className="flex flex-col justify-between rounded-2xl border border-white/[0.06] bg-[#121216] p-5 xl:col-span-4">
                  <div>
                    <div className="flex items-center justify-between">
                      <button
                        type="button"
                        onClick={() => handleMonthShift(-1)}
                        className="flex h-7 w-7 items-center justify-center rounded-full border border-white/[0.08] text-zinc-400 transition-colors hover:border-white/20 hover:text-white"
                        aria-label="Previous month"
                      >
                        <ChevronLeft className="h-3.5 w-3.5" />
                      </button>
                      <span className="text-xs font-medium text-white">
                        {currentMonth.name}
                      </span>
                      <button
                        type="button"
                        onClick={() => handleMonthShift(1)}
                        className="flex h-7 w-7 items-center justify-center rounded-full border border-white/[0.08] text-zinc-400 transition-colors hover:border-white/20 hover:text-white"
                        aria-label="Next month"
                      >
                        <ChevronRight className="h-3.5 w-3.5" />
                      </button>
                    </div>

                    <div className="mt-4 grid grid-cols-7 gap-1 text-center font-mono text-[10px] text-zinc-500">
                      {["M", "T", "W", "T", "F", "S", "S"].map((d, i) => (
                        <span key={`${d}-${i}`}>{d}</span>
                      ))}
                    </div>

                    <div className="mt-2 grid grid-cols-7 gap-1.5">
                      {Array.from({ length: currentMonth.startOffset }).map((_, i) => (
                        <span
                          key={`pad-${i}`}
                          className="bar-hatched-muted h-7 rounded-md opacity-60"
                          aria-hidden="true"
                        />
                      ))}
                      {Array.from({ length: currentMonth.days }).map((_, i) => {
                        const day = i + 1;
                        const isBlocked = currentMonth.blocked.includes(day);
                        const isSelected = selectedDay === day;
                        return (
                          <button
                            key={day}
                            type="button"
                            onClick={() => setSelectedDay(day)}
                            className={cn(
                              "flex h-7 items-center justify-center rounded-md text-[11px] font-medium transition-all",
                              isSelected
                                ? "bg-electric text-white shadow-[0_0_16px_rgba(99,155,255,0.55)]"
                                : isBlocked
                                  ? "bar-hatched-muted text-zinc-500 hover:text-zinc-200"
                                  : "bg-[#1a1a21] text-zinc-300 hover:bg-[#24242f] hover:text-white"
                            )}
                          >
                            {day}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div className="mt-5 flex items-center justify-between rounded-2xl border border-white/[0.06] bg-[#0e0e12] px-4 py-3.5">
                    <div className="flex items-center gap-3">
                      <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-white/[0.05] text-zinc-300">
                        <CalendarIcon className="h-4 w-4" aria-hidden="true" />
                      </span>
                      <div>
                        <p className="font-display text-lg font-semibold leading-none text-white">
                          $1,434
                        </p>
                        <p className="mt-1 font-mono text-[10px] text-zinc-500">
                          {currentMonth.name.split(",")[0]} {selectedDay} milestone
                        </p>
                      </div>
                    </div>
                    <span className="text-[11px] font-semibold text-emerald-400">
                      ▲ 12.4%
                    </span>
                  </div>
                </div>
              </div>

              {/* Row 2: AI Summary + Spending Donut + Invoices */}
              <div className="mt-4 grid grid-cols-1 gap-4 lg:grid-cols-12">
                {/* AI Summary Card */}
                <div
                  className={cn(
                    "flex flex-col justify-between rounded-2xl border bg-[#121216] p-5 transition-all lg:col-span-4",
                    railTab === "ai"
                      ? "border-electric/50 shadow-[0_0_30px_-14px_rgba(99,155,255,0.45)]"
                      : "border-white/[0.06]"
                  )}
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <Sparkles className="h-4 w-4 text-electric" aria-hidden="true" />
                        <h4 className="text-sm font-semibold text-white">
                          How can I help you?
                        </h4>
                      </div>
                      <span className="rounded-md bg-electric/10 px-2 py-0.5 font-mono text-[9px] uppercase tracking-[0.14em] text-electric">
                        Local Preview
                      </span>
                    </div>

                    <p className="mt-4 text-xs font-medium text-zinc-300">AI Summary</p>
                    <p
                      className="mt-1.5 text-xs leading-relaxed text-zinc-400"
                      aria-live="polite"
                    >
                      {aiReply}
                    </p>

                    <div className="mt-4 grid grid-cols-2 gap-2.5">
                      <div className="rounded-xl border border-white/[0.06] bg-[#16161b] p-3">
                        <p className="text-[10px] text-zinc-500">Spending Trends</p>
                        <div className="mt-1.5 flex items-center gap-2">
                          <span className="font-display text-lg font-semibold text-white">
                            7
                          </span>
                          <span className="rounded-full bg-orange-500/20 px-2 py-0.5 text-[9px] font-semibold text-orange-400">
                            Stable
                          </span>
                        </div>
                      </div>
                      <div className="rounded-xl border border-white/[0.06] bg-[#16161b] p-3">
                        <p className="text-[10px] text-zinc-500">Customer Payments</p>
                        <div className="mt-1.5 flex items-center gap-2">
                          <span className="font-display text-lg font-semibold text-white">
                            25
                          </span>
                          <span className="rounded-full bg-emerald-500/20 px-2 py-0.5 text-[9px] font-semibold text-emerald-400">
                            Processed
                          </span>
                        </div>
                      </div>
                    </div>

                    <div className="mt-3 flex flex-wrap gap-1.5">
                      {QUICK_AI_PROMPTS.map((prompt) => (
                        <button
                          key={prompt}
                          type="button"
                          onClick={() => answerLocalPrompt(prompt)}
                          className="rounded-full border border-white/[0.07] bg-white/[0.03] px-2.5 py-1 text-[10px] text-zinc-400 transition-colors hover:border-electric/40 hover:text-white"
                        >
                          {prompt}
                        </button>
                      ))}
                    </div>
                  </div>

                  <form
                    onSubmit={handleAiSubmit}
                    className="mt-4 flex items-center gap-2 rounded-full border border-white/10 bg-[#0d0d11] px-3.5 py-2 focus-within:border-electric/50"
                  >
                    <input
                      id="dashboard-ai-input"
                      type="text"
                      value={aiQuery}
                      onChange={(e) => setAiQuery(e.target.value)}
                      placeholder="Ask me anything..."
                      aria-label="Ask sample metrics assistant"
                      className="w-full bg-transparent text-xs text-white placeholder:text-zinc-500 focus:outline-none"
                    />
                    <button
                      type="submit"
                      aria-label="Submit question"
                      className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-zinc-400 transition-colors hover:bg-electric/15 hover:text-electric"
                    >
                      <Send className="h-3.5 w-3.5" />
                    </button>
                  </form>
                </div>

                {/* Spending Donut Card */}
                <div className="flex flex-col justify-between rounded-2xl border border-white/[0.06] bg-[#121216] p-5 lg:col-span-4">
                  <div className="flex items-center justify-between gap-2">
                    <h4 className="text-sm font-semibold text-white">Spending</h4>
                    <select
                      value={spendWindow}
                      onChange={(e) => setSpendWindow(e.target.value as SpendWindow)}
                      aria-label="Spending timeframe"
                      className="rounded-full border border-white/10 bg-[#17171d] px-3 py-1 text-[11px] text-zinc-200 focus:border-electric focus:outline-none"
                    >
                      {SPEND_WINDOWS.map((w) => (
                        <option key={w} value={w}>
                          {w}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="mt-4 flex flex-col items-center gap-4 sm:flex-row">
                    <div className="relative h-36 w-36 shrink-0">
                      <svg
                        viewBox="0 0 150 150"
                        className="h-full w-full -rotate-90"
                        role="img"
                        aria-label={`Allocation donut chart totaling ${currentSpending.total}`}
                      >
                        {donutArcs.map((arc) => {
                          const isHot = hoveredSegment === arc.index;
                          return (
                            <circle
                              key={arc.name}
                              cx="75"
                              cy="75"
                              r={radius}
                              fill="transparent"
                              stroke={arc.color}
                              strokeWidth={isHot ? 17 : 13}
                              strokeLinecap="round"
                              strokeDasharray={`${arc.dashLen} ${circumference}`}
                              strokeDashoffset={-arc.offset}
                              className="cursor-pointer transition-all duration-300"
                              opacity={hoveredSegment === arc.index ? 1 : 0.86}
                              onMouseEnter={() => setHoveredSegment(arc.index)}
                              onClick={() => setHoveredSegment(arc.index)}
                            />
                          );
                        })}
                      </svg>
                      <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center text-center">
                        <span className="font-display text-lg font-semibold text-white">
                          {currentSpending.total}
                        </span>
                        <span className="text-[10px] text-zinc-500">Total</span>
                      </div>
                    </div>

                    <ul className="w-full space-y-1.5 text-[11px]">
                      {currentSpending.segments.map((seg, i) => (
                        <li key={seg.name}>
                          <button
                            type="button"
                            onMouseEnter={() => setHoveredSegment(i)}
                            onClick={() => setHoveredSegment(i)}
                            className={cn(
                              "flex w-full items-center justify-between rounded-md px-2 py-1 text-left transition-colors",
                              hoveredSegment === i
                                ? "bg-white/[0.06] text-white"
                                : "text-zinc-400 hover:text-zinc-200"
                            )}
                          >
                            <span className="flex items-center gap-2">
                              <span
                                className="h-2 w-2 rounded-full"
                                style={{ backgroundColor: seg.color }}
                              />
                              <span>{seg.name}</span>
                            </span>
                            <span className="font-mono text-[10px] text-zinc-300">
                              {seg.pct}%
                            </span>
                          </button>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-4 flex items-center gap-2 rounded-xl border border-white/[0.05] bg-[#16161b] px-3 py-2.5 text-[11px] text-zinc-400">
                    <Info className="h-3.5 w-3.5 shrink-0 text-electric" aria-hidden="true" />
                    <span>
                      <strong className="text-white">{activeSeg.name}</strong> accounts for{" "}
                      <span className="font-mono text-zinc-200">
                        ${activeSeg.amount.toLocaleString()} ({activeSeg.pct}%)
                      </span>
                      .
                    </span>
                  </div>
                </div>

                {/* Invoices & Payment Score Card */}
                <div
                  className={cn(
                    "flex flex-col justify-between rounded-2xl border bg-[#121216] p-5 transition-all lg:col-span-4",
                    railTab === "invoices"
                      ? "border-electric/50 shadow-[0_0_30px_-14px_rgba(99,155,255,0.45)]"
                      : "border-white/[0.06]"
                  )}
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <h4 className="text-sm font-semibold text-white">Invoices</h4>
                      <button
                        type="button"
                        onClick={onConsultationClick}
                        title="Create custom billing workflow"
                        aria-label="Inquire about billing automation"
                        className="flex h-7 w-7 items-center justify-center rounded-full border border-white/10 text-zinc-300 transition-colors hover:border-electric/50 hover:text-electric"
                      >
                        <Plus className="h-3.5 w-3.5" />
                      </button>
                    </div>

                    {/* Segmented Payment Score bar matching reference */}
                    <div className="mt-4 flex items-center justify-between gap-3 rounded-xl border border-white/[0.06] bg-[#17171d] px-3.5 py-2.5">
                      <span className="shrink-0 text-[11px] text-zinc-400">
                        Payment Score
                      </span>
                      <div className="flex flex-1 items-center gap-[2px]" aria-label="Payment score 76 out of 100">
                        {Array.from({ length: 28 }).map((_, i) => {
                          const filled = i < 21;
                          return (
                            <span
                              key={i}
                              className={cn(
                                "h-3.5 flex-1 rounded-[1px]",
                                filled ? "bg-amber-400/90" : "bg-white/[0.1]"
                              )}
                            />
                          );
                        })}
                      </div>
                      <span className="font-mono text-xs font-semibold text-white">76</span>
                    </div>

                    <div className="mt-3 flex gap-1">
                      {(["All", "Paid", "Pending", "Unpaid"] as const).map((status) => (
                        <button
                          key={status}
                          type="button"
                          onClick={() => setInvoiceFilter(status)}
                          className={cn(
                            "rounded-md px-2 py-0.5 text-[10px] font-medium transition-colors",
                            invoiceFilter === status
                              ? "bg-white/15 text-white"
                              : "text-zinc-500 hover:text-zinc-300"
                          )}
                        >
                          {status}
                        </button>
                      ))}
                    </div>

                    <ul className="mt-3 divide-y divide-white/[0.06]">
                      {filteredInvoices.slice(0, 3).map((inv) => {
                        const badgeColor =
                          inv.status === "Paid"
                            ? "text-emerald-400 bg-emerald-500/15"
                            : inv.status === "Pending"
                              ? "text-orange-400 bg-orange-500/15"
                              : "text-rose-400 bg-rose-500/15";
                        const dotColor =
                          inv.status === "Paid"
                            ? "bg-emerald-400"
                            : inv.status === "Pending"
                              ? "bg-orange-400"
                              : "bg-rose-400";
                        return (
                          <li
                            key={inv.id}
                            className="flex items-center justify-between gap-2 py-2.5 text-[11px]"
                          >
                            <div className="w-16 shrink-0 leading-tight">
                              <p className="font-medium text-zinc-200">{inv.date}</p>
                              <p className="text-[10px] text-zinc-500">{inv.due}</p>
                            </div>
                            <span
                              className={cn(
                                "inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-medium",
                                badgeColor
                              )}
                            >
                              <span className={cn("h-1.5 w-1.5 rounded-full", dotColor)} />
                              {inv.status}
                            </span>
                            <span className="min-w-0 flex-1 truncate text-right text-zinc-300">
                              {inv.client.replace(" (Sample)", "")}
                            </span>
                            <span className="shrink-0 font-mono text-white">
                              {inv.amount}
                            </span>
                          </li>
                        );
                      })}
                    </ul>
                  </div>

                  <button
                    type="button"
                    onClick={() => setInvoiceFilter("All")}
                    className="mt-4 inline-flex items-center gap-1 text-[11px] font-medium text-zinc-300 transition-colors hover:text-electric"
                  >
                    <span>View all sample invoices</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
