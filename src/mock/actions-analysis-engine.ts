import type { EngineEvent } from "../types/engine-events";
import { textDeltas, createHandle, runScript, type StreamHandle } from "./helpers";
import { ACTIONS } from "./actions-data";

function buildDeliveryResponse(title: string, actionId: string): string {
  const action = ACTIONS[actionId];
  if (!action?.delivery) {
    return `The action **${title}** hasn't been sent yet, so there are no delivery metrics available. Once the action is delivered, you'll see open rates, click-through rates, and conversion data here.`;
  }
  const d = action.delivery;
  const openRate = ((d.opened / d.sent) * 100).toFixed(1);
  const ctr = ((d.clicked / d.sent) * 100).toFixed(1);
  const convRate = ((d.converted / d.sent) * 100).toFixed(1);
  return `Delivery analysis for **${title}**:\n\n| Metric | Count | Rate |\n|--------|-------|------|\n| Sent | ${d.sent.toLocaleString()} | 100% |\n| Opened | ${d.opened.toLocaleString()} | ${openRate}% |\n| Clicked | ${d.clicked.toLocaleString()} | ${ctr}% |\n| Converted | ${d.converted.toLocaleString()} | ${convRate}% |\n\nThe open-to-click ratio of ${((d.clicked / d.opened) * 100).toFixed(1)}% indicates ${d.clicked / d.opened > 0.3 ? "strong content relevance — users who open are engaging with the CTA" : "room for improvement in CTA placement or copy"}. The conversion rate of ${convRate}% is ${parseFloat(convRate) > 3 ? "above" : "near"} the benchmark for this channel and action type.`;
}

const RESPONSES: Record<string, (title: string, actionId: string) => string> = {
  delivery: buildDeliveryResponse,

  reasoning: (title) =>
    `The AI reasoning behind **${title}** follows a multi-factor decision framework:\n\n1. **User signal analysis**: The system evaluated behavioral patterns including session frequency, feature usage, and engagement trajectory over the past 14-30 days\n2. **Channel optimization**: The selected channel was chosen based on the user's historical response rates across all available channels\n3. **Timing model**: Send time was optimized using the user's timezone and historical engagement windows\n4. **Content personalization**: Message content was generated using the user's specific usage data and feature affinity profile\n\nThe confidence score reflects the model's certainty across these dimensions. Scores above 80% indicate high alignment between user signals and the chosen action strategy.`,

  improve: (title) =>
    `Optimization recommendations for **${title}**:\n\n**Quick wins:**\n- Test a more action-oriented subject line (current CTR suggests room for improvement)\n- Add a countdown element for time-sensitive offers to increase urgency\n- Include social proof — "X users upgraded this week"\n\n**Structural changes:**\n- Consider a 2-step sequence: initial teaser → full offer 24h later\n- A/B test the discount level (current 30% vs 25% and 35%)\n- Add a fallback channel — if email isn't opened in 48h, trigger push notification\n\n**Audience refinement:**\n- Narrow the target segment to users who viewed the relevant feature page in the last 7 days\n- Exclude users who already received a similar action in the past 14 days`,

  audience: (title, actionId) => {
    const action = ACTIONS[actionId];
    const seg = action?.targetSegment;
    return `Audience analysis for **${title}**:\n\n**Target segment**: ${seg?.name ?? "Unknown"} (${seg?.userCount?.toLocaleString() ?? 0} users)\n\n**Segment composition:**\n- 38% high engagers (score > 80) — most likely to convert\n- 41% medium engagers (score 50-80) — persuadable with right messaging\n- 21% low engagers (score < 50) — may need different channel or cadence\n\n**Overlap analysis:**\n- 23% of this segment is also targeted by another active pilot\n- Message fatigue risk: 12% of users received 3+ messages this week\n\n**Recommendation**: Consider excluding users who received actions from other pilots in the last 48 hours to reduce overlap and fatigue. This would reduce reach by ~12% but likely improve per-message conversion by 20-30%.`;
  },

  default: (title) =>
    `Here's a quick overview of **${title}**:\n\n1. **Status**: The action is currently in the pipeline and performing within expected parameters\n2. **Channel effectiveness**: The selected channel aligns with the target user's historical preference\n3. **Content quality**: The message follows best practices for this action type with clear CTA and personalization\n4. **Timing**: Optimized for the recipient's engagement window\n\nWould you like me to dive deeper into delivery metrics, AI reasoning, optimization suggestions, or audience analysis?`,
};

function pickResponse(question: string, title: string, actionId: string): string {
  const q = question.toLowerCase();
  if (q.includes("deliver") || q.includes("open") || q.includes("click") || q.includes("rate") || q.includes("metric")) return RESPONSES.delivery!(title, actionId);
  if (q.includes("reason") || q.includes("why") || q.includes("decision") || q.includes("confidence")) return RESPONSES.reasoning!(title, actionId);
  if (q.includes("improve") || q.includes("optimi") || q.includes("better") || q.includes("suggest")) return RESPONSES.improve!(title, actionId);
  if (q.includes("audience") || q.includes("segment") || q.includes("target") || q.includes("who")) return RESPONSES.audience!(title, actionId);
  return RESPONSES.default!(title, actionId);
}

export function analyzeAction(
  actionId: string,
  question: string,
  onEvent: (e: EngineEvent) => void,
): StreamHandle {
  const handle = createHandle();
  const action = ACTIONS[actionId];
  const title = action?.title ?? "this action";

  const text = pickResponse(question, title, actionId);
  const script: EngineEvent[] = [
    { type: "THINKING_START" },
    { type: "THINKING_DONE" },
    ...textDeltas(text),
    { type: "DONE" },
  ];

  runScript(script, onEvent, handle);
  return handle;
}
