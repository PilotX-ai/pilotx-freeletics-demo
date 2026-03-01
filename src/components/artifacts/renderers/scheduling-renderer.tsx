import type { RendererProps } from "../renderer-registry";

interface RampStep {
  day?: number | string;
  percent?: number | string;
  label?: string;
}

export function SchedulingRenderer({ data }: RendererProps) {
  const rampSchedule = (data.rampSchedule ?? []) as RampStep[];

  return (
    <div className="space-y-3">
      <div className="grid grid-cols-2 gap-3">
        <Field label="Frequency" value={data.frequency} />
        <Field label="Send Time" value={data.sendTimeOptimization} />
        <Field label="Timezone" value={data.timezone} />
        <Field label="Batch Size" value={data.batchSize} />
      </div>

      {rampSchedule.length > 0 && (
        <div>
          <span className="font-body text-xs text-text-secondary">
            Ramp Schedule
          </span>
          <div className="mt-1.5 flex items-end gap-1.5">
            {rampSchedule.map((step, i) => {
              const pct = Number(step.percent ?? 0);
              return (
                <div key={i} className="flex flex-1 flex-col items-center gap-1">
                  <span className="text-[10px] text-text-tertiary">
                    {pct}%
                  </span>
                  <div
                    className="w-full rounded-t-[4px] bg-brand-200"
                    style={{ height: `${Math.max(pct * 0.5, 4)}px` }}
                  />
                  <span className="text-[10px] text-text-secondary">
                    {step.day ? `D${step.day}` : step.label ?? `${i + 1}`}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}

function Field({ label, value }: { label: string; value: unknown }) {
  if (value === undefined || value === null) return null;
  return (
    <div>
      <span className="font-body text-xs text-text-secondary">{label}</span>
      <p className="mt-0.5 text-sm text-text-primary">{String(value)}</p>
    </div>
  );
}
