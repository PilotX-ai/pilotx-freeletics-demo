import type { RendererProps } from "../renderer-registry";

export function InstructionsRenderer({ data }: RendererProps) {
  const dos = (data.dos ?? []) as string[];
  const donts = (data.donts ?? []) as string[];

  return (
    <div className="space-y-3">
      {data.tone != null && (
        <div>
          <span className="font-body text-xs text-text-secondary">Tone</span>
          <p className="mt-0.5 text-sm text-text-primary">{String(data.tone)}</p>
        </div>
      )}

      {data.strategy != null && (
        <div>
          <span className="font-body text-xs text-text-secondary">Strategy</span>
          <p className="mt-0.5 text-sm text-text-primary">
            {String(data.strategy)}
          </p>
        </div>
      )}

      {dos.length > 0 && (
        <div>
          <span className="font-body text-xs text-text-secondary">Do</span>
          <ul className="mt-1 space-y-1">
            {dos.map((item, i) => (
              <li
                key={i}
                className="flex items-start gap-2 text-sm text-text-primary"
              >
                <span className="mt-1 shrink-0 text-success">+</span>
                {item}
              </li>
            ))}
          </ul>
        </div>
      )}

      {donts.length > 0 && (
        <div>
          <span className="font-body text-xs text-text-secondary">Don't</span>
          <ul className="mt-1 space-y-1">
            {donts.map((item, i) => (
              <li
                key={i}
                className="flex items-start gap-2 text-sm text-text-primary"
              >
                <span className="mt-1 shrink-0 text-error">-</span>
                {item}
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
