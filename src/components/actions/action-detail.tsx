import { useState } from "react";
import { cn } from "../../lib/utils";
import { useUIStore } from "../../stores/ui-store";
import { ACTIONS } from "../../mock/actions-data";
import { renderInlineMarkdown } from "../../lib/markdown";
import type { ActionData } from "../../types/actions";

type DetailTab = "preview" | "data" | "reasoning" | "customer";

const TABS: { key: DetailTab; label: string }[] = [
  { key: "preview", label: "Preview" },
  { key: "data", label: "Data" },
  { key: "reasoning", label: "AI Reasoning" },
  { key: "customer", label: "Customer" },
];

const STATUS_STYLES: Record<string, string> = {
  sent: "bg-emerald-50 text-emerald-700",
  scheduled: "bg-blue-50 text-blue-700",
  draft: "bg-gray-100 text-gray-600",
  cancelled: "bg-red-50 text-red-600",
};

const CHANNEL_STYLES: Record<string, string> = {
  email: "bg-blue-50 text-blue-600",
  "in-app": "bg-violet-50 text-violet-600",
  push: "bg-amber-50 text-amber-600",
  sms: "bg-emerald-50 text-emerald-600",
};

const CHANNEL_LABELS: Record<string, string> = {
  email: "Email",
  "in-app": "In-App",
  push: "Push",
  sms: "SMS",
};

const PRIORITY_STYLES: Record<string, string> = {
  high: "text-red-500",
  medium: "text-amber-500",
  low: "text-text-tertiary",
};

export function ActionDetail() {
  const activeActionId = useUIStore((s) => s.activeActionId);
  const [activeTab, setActiveTab] = useState<DetailTab>("preview");

  const action = activeActionId ? ACTIONS[activeActionId] : null;

  if (!action) {
    return (
      <div className="flex min-w-0 flex-1 h-full flex-col items-center justify-center gap-3 text-center">
        <svg className="h-10 w-10 text-text-tertiary/40" fill="none" viewBox="0 0 24 24" strokeWidth={1} stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 9v.906a2.25 2.25 0 0 1-1.183 1.981l-6.478 3.488M2.25 9v.906a2.25 2.25 0 0 0 1.183 1.981l6.478 3.488m8.839 2.51-4.66-2.51m0 0-1.023-.55a2.25 2.25 0 0 0-2.134 0l-1.022.55m0 0-4.661 2.51m16.5 1.615a2.25 2.25 0 0 1-2.25 2.25h-15a2.25 2.25 0 0 1-2.25-2.25V8.844a2.25 2.25 0 0 1 1.183-1.981l7.5-4.039a2.25 2.25 0 0 1 2.134 0l7.5 4.039a2.25 2.25 0 0 1 1.183 1.98V19.5Z" />
        </svg>
        <p className="text-[14px] font-medium text-text-secondary">Select an action to view details</p>
        <p className="text-[13px] text-text-tertiary">Choose an action from the list to see its preview, data, and AI reasoning</p>
      </div>
    );
  }

  return (
    <div className="flex min-w-0 flex-1 h-full flex-col">
      {/* Header */}
      <div className="shrink-0 border-b border-border px-6 py-4">
        <div className="flex items-start gap-3">
          <div className="min-w-0 flex-1">
            <div className="flex items-center gap-2">
              <h2 className="text-[18px] font-semibold text-text-primary">{action.title}</h2>
              <span className={cn("rounded-full px-2 py-0.5 text-[11px] font-semibold capitalize", STATUS_STYLES[action.status])}>
                {action.status}
              </span>
              <span className={cn("rounded-full px-2 py-0.5 text-[11px] font-medium", CHANNEL_STYLES[action.channel])}>
                {CHANNEL_LABELS[action.channel]}
              </span>
              <span className={cn("text-[11px] font-medium", PRIORITY_STYLES[action.priority])}>
                {action.priority === "high" && <HighPriorityIcon />}
              </span>
            </div>
            <div className="mt-1 text-[14px] text-text-secondary">
              From: {action.from.name} &lt;{action.from.email}&gt; &mdash; To: {action.to.name} &lt;{action.to.email}&gt;
            </div>
          </div>
          <span className="shrink-0 text-[13px] text-text-tertiary">{action.createdAt}</span>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex shrink-0 border-b border-border px-6">
        {TABS.map((tab) => (
          <button
            key={tab.key}
            type="button"
            onClick={() => setActiveTab(tab.key)}
            className={cn(
              "relative px-3 py-3 text-[14px] font-medium transition-colors",
              activeTab === tab.key
                ? "text-brand"
                : "text-text-tertiary hover:text-text-secondary",
            )}
          >
            {tab.label}
            {activeTab === tab.key && (
              <div className="absolute inset-x-0 bottom-0 h-0.5 bg-brand" />
            )}
          </button>
        ))}
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto p-6">
        {activeTab === "preview" && <PreviewTab action={action} />}
        {activeTab === "data" && <DataTab action={action} />}
        {activeTab === "reasoning" && <ReasoningTab action={action} />}
        {activeTab === "customer" && <CustomerTab action={action} />}
      </div>

      {/* Bottom actions */}
      <div className="shrink-0 border-t border-border px-6 py-3">
        <div className="flex items-center gap-2">
          {action.status === "scheduled" && (
            <button
              type="button"
              className="rounded-[8px] border border-red-200 px-3 py-1.5 text-[14px] font-medium text-red-600 transition-colors hover:bg-red-50"
            >
              Cancel Action
            </button>
          )}
          <div className="flex-1" />
          <button
            type="button"
            className="rounded-[8px] border border-border px-3 py-1.5 text-[14px] font-medium text-text-secondary transition-colors hover:bg-surface-hover"
          >
            Forward
          </button>
          <button
            type="button"
            className="rounded-[8px] bg-brand px-3 py-1.5 text-[14px] font-medium text-white transition-colors hover:bg-brand-600"
          >
            Reply
          </button>
        </div>
      </div>
    </div>
  );
}

