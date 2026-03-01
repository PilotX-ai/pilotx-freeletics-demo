export type ArtifactKind =
  | "goal"
  | "trigger"
  | "knowledgeBase"
  | "channels"
  | "feedbacks"
  | "instructions"
  | "eligibility"
  | "scheduling"
  | "activePeriod";

export const ARTIFACT_LABELS: Record<ArtifactKind, string> = {
  goal: "Goal",
  trigger: "Trigger",
  knowledgeBase: "Knowledge Base",
  channels: "Channels",
  feedbacks: "Feedbacks",
  instructions: "Instructions",
  eligibility: "Eligibility",
  scheduling: "Scheduling",
  activePeriod: "Active Period",
};

/** Display order for artifact cards in the right panel. */
export const BLOCK_ORDER: ArtifactKind[] = [
  "goal",
  "trigger",
  "knowledgeBase",
  "feedbacks",
  "channels",
  "instructions",
  "eligibility",
  "scheduling",
  "activePeriod",
];

export interface ArtifactCard {
  kind: ArtifactKind;
  title: string;
  data: Record<string, unknown>;
  createdAt: string;
  updatedAt: string;
}
