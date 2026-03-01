import { useState } from "react";
import { cn } from "../../lib/utils";
import { WARNINGS } from "../../mock/integrations-data";
import type { WarningType } from "../../types/integrations";

const TYPE_FILTERS: { key: WarningType | "all"; label: string }[] = [
  { key: "all", label: "All" },
  { key: "schema", label: "Schema" },
  { key: "volume", label: "Volume" },
  { key: "unknown_event", label: "Unknown Event" },
];

const TYPE_ICON_COLORS: Record<WarningType, string> = {
  schema: "text-red-500",
  volume: "text-amber-500",
  unknown_event: "text-blue-500",
};

const TYPE_LABELS: Record<WarningType, string> = {
  schema: "Schema Mismatch",
  volume: "Volume Anomaly",
  unknown_event: "Unknown Event",
};

export function WarningsView() {
  const [filter, setFilter] = useState<WarningType | "all">("all");
  const [showResolved, setShowResolved] = useState(false);

  const filtered = WARNINGS.filter((w) => {
    if (filter !== "all" && w.type !== filter) return false;
    if (!showResolved && w.resolved) return false;
    return true;
  });

  const activeCount = WARNINGS.filter((w) => !w.resolved).length;

  return (
    <div className="mx-auto max-w-4xl px-8 py-8">
      {/* Header */}
      <h1 className="mb-1 text-[20px] font-semibold text-text-primary">Ingestion Warnings</h1>
      <p className="mb-5 text-[13px] text-text-tertiary">
        Issues detected in your data pipeline
      </p>

      {/* Filter pills */}
      <div className="mb-4 flex items-center gap-1.5">
        {TYPE_FILTERS.map((f) => (
          <button
            key={f.key}
            type="button"
            onClick={() => setFilter(f.key)}
            className={cn(
              "rounded-full px-3 py-1 text-[12px] font-medium transition-colors",
              filter === f.key
                ? "bg-brand text-white"
                : "bg-white border border-border text-text-secondary hover:border-brand-200",
            )}
          >
            {f.label}
          </button>
        ))}

        <div className="flex-1" />

        <label className="flex items-center gap-1.5 text-[12px] text-text-tertiary cursor-pointer">
          <input
            type="checkbox"
            checked={showResolved}
            onChange={(e) => setShowResolved(e.target.checked)}
            className="accent-[var(--color-brand)]"
          />
          Show resolved
        </label>
      </div>

      {/* Warning list */}
      {filtered.length === 0 ? (
        <div className="flex h-48 flex-col items-center justify-center gap-2 rounded-xl border border-border bg-white">
          <svg className="h-8 w-8 text-emerald-400" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75 11.25 15 15 9.75M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" />
          </svg>
          <p className="text-[13px] text-text-tertiary">No active warnings</p>
        </div>
      ) : (
        <div className="space-y-3">
          {filtered.map((warning) => (
            <div
              key={warning.id}
              className={cn(
                "rounded-xl border bg-white p-4",
                warning.resolved ? "border-border opacity-60" : "border-amber-200",
              )}
            >
              <div className="flex items-start gap-3">
                {/* Warning icon */}
                <svg
                  className={cn("mt-0.5 h-5 w-5 shrink-0", TYPE_ICON_COLORS[warning.type])}
                  fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126ZM12 15.75h.007v.008H12v-.008Z" />
                </svg>

                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2">
                    <span className="text-[14px] font-semibold text-text-primary">{warning.title}</span>
                    <span className="text-[12px] text-text-tertiary">{warning.occurredAt}</span>
                  </div>
                  <p className="mt-0.5 text-[13px] text-text-secondary">{warning.description}</p>
                  <div className="mt-2 flex items-center gap-3 text-[12px] text-text-tertiary">
                    <span>Source: {warning.source}</span>
                    <span>&middot;</span>
                    <span>{warning.affectedCount.toLocaleString()} affected events</span>
                    <span>&middot;</span>
                    <span className="rounded-md bg-surface-secondary px-1.5 py-0.5 text-[11px] font-medium">
                      {TYPE_LABELS[warning.type]}
                    </span>
                  </div>
                </div>

                {/* Actions */}
                {!warning.resolved && (
                  <div className="flex shrink-0 items-center gap-2">
                    {warning.type === "unknown_event" && (
                      <button
                        type="button"
                        className="rounded-lg border border-border bg-white px-3 py-1.5 text-[12px] font-medium text-text-secondary transition-colors hover:bg-surface-hover hover:text-text-primary"
                      >
                        Review
                      </button>
                    )}
                    <button
                      type="button"
                      className="rounded-lg border border-border bg-white px-3 py-1.5 text-[12px] font-medium text-text-secondary transition-colors hover:bg-surface-hover hover:text-text-primary"
                    >
                      {warning.type === "schema" ? "Resolve" : "Dismiss"}
                    </button>
                  </div>
                )}

                {warning.resolved && (
                  <span className="shrink-0 rounded-full bg-emerald-50 px-2 py-0.5 text-[11px] font-medium text-emerald-600">
                    Resolved
                  </span>
                )}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Footer */}
      <div className="mt-3 text-[12px] text-text-tertiary">
        {activeCount} active warnings
      </div>
    </div>
  );
}
