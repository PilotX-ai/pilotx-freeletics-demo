import type { RendererProps } from "../renderer-registry";

export function ActivePeriodRenderer({ data }: RendererProps) {
  const checkpoints = (data.reviewCheckpoints ?? []) as string[];
  const pauseConditions = (data.pauseConditions ?? []) as string[];

  return (
    <div className="space-y-3">
      <div className="grid grid-cols-2 gap-3">
        {data.startDate != null && (
          <div>
            <span className="font-body text-xs text-text-secondary">Start</span>
            <p className="mt-0.5 text-sm text-text-primary">
              {String(data.startDate)}
            </p>
          </div>
        )}
        {data.endDate != null && (
          <div>
            <span className="font-body text-xs text-text-secondary">End</span>
            <p className="mt-0.5 text-sm text-text-primary">
              {String(data.endDate)}
            </p>
          </div>
        )}
      </div>

      {checkpoints.length > 0 && (
        <div>
          <span className="font-body text-xs text-text-secondary">
            Review Checkpoints
          </span>
          <div className="mt-1.5 flex items-center gap-2">
            {checkpoints.map((cp, i) => (
              <div key={i} className="flex items-center gap-2">
                {i > 0 && (
                  <div className="h-px w-4 bg-border" />
                )}
                <span className="rounded-pill border border-border bg-surface px-2.5 py-1 text-xs text-text-primary">
                  {cp}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}

      {pauseConditions.length > 0 && (
        <div>
          <span className="font-body text-xs text-text-secondary">
            Pause Conditions
          </span>
          <ul className="mt-1 space-y-1">
            {pauseConditions.map((pc, i) => (
              <li
                key={i}
                className="flex items-start gap-2 text-sm text-text-primary"
              >
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-warning" />
                {pc}
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
