import { cn } from "../../lib/utils";
import { AUDIENCE_HEALTH } from "../../mock/audience-data";

export function AudienceHealthBar() {
  return (
    <div className="grid grid-cols-4 gap-3">
      {AUDIENCE_HEALTH.map((metric) => (
        <div
          key={metric.label}
          className="rounded-[10px] border border-border bg-white px-4 py-3"
        >
          <div className="text-[11px] font-medium text-text-tertiary">
            {metric.label}
          </div>
          <div className="mt-1 flex items-baseline gap-2">
            <span className="text-[18px] font-semibold text-text-primary">
              {metric.value}
            </span>
            <span
              className={cn(
                "text-[11px] font-medium",
                metric.trend === "up" && metric.label === "At Risk"
                  ? "text-red-500"
                  : metric.trend === "up"
                    ? "text-emerald-600"
                    : metric.trend === "down"
                      ? "text-red-500"
                      : "text-text-tertiary",
              )}
            >
              {metric.delta}
              {metric.trend === "up" ? (
                <ArrowUp />
              ) : metric.trend === "down" ? (
                <ArrowDown />
              ) : null}
            </span>
          </div>
        </div>
      ))}
    </div>
  );
}

function ArrowUp() {
  return (
    <svg className="ml-0.5 inline h-3 w-3" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 19.5l15-15m0 0H8.25m11.25 0v11.25" />
    </svg>
  );
}

function ArrowDown() {
  return (
    <svg className="ml-0.5 inline h-3 w-3" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 4.5l15 15m0 0V8.25m0 11.25H8.25" />
    </svg>
  );
}
