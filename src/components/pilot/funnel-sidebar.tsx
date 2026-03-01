import type { FunnelStep } from "../../types/pilot";

export function FunnelSidebar({ steps }: { steps: FunnelStep[] }) {
  return (
    <div className="rounded-xl border border-border bg-surface p-5">
      <div className="mb-4 text-[14px] font-semibold text-text-primary">Conversion Funnel</div>
      <div className="flex flex-col gap-3">
        {steps.map((step) => (
          <div key={step.label}>
            <div className="mb-1 flex items-baseline justify-between">
              <span className="text-[13px] text-text-secondary">{step.label}</span>
              <span className="text-[13px] font-medium text-text-primary">{step.value}</span>
            </div>
            <div className="h-1.5 w-full overflow-hidden rounded-full bg-surface-secondary">
              <div
                className="h-full rounded-full bg-brand transition-all"
                style={{ width: `${step.percentage}%` }}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
