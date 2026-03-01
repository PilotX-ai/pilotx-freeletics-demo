import type { EngineEvent } from "../types/engine-events";
import { textDeltas } from "./helpers";

// ─── Personas ─────────────────────────────────────────
const ava = { name: "Ava Chen", avatar: "AC", description: "Consistent athlete, 28, urban professional" };
const marco = { name: "Marco Silva", avatar: "MS", description: "Casual athlete, 35, missing workouts" };

// ═══════════════════════════════════════════════════════
// Phase 1: Goal Clarification (SMART)
// ═══════════════════════════════════════════════════════

export function goalClarificationEvents(rawGoal: string): EngineEvent[] {
  return [
    { type: "THINKING_START" },
    { type: "THINKING_DONE" },

    ...textDeltas(`Let me look at your past campaigns and benchmarks to sharpen this.`),

    { type: "TOOL_CALL_START", toolName: "searchKnowledgeBase", args: { query: rawGoal, sources: ["past campaigns", "industry benchmarks"] } },
    { type: "TOOL_CALL_RESULT", toolName: "searchKnowledgeBase", result: "Found 3 related campaigns: \"Hell Week Recovery\" (12% reactivation rate), \"New Year Resolutions\" (18% reactivation, 2.1% unsub), \"Journey Drop-off v2\" (9% reactivation, but lower unsub at 0.8%). Fitness industry avg for re-engagement: 10-15% reactivation." },

    { type: "TOOL_CALL_START", toolName: "searchExistingPilots", args: { query: "similar goals", status: "completed" } },
    { type: "TOOL_CALL_RESULT", toolName: "searchExistingPilots", result: "2 completed pilots found: \"Dropped Journey Revival\" — ran 4 weeks, hit 14% reactivation vs 10% target, 1.2% unsub. \"Consistency Recovery\" — ran 3 weeks, hit 11% reactivation, 0.9% unsub. Both used email + in-app channels." },

    ...textDeltas(`Here's a refined goal based on your data:\n\n**Re-engage high-value athletes (LTV > $200) showing drop-off signals — increase 30-day retention by 15% vs control.** Your best past campaign hit 14%, so this is ambitious but realistic with AI optimization. 30-day pilot with weekly checkpoints.`),

    {
      type: "CHOICE_PROMPT", id: "goal-confirm", question: "How does this goal look?", options: [
        { label: "Accept updated goal", action: "accept" },
        { label: "Update goal", action: "edit", prefill: "Re-engage high-value users (LTV > $200) showing churn signals — increase 30-day retention by 15% vs control" },
      ]
    },
  ];
}

// ═══════════════════════════════════════════════════════
// Phase 2: Segment Discovery
// ═══════════════════════════════════════════════════════

export function segmentDiscoveryEvents(): EngineEvent[] {
  return [
    ...textDeltas("Let me find the right audience from your existing segments."),

    { type: "TOOL_CALL_START", toolName: "searchSegments", args: { query: "high-value athletes, drop-off risk, declining consistency", limit: 5 } },
    { type: "TOOL_CALL_RESULT", toolName: "searchSegments", result: "Found 3 segments:\n• \"Consistent Athletes at Risk\" — 12,400 users, LTV > $300, weekly workouts dropped 40%+ in 14 days\n• \"High-LTV Dropped\" — 8,200 users, LTV > $200, no workout in 7-14 days\n• \"Consistency Drop-off\" — 15,600 users, any LTV, training score below 40" },

    { type: "TOOL_CALL_START", toolName: "analyzeSegmentOverlap", args: { segments: ["Consistent Athletes at Risk", "High-LTV Dropped"] } },
    { type: "TOOL_CALL_RESULT", toolName: "analyzeSegmentOverlap", result: "Overlap: 3,100 athletes are in both segments. Combined unique reach: 17,500 athletes. Recommended: merge criteria into a unified segment for cleaner targeting." },

    ...textDeltas(`I'd recommend **"High-Value Drop-off Risk"** — LTV > $200, training score dropped below 50, trained within last 30 days. **~18,400 athletes** match this criteria, combining the best of your existing segments.`),

    {
      type: "CHOICE_PROMPT", id: "segment-confirm", question: "Does this segment work?", options: [
        { label: "Accept segment", action: "accept" },
        { label: "Adjust criteria", action: "edit", prefill: "LTV > $200, engagement score below 50, active within 30 days" },
      ]
    },
  ];
}

// ═══════════════════════════════════════════════════════
// Phase 3: Metric Discussion + Goal Artifact
// ═══════════════════════════════════════════════════════

