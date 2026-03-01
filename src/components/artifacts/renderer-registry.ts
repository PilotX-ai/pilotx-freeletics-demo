import type { ComponentType } from "react";
import type { ArtifactKind } from "../../types/artifacts";
import { GoalRenderer } from "./renderers/goal-renderer";
import { TriggerRenderer } from "./renderers/trigger-renderer";
import { KnowledgeBaseRenderer } from "./renderers/knowledge-base-renderer";
import { ChannelsRenderer } from "./renderers/channels-renderer";
import { FeedbacksRenderer } from "./renderers/feedbacks-renderer";
import { InstructionsRenderer } from "./renderers/instructions-renderer";
import { EligibilityRenderer } from "./renderers/eligibility-renderer";
import { SchedulingRenderer } from "./renderers/scheduling-renderer";
import { ActivePeriodRenderer } from "./renderers/active-period-renderer";

export interface RendererProps {
  data: Record<string, unknown>;
}

const registry: Record<ArtifactKind, ComponentType<RendererProps>> = {
  goal: GoalRenderer,
  trigger: TriggerRenderer,
  knowledgeBase: KnowledgeBaseRenderer,
  channels: ChannelsRenderer,
  feedbacks: FeedbacksRenderer,
  instructions: InstructionsRenderer,
  eligibility: EligibilityRenderer,
  scheduling: SchedulingRenderer,
  activePeriod: ActivePeriodRenderer,
};

export function getRenderer(
  kind: ArtifactKind,
): ComponentType<RendererProps> | null {
  return registry[kind] ?? null;
}
