import type { RendererProps } from "../renderer-registry";

export function EligibilityRenderer({ data }: RendererProps) {
  const criteria = (data.criteria ?? []) as string[];
  const exclusions = (data.exclusions ?? []) as string[];

  return (
    <div className="space-y-3">
      {data.segment != null && (
        <div>
          <span className="font-body text-xs text-text-secondary">Segment</span>
          <p className="mt-0.5 text-sm font-medium text-text-primary">
            {String(data.segment)}
          </p>
        </div>
      )}

      {data.estimatedReach !== undefined && (
        <div>
          <span className="font-body text-xs text-text-secondary">
            Estimated Reach
          </span>
          <p className="mt-0.5 text-lg font-heading font-semibold text-brand">
            {Number(data.estimatedReach).toLocaleString()}
          </p>
        </div>
      )}

      {criteria.length > 0 && (
        <div>
          <span className="font-body text-xs text-text-secondary">Criteria</span>
          <ul className="mt-1 space-y-1">
            {criteria.map((c, i) => (
              <li
                key={i}
                className="flex items-start gap-2 text-sm text-text-primary"
              >
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-brand" />
                {c}
              </li>
            ))}
          </ul>
        </div>
      )}

      {exclusions.length > 0 && (
        <div>
          <span className="font-body text-xs text-text-secondary">
            Exclusions
          </span>
          <ul className="mt-1 space-y-1">
            {exclusions.map((e, i) => (
              <li
                key={i}
                className="flex items-start gap-2 text-sm text-text-secondary"
              >
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-text-tertiary" />
                {e}
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
