import { useState } from "react";
import { cn } from "../../lib/utils";
import type { SegmentData } from "../../types/audience";

const GRANULARITY_OPTIONS = ["Hourly", "Daily", "Weekly"];

export function SegmentDashboard({ segment }: { segment: SegmentData }) {
  const [granularity, setGranularity] = useState("Daily");

  // SVG line chart for membership trend
  const data = segment.trendData;
  const min = Math.min(...data);
  const max = Math.max(...data);
  const range = max - min || 1;
  const width = 320;
  const height = 80;
  const padding = 4;

  const points = data
    .map((v, i) => {
      const x = padding + (i / (data.length - 1)) * (width - padding * 2);
      const y = height - padding - ((v - min) / range) * (height - padding * 2);
      return `${x},${y}`;
    })
    .join(" ");

  return (
    <div>
      {/* Header */}
      <div className="mb-4 flex items-center gap-3">
        <h2 className="text-[20px] font-semibold text-text-primary">
          {segment.name}
        </h2>
        <span className="text-[14px] text-text-secondary">
          {segment.userCount.toLocaleString()} users
        </span>
        {segment.growth.percentage !== 0 && (
          <span
            className={cn(
              "rounded-full px-2 py-0.5 text-[11px] font-semibold",
              segment.growth.trend === "up"
                ? "bg-emerald-50 text-emerald-600"
                : segment.growth.trend === "down"
                  ? "bg-red-50 text-red-500"
                  : "bg-gray-50 text-text-tertiary",
            )}
          >
            {segment.growth.trend === "up" ? "+" : segment.growth.trend === "down" ? "-" : ""}
            {segment.growth.percentage}%
          </span>
        )}
      </div>

      {/* Expression preview (for custom segments) */}
      {!segment.isBuiltIn && segment.expression && (
        <div className="mb-4 rounded-[10px] border border-border bg-white px-4 py-3">
          <div className="mb-1 text-[11px] font-medium uppercase tracking-wider text-text-tertiary">
            Segment Expression
          </div>
          <code className="text-[13px] text-text-secondary">{segment.expression}</code>
        </div>
      )}

      {/* Active pilots */}
      {!segment.isBuiltIn && segment.pilots.length > 0 && (
        <div className="mb-4 flex items-center gap-2">
          <span className="text-[11px] font-medium uppercase tracking-wider text-text-tertiary">
            Active Pilots
          </span>
          {segment.pilots.map((p) => (
            <span
              key={p.name}
              className={cn(
                "rounded-full px-2 py-0.5 text-[11px] font-medium",
                p.status === "running"
                  ? "bg-emerald-50 text-emerald-600"
                  : "bg-amber-50 text-amber-600",
              )}
            >
              {p.name}
            </span>
          ))}
        </div>
      )}

      {/* Date filter bar */}
      <div className="mb-4 flex items-center gap-2">
        <div className="flex items-center gap-2 rounded-lg border border-border bg-white px-3 py-1.5 text-[14px] text-text-primary">
          <svg className="h-4 w-4 text-text-tertiary" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" d="M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 0 1 2.25-2.25h13.5A2.25 2.25 0 0 1 21 7.5v11.25m-18 0A2.25 2.25 0 0 0 5.25 21h13.5A2.25 2.25 0 0 0 21 18.75m-18 0v-7.5A2.25 2.25 0 0 1 5.25 9h13.5A2.25 2.25 0 0 1 21 11.25v7.5" />
          </svg>
          <span>Feb 8 – Feb 22, 2026</span>
        </div>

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
      </div>

      {/* Membership trend chart */}
      <div className="rounded-[10px] border border-border bg-white p-4">
        <div className="mb-2 text-[13px] font-medium text-text-secondary">
          Membership Trend
        </div>
        <svg viewBox={`0 0 ${width} ${height}`} className="w-full" preserveAspectRatio="none">
          <polyline
            fill="none"
            stroke="var(--color-brand)"
            strokeWidth="2"
            strokeLinejoin="round"
            strokeLinecap="round"
            points={points}
          />
        </svg>
        <div className="mt-1 flex justify-between text-[10px] text-text-tertiary">
          <span>14 days ago</span>
          <span>Today</span>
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
