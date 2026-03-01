import type { PilotMetricCard } from "../../types/pilot";

export function MetricCard({ metric }: { metric: PilotMetricCard }) {
  const isPositive = metric.trend === "up"
    ? metric.label !== "Unsubscribe Rate"
    : metric.label === "Unsubscribe Rate" || metric.label === "Time to Activate" || metric.label === "Drop-off Rate";

  const color = isPositive ? "text-emerald-600" : "text-red-500";
  const strokeColor = isPositive ? "#10b981" : "#ef4444";

  // Normalize sparkline to fit 80×28 viewBox
  const points = metric.sparkline;
  const min = Math.min(...points);
  const max = Math.max(...points);
  const range = max - min || 1;
  const svgPoints = points
    .map((v, i) => {
      const x = (i / (points.length - 1)) * 76 + 2;
      const y = 26 - ((v - min) / range) * 24;
      return `${x},${y}`;
    })
    .join(" ");

  return (
    <div className="rounded-xl border border-border bg-surface p-4">
      <div className="text-[13px] font-medium text-text-tertiary">{metric.label}</div>
      <div className="mt-1 flex items-baseline gap-2">
        <span className="text-[22px] font-semibold text-text-primary">{metric.value}</span>
        <span className={`text-[13px] font-medium ${color}`}>{metric.delta}</span>
      </div>
      <svg viewBox="0 0 80 28" className="mt-2 h-7 w-full" preserveAspectRatio="none">
        <polyline
          points={svgPoints}
          fill="none"
          stroke={strokeColor}
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </div>
  );
}
