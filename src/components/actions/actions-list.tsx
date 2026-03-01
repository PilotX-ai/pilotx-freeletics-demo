import { useState, useMemo } from "react";
import { cn } from "../../lib/utils";
import { useUIStore } from "../../stores/ui-store";
import { ACTIONS, ACTION_ORDER } from "../../mock/actions-data";
import type { ActionData } from "../../types/actions";

const CHANNEL_COLORS: Record<string, { bg: string; text: string }> = {
  email: { bg: "bg-blue-50", text: "text-blue-600" },
  "in-app": { bg: "bg-violet-50", text: "text-violet-600" },
  push: { bg: "bg-amber-50", text: "text-amber-600" },
  sms: { bg: "bg-emerald-50", text: "text-emerald-600" },
};

const CHANNEL_LABELS: Record<string, string> = {
  email: "Email",
  "in-app": "In-App",
  push: "Push",
  sms: "SMS",
};

export function ActionsList({ pilotId }: { pilotId?: string } = {}) {
  const activeActionId = useUIStore((s) => s.activeActionId);
  const selectAction = useUIStore((s) => s.selectAction);
  const activeFilter = useUIStore((s) => s.activeActionFilter);
  const [collapsed, setCollapsed] = useState(false);

  const filtered = useMemo(() => {
    let actions = ACTION_ORDER.map((id) => ACTIONS[id]!);

    // When pilotId prop is provided, filter to that pilot and ignore global filter
    if (pilotId) {
      return actions.filter((a) => a.pilotId === pilotId);
    }

    if (activeFilter) {
      if (activeFilter.type === "pilot" && activeFilter.value !== "all") {
        actions = actions.filter((a) => a.pilotId === activeFilter.value);
      } else if (activeFilter.type === "status") {
        actions = actions.filter((a) => a.status === activeFilter.value);
      } else if (activeFilter.type === "channel") {
        actions = actions.filter((a) => a.channel === activeFilter.value);
      }
    }

    return actions;
  }, [pilotId, activeFilter]);

  if (collapsed) {
    return (
      <div className="flex h-full w-10 shrink-0 flex-col items-center border-r border-border bg-surface pt-3">
        <button
          type="button"
          onClick={() => setCollapsed(false)}
          className="flex h-7 w-7 items-center justify-center rounded-[8px] text-text-tertiary transition-colors hover:bg-surface-hover hover:text-text-primary"
          title="Expand actions list"
        >
          <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" d="m8.25 4.5 7.5 7.5-7.5 7.5" />
          </svg>
        </button>
        <span className="mt-3 text-[11px] font-medium text-text-tertiary [writing-mode:vertical-lr]">
          Actions ({filtered.length})
        </span>
      </div>
    );
  }

  return (
    <div className="flex h-full w-[320px] shrink-0 flex-col border-r border-border">
      {/* Header */}
      <div className="flex shrink-0 items-center justify-between border-b border-border px-4 py-3">
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setCollapsed(true)}
            className="flex h-6 w-6 items-center justify-center rounded-[6px] text-text-tertiary transition-colors hover:bg-surface-hover hover:text-text-primary"
            title="Collapse actions list"
          >
            <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5 8.25 12l7.5-7.5" />
            </svg>
          </button>
          <h2 className="text-[14px] font-semibold text-text-primary">Actions</h2>
        </div>
        <span className="text-[13px] text-text-tertiary">{filtered.length} items</span>
      </div>

      {/* List */}
      <div className="flex-1 overflow-y-auto">
        {filtered.length === 0 ? (
          <div className="flex h-48 items-center justify-center px-4">
            <p className="text-center text-[14px] text-text-tertiary">
              No actions match the current filter.
            </p>
          </div>
        ) : (
          filtered.map((action) => (
            <ActionItem
              key={action.id}
              action={action}
              active={activeActionId === action.id}
              onClick={() => selectAction(action.id)}
            />
          ))
        )}
      </div>
    </div>
  );
}

function ActionItem({
  action,
  active,
  onClick,
}: {
  action: ActionData;
  active: boolean;
  onClick: () => void;
}) {
  const colors = CHANNEL_COLORS[action.channel] ?? { bg: "bg-blue-50", text: "text-blue-600" };

  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        "flex w-full gap-2.5 border-b border-border/50 px-4 py-3 text-left transition-colors",
        active ? "bg-brand-50" : "hover:bg-surface-hover",
      )}
    >
      {/* Unread dot */}
      <div className="flex shrink-0 pt-1.5">
        <span
          className={cn(
            "h-2 w-2 rounded-full",
            action.unread ? "bg-brand" : "bg-transparent",
          )}
        />
      </div>

      {/* Content */}
      <div className="min-w-0 flex-1">
        <div className="flex items-start justify-between gap-2">
          <p
            className={cn(
              "truncate text-[14px] leading-snug",
              action.unread ? "font-semibold text-text-primary" : "font-medium text-text-primary",
            )}
          >
            {action.title}
          </p>
          {action.starred && (
            <svg className="h-3.5 w-3.5 shrink-0 text-amber-400" fill="currentColor" viewBox="0 0 24 24">
              <path d="M10.788 3.21c.448-1.077 1.976-1.077 2.424 0l2.082 5.006 5.404.434c1.164.093 1.636 1.545.749 2.305l-4.117 3.527 1.257 5.273c.271 1.136-.964 2.033-1.96 1.425L12 18.354 7.373 21.18c-.996.608-2.231-.29-1.96-1.425l1.257-5.273-4.117-3.527c-.887-.76-.415-2.212.749-2.305l5.404-.434 2.082-5.005Z" />
            </svg>
          )}
        </div>
        <p className="mt-0.5 truncate text-[13px] leading-snug text-text-tertiary">
          {action.description}
        </p>
        <div className="mt-1.5 flex items-center gap-2">
          <span className="text-[11px] text-text-tertiary">{action.createdAt}</span>
          <span className={cn("rounded-full px-1.5 py-0.5 text-[10px] font-medium", colors.bg, colors.text)}>
            {CHANNEL_LABELS[action.channel]}
          </span>
        </div>
      </div>
    </button>
  );
}
