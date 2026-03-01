import type { ThreadMessage } from "../../types/thread";
import { useUIStore } from "../../stores/ui-store";

export function ToolCallTrace({ message }: { message: ThreadMessage }) {
  const hasResult = !!message.toolResult;
  const openPreview = useUIStore((s) => s.openPreview);

  return (
    <button
      type="button"
      onClick={() => openPreview({ type: "tool", message })}
      className="flex w-full items-center gap-2 rounded-[10px] border border-border bg-surface-secondary px-3 py-2 text-left text-[14px] font-mono text-text-secondary transition-colors hover:border-brand-200 hover:bg-brand-50/40"
    >
      {/* tool icon */}
      <svg
        className="h-3.5 w-3.5 shrink-0 text-text-tertiary"
        fill="none"
        viewBox="0 0 24 24"
        strokeWidth={2}
        stroke="currentColor"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M11.42 15.17 17.25 21A2.652 2.652 0 0 0 21 17.25l-5.877-5.877M11.42 15.17l2.496-3.03c.317-.384.74-.626 1.208-.766M11.42 15.17l-4.655 5.653a2.548 2.548 0 1 1-3.586-3.586l6.837-5.63m5.108-.233c.55-.164 1.163-.188 1.743-.14a4.5 4.5 0 0 0 4.486-6.336l-3.276 3.277a3.004 3.004 0 0 1-2.25-2.25l3.276-3.276a4.5 4.5 0 0 0-6.336 4.486c.091 1.076-.071 2.264-.904 2.95l-.102.085"
        />
      </svg>
      <span className="font-medium text-brand">{message.toolName}</span>
      {message.toolArgs && Object.keys(message.toolArgs).length > 0 && (
        <span className="truncate text-text-tertiary">
          ({Object.keys(message.toolArgs).join(", ")})
        </span>
      )}
      {hasResult && (
        <span className="ml-auto rounded-full bg-success/10 px-2 py-0.5 text-[11px] text-success">
          done
        </span>
      )}
      {/* open chevron */}
      <svg
        className="ml-auto h-3.5 w-3.5 shrink-0 text-text-tertiary"
        fill="none"
        viewBox="0 0 24 24"
        strokeWidth={2}
        stroke="currentColor"
      >
        <path strokeLinecap="round" strokeLinejoin="round" d="m8.25 4.5 7.5 7.5-7.5 7.5" />
      </svg>
    </button>
  );
}
