import { motion } from "framer-motion";
import type { ThreadMessage } from "../../types/thread";
import { useUIStore } from "../../stores/ui-store";

export function ToolPreview({ message }: { message: ThreadMessage }) {
  const closePreview = useUIStore((s) => s.closePreview);

  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.2 }}
      className="flex h-full flex-col"
    >
      {/* Header */}
      <div className="flex items-center gap-2 border-b border-border px-4 py-3">
        <button
          type="button"
          onClick={closePreview}
          className="flex h-7 w-7 items-center justify-center rounded-[8px] text-text-tertiary transition-colors hover:bg-surface-hover hover:text-text-primary"
        >
          <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5 8.25 12l7.5-7.5" />
          </svg>
        </button>
        <div className="min-w-0 flex-1">
          <h3 className="truncate font-heading text-sm font-semibold text-text-primary">
            {message.toolName}
          </h3>
          <p className="text-[11px] text-text-tertiary">Tool Call</p>
        </div>
        {message.toolResult && (
          <span className="rounded-full bg-success/10 px-2.5 py-1 text-[11px] font-medium text-success">
            Completed
          </span>
        )}
      </div>

      {/* Body */}
      <div className="flex-1 space-y-4 overflow-y-auto p-4">
        {/* Args */}
        {message.toolArgs && Object.keys(message.toolArgs).length > 0 && (
          <div>
            <h4 className="mb-2 text-[11px] font-semibold uppercase tracking-wider text-text-tertiary">
              Arguments
            </h4>
            <div className="space-y-2">
              {Object.entries(message.toolArgs).map(([key, value]) => (
                <div key={key} className="rounded-[10px] border border-border bg-surface-secondary p-3">
                  <span className="font-mono text-[13px] font-medium text-brand">{key}</span>
                  <p className="mt-1 font-mono text-[13px] text-text-secondary">
                    {typeof value === "string" ? value : JSON.stringify(value, null, 2)}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Result */}
        {message.toolResult && (
          <div>
            <h4 className="mb-2 text-[11px] font-semibold uppercase tracking-wider text-text-tertiary">
              Result
            </h4>
            <div className="rounded-[10px] border border-border bg-surface-secondary p-3">
              <p className="whitespace-pre-wrap font-mono text-[13px] leading-relaxed text-text-primary">
                {message.toolResult}
              </p>
            </div>
          </div>
        )}

        {/* Pending state */}
        {!message.toolResult && (
          <div className="flex items-center gap-2 rounded-[10px] border border-border bg-surface-secondary p-3">
            <div className="h-2 w-2 animate-pulse rounded-full bg-brand" />
            <span className="text-[13px] text-text-secondary">Running...</span>
          </div>
        )}
      </div>
    </motion.div>
  );
}
