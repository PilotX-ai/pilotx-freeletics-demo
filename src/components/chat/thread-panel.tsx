import { useThreadStore } from "../../stores/thread-store";
import { useAutoScroll } from "../../hooks/use-auto-scroll";
import { useSmoothStream } from "../../hooks/use-smooth-stream";
import { MessageGroup } from "./message-group";
import { ThinkingIndicator } from "./thinking-indicator";
import { ChoiceButtons } from "./choice-buttons";
import { AssistantMessage } from "./assistant-message";
import { ThreadComposer } from "./thread-composer";
import { ActionBar } from "../shell/action-bar";

export function ThreadPanel() {
  const messages = useThreadStore((s) => s.messages);
  const streamingText = useThreadStore((s) => s.streamingText);
  const agentStatus = useThreadStore((s) => s.agentStatus);
  const activeChoice = useThreadStore((s) => s.activeChoice);
  const getMessageGroups = useThreadStore((s) => s.getMessageGroups);

  const { displayed, isStreaming } = useSmoothStream(streamingText);
  const { containerRef, handleScroll } = useAutoScroll([messages, displayed]);

  const groups = getMessageGroups();

  return (
    <div className="flex h-full flex-col bg-surface">
      {/* Scrollable messages — centered box */}
      <div
        ref={containerRef}
        onScroll={handleScroll}
        className="flex-1 overflow-y-auto"
      >
        <div className="mx-auto w-full max-w-3xl space-y-6 px-5 py-6">
          {groups.map((group) => (
            <MessageGroup key={group.id} group={group} />
          ))}

          {displayed && (
            <AssistantMessage
              message={{
                id: "__streaming",
                role: "assistant",
                content: displayed,
                timestamp: "",
              }}
              isStreaming={isStreaming}
            />
          )}

          {/* Thinking indicator: visible the entire time the agent is working */}
          {agentStatus !== "idle" && <ThinkingIndicator />}

          {activeChoice && <ChoiceButtons choice={activeChoice} />}
        </div>
      </div>

      {/* ActionBar — always pinned between scroll area and composer */}
      <ActionBar />

      {/* Composer — centered box */}
      <div className="border-t border-border bg-surface">
        <div className="mx-auto w-full max-w-3xl">
          <ThreadComposer />
        </div>
      </div>
    </div>
  );
}
