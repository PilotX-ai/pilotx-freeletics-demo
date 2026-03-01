import type { MessageGroup as MessageGroupType } from "../../types/thread";
import { UserMessage } from "./user-message";
import { AssistantMessage } from "./assistant-message";
import { ToolCallTrace } from "./tool-call-trace";
import { ArtifactNotice } from "./artifact-notice";
import { StatusMessage } from "./status-message";

export function MessageGroup({ group }: { group: MessageGroupType }) {
  if (group.role === "user") {
    return (
      <div className="space-y-2">
        {group.messages.map((msg) => (
          <UserMessage key={msg.id} message={msg} />
        ))}
      </div>
    );
  }

  return (
    <div className="space-y-3">
      {group.messages.map((msg) => {
        if (msg.role === "tool") {
          return <ToolCallTrace key={msg.id} message={msg} />;
        }
        if (msg.role === "status" && msg.artifactKind) {
          return <ArtifactNotice key={msg.id} message={msg} />;
        }
        if (msg.role === "status") {
          return <StatusMessage key={msg.id} message={msg} />;
        }
        return <AssistantMessage key={msg.id} message={msg} />;
      })}
    </div>
  );
}
