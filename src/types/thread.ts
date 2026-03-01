import type { ArtifactKind } from "./artifacts";
import type { ChoiceOption } from "./engine-events";

export type MessageRole = "user" | "assistant" | "tool" | "status";

export interface ThreadMessage {
  id: string;
  role: MessageRole;
  content: string;
  timestamp: string;
  /** For tool messages */
  toolName?: string;
  toolArgs?: Record<string, unknown>;
  toolResult?: string;
  /** For artifact-notice messages */
  artifactKind?: ArtifactKind;
  /** For status messages */
  statusType?: "info" | "success" | "warning" | "error";
  /** Group key — assistant messages between user messages share the same group */
  groupId?: string;
}

export interface MessageGroup {
  id: string;
  role: "user" | "assistant";
  messages: ThreadMessage[];
}

export interface ChoicePrompt {
  id: string;
  question: string;
  options: ChoiceOption[];
}

export type AgentStatus = "idle" | "thinking" | "streaming" | "tool_calling";
