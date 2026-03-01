import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { cn } from "../../lib/utils";

/* ─── Checklist ──────────────────────────────── */

interface ChecklistItem {
  id: string;
  title: string;
  description: string;
  completed: boolean;
  icon: React.ReactNode;
  actionLabel?: string;
  onAction: () => void;
}

/* ─── Page ───────────────────────────────────── */

export function HomePage() {
  const navigate = useNavigate();
  const [expandedId, setExpandedId] = useState<string | null>("create-pilot");
  const items: ChecklistItem[] = [
    {
      id: "create-pilot",
      title: "Create your first Pilot and simulate in a Laboratory",
      description:
        "Achieve your first automated marketing goal by deploying a simulated intelligence agent.",
      completed: true,
      icon: <BoltIcon />,
      actionLabel: "Create pilot",
      onAction: () => navigate("/pilots/new"),
    },
    {
      id: "connect-system",
      title: "Connect your system",
      description:
        "Link your backend data sources to enable real-time operational insights.",
      completed: false,
      icon: <PlayIcon />,
      actionLabel: "Connect system",
      onAction: () => navigate("/integrations/install"),
    },
    {
      id: "configure-segments",
      title: "Configure audience segments",
      description:
        "Define your target demographics to tailor your Pilot agents performance.",
      completed: false,
      icon: <PlusCircleIcon />,
      actionLabel: "Configure segments",
      onAction: () => navigate("/audience"),
    },
    {
      id: "setup-channels",
      title: "Set up notification channels",
      description:
        "Configure email, push, and SMS delivery to reach your audience on the right channel.",
      completed: false,
      icon: <ChannelIcon />,
      actionLabel: "Set up channels",
      onAction: () => {},
    },
    {
      id: "switch-production",
      title: "Switch to your production workspace",
      description:
        "Move from sandbox to your live environment to start reaching real users.",
      completed: false,
      icon: <SwitchIcon />,
      actionLabel: "Switch workspace",
      onAction: () => navigate("/settings"),
    },
  ];

  const completedCount = items.filter((i) => i.completed).length;
  const totalCount = items.length;

  return (
    <div className="flex h-full flex-col overflow-y-auto">
      {/* Top bar */}
      <div className="flex shrink-0 items-center justify-end px-8 py-4">
        <button
          type="button"
          className="flex items-center gap-1.5 text-[13px] font-medium text-text-tertiary transition-colors hover:text-text-secondary"
        >
          <svg
            className="h-4 w-4"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth={1.5}
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M9.879 7.519c1.171-1.025 3.071-1.025 4.242 0 1.172 1.025 1.172 2.687 0 3.712-.203.179-.43.326-.67.442-.745.361-1.45.999-1.45 1.827v.75M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Zm-9 5.25h.008v.008H12v-.008Z"
            />
          </svg>
          Help
        </button>
      </div>

      {/* Content */}
      <div className="mx-auto w-full max-w-2xl px-8 pb-16">
        {/* Welcome */}
        <h1 className="text-[32px] font-bold tracking-tight text-text-primary">
          Welcome, Zelia!
        </h1>

        {/* Progress badge */}
        <div className="mt-4 flex items-center gap-3">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-brand px-3 py-1 text-[13px] font-semibold text-white">
            <svg
              className="h-3.5 w-3.5"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={2}
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="m3.75 13.5 10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75Z"
              />
            </svg>
            {completedCount} of {totalCount} tasks completed
          </span>
          <span className="text-[14px] text-text-secondary">
            Keep going to unlock the full potential of your PilotX.
          </span>
        </div>

        {/* ─── Setup wizard CTA ────────────── */}
        <button
          type="button"
          onClick={() => navigate("/setup")}
          className="mt-6 w-full rounded-[14px] border border-brand-200 bg-gradient-to-r from-brand-50 to-white p-5 text-left transition-all hover:shadow-md hover:border-brand-300"
        >
          <div className="flex items-center justify-between">
            <div>
              <div className="text-[15px] font-semibold text-text-primary">
                Get set up in minutes
              </div>
              <div className="mt-1 text-[13px] text-text-secondary">
                We'll personalize the setup to your tools and workflow — connect what you already use, skip what you don't need.
              </div>
            </div>
            <span className="animate-cta-glow flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-brand text-white">
              <svg className="animate-cta-nudge h-4 w-4" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5 21 12m0 0-7.5 7.5M21 12H3" />
              </svg>
            </span>
          </div>
          <div className="mt-3 flex gap-1.5 text-[12px] text-text-tertiary">
            <span>Personalized for you</span>
            <span>&middot;</span>
            <span>No code required for most users</span>
            <span>&middot;</span>
            <span>Connect in 2-5 min</span>
          </div>
        </button>

        {/* ─── Checklist section ─────────────── */}
        <div className="mt-8">
          <div className="flex items-center justify-between border-b border-border pb-3">
            <h2 className="text-[16px] font-semibold text-text-primary">
              Couple of things to do
            </h2>
            <span className="text-[13px] text-text-tertiary">
              {completedCount} of {totalCount} completed
            </span>
          </div>

          <div className="mt-4 flex flex-col gap-3">
            {items.map((item) => (
              <ChecklistCard
                key={item.id}
                item={item}
                expanded={expandedId === item.id}
                onToggle={() =>
                  setExpandedId(expandedId === item.id ? null : item.id)
                }
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

/* ─── Checklist Card ──────────────────────────── */

function ChecklistCard({
  item,
  expanded,
  onToggle,
}: {
  item: ChecklistItem;
  expanded: boolean;
  onToggle: () => void;
}) {
  return (
    <div
      className={cn(
        "rounded-[12px] border border-border bg-white transition-shadow",
        expanded && "shadow-sm",
      )}
    >
      {/* Row */}
      <button
        type="button"
        onClick={onToggle}
        className="flex w-full items-center gap-4 px-5 py-4 text-left"
      >
        {/* Check circle */}
        <span className="flex shrink-0">
          {item.completed ? (
            <span className="flex h-6 w-6 items-center justify-center rounded-full bg-brand text-white">
              <svg
                className="h-3.5 w-3.5"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth={2.5}
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="m4.5 12.75 6 6 9-13.5"
                />
              </svg>
            </span>
          ) : (
            <span className="flex h-6 w-6 items-center justify-center rounded-full border-2 border-border" />
          )}
        </span>

        {/* Text */}
        <div className="min-w-0 flex-1">
          <p
            className={cn(
              "text-[15px] font-semibold leading-snug",
              item.completed ? "text-text-primary" : "text-text-primary",
            )}
          >
            {item.title}
          </p>
          <p className="mt-0.5 text-[13px] leading-snug text-text-tertiary">
            {item.description}
          </p>
        </div>

        {/* Icon */}
        <span className="flex shrink-0 text-text-tertiary/50">
          {item.icon}
        </span>
      </button>

      {/* Expanded action */}
      {expanded && item.actionLabel && (
        <div className="border-t border-border/60 px-5 py-3.5 pl-[4.25rem]">
          <button
            type="button"
            onClick={item.onAction}
            className="inline-flex items-center gap-1.5 rounded-[8px] bg-brand px-4 py-2 text-[13px] font-semibold text-white transition-colors hover:bg-brand-600"
          >
            {item.actionLabel}
            <svg
              className="h-3.5 w-3.5"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={2}
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M13.5 4.5 21 12m0 0-7.5 7.5M21 12H3"
              />
            </svg>
          </button>
        </div>
      )}
    </div>
  );
}

/* ─── Icons ────────────────────────────────────── */

function BoltIcon() {
  return (
    <svg
      className="h-6 w-6"
      fill="none"
      viewBox="0 0 24 24"
      strokeWidth={1.5}
      stroke="currentColor"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="m3.75 13.5 10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75Z"
      />
    </svg>
  );
}

function PlayIcon() {
  return (
    <svg
      className="h-6 w-6"
      fill="none"
      viewBox="0 0 24 24"
      strokeWidth={1.5}
      stroke="currentColor"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M5.25 5.653c0-.856.917-1.398 1.667-.986l11.54 6.347a1.125 1.125 0 0 1 0 1.972l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"
      />
    </svg>
  );
}

function PlusCircleIcon() {
  return (
    <svg
      className="h-6 w-6"
      fill="none"
      viewBox="0 0 24 24"
      strokeWidth={1.5}
      stroke="currentColor"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M12 9v6m3-3H9m12 0a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z"
      />
    </svg>
  );
}

function ChannelIcon() {
  return (
    <svg
      className="h-6 w-6"
      fill="none"
      viewBox="0 0 24 24"
      strokeWidth={1.5}
      stroke="currentColor"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M14.857 17.082a23.848 23.848 0 0 0 5.454-1.31A8.967 8.967 0 0 1 18 9.75V9A6 6 0 0 0 6 9v.75a8.967 8.967 0 0 1-2.312 6.022c1.733.64 3.56 1.085 5.455 1.31m5.714 0a24.255 24.255 0 0 1-5.714 0m5.714 0a3 3 0 1 1-5.714 0"
      />
    </svg>
  );
}

function SwitchIcon() {
  return (
    <svg
      className="h-6 w-6"
      fill="none"
      viewBox="0 0 24 24"
      strokeWidth={1.5}
      stroke="currentColor"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M7.5 21 3 16.5m0 0L7.5 12M3 16.5h13.5m0-13.5L21 7.5m0 0L16.5 12M21 7.5H7.5"
      />
    </svg>
  );
}
