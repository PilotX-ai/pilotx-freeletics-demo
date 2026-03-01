import { cn } from "../../../lib/utils";
import type { RendererProps } from "../renderer-registry";

interface Source {
  name: string;
  type?: string;
  status?: string;
}

export function KnowledgeBaseRenderer({ data }: RendererProps) {
  const sources = (data.sources ?? []) as Source[];
  const tokens = (data.personalizationTokens ?? []) as string[];
  const restrictions = (data.restrictions ?? []) as string[];

  return (
    <div className="space-y-3">
      {sources.length > 0 && (
        <div>
          <span className="font-body text-xs text-text-secondary">Sources</span>
          <div className="mt-1 space-y-1.5">
            {sources.map((s, i) => (
              <div
                key={i}
                className="flex items-center justify-between rounded-[8px] bg-surface-secondary px-3 py-2"
              >
                <div className="text-sm text-text-primary">
                  {s.name}
                  {s.type && (
                    <span className="ml-2 text-xs text-text-tertiary">
                      {s.type}
                    </span>
                  )}
                </div>
                {s.status && <StatusBadge status={s.status} />}
              </div>
            ))}
          </div>
        </div>
      )}

      {tokens.length > 0 && (
        <div>
          <span className="font-body text-xs text-text-secondary">
            Personalization Tokens
          </span>
          <div className="mt-1 flex flex-wrap gap-1.5">
            {tokens.map((t, i) => (
              <span
                key={i}
                className="rounded-pill bg-brand-50 px-2.5 py-0.5 text-xs font-medium text-brand"
              >
                {t}
              </span>
            ))}
          </div>
        </div>
      )}

      {restrictions.length > 0 && (
        <div>
          <span className="font-body text-xs text-text-secondary">
            Restrictions
          </span>
          <ul className="mt-1 space-y-1">
            {restrictions.map((r, i) => (
              <li key={i} className="flex items-start gap-2 text-sm text-text-primary">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-error" />
                {r}
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}

function StatusBadge({ status }: { status: string }) {
  const isConnected = status.toLowerCase() === "connected";
  return (
    <span
      className={cn(
        "rounded-pill px-2 py-0.5 text-xs font-medium",
        isConnected
          ? "bg-green-50 text-success"
          : "bg-amber-50 text-warning",
      )}
    >
      {status}
    </span>
  );
}