/* ─── Preview Tab ─────────────────────────────── */

function PreviewTab({ action }: { action: ActionData }) {
  if (action.channel === "email") {
    return (
      <div className="mx-auto max-w-xl rounded-[12px] border border-border bg-white p-6">
        <div className="mb-4 border-b border-border pb-4">
          <div className="text-[13px] text-text-tertiary">
            <span className="font-medium text-text-secondary">From:</span> {action.from.name} &lt;{action.from.email}&gt;
          </div>
          <div className="mt-1 text-[13px] text-text-tertiary">
            <span className="font-medium text-text-secondary">To:</span> {action.to.name} &lt;{action.to.email}&gt;
          </div>
          <div className="mt-1 text-[13px] text-text-tertiary">
            <span className="font-medium text-text-secondary">Subject:</span> {action.title}
          </div>
        </div>
        <div
          className="prose-sm text-[14px] leading-relaxed text-text-primary"
          dangerouslySetInnerHTML={{ __html: formatBody(action.body) }}
        />
      </div>
    );
  }

  if (action.channel === "push") {
    return (
      <div className="mx-auto max-w-sm">
        <div className="rounded-[16px] border border-border bg-white p-4 shadow-card">
          <div className="flex items-start gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[10px] bg-brand text-white">
              <span className="text-[11px] font-bold">PX</span>
            </div>
            <div className="min-w-0 flex-1">
              <div className="flex items-center justify-between">
                <span className="text-[13px] font-semibold text-text-primary">PilotX</span>
                <span className="text-[10px] text-text-tertiary">now</span>
              </div>
              <p className="mt-0.5 text-[14px] leading-snug text-text-secondary">{action.body}</p>
            </div>
          </div>
        </div>
        <p className="mt-3 text-center text-[11px] text-text-tertiary">Push notification preview</p>
      </div>
    );
  }

  if (action.channel === "sms") {
    return (
      <div className="mx-auto max-w-sm">
        <div className="flex flex-col items-start gap-2">
          <div className="max-w-[85%] rounded-2xl rounded-tl-md bg-gray-100 px-4 py-2.5">
            <p className="text-[14px] leading-snug text-text-primary">{action.body}</p>
          </div>
          <span className="text-[10px] text-text-tertiary">SMS &middot; {action.createdAt}</span>
        </div>
        <p className="mt-3 text-center text-[11px] text-text-tertiary">SMS message preview</p>
      </div>
    );
  }

  // in-app
  return (
    <div className="mx-auto max-w-md">
      <div className="rounded-[12px] border border-border bg-white overflow-hidden">
        <div className="border-b border-border bg-brand-50 px-4 py-2.5">
          <div className="flex items-center gap-2">
            <div className="flex h-6 w-6 items-center justify-center rounded-[6px] bg-brand text-white">
              <span className="text-[8px] font-bold">PX</span>
            </div>
            <span className="text-[13px] font-semibold text-brand">PilotX</span>
          </div>
        </div>
        <div className="p-4">
          <div
            className="text-[14px] leading-relaxed text-text-primary"
            dangerouslySetInnerHTML={{ __html: formatBody(action.body) }}
          />
        </div>
      </div>
      <p className="mt-3 text-center text-[11px] text-text-tertiary">In-app message preview</p>
    </div>
  );
}

