import type { PilotPerformance } from "../../types/pilot";

export function PerformanceSummary({ performance }: { performance: PilotPerformance }) {
  const { chartData, treatmentCount, treatmentLift, holdbackCount, dateRange } = performance;

  // Find chart bounds
  const allValues = chartData.flatMap((d) => [d.treatment, d.holdback]);
  const maxVal = Math.max(...allValues);
  const pad = 10;
  const w = 200;
  const h = 100;

  function toPoints(accessor: (d: (typeof chartData)[0]) => number): string {
    return chartData
      .map((d, i) => {
        const x = (i / (chartData.length - 1)) * (w - pad * 2) + pad;
        const y = h - pad - (accessor(d) / maxVal) * (h - pad * 2);
        return `${x},${y}`;
      })
      .join(" ");
  }

  const treatmentPoints = toPoints((d) => d.treatment);
  const holdbackPoints = toPoints((d) => d.holdback);

  return (
    <div className="rounded-xl border border-border bg-surface p-5">
      <div className="mb-4 flex items-start justify-between">
        <div>
          <div className="text-[14px] font-semibold text-text-primary">Performance Summary</div>
          <div className="text-[11px] text-text-tertiary">{dateRange}</div>
        </div>
      </div>

      {/* Stat blocks */}
      <div className="mb-4 flex gap-6">
        <div>
          <div className="text-[11px] font-medium text-text-tertiary">Treatment</div>
          <div className="text-[18px] font-semibold text-text-primary">{treatmentCount.toLocaleString()}</div>
          <div className="text-[13px] font-medium text-emerald-600">+{treatmentLift}% lift</div>
        </div>
        <div>
          <div className="text-[11px] font-medium text-text-tertiary">Holdback</div>
          <div className="text-[18px] font-semibold text-text-primary">{holdbackCount.toLocaleString()}</div>
          <div className="text-[13px] text-text-tertiary">control</div>
        </div>
      </div>

      {/* SVG Chart */}
      <svg viewBox={`0 0 ${w} ${h}`} className="h-32 w-full" preserveAspectRatio="none">
        {/* Grid lines */}
        {[0.25, 0.5, 0.75].map((frac) => (
          <line
            key={frac}
            x1={pad}
            x2={w - pad}
            y1={h - pad - frac * (h - pad * 2)}
            y2={h - pad - frac * (h - pad * 2)}
            stroke="currentColor"
            className="text-border"
            strokeWidth="0.3"
          />
        ))}
        {/* Holdback line (dashed gray) */}
        <polyline
          points={holdbackPoints}
          fill="none"
          stroke="#9ca3af"
          strokeWidth="1.2"
          strokeDasharray="3,3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {/* Treatment line (solid brand) */}
        <polyline
          points={treatmentPoints}
          fill="none"
          stroke="#6366f1"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>

      {/* Legend */}
      <div className="mt-3 flex items-center gap-4 text-[11px] text-text-tertiary">
        <span className="flex items-center gap-1.5">
          <span className="inline-block h-0.5 w-4 rounded-full bg-brand" />
          Treatment
        </span>
        <span className="flex items-center gap-1.5">
          <span className="inline-block h-0.5 w-4 rounded-full bg-gray-400" style={{ backgroundImage: "repeating-linear-gradient(90deg, #9ca3af 0 3px, transparent 3px 6px)" }} />
          Holdback
        </span>
      </div>
    </div>
  );
}
