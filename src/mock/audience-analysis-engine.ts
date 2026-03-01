import type { EngineEvent } from "../types/engine-events";
import { textDeltas, createHandle, runScript, type StreamHandle } from "./helpers";
import { SEGMENTS } from "./audience-data";
import type { SegmentData } from "../types/audience";

function findByName(name: string): SegmentData {
  const found = Object.values(SEGMENTS).find((s) => s.name === name);
  return found ?? SEGMENTS["all-users"]!;
}

function buildGrowthResponse(name: string): string {
  const seg = findByName(name);
  const projected = Math.round(seg.userCount * 1.15).toLocaleString();
  return `The **${name}** segment has been growing steadily, driven by a combination of organic acquisition and improved retention. Week-over-week growth has been consistent at approximately +1.2% for the past month.\n\nKey growth drivers:\n- **Referral program** accounts for 34% of new entrants into this segment\n- **Feature adoption milestones** — users hitting the "aha moment" within 3 days are 2.8x more likely to qualify for this segment\n- **Channel effectiveness**: Push notifications drive the highest engagement lift (+18%) followed by in-app messages (+12%)\n\nProjection: At the current trajectory, this segment will reach approximately ${projected} users within 60 days.`;
}

function buildDefaultResponse(name: string): string {
  const seg = findByName(name);
  const trendLabel = seg.growth.trend === "up" ? "positive" : seg.growth.trend === "down" ? "declining" : "stable";
  return `Here's an overview of the **${name}** segment:\n\n1. **Size & growth**: The segment currently contains ${seg.userCount.toLocaleString()} users with a ${trendLabel} growth trend\n2. **Engagement distribution**: Engagement scores follow a bimodal distribution with peaks at ~35 and ~82\n3. **Active pilots**: ${seg.pilots.length} pilot(s) are currently targeting users in this segment\n4. **Channel preference**: In-app messaging shows the highest engagement rate for this cohort\n\nWould you like me to dive deeper into any specific aspect — churn risk, engagement patterns, or channel optimization?`;
}

const RESPONSES: Record<string, (segmentName: string) => string> = {
  churn: (name) =>
    `Looking at the **${name}** segment, the primary churn indicators are declining session frequency and reduced feature adoption. Users in this segment have dropped from an average of 4.2 sessions/week to 1.8 sessions/week over the past 14 days.\n\nThe strongest predictors of churn in this cohort:\n- **Session frequency drop > 50%** — correlates with 78% churn probability within 30 days\n- **Last feature interaction > 7 days ago** — 3.2x more likely to churn than active feature users\n- **Support ticket filed without resolution** — 2.1x churn multiplier\n\nThe Win-back Dormant pilot is currently targeting this segment. Early results show a 4% reactivation rate, primarily driven by the personalized in-app nudge sequence.\n\nWant me to break down the engagement patterns, or look at which channels work best for re-engaging this cohort?`,

  growth: buildGrowthResponse,

  engagement: (name) =>
    `Engagement analysis for **${name}** reveals distinct behavioral clusters within the segment:\n\n**High engagers (score > 80)**: 38% of the segment\n- Average 6.2 sessions/week\n- 72% feature adoption rate\n- Primary channel: in-app (52% of interactions)\n\n**Medium engagers (score 50-80)**: 41% of the segment\n- Average 3.1 sessions/week\n- 45% feature adoption rate\n- Primary channel: email (48% of interactions)\n\n**Low engagers (score < 50)**: 21% of the segment\n- Average 0.8 sessions/week\n- 18% feature adoption rate\n- Primary channel: push notifications (56% of interactions)\n\nThe most impactful intervention would be targeting medium engagers with in-app messages — this channel shows +23% higher conversion for this cohort compared to email.\n\nWant me to show the channel performance breakdown, or suggest an optimal outreach strategy?`,

  channel: (name) =>
    `Channel performance breakdown for **${name}**:\n\n| Channel | Reach | Open/View Rate | CTR | Conversion |\n|---------|-------|---------------|-----|------------|\n| Email | 89% | 34% | 12% | 4.2% |\n| In-App | 64% | 78% | 28% | 8.7% |\n| Push | 72% | 42% | 8% | 2.1% |\n| SMS | 45% | 88% | 6% | 3.8% |\n\nIn-app messages significantly outperform other channels for this segment on both CTR and conversion. However, email provides the broadest reach and works well for reactivation.\n\nRecommendation: Use a **tiered approach** — in-app for active users, email for users who haven't opened the app in 3+ days, and push as a final escalation before marking as at-risk.\n\nShould I put together a recommended action plan you can turn into a pilot?`,

  default: buildDefaultResponse,
};