/* ─── Data Tab ────────────────────────────────── */

function DataTab({ action }: { action: ActionData }) {
  const ctx = action.customerContext;
  return (
    <div className="space-y-4">
      <div>
        <div className="mb-2 text-[13px] font-semibold uppercase tracking-wider text-text-tertiary">
          Collated Facts
        </div>
        <div className="rounded-[10px] border border-border bg-white p-4">
          <div className="grid grid-cols-2 gap-4">
            <DataField label="Lifetime Value" value={`$${ctx.ltv}`} />
            <DataField label="Engagement Score" value={`${ctx.engagementScore}/100`} trend={ctx.engagementTrend} />
            <DataField label="Last Seen" value={ctx.lastSeen} />
            <DataField label="Account Age" value={ctx.accountAge} />
          </div>
        </div>
      </div>

      <div>
        <div className="mb-2 text-[13px] font-semibold uppercase tracking-wider text-text-tertiary">
          Segments
        </div>
        <div className="flex flex-wrap gap-1.5">
          {ctx.segments.map((s) => (
            <span key={s} className="rounded-full bg-brand-50 px-2.5 py-1 text-[11px] font-medium text-brand">
              {s}
            </span>
          ))}
        </div>
      </div>

      <div>
        <div className="mb-2 text-[13px] font-semibold uppercase tracking-wider text-text-tertiary">
          Action Context
        </div>
        <div className="rounded-[10px] border border-border bg-white p-4">
          <div className="grid grid-cols-2 gap-4">
            <DataField label="Pilot" value={action.pilotName} />
            <DataField label="Channel" value={CHANNEL_LABELS[action.channel] ?? action.channel} />
            <DataField label="Priority" value={action.priority} />
            <DataField label="Target Segment" value={`${action.targetSegment.name} (${action.targetSegment.userCount.toLocaleString()})`} />
          </div>
        </div>
      </div>
    </div>
  );
}

function DataField({ label, value, trend }: { label: string; value: string; trend?: "up" | "down" | "flat" }) {
  return (
    <div>
      <div className="text-[11px] text-text-tertiary">{label}</div>
      <div className="mt-0.5 flex items-center gap-1.5 text-[14px] font-medium text-text-primary">
        {value}
        {trend && (
          <svg
            className={cn("h-3.5 w-3.5", trend === "up" ? "text-emerald-500" : trend === "down" ? "text-red-500" : "text-text-tertiary")}
            fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor"
          >
            {trend === "up" ? (
              <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 19.5l15-15m0 0H8.25m11.25 0v11.25" />
            ) : trend === "down" ? (
              <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 4.5l15 15m0 0V8.25m0 11.25H8.25" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" d="M5 12h14" />
            )}
          </svg>
        )}
      </div>
    </div>
  );
}

/* ─── AI Reasoning Tab ────────────────────────── */

function ReasoningTab({ action }: { action: ActionData }) {
  return (
    <div className="space-y-5">
      <div>
        <div className="mb-2 text-[13px] font-semibold uppercase tracking-wider text-text-tertiary">
          Why This Action?
        </div>
        <div
          className="rounded-[10px] border border-border bg-white p-5 text-[14px] leading-relaxed text-text-primary"
          dangerouslySetInnerHTML={{ __html: formatBody(action.aiReasoning) }}
        />
      </div>

      <div>
        <div className="mb-2 text-[13px] font-semibold uppercase tracking-wider text-text-tertiary">
          Confidence Score
        </div>
        <div className="rounded-[10px] border border-border bg-white p-4">
          <div className="flex items-center gap-3">
            <div className="flex-1">
              <div className="h-2 overflow-hidden rounded-full bg-gray-100">
                <div
                  className={cn(
                    "h-full rounded-full transition-all",
                    action.aiConfidence >= 80 ? "bg-emerald-500" : action.aiConfidence >= 60 ? "bg-amber-500" : "bg-red-400",
                  )}
                  style={{ width: `${action.aiConfidence}%` }}
                />
              </div>
            </div>
            <span className={cn(
              "text-[16px] font-semibold",
              action.aiConfidence >= 80 ? "text-emerald-600" : action.aiConfidence >= 60 ? "text-amber-600" : "text-red-500",
            )}>
              {action.aiConfidence}%
            </span>
          </div>
          <p className="mt-2 text-[13px] text-text-tertiary">
            {action.aiConfidence >= 80
              ? "High confidence — strong signal alignment across all decision factors"
              : action.aiConfidence >= 60
                ? "Moderate confidence — some decision factors have weaker signals"
                : "Low confidence — flagged for human review before sending"}
          </p>
        </div>
      </div>
    </div>
  );
}