export function metricDiscussionEvents(): EngineEvent[] {
  return [
    ...textDeltas("Locking in the segment. Let me create the goal configuration."),

    {
      type: "ARTIFACT", kind: "goal", title: "Goal", data: {
        objective: "Re-engage high-value athletes showing drop-off signals before they cancel",
        targetMetric: "30-day retention rate",
        targetValue: "+15% vs control",
        successCriteria: "Statistically significant improvement in retention with <5% unsubscribe rate",
      }
    },

    ...textDeltas(`Primary metric: **30-day retention** with a target of **+15% vs control**. Guardrail: unsubscribe rate must stay under 2%. Secondary signals include open rate, CTR, and reactivation rate.`),

    {
      type: "CHOICE_PROMPT", id: "metric-confirm", question: "Happy with the metric setup?", options: [
        { label: "Looks good", action: "accept" },
        { label: "Change target", action: "edit", prefill: "+15% retention target, <2% unsubscribe guardrail" },
      ]
    },
  ];
}

// ═══════════════════════════════════════════════════════
// Phase 4: Holdout Discussion
// ═══════════════════════════════════════════════════════

export function holdoutDiscussionEvents(): EngineEvent[] {
  return [
    ...textDeltas(`I recommend a **10% holdout** (control group). With ~18,400 athletes that means ~16,500 in treatment and ~1,800 in control — enough for statistical significance within ~2 weeks.`),

    {
      type: "CHOICE_PROMPT", id: "holdout-confirm", question: "What holdout size works for you?", options: [
        { label: "10% sounds good", action: "accept" },
        { label: "5% holdout", action: "reply" },
        { label: "15% holdout", action: "reply" },
        { label: "Custom", action: "edit", prefill: "10% holdout" },
      ]
    },
  ];
}

// ═══════════════════════════════════════════════════════
// Phase 5: Core artifacts + Channel choice
// ═══════════════════════════════════════════════════════

export function coreArtifactEvents(holdout: string): EngineEvent[] {
  return [
    ...textDeltas(`Setting holdout to ${holdout}. Building out the pilot configuration now.`),

    {
      type: "ARTIFACT", kind: "trigger", title: "Trigger", data: {
        type: "behavioral",
        event: "training_score_drop",
        condition: "Training score drops below 40 (from 7-day rolling average)",
        cooldown: "72 hours between activations",
        holdout: `${holdout} control group`,
      }
    },

    { type: "TOOL_CALL_START", toolName: "indexKnowledgeSources", args: { types: ["brand guidelines", "product FAQ", "feature catalog"] } },
    { type: "TOOL_CALL_RESULT", toolName: "indexKnowledgeSources", result: "Indexed 3 sources: Brand Voice Guidelines (42 pages), Product FAQ (342 entries), Feature Catalog (128 features). All sources ready for AI reference." },

    {
      type: "ARTIFACT", kind: "knowledgeBase", title: "Knowledge Base", data: {
        sources: [
          { type: "document", name: "Brand Voice Guidelines", status: "indexed" },
          { type: "faq", name: "Training FAQ (342 entries)", status: "indexed" },
          { type: "catalog", name: "Workout Catalog", status: "indexed" },
        ],
        personalization: ["athlete.first_name", "athlete.favorite_workout", "athlete.fitness_level"],
        restrictions: ["No competitor mentions", "No discount offers above 20%", "Respectful re-engagement tone"],
      }
    },

    {
      type: "ARTIFACT", kind: "feedbacks", title: "Feedbacks", data: {
        metrics: [
          { name: "Open Rate", target: "> 25%", weight: 0.2 },
          { name: "Click-through Rate", target: "> 4%", weight: 0.3 },
          { name: "Reactivation Rate", target: "> 12%", weight: 0.4 },
          { name: "Unsubscribe Rate", target: "< 2%", weight: 0.1, guardrail: true },
        ],
        learningRate: "moderate",
        evaluationWindow: "7 days post-send",
      }
    },

    ...textDeltas(`Core config is ready — trigger, knowledge base, and feedback metrics are set. Now pick a **channel mix** for outreach.`),

    {
      type: "CHOICE_PROMPT", id: "channel-choice", question: "Which channel mix should the pilot use?", options: [
        { label: "Email + In-App", action: "accept" },
        { label: "Email + Push + In-App", action: "accept" },
        { label: "Email only", action: "accept" },
      ]
    },
  ];
}

// ═══════════════════════════════════════════════════════
// Phase 6: Post-channel-choice → remaining artifacts
// ═══════════════════════════════════════════════════════