// ─── Follow-up script for generic replies ("yes", "sure", "tell me more", etc.) ───

const FOLLOW_UP_CHAIN: ((name: string) => string)[] = [
  // Turn 1 follow-up → churn deep-dive
  (name) => {
    const seg = findByName(name);
    return `Diving into churn risk for **${name}**.\n\nOver the past 14 days, ${Math.round(seg.userCount * 0.32).toLocaleString()} users (32% of the segment) have shown at least two churn signals simultaneously. The breakdown:\n\n- **Session frequency drop > 50%** — affects 28% of the segment. These users went from 4.2 avg sessions/week to under 2. This is the single strongest predictor, correlating with a 78% churn probability within 30 days.\n- **Feature interaction gap > 7 days** — affects 19% of the segment. Users who stop exploring features are 3.2x more likely to churn than active feature users.\n- **Unresolved support tickets** — 6% of the segment has an open ticket older than 48 hours. This carries a 2.1x churn multiplier.\n\nThe existing "Win-back Dormant Users" pilot is running against a subset, with early results showing a 4% reactivation rate — mostly driven by personalized in-app nudges.\n\nWant me to show how engagement breaks down across different user clusters?`;
  },

  // Turn 2 follow-up → engagement clusters
  (name) => {
    return `Here's the engagement breakdown for **${name}**:\n\n**Cluster A — "Almost Gone" (score < 30)**: 21% of the segment\n- Average 0.8 sessions/week, down from 3.5 four weeks ago\n- Only 18% have interacted with any feature in the last 7 days\n- Most responsive to push notifications (56% of re-engagements come from push)\n- These users need an urgent, high-value touchpoint within the next 5 days\n\n**Cluster B — "Slipping" (score 30–55)**: 41% of the segment\n- Average 3.1 sessions/week, relatively stable but declining slowly\n- 45% feature adoption rate — they still use the product but less deeply\n- Email is the primary re-engagement channel (48% of interactions)\n- Best candidates for a "remind them what they love" approach\n\n**Cluster C — "Winnable" (score 55–82)**: 38% of the segment\n- Average 6.2 sessions/week — still engaged but showing early warning signs\n- 72% feature adoption — they use the product broadly\n- In-app messages work best here (52% of interactions)\n- A light-touch nudge about new or underused features could prevent further decline\n\nTargeting Cluster B with in-app messages shows +23% higher conversion vs email for this cohort. That's likely the highest-leverage move.\n\nShall I pull up the channel performance data so we can design the right outreach mix?`;
  },

  // Turn 3 follow-up → channel strategy + recommendation
  (name) => {
    return `Channel performance for **${name}** — with a recommended strategy:\n\n| Channel | Reach | Open/View | CTR | Conversion | Best For |\n|---------|-------|-----------|-----|------------|----------|\n| Email | 89% | 34% | 12% | 4.2% | Broad re-engagement |\n| In-App | 64% | 78% | 28% | 8.7% | Active user nudges |\n| Push | 72% | 42% | 8% | 2.1% | Urgent win-backs |\n| SMS | 45% | 88% | 6% | 3.8% | High-value accounts |\n\n**Recommended outreach strategy:**\n\n1. **Cluster C (Winnable)** → In-app message highlighting a feature they haven't tried. Predicted impact: +12% engagement lift.\n2. **Cluster B (Slipping)** → Email sequence with personalized "here's what you've been missing" content, followed by an in-app banner if no email open in 48h. Predicted impact: +8% reactivation.\n3. **Cluster A (Almost Gone)** → Push notification with a compelling hook, escalate to email with a personal touch. Predicted impact: +4% reactivation, with SMS as a final attempt for high-LTV users (> $300).\n\nWith this tiered approach, the projected overall impact is **+14–18% 30-day retention improvement** against a 10% holdout control group — well within the target range.\n\nWould you like me to turn this into a pilot configuration you can launch?`;
  },

  // Turn 4 follow-up → actionable pilot summary
  (name) => {
    const seg = findByName(name);
    return `Here's a ready-to-go pilot configuration based on our analysis of **${name}**:\n\n**Pilot: "${name} Recovery"**\n- **Goal**: Increase 30-day retention by 15% vs control\n- **Segment**: ${seg.userCount.toLocaleString()} users matching current criteria\n- **Holdout**: 10% control group (~${Math.round(seg.userCount * 0.1).toLocaleString()} users)\n- **Duration**: 30 days with checkpoints at Day 7, 14, 21\n\n**Channel sequence:**\n1. Day 0 — In-app banner for users with app session in last 3 days\n2. Day 1 — Email for users who haven't opened the app\n3. Day 3 — Push notification for non-responders\n4. Day 5 — SMS for high-LTV non-responders (LTV > $300)\n\n**Guardrails:**\n- Max 2 messages/week per user\n- Unsubscribe rate must stay below 2%\n- Auto-pause if complaint rate exceeds 0.1%\n- Quiet hours: 10pm–8am user local time\n\n**Predicted outcomes:**\n- Open rate: ~28%\n- CTR: ~5.2%\n- Reactivation rate: ~14%\n- Unsubscribe rate: ~0.8% (within guardrail)\n\nYou can head over to the **Pilot** tab to set this up, or I can keep digging into any specific aspect of this segment.`;
  },
];

