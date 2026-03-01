import type { RendererProps } from "../renderer-registry";

export function TriggerRenderer({ data }: RendererProps) {
  return (
    <div className="grid grid-cols-2 gap-3">
      <Field label="Type" value={data.type} />
      <Field label="Event" value={data.event} />
      <Field label="Condition" value={data.condition} span2 />
      <Field label="Cooldown" value={data.cooldown} />
      <Field label="Holdout" value={data.holdout} />
    </div>
  );
}

function Field({
  label,
  value,
  span2,
}: {
  label: string;
  value: unknown;
  span2?: boolean;
}) {
  if (value === undefined || value === null) return null;
  return (
    <div className={span2 ? "col-span-2" : undefined}>
      <span className="font-body text-xs text-text-secondary">{label}</span>
      <p className="mt-0.5 text-sm text-text-primary">{String(value)}</p>
    </div>
  );
}
