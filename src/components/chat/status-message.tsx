import type { ThreadMessage } from "../../types/thread";

const borderColors: Record<string, string> = {
  info: "border-info",
  success: "border-success",
  warning: "border-warning",
  error: "border-error",
};

export function StatusMessage({ message }: { message: ThreadMessage }) {
  const borderClass = borderColors[message.statusType ?? "info"] ?? "border-info";

  return (
    <div
      className={`border-l-3 ${borderClass} bg-surface-secondary rounded-r-[12px] px-3 py-2 text-[14px] text-text-secondary`}
    >
      {message.content}
    </div>
  );
}
