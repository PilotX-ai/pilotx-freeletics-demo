import { cn } from "../../../lib/utils";
import type { RendererProps } from "../renderer-registry";

interface Channel {
  name: string;
  enabled?: boolean;
  priority?: number | string;
  config?: Record<string, unknown>;
}

export function ChannelsRenderer({ data }: RendererProps) {
  const channels = (data.channels ?? []) as Channel[];

  if (channels.length === 0) return null;

  return (
    <div className="space-y-2">
      {channels.map((ch, i) => (
        <div
          key={i}
          className={cn(
            "rounded-[8px] border border-border px-3 py-2.5",
            ch.enabled === false && "opacity-50",
          )}
        >
          <div className="flex items-center justify-between">
            <span className="text-sm font-medium text-text-primary">
              {ch.name}
            </span>
            <div className="flex items-center gap-2">
              {ch.priority !== undefined && (
                <span className="text-xs text-text-tertiary">
                  P{ch.priority}
                </span>
              )}
              <span
                className={cn(
                  "h-2 w-2 rounded-full",
                  ch.enabled !== false ? "bg-success" : "bg-text-tertiary",
                )}
              />
            </div>
          </div>
          {ch.config && Object.keys(ch.config).length > 0 && (
            <div className="mt-1.5 flex flex-wrap gap-x-4 gap-y-0.5">
              {Object.entries(ch.config).map(([key, val]) => (
                <span key={key} className="text-xs text-text-secondary">
                  {key}: <span className="text-text-primary">{String(val)}</span>
                </span>
              ))}
            </div>
          )}
        </div>
      ))}
    </div>
  );
}
