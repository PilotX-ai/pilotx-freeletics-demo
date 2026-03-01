import { useState, useRef, useEffect } from "react";
import { cn } from "../../lib/utils";
import type { PilotData } from "../../types/pilot";
import { MetricCard } from "./metric-card";
import { PerformanceSummary } from "./performance-summary";
import { FunnelSidebar } from "./funnel-sidebar";

type PilotStatus = PilotData["status"];

const STATUS_STYLES: Record<PilotStatus, string> = {
  running: "bg-emerald-50 text-emerald-700",
  paused: "bg-amber-50 text-amber-700",
  stopped: "bg-red-50 text-red-600",
  completed: "bg-blue-50 text-blue-700",
};

const STATUS_OPTIONS: { value: PilotStatus; label: string }[] = [
  { value: "running", label: "Running" },
  { value: "paused", label: "Paused" },
  { value: "stopped", label: "Stopped" },
  { value: "completed", label: "Completed" },
];

const GRANULARITY_OPTIONS = ["Hourly", "Daily", "Weekly"];
const CHANNEL_OPTIONS = ["All channels", "Email", "In-App", "Push"];

export function PilotDashboard({ pilot }: { pilot: PilotData }) {
  const [granularity, setGranularity] = useState("Daily");
  const [channel, setChannel] = useState("All channels");
  const [status, setStatus] = useState<PilotStatus>(pilot.status);
  const [statusOpen, setStatusOpen] = useState(false);
  const statusRef = useRef<HTMLDivElement>(null);

  // Close dropdown on outside click
  useEffect(() => {
    if (!statusOpen) return;
    function handleClick(e: MouseEvent) {
      if (statusRef.current && !statusRef.current.contains(e.target as Node)) {
        setStatusOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, [statusOpen]);

  return (
    <div>
      {/* Header */}
      <div className="mb-5 flex items-center gap-3">
        <h1 className="text-[20px] font-semibold text-text-primary">{pilot.name}</h1>
        <div ref={statusRef} className="relative">
          <button
            type="button"
            onClick={() => setStatusOpen(!statusOpen)}
            className={cn(
              "inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[11px] font-semibold capitalize transition-opacity hover:opacity-80",
              STATUS_STYLES[status],
            )}
          >
            {status}
            <svg className="h-3 w-3 opacity-60" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" d="m19.5 8.25-7.5 7.5-7.5-7.5" />
            </svg>
          </button>
          {statusOpen && (
            <div className="absolute left-0 top-full z-20 mt-1 w-[140px] rounded-[10px] border border-border bg-white py-1 shadow-lg">
              {STATUS_OPTIONS.map((opt) => (
                <button
                  key={opt.value}
                  type="button"
                  onClick={() => {
                    setStatus(opt.value);
                    setStatusOpen(false);
                  }}
                  className={cn(
                    "flex w-full items-center gap-2 px-3 py-1.5 text-left text-[13px] font-medium transition-colors hover:bg-surface-hover",
                    status === opt.value ? "text-brand" : "text-text-secondary",
                  )}
                >
                  <span className={cn("h-2 w-2 shrink-0 rounded-full", STATUS_STYLES[opt.value])} />
                  {opt.label}
                  {status === opt.value && (
                    <svg className="ml-auto h-3.5 w-3.5 text-brand" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" d="m4.5 12.75 6 6 9-13.5" />
                    </svg>
                  )}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Date filter bar */}
      <div className="mb-5 flex items-center gap-2">
        {/* Date range */}
        <div className="flex items-center gap-2 rounded-lg border border-border bg-white px-3 py-1.5 text-[14px] text-text-primary">
          <svg className="h-4 w-4 text-text-tertiary" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" d="M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 0 1 2.25-2.25h13.5A2.25 2.25 0 0 1 21 7.5v11.25m-18 0A2.25 2.25 0 0 0 5.25 21h13.5A2.25 2.25 0 0 0 21 18.75m-18 0v-7.5A2.25 2.25 0 0 1 5.25 9h13.5A2.25 2.25 0 0 1 21 11.25v7.5" />
          </svg>
          <span>{pilot.performance.dateRange}</span>
        </div>

        {/* Granularity select */}
        <div className="relative">
          <select
            value={granularity}
            onChange={(e) => setGranularity(e.target.value)}
            className="appearance-none rounded-lg border border-border bg-white py-1.5 pl-3 pr-7 text-[14px] text-text-primary outline-none transition-colors hover:border-border-strong focus:border-brand-300"
          >
            {GRANULARITY_OPTIONS.map((opt) => (
              <option key={opt} value={opt}>{opt}</option>
            ))}
          </select>
          <ChevronDown />
        </div>

        {/* Channel select */}
        <div className="relative">
          <select
            value={channel}
            onChange={(e) => setChannel(e.target.value)}
            className="appearance-none rounded-lg border border-border bg-white py-1.5 pl-3 pr-7 text-[14px] text-text-primary outline-none transition-colors hover:border-border-strong focus:border-brand-300"
          >
            {CHANNEL_OPTIONS.map((opt) => (
              <option key={opt} value={opt}>{opt}</option>
            ))}
          </select>
          <ChevronDown />
        </div>
      </div>

      {/* Metric cards — responsive grid */}
      <div className="mb-5 grid grid-cols-2 gap-3 @lg:grid-cols-4">
        {pilot.metrics.map((m) => (
          <MetricCard key={m.label} metric={m} />
        ))}
      </div>

      {/* Performance + Funnel — responsive grid */}
      <div className="grid grid-cols-1 gap-3 @lg:grid-cols-3">
        <div className="@lg:col-span-2">
          <PerformanceSummary performance={pilot.performance} />
        </div>
        <div className="@lg:col-span-1">
          <FunnelSidebar steps={pilot.funnel} />
        </div>
      </div>
    </div>
  );
}

function ChevronDown() {
  return (
    <svg className="pointer-events-none absolute right-2 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-text-tertiary" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" d="m19.5 8.25-7.5 7.5-7.5-7.5" />
    </svg>
  );
}
