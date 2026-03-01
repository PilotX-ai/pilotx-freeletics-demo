import type { ThreadMessage } from "../../types/thread";
import { renderInlineMarkdown } from "../../lib/markdown";

interface AssistantMessageProps {
  message: ThreadMessage;
  isStreaming?: boolean;
}

export function AssistantMessage({ message }: AssistantMessageProps) {
  return (
    <div className="flex justify-start">
      <div
        className="max-w-[85%] text-[14px] leading-relaxed text-text-primary"
        dangerouslySetInnerHTML={{ __html: renderInlineMarkdown(message.content) }}
      />
    </div>
  );
}
