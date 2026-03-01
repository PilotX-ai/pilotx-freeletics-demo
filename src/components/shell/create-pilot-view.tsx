import { useThreadStore } from "../../stores/thread-store";
import { ThreadPanel } from "../chat/thread-panel";
import { GoalStarter } from "../starter/goal-starter";

export function CreatePilotView() {
  const hasStarted = useThreadStore((s) => s.messages.length > 0);
  return hasStarted ? <ThreadPanel /> : <GoalStarter />;
}