export function postChannelEvents(choice: string): EngineEvent[] {
  const isMultiChannel = choice.includes("+");
  const channelList = choice.split(" + ").map((c) => c.trim());

  return [
    ...textDeltas(`${isMultiChannel ? "Multi-channel — great for 2-3x higher engagement." : "Email-only — clean and simple for a first pilot."} Finalizing everything now.`),

    {
      type: "ARTIFACT", kind: "channels", title: "Channels", data: {
        channels: channelList.map((ch) => ({
          name: ch,
          enabled: true,
          priority: ch === "Email" ? 1 : ch === "In-App" ? 2 : 3,
          config: ch === "Email"
            ? { fromName: "Your Brand", subjectLineAI: true, sendTimeOptimization: true }
            : ch === "Push"
              ? { rich: true, actionButtons: 2, quietHours: "22:00-08:00" }
              : { placement: "banner", dismissible: true, maxFrequency: "1/session" },
        })),
        sequencing: isMultiChannel ? "smart" : "single",
        fallbackOrder: channelList,
      }
    },

    {
      type: "ARTIFACT", kind: "instructions", title: "Instructions", data: {
        tone: "Motivating, personal, value-focused",
        strategy: "Remind athletes of why they started, highlight new workouts they haven't tried",
        dos: ["Reference specific past workouts", "Include a clear CTA for a quick workout", "Personalize subject lines", "A/B test creative variants"],
        donts: ["Sound desperate or pushy", "Offer blanket discounts", "Send during quiet hours", "Use ALL CAPS"],
        creativeVariants: 3,
      }
    },

    { type: "TOOL_CALL_START", toolName: "buildEligibilitySegment", args: { criteria: "LTV > $200, active within 30d, training < 50, no active pilot" } },
    { type: "TOOL_CALL_RESULT", toolName: "buildEligibilitySegment", result: "Segment built: 18,400 athletes match criteria. Verified no overlap with 2 currently active pilots. Email deliverability: 94% have valid email." },

    {
      type: "ARTIFACT", kind: "eligibility", title: "Eligibility", data: {
        segment: "High-Value Churn Risk",
        estimatedReach: 18400,
        criteria: [
          "LTV > $200",
          "Last workout within 30 days",
          "Training score < 50",
          "Not in another active pilot",
          "Has valid email on file",
        ],
        exclusions: ["Users with open support tickets", "Users who unsubscribed in last 90 days"],
      }
    },

    {
      type: "ARTIFACT", kind: "scheduling", title: "Scheduling", data: {
        frequency: "Max 2 messages per week per athlete",
        sendTimeOptimization: true,
        timezone: "Athlete local timezone",
        batchSize: "500 athletes per hour (ramp-up)",
        rampSchedule: ["Day 1: 5%", "Day 3: 25%", "Day 7: 100%"],
      }
    },

    {
      type: "ARTIFACT", kind: "activePeriod", title: "Active Period", data: {
        startDate: "Immediately on launch",
        endDate: "30 days after launch (auto-review)",
        autoRenew: false,
        reviewCheckpoints: ["Day 7", "Day 14", "Day 21"],
        pauseConditions: ["Unsubscribe rate > 3%", "Complaint rate > 0.1%"],
      }
    },

    ...textDeltas(`Pilot fully configured! All 9 blocks are set — goal, trigger, knowledge base, feedbacks, ${choice}, instructions, eligibility, scheduling, and active period. You can now **Simulate** to preview performance or **Launch** when ready.`),

    { type: "DONE" },
  ];
}

// ═══════════════════════════════════════════════════════
// Simulation
// ═══════════════════════════════════════════════════════

