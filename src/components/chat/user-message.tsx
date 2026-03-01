import type { ThreadMessage } from "../../types/thread";

export function UserMessage({ message }: { message: ThreadMessage }) {
  return (
    <div className="flex justify-end">
      <div className="max-w-[80%] rounded-[12px] bg-brand-50 px-4 py-2.5 text-[14px] text-text-primary">
        {message.content}
      </div>
    </div>
  );
}
