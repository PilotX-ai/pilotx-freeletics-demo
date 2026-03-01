import type { EngineEvent } from "../types/engine-events";

export function sleep(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export interface StreamHandle {
  cancelled: boolean;
  cancel: () => void;
}

export function createHandle(): StreamHandle {
  const handle: StreamHandle = {
    cancelled: false,
    cancel() {
      handle.cancelled = true;
    },
  };
  return handle;
}

/** Break text into TEXT_DELTA events (3 chars per chunk). */
export function textDeltas(text: string, chunkSize = 3): EngineEvent[] {
  const events: EngineEvent[] = [];
  for (let i = 0; i < text.length; i += chunkSize) {
    events.push({ type: "TEXT_DELTA", text: text.slice(i, i + chunkSize) });
  }
  events.push({ type: "TEXT_DONE" });
  return events;
}

/** Run a scripted list of events, calling onEvent for each with delays. */
export async function runScript(
  events: EngineEvent[],
  onEvent: (e: EngineEvent) => void,
  handle: StreamHandle,
  delayMs = 35,
): Promise<void> {
  for (const event of events) {
    if (handle.cancelled) return;
    onEvent(event);
    // TEXT_DELTA gets fast delay, others get a pause
    if (event.type === "TEXT_DELTA") {
      await sleep(delayMs);
    } else if (event.type === "TEXT_DONE") {
      await sleep(80);
    } else if (event.type === "ARTIFACT") {
      await sleep(200);
    } else if (event.type === "SIM_EVENT") {
      await sleep(400);
    } else if (event.type === "SIM_PROGRESS") {
      await sleep(100);
    } else {
      await sleep(120);
    }
  }
}
