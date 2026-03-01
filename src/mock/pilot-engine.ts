import type { EngineEvent } from "../types/engine-events";
import { createHandle, runScript, type StreamHandle } from "./helpers";
import * as scenarios from "./scenarios";

type EventCallback = (event: EngineEvent) => void;

// ─── Conversation phases ──────────────────────────────
type Phase =
  | "idle"
  | "goal_clarification"    // Agent proposed SMART goal, waiting for user
  | "segment_discovery"     // Agent proposed segment, waiting for user
  | "metric_discussion"     // Agent created goal artifact, discussing metric target
  | "holdout_discussion"    // Agent asked about holdout size
  | "channel_choice"        // Core artifacts created, waiting for channel choice
  | "complete"              // All artifacts done
  | "launched";

let phase: Phase = "idle";
let activeHandle: StreamHandle | null = null;

function cancelActive() {
  if (activeHandle) {
    activeHandle.cancel();
    activeHandle = null;
  }
}

async function run(events: EngineEvent[], onEvent: EventCallback): Promise<StreamHandle> {
  cancelActive();
  const handle = createHandle();
  activeHandle = handle;
  await runScript(events, onEvent, handle);
  return handle;
}

// ─── Public API ───────────────────────────────────────

/** User submitted initial goal — start clarification phase. */
export async function start(goal: string, onEvent: EventCallback): Promise<StreamHandle> {
  phase = "goal_clarification";
  return run(scenarios.goalClarificationEvents(goal), onEvent);
}

/** User sent a message during conversation. Engine responds based on current phase. */
export async function respond(userMessage: string, onEvent: EventCallback): Promise<StreamHandle> {
  const msg = userMessage.toLowerCase();

  switch (phase) {
    case "goal_clarification": {
      // User confirmed or adjusted the goal → move to segment discovery
      phase = "segment_discovery";
      return run(scenarios.segmentDiscoveryEvents(), onEvent);
    }

    case "segment_discovery": {
      // User confirmed segment → move to metric discussion
      phase = "metric_discussion";
      return run(scenarios.metricDiscussionEvents(), onEvent);
    }

    case "metric_discussion": {
      // User responded about metric target → move to holdout
      phase = "holdout_discussion";
      return run(scenarios.holdoutDiscussionEvents(), onEvent);
    }

    case "holdout_discussion": {
      // Extract holdout from user message, or default to 10%
      const holdoutMatch = msg.match(/(\d+)\s*%/);
      const holdout = holdoutMatch ? `${holdoutMatch[1]}%` : "10%";
      phase = "channel_choice";
      return run(scenarios.coreArtifactEvents(holdout), onEvent);
    }

    case "channel_choice": {
      // This shouldn't happen — channel choice comes via selectChoice
      // But if user types a channel name, handle it
      phase = "complete";
      return run(scenarios.postChannelEvents(userMessage), onEvent);
    }

    case "complete":
    case "launched": {
      // Post-completion: revision flow
      return run(scenarios.revisionEvents(userMessage), onEvent);
    }

    default:
      return run(scenarios.revisionEvents(userMessage), onEvent);
  }
}

/** User selected a choice button. */
export async function selectChoice(choice: string, onEvent: EventCallback): Promise<StreamHandle> {
  if (phase === "channel_choice") {
    phase = "complete";
    return run(scenarios.postChannelEvents(choice), onEvent);
  }
  // Non-channel phases: route through respond() to advance the phase machine
  return respond(choice, onEvent);
}

/** Run simulation. */
export async function simulate(onEvent: EventCallback): Promise<StreamHandle> {
  return run(scenarios.simulationEvents(), onEvent);
}

/** Launch pilot. */
export async function launch(onEvent: EventCallback): Promise<StreamHandle> {
  phase = "launched";
  return run(scenarios.launchEvents(), onEvent);
}

/** Cancel current operation. */
export function cancel(): void {
  cancelActive();
}

/** Reset engine state. */
export function reset(): void {
  cancelActive();
  phase = "idle";
}

/** Get current phase (for debugging). */
export function getPhase(): Phase {
  return phase;
}
