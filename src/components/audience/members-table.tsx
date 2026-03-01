import { useMemo } from "react";
import { cn } from "../../lib/utils";
import { CONTACTS } from "../../mock/audience-data";
import type { ContactRow } from "../../types/audience";

export function MembersTable({ segmentId }: { segmentId: string }) {
  const filtered = useMemo(
    () => CONTACTS.filter((c) => c.segments.includes(segmentId)),
    [segmentId],
  );

  return (
    <div className="rounded-[10px] border border-border bg-white">
      {/* Table header */}
      <div className="grid grid-cols-[1.5fr_0.7fr_0.9fr_0.8fr_1fr_1fr] gap-2 border-b border-border px-4 py-2.5">
        <HeaderCell>Name</HeaderCell>
        <HeaderCell>LTV</HeaderCell>
        <HeaderCell>Engagement</HeaderCell>
        <HeaderCell>Last Seen</HeaderCell>
        <HeaderCell>Segments</HeaderCell>
        <HeaderCell>Active Pilots</HeaderCell>
      </div>

      {/* Rows */}
      {filtered.map((contact) => (
        <ContactRowItem key={contact.id} contact={contact} />
      ))}

      {/* Footer */}
      <div className="border-t border-border px-4 py-2.5 text-[13px] text-text-tertiary">
        Showing {filtered.length} of {CONTACTS.length} users
      </div>
    </div>
  );
}

function HeaderCell({ children }: { children: React.ReactNode }) {
  return (
    <div className="text-[11px] font-semibold uppercase tracking-wider text-text-tertiary">
      {children}
    </div>
  );
}

function ContactRowItem({ contact }: { contact: ContactRow }) {
  return (
    <div className="grid grid-cols-[1.5fr_0.7fr_0.9fr_0.8fr_1fr_1fr] items-center gap-2 border-b border-border/50 px-4 py-2.5 transition-colors last:border-b-0 hover:bg-surface-hover">
      {/* Name + email */}
      <div className="min-w-0">
        <div className="truncate text-[14px] font-medium text-text-primary">
          {contact.name}
        </div>
        <div className="truncate text-[11px] text-text-tertiary">
          {contact.email}
        </div>
      </div>

      {/* LTV */}
      <div className="text-[14px] font-medium text-text-primary">
        ${contact.ltv}
      </div>

      {/* Engagement */}
      <div className="flex items-center gap-1.5">
        <span className="text-[14px] font-medium text-text-primary">
          {contact.engagementScore}
        </span>
        <TrendArrow trend={contact.engagementTrend} />
      </div>

      {/* Last Seen */}
      <div className="text-[13px] text-text-secondary">
        {contact.lastSeen}
      </div>

      {/* Segments */}
      <div className="flex flex-wrap gap-1">
        {contact.segments
          .filter((s) => s !== "all-users")
          .slice(0, 2)
          .map((s) => (
            <span
              key={s}
              className="truncate rounded-full bg-surface-hover px-2 py-0.5 text-[10px] font-medium text-text-secondary"
            >
              {formatSegmentName(s)}
            </span>
          ))}
        {contact.segments.filter((s) => s !== "all-users").length > 2 && (
          <span className="text-[10px] text-text-tertiary">
            +{contact.segments.filter((s) => s !== "all-users").length - 2}
          </span>
        )}
      </div>

      {/* Active Pilots */}
      <div className="flex flex-wrap gap-1">
        {contact.activePilots.length > 0 ? (
          contact.activePilots.map((p) => (
            <span
              key={p}
              className="truncate rounded-full bg-brand-50 px-2 py-0.5 text-[10px] font-medium text-brand"
            >
              {p}
            </span>
          ))
        ) : (
          <span className="text-[11px] text-text-tertiary">—</span>
        )}
      </div>
    </div>
  );
}

function TrendArrow({ trend }: { trend: "up" | "down" | "flat" }) {
  if (trend === "flat") {
    return (
      <svg className="h-3 w-3 text-text-tertiary" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" d="M5 12h14" />
      </svg>
    );
  }

  return (
    <svg
      className={cn("h-3 w-3", trend === "up" ? "text-emerald-500" : "text-red-500")}
      fill="none"
      viewBox="0 0 24 24"
      strokeWidth={2}
      stroke="currentColor"
    >
      {trend === "up" ? (
        <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 19.5l15-15m0 0H8.25m11.25 0v11.25" />
      ) : (
        <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 4.5l15 15m0 0V8.25m0 11.25H8.25" />
      )}
    </svg>
  );
}

function formatSegmentName(id: string): string {
  return id
    .split("-")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
}