function isGenericFollowUp(question: string): boolean {
  const q = question.toLowerCase().trim();
  const patterns = [
    /^y(es|ep|eah|a)?[.!]?$/,
    /^sure[.!]?$/,
    /^ok(ay)?[.!]?$/,
    /^go ahead[.!]?$/,
    /^please[.!]?$/,
    /^do it[.!]?$/,
    /^show me[.!]?$/,
    /^tell me more[.!]?$/,
    /^let'?s (see|go|do it)[.!]?$/,
    /^(dive|dig) (deeper|in)[.!]?$/,
    /^go (for it|on)[.!]?$/,
    /^absolutely[.!]?$/,
    /^sounds good[.!]?$/,
    /^(that'?d|that would) be (great|good|helpful)[.!]?$/,
    /^why not[.!?]?$/,
    /^(mm?hm|uh huh|yup)[.!]?$/,
  ];
  return patterns.some((p) => p.test(q));
}

function hasKeywordMatch(question: string): boolean {
  const q = question.toLowerCase();
  if (q.includes("churn") || q.includes("risk") || q.includes("leaving") || q.includes("cancel")) return true;
  if (q.includes("grow") || q.includes("increase") || q.includes("trend") || q.includes("trajectory")) return true;
  if (q.includes("engag") || q.includes("active") || q.includes("session") || q.includes("score")) return true;
  if (q.includes("channel") || q.includes("email") || q.includes("push") || q.includes("in-app") || q.includes("sms")) return true;
  return false;
}

function pickResponse(question: string, segmentName: string, turnIndex: number): string {
  // If the user typed a specific keyword, always use the keyword response
  if (hasKeywordMatch(question)) {
    const q = question.toLowerCase();
    if (q.includes("churn") || q.includes("risk") || q.includes("leaving") || q.includes("cancel")) return RESPONSES.churn!(segmentName);
    if (q.includes("grow") || q.includes("increase") || q.includes("trend") || q.includes("trajectory")) return RESPONSES.growth!(segmentName);
    if (q.includes("engag") || q.includes("active") || q.includes("session") || q.includes("score")) return RESPONSES.engagement!(segmentName);
    if (q.includes("channel") || q.includes("email") || q.includes("push") || q.includes("in-app") || q.includes("sms")) return RESPONSES.channel!(segmentName);
  }

  // For generic follow-ups ("yes", "sure", etc.), walk the scripted chain
  if (turnIndex > 0 && isGenericFollowUp(question)) {
    const chainIndex = Math.min(turnIndex - 1, FOLLOW_UP_CHAIN.length - 1);
    return FOLLOW_UP_CHAIN[chainIndex]!(segmentName);
  }

  // First message or unrecognized input → default overview
  return RESPONSES.default!(segmentName);
}

export function analyzeAudience(
  segmentId: string,
  question: string,
  onEvent: (e: EngineEvent) => void,
  turnIndex = 0,
): StreamHandle {
  const handle = createHandle();
  const segment = SEGMENTS[segmentId];
  const segmentName = segment?.name ?? "this segment";

  const text = pickResponse(question, segmentName, turnIndex);
  const script: EngineEvent[] = [
    { type: "THINKING_START" },
    { type: "THINKING_DONE" },
    ...textDeltas(text),
    { type: "DONE" },
  ];

  runScript(script, onEvent, handle);
  return handle;
}
