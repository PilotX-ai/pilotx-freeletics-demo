import type { EngineEvent } from "../types/engine-events";
import { textDeltas, createHandle, runScript, type StreamHandle } from "./helpers";
import { PILOTS } from "./pilot-data";

const RESPONSES: Record<string, (pilotName: string) => string> = {
  conversion: (name) =>
    `Looking at **${name}**, the conversion rate is being driven primarily by the email channel, which accounts for ~62% of conversions. The in-app nudge contributes another 28%, with push notifications at 10%.\n\nThe strongest conversion signal comes from users who engaged with at least 2 touchpoints within the first 48 hours. Single-touch users convert at roughly half the rate.\n\nI'd recommend increasing the weight on the in-app nudge for users who haven't opened the initial email within 24 hours — this audience segment shows 3.2x higher click-through on in-app compared to a second email.`,

  unsubscribe: (name) =>
    `The unsubscribe rate for **${name}** is within healthy bounds overall, but there's a notable spike among users who received more than 3 messages in a 7-day window.\n\nBreaking it down by cohort:\n- **1-2 messages/week**: 0.2% unsub rate\n- **3 messages/week**: 0.8% unsub rate\n- **4+ messages/week**: 2.1% unsub rate\n\nThe frequency cap is currently set to 4 per week. Reducing it to 3 would likely cut unsubscribes by ~40% with minimal impact on conversion, since the marginal lift from the 4th message is only +0.3%.`,

  performance: (name) =>
    `**${name}** is showing strong statistical significance (p < 0.01) in the treatment vs. holdback comparison. The treatment group is outperforming holdback consistently across all 14 days of the experiment.\n\nKey observations:\n- The lift has been **accelerating** — the first week averaged +4.2pp over holdback, while the second week averaged +7.1pp\n- This suggests the pilot is finding better-performing message variants over time through its optimization loop\n- The holdback group shows a flat trajectory, confirming the lift is incremental rather than a market-wide trend.`,

  funnel: (name) =>
    `Analyzing the funnel for **${name}**, the biggest drop-off is between **Opened → Clicked** (about 50% loss at that step). This is typical but suggests the email content or CTA could be stronger.\n\nComparison with industry benchmarks:\n- Open rate is **above average** (40% vs. 32% benchmark)\n- Click-through rate is **at benchmark** (16% vs. 15%)\n- Conversion from click is **strong** (50% vs. 38% benchmark)\n\nThe highest-leverage improvement would be testing new CTA copy and button placement in the email template. Even a 2pp improvement in click rate would translate to ~300 additional conversions per month.`,

  default: (name) =>
    `Based on the current data for **${name}**, here's a summary of key insights:\n\n1. **The pilot is performing well** relative to the holdback group, with statistically significant lift\n2. **Channel mix** is skewed toward email — consider diversifying to in-app and push for better coverage\n3. **Frequency management** is important — monitor the unsubscribe rate if you increase message volume\n4. **The optimization loop is working** — conversion trends are improving week-over-week\n\nWould you like me to dive deeper into any specific aspect of the pilot's performance?`,
};

function pickResponse(question: string, pilotName: string): string {
  const q = question.toLowerCase();
  if (q.includes("convert") || q.includes("conversion") || q.includes("low")) return RESPONSES.conversion!(pilotName);
  if (q.includes("unsub") || q.includes("opt-out") || q.includes("opt out")) return RESPONSES.unsubscribe!(pilotName);
  if (q.includes("perform") || q.includes("lift") || q.includes("treatment") || q.includes("holdback")) return RESPONSES.performance!(pilotName);
  if (q.includes("funnel") || q.includes("drop")) return RESPONSES.funnel!(pilotName);
  return RESPONSES.default!(pilotName);
}

export function analyze(
  pilotId: string,
  question: string,
  onEvent: (e: EngineEvent) => void,
): StreamHandle {
  const handle = createHandle();
  const pilot = PILOTS[pilotId];
  const pilotName = pilot?.name ?? "this pilot";

  const text = pickResponse(question, pilotName);
  const script: EngineEvent[] = [
    { type: "THINKING_START" },
    { type: "THINKING_DONE" },
    ...textDeltas(text),
    { type: "DONE" },
  ];

  runScript(script, onEvent, handle);
  return handle;
}
