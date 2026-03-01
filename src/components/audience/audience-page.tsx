import { useState, useRef, useCallback } from "react";
import { useUIStore } from "../../stores/ui-store";
import { SEGMENTS } from "../../mock/audience-data";
import { analyzeAudience } from "../../mock/audience-analysis-engine";
import { SegmentSidebar } from "./segment-sidebar";
import { AudienceHealthBar } from "./audience-health-bar";
import { SegmentDashboard } from "./segment-dashboard";
import { MembersTable } from "./members-table";
import { AssistantMessage } from "../chat/assistant-message";
import { ThinkingIndicator } from "../chat/thinking-indicator";
import { useAutoScroll } from "../../hooks/use-auto-scroll";
import { useSmoothStream } from "../../hooks/use-smooth-stream";
import type { ThreadMessage, AgentStatus } from "../../types/thread";
import type { StreamHandle } from "../../mock/helpers";

export function AudiencePage() {
  const activeSegmentId = useUIStore((s) => s.activeSegmentId) ?? "all-users";
  const segment = SEGMENTS[activeSegmentId] ?? SEGMENTS["all-users"]!;

  const [messages, setMessages] = useState<ThreadMessage[]>([]);
  const [streamingText, setStreamingText] = useState("");
  const [agentStatus, setAgentStatus] = useState<AgentStatus>("idle");
  const [input, setInput] = useState("");
  const handleRef = useRef<StreamHandle | null>(null);

  const { displayed: smoothText } = useSmoothStream(streamingText);
  const hasChatContent = messages.length > 0 || agentStatus !== "idle";
  const { containerRef, handleScroll, scrollToBottom, scrollToTop } = useAutoScroll(
    [messages, smoothText, agentStatus],
    hasChatContent,
  );

  // Reset chat and scroll position when segment changes
  const prevSegmentRef = useRef(activeSegmentId);
  if (activeSegmentId !== prevSegmentRef.current) {
    prevSegmentRef.current = activeSegmentId;
    handleRef.current?.cancel();
    setMessages([]);
    setStreamingText("");
    setAgentStatus("idle");
    setInput("");
    scrollToTop();
  }

  const send = useCallback(() => {
    if (!input.trim() || agentStatus !== "idle") return;

    const question = input.trim();
    setInput("");

    const userMsg: ThreadMessage = {
      id: crypto.randomUUID(),
      role: "user",
      content: question,
      timestamp: new Date().toISOString(),
    };
    setMessages((prev) => [...prev, userMsg]);
    setStreamingText("");
    setAgentStatus("thinking");

    // Ensure chat scrolls into view when sending a follow-up
    requestAnimationFrame(() => scrollToBottom());

    let accText = "";

    // Count existing user messages to determine conversation turn index
    const turnIndex = messages.filter((m) => m.role === "user").length;

    const handle = analyzeAudience(activeSegmentId, question, (event) => {
      switch (event.type) {
        case "THINKING_START":
          setAgentStatus("thinking");
          break;
        case "THINKING_DONE":
          setAgentStatus("streaming");
          break;
        case "TEXT_DELTA":
          accText += event.text;
          setStreamingText(accText);
          break;
        case "TEXT_DONE":
          setMessages((prev) => [
            ...prev,
            {
              id: crypto.randomUUID(),
              role: "assistant",
              content: accText,
              timestamp: new Date().toISOString(),
            },
          ]);
          setStreamingText("");
          break;
        case "DONE":
          setAgentStatus("idle");
          break;
      }
    }, turnIndex);

    handleRef.current = handle;
  }, [input, activeSegmentId, agentStatus, messages]);

  return (
    <div className="flex h-full">
      {/* Segment sidebar */}
      <SegmentSidebar />

      {/* Main content */}
      <div className="flex min-w-0 flex-1 flex-col">
        {/* Scrollable content */}
        <div
          ref={containerRef}
          onScroll={handleScroll}
          className="flex-1 overflow-y-auto"
        >
          <div className="mx-auto max-w-6xl px-8 py-8">
            {/* Health metrics */}
            <div className="mb-6">
              <AudienceHealthBar />
            </div>

            {/* Segment dashboard */}
            <div className="mb-6">
              <SegmentDashboard segment={segment} />
            </div>

            {/* Members table */}
            <div className="mb-6">
              <div className="mb-3 text-[13px] font-semibold uppercase tracking-wider text-text-tertiary">
                Members
              </div>
              <MembersTable segmentId={activeSegmentId} />
            </div>

            {/* Chat messages */}
            {(messages.length > 0 || agentStatus !== "idle") && (
              <div className="mt-2 border-t border-border pt-6">
                <div className="mb-4 text-[13px] font-semibold uppercase tracking-wider text-text-tertiary">
                  Segment Q&A
                </div>
                <div className="flex flex-col gap-4">
                  {messages.map((msg) =>
                    msg.role === "user" ? (
                      <div key={msg.id} className="flex justify-end">
                        <div className="max-w-[80%] rounded-2xl rounded-br-md bg-brand px-4 py-2.5 text-[14px] text-white">
                          {msg.content}
                        </div>
                      </div>
                    ) : (
                      <AssistantMessage key={msg.id} message={msg} />
                    ),
                  )}

                  {agentStatus === "streaming" && smoothText && (
                    <AssistantMessage
                      message={{
                        id: "streaming",
                        role: "assistant",
                        content: smoothText,
                        timestamp: "",
                      }}
                      isStreaming
                    />
                  )}

                  {agentStatus === "thinking" && <ThinkingIndicator />}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Composer */}
        <div className="shrink-0 border-t border-border bg-surface px-8 py-4">
          <div className="mx-auto flex max-w-6xl items-center gap-3">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter" && !e.shiftKey) {
                  e.preventDefault();
                  send();
                }
              }}
              placeholder="Ask about this segment..."
              className="flex-1 rounded-xl border border-border bg-surface-secondary px-4 py-2.5 text-[14px] text-text-primary placeholder:text-text-tertiary outline-none transition-colors focus:border-brand-300 focus:ring-1 focus:ring-brand-200"
              disabled={agentStatus !== "idle"}
            />
            <button
              type="button"
              onClick={send}
              disabled={!input.trim() || agentStatus !== "idle"}
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand text-white transition-colors hover:bg-brand-600 disabled:opacity-40 disabled:cursor-not-allowed"
            >
              <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 12 3.269 3.125A59.769 59.769 0 0 1 21.485 12 59.768 59.768 0 0 1 3.27 20.875L5.999 12Zm0 0h7.5" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