/* ─── Customer Tab ────────────────────────────── */

function CustomerTab({ action }: { action: ActionData }) {
  const ctx = action.customerContext;

  return (
    <div className="space-y-4">
      {/* Profile card */}
      <div className="rounded-[10px] border border-border bg-white p-5">
        <div className="flex items-center gap-4">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-brand-50 text-[14px] font-bold text-brand">
            {action.to.name.split(" ").map((n) => n[0]).join("")}
          </div>
          <div>
            <div className="text-[16px] font-semibold text-text-primary">{action.to.name}</div>
            <div className="text-[14px] text-text-tertiary">{action.to.email}</div>
          </div>
        </div>
      </div>

      {/* Metrics */}
      <div className="grid grid-cols-2 gap-3">
        <MetricCard label="Engagement Score" value={`${ctx.engagementScore}`} subtitle="/100" trend={ctx.engagementTrend} />
        <MetricCard label="Lifetime Value" value={`$${ctx.ltv}`} />
        <MetricCard label="Last Seen" value={ctx.lastSeen} />
        <MetricCard label="Account Age" value={ctx.accountAge} />
      </div>

      {/* Segments */}
      <div>
        <div className="mb-2 text-[13px] font-semibold uppercase tracking-wider text-text-tertiary">
          Active Segments
        </div>
        <div className="flex flex-wrap gap-1.5">
          {ctx.segments.length > 0 ? ctx.segments.map((s) => (
            <span key={s} className="rounded-full bg-surface-hover px-2.5 py-1 text-[11px] font-medium text-text-secondary">
              {s}
            </span>
          )) : (
            <span className="text-[13px] text-text-tertiary">No segments</span>
          )}
        </div>
      </div>

      {/* Pilot */}
      <div>
        <div className="mb-2 text-[13px] font-semibold uppercase tracking-wider text-text-tertiary">
          Targeting Pilot
        </div>
        <span className="rounded-full bg-emerald-50 px-2.5 py-1 text-[11px] font-medium text-emerald-600">
          {action.pilotName}
        </span>
      </div>
    </div>
  );
}

function MetricCard({ label, value, subtitle, trend }: { label: string; value: string; subtitle?: string; trend?: "up" | "down" | "flat" }) {
  return (
    <div className="rounded-[10px] border border-border bg-white p-4">
      <div className="text-[11px] text-text-tertiary">{label}</div>
      <div className="mt-1 flex items-baseline gap-1">
        <span className="text-[18px] font-semibold text-text-primary">{value}</span>
        {subtitle && <span className="text-[13px] text-text-tertiary">{subtitle}</span>}
        {trend && (
          <svg
            className={cn("ml-1 h-3.5 w-3.5", trend === "up" ? "text-emerald-500" : trend === "down" ? "text-red-500" : "text-text-tertiary")}
            fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor"
          >
            {trend === "up" ? (
              <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 19.5l15-15m0 0H8.25m11.25 0v11.25" />
            ) : trend === "down" ? (
              <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 4.5l15 15m0 0V8.25m0 11.25H8.25" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" d="M5 12h14" />
            )}
          </svg>
        )}
      </div>
    </div>
  );
}

/* ─── Helpers ─────────────────────────────────── */

function formatBody(text: string): string {
  return renderInlineMarkdown(
    text.replace(/\n\n/g, "<br/><br/>").replace(/\n/g, "<br/>"),
  );
}

function HighPriorityIcon() {
  return (
    <svg className="inline h-4 w-4" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126ZM12 15.75h.007v.008H12v-.008Z" />
    </svg>
  );
}
