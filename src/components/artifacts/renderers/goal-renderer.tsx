import type { RendererProps } from "../renderer-registry";

export function GoalRenderer({ data }: RendererProps) {
  return (
    <div className="space-y-3">
      <Field label="Objective" value={data.objective} />
      <div className="grid grid-cols-2 gap-3">
        <Field label="Target Metric" value={data.targetMetric} />
        <Field label="Target Value" value={data.targetValue} />
      </div>
      {Array.isArray(data.successCriteria) && data.successCriteria.length > 0 && (
        <div>
          <span className="font-body text-xs text-text-secondary">
            Success Criteria
          </span>
          <ul className="mt-1 space-y-1">
            {(data.successCriteria as string[]).map((c, i) => (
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
    </div>
  );
}

function Field({
  label,
  value,
}: {
  label: string;
  value: unknown;
}) {
  if (value === undefined || value === null) return null;
  return (
    <div>
      <span className="font-body text-xs text-text-secondary">{label}</span>
      <p className="mt-0.5 text-sm font-medium text-text-primary">
        {String(value)}
      </p>
    </div>
  );
}
