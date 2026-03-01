import { cn } from "../../lib/utils";
import { useUIStore } from "../../stores/ui-store";
import { SEGMENTS, SEGMENT_ORDER } from "../../mock/audience-data";

export function SegmentSidebar() {
  const activeSegmentId = useUIStore((s) => s.activeSegmentId);
  const selectSegment = useUIStore((s) => s.selectSegment);

  return (
    <div className="flex h-full w-[200px] shrink-0 flex-col border-r border-border bg-surface">
      {/* Header */}
      <div className="flex items-center justify-between px-3 pb-1 pt-4">
        <span className="text-[11px] font-semibold uppercase tracking-wider text-text-tertiary">
          Segments
        </span>
        <button
          type="button"
          className="flex h-5 w-5 items-center justify-center rounded-[6px] text-text-tertiary transition-colors hover:bg-surface-hover hover:text-text-secondary"
        >
          <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
          </svg>
        </button>
      </div>

      {/* Segment list */}
      <div className="flex flex-col gap-0.5 px-1.5 pt-2">
        {SEGMENT_ORDER.map((id) => {
          const segment = SEGMENTS[id]!;
          const active = activeSegmentId === id;

          return (
            <button
              key={id}
              type="button"
              onClick={() => selectSegment(id)}
              className={cn(
                "group flex w-full items-start gap-2 rounded-[8px] px-2 py-2 text-left transition-colors",
                active
                  ? "bg-brand-50 text-brand"
                  : "text-text-secondary hover:bg-surface-hover hover:text-text-primary",
              )}
            >
              <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center">
                {segment.isBuiltIn ? <AllUsersIcon /> : <SegmentIcon />}
              </span>
              <div className="min-w-0 flex-1">
                <div className="truncate text-[13px] font-medium leading-snug">
                  {segment.name}
                </div>
                <div className="mt-0.5 flex items-center gap-1.5">
                  <span className="text-[11px] text-text-tertiary">
                    {segment.userCount.toLocaleString()}
                  </span>
                  {segment.growth.percentage !== 0 && (
                    <GrowthBadge
                      percentage={segment.growth.percentage}
                      trend={segment.growth.trend}
                    />
                  )}
                </div>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}

function GrowthBadge({
  percentage,
  trend,
}: {
  percentage: number;
  trend: "up" | "down" | "flat";
}) {
  const color =
    trend === "up"
      ? "text-emerald-600"
      : trend === "down"
        ? "text-red-500"
        : "text-text-tertiary";

  return (
    <span className={cn("text-[10px] font-medium", color)}>
      {trend === "up" ? "+" : trend === "down" ? "-" : ""}
      {percentage}%
    </span>
  );
}

function AllUsersIcon() {
  return (
    <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" d="M18 18.72a9.094 9.094 0 0 0 3.741-.479 3 3 0 0 0-4.682-2.72m.94 3.198.001.031c0 .225-.012.447-.037.666A11.944 11.944 0 0 1 12 21c-2.17 0-4.207-.576-5.963-1.584A6.062 6.062 0 0 1 6 18.719m12 0a5.971 5.971 0 0 0-.941-3.197m0 0A5.995 5.995 0 0 0 12 12.75a5.995 5.995 0 0 0-5.058 2.772m0 0a3 3 0 0 0-4.681 2.72 8.986 8.986 0 0 0 3.74.477m.94-3.197a5.971 5.971 0 0 0-.94 3.197M15 6.75a3 3 0 1 1-6 0 3 3 0 0 1 6 0Zm6 3a2.25 2.25 0 1 1-4.5 0 2.25 2.25 0 0 1 4.5 0Zm-13.5 0a2.25 2.25 0 1 1-4.5 0 2.25 2.25 0 0 1 4.5 0Z" />
    </svg>
  );
}

function SegmentIcon() {
  return (
    <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 6h9.75M10.5 6a1.5 1.5 0 1 1-3 0m3 0a1.5 1.5 0 1 0-3 0M3.75 6H7.5m3 12h9.75m-9.75 0a1.5 1.5 0 0 1-3 0m3 0a1.5 1.5 0 0 0-3 0m-3.75 0H7.5m9-6h3.75m-3.75 0a1.5 1.5 0 0 1-3 0m3 0a1.5 1.5 0 0 0-3 0m-9.75 0h9.75" />
    </svg>
  );
}
