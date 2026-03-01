import { cn } from "../../../lib/utils";
import type { RendererProps } from "../renderer-registry";

interface Metric {
  name: string;
  target?: string | number;
  weight?: number;
  guardrail?: boolean;
}

export function FeedbacksRenderer({ data }: RendererProps) {
  const metrics = (data.metrics ?? []) as Metric[];

  if (metrics.length === 0) return null;

  return (
    <div className="overflow-hidden rounded-[8px] border border-border">
      <table className="w-full text-sm">
        <thead>
          <tr className="border-b border-border bg-surface-secondary">
            <th className="px-3 py-2 text-left text-xs font-medium text-text-secondary">
              Metric
            </th>
            <th className="px-3 py-2 text-left text-xs font-medium text-text-secondary">
              Target
            </th>
            <th className="px-3 py-2 text-right text-xs font-medium text-text-secondary">
              Weight
            </th>
          </tr>
        </thead>
        <tbody>
          {metrics.map((m, i) => (
            <tr
              key={i}
              className={cn(
                "border-b border-border last:border-b-0",
                m.guardrail && "bg-red-50/50",
              )}
            >
              <td className="px-3 py-2 text-text-primary">
                <span className="flex items-center gap-1.5">
                  {m.name}
                  {m.guardrail && (
                    <span className="rounded-pill bg-red-100 px-1.5 py-0.5 text-[10px] font-medium text-error">
                      guardrail
                    </span>
                  )}
                </span>
              </td>
              <td className="px-3 py-2 text-text-secondary">
                {m.target !== undefined ? String(m.target) : "--"}
              </td>
              <td className="px-3 py-2 text-right text-text-secondary">
                {m.weight !== undefined ? `${m.weight}` : "--"}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
