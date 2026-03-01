import type { ArtifactKind } from "./artifacts";
import type { SimulationPhase, Persona } from "./simulation";

export interface ChoiceOption {
  label: string;
  action: "accept" | "reply" | "edit";
  prefill?: string;
}

export type EngineEvent =
  | { type: "TEXT_DELTA"; text: string }
  | { type: "TEXT_DONE" }
  | { type: "THINKING_START" }
  | { type: "THINKING_DONE" }
  | { type: "TOOL_CALL_START"; toolName: string; args: Record<string, unknown> }
  | { type: "TOOL_CALL_RESULT"; toolName: string; result: string }
  | { type: "ARTIFACT"; kind: ArtifactKind; title: string; data: Record<string, unknown> }
  | { type: "ARTIFACT_UPDATE"; kind: ArtifactKind; data: Record<string, unknown> }
  | { type: "CHOICE_PROMPT"; id: string; question: string; options: ChoiceOption[] }
  | { type: "STATUS"; message: string; statusType?: "info" | "success" | "warning" | "error" }
  | { type: "SIM_START" }
  | { type: "SIM_EVENT"; phase: SimulationPhase; persona: Persona; content: string; impact?: "positive" | "neutral" | "negative"; metric?: string; metricDelta?: string }
  | { type: "SIM_PROGRESS"; progress: number; phase: SimulationPhase }
  | { type: "SIM_DONE" }
  | { type: "SIM_CANCELLED" }
  | { type: "LAUNCHED" }
  | { type: "DONE" };