export function simulationEvents(): EngineEvent[] {
  return [
    { type: "SIM_START" },
    { type: "SIM_PROGRESS", progress: 5, phase: "synthesis" },

    { type: "SIM_EVENT", phase: "synthesis", persona: ava, content: "Analyzing Ava's profile: Consistent athlete with 40% drop in workouts over 2 weeks. Previously active 5x/week, now 1x/week. Completed 'Strength & Stamina' journey 3 months ago.", impact: "neutral" },
    { type: "SIM_PROGRESS", progress: 12, phase: "synthesis" },

    { type: "SIM_EVENT", phase: "synthesis", persona: marco, content: "Analyzing Marco's profile: Casual athlete showing early drop-off signals. Workout duration down 60%. Hasn't opened app in 5 days. Saved 2 bodyweight workouts from last month.", impact: "neutral" },
    { type: "SIM_PROGRESS", progress: 20, phase: "synthesis" },

    { type: "SIM_EVENT", phase: "planning", persona: ava, content: "Strategy for Ava: Lead with a short, intense God workout suggestion (she hasn't tried Prometheus). Personalize with her focus on core. Email first, follow up with in-app if no open in 48h.", impact: "neutral" },
    { type: "SIM_PROGRESS", progress: 30, phase: "planning" },

    { type: "SIM_EVENT", phase: "planning", persona: marco, content: "Strategy for Marco: Saved workout reminder approach — gentle nudge about the bodyweight workouts he saved. Push notification first (higher engagement for casual athletes), email fallback.", impact: "neutral" },
    { type: "SIM_PROGRESS", progress: 40, phase: "planning" },

    { type: "SIM_EVENT", phase: "action", persona: ava, content: "Sent email: \"Hey Ava, short on time? Try this quick 15-min core burner.\" Open rate prediction: 34%", impact: "positive", metric: "Open Rate", metricDelta: "+34%" },
    { type: "SIM_PROGRESS", progress: 55, phase: "action" },

    { type: "SIM_EVENT", phase: "action", persona: marco, content: "Sent push: \"Marco, the workouts you saved are still waiting! Just 20 mins to crush it.\" Tap rate prediction: 18%", impact: "positive", metric: "Click Rate", metricDelta: "+18%" },
    { type: "SIM_PROGRESS", progress: 65, phase: "action" },

    { type: "SIM_EVENT", phase: "action", persona: ava, content: "Ava opened email and clicked through. Triggered in-app welcome back banner with personalized workout.", impact: "positive", metric: "Reactivation", metricDelta: "+1 athlete" },
    { type: "SIM_PROGRESS", progress: 75, phase: "action" },

    { type: "SIM_EVENT", phase: "observation", persona: ava, content: "Ava completed 3 workouts in the next 48 hours. Training score recovered from 32 to 67. Predicted 30-day retention: 78%.", impact: "positive", metric: "Retention", metricDelta: "+78%" },
    { type: "SIM_PROGRESS", progress: 85, phase: "observation" },

    { type: "SIM_EVENT", phase: "observation", persona: marco, content: "Marco opened the app, viewed saved workouts, and completed a warm-up. Returned next day for a full session. Consistency stable but early.", impact: "positive", metric: "Conversion", metricDelta: "+1 workout" },
    { type: "SIM_PROGRESS", progress: 95, phase: "observation" },

    { type: "SIM_EVENT", phase: "observation", persona: ava, content: "Simulation complete. Projected overall metrics: +18% retention (vs 15% target), 28% open rate, 5.2% CTR, 0.8% unsubscribe (within guardrail).", impact: "positive", metric: "Overall", metricDelta: "+18% retention" },
    { type: "SIM_PROGRESS", progress: 100, phase: "observation" },

    { type: "SIM_DONE" },
  ];
}

// ═══════════════════════════════════════════════════════
// Revision (post-completion edits)
// ═══════════════════════════════════════════════════════

export function revisionEvents(userMessage: string): EngineEvent[] {
  const isHoldout = userMessage.toLowerCase().includes("holdout");
  const isTone = userMessage.toLowerCase().includes("tone") || userMessage.toLowerCase().includes("aggressive");

  if (isHoldout) {
    const match = userMessage.match(/(\d+)%/);
    const pct = match ? match[1] : "15";
    return [
      ...textDeltas(`Updated holdout to ${pct}%. Trigger artifact reflects the change.`),
      { type: "ARTIFACT_UPDATE", kind: "trigger", data: { holdout: `${pct}% control group` } },

      {
        type: "CHOICE_PROMPT", id: "revision-holdout", question: "How does this look?", options: [
          { label: "Looks good", action: "accept" },
          { label: "Change something else", action: "edit", prefill: "Change the " },
        ]
      },
    ];
  }

  if (isTone) {
    return [
      ...textDeltas("Switching tone to confident and direct while keeping it respectful. This tends to improve CTR for re-engagement."),
      { type: "ARTIFACT_UPDATE", kind: "instructions", data: { tone: "Confident, direct, value-driven" } },

      {
        type: "CHOICE_PROMPT", id: "revision-tone", question: "Happy with the updated tone?", options: [
          { label: "Looks good", action: "accept" },
          { label: "Change something else", action: "edit", prefill: "Change the " },
        ]
      },
    ];
  }

  return [
    ...textDeltas(`Got it — updating the configuration based on: "${userMessage}".`),
    { type: "STATUS", message: "Configuration updated based on your feedback", statusType: "success" },

    {
      type: "CHOICE_PROMPT", id: "revision-generic", question: "All good?", options: [
        { label: "Looks good", action: "accept" },
        { label: "Change something else", action: "edit", prefill: "Change the " },
      ]
    },
  ];
}

// ═══════════════════════════════════════════════════════
// Launch
// ═══════════════════════════════════════════════════════

export function launchEvents(): EngineEvent[] {
  return [
    { type: "THINKING_START" },
    { type: "THINKING_DONE" },
    ...textDeltas("Launching your pilot now! Ramping starts at 5% of eligible athletes and scales to full reach over 7 days. Checkpoints at Day 7, 14, and 21."),
    { type: "STATUS", message: "Pilot launched successfully!", statusType: "success" },
    { type: "LAUNCHED" },
    { type: "DONE" },
  ];
}
