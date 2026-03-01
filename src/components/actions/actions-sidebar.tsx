import { useState, useRef, useEffect, useMemo } from "react";
import { cn } from "../../lib/utils";
import { useUIStore } from "../../stores/ui-store";
import { SEGMENTS, SEGMENT_ORDER, CONTACTS } from "../../mock/audience-data";
import { ACTION_PILOTS, ACTION_STATUS_FILTERS, ACTION_CHANNEL_FILTERS } from "../../mock/actions-data";
import type { ActionFilter } from "../../types/actions";

export function ActionsSidebar() {
  const activeFilter = useUIStore((s) => s.activeActionFilter);
  const setActionFilter = useUIStore((s) => s.setActionFilter);
  const selectedTargetSegments = useUIStore((s) => s.selectedTargetSegments);
  const setTargetSegments = useUIStore((s) => s.setTargetSegments);
  const selectedTargetUsers = useUIStore((s) => s.selectedTargetUsers);
  const setTargetUsers = useUIStore((s) => s.setTargetUsers);

  const [segmentSearch, setSegmentSearch] = useState("");
  const [userPickerOpen, setUserPickerOpen] = useState(false);
  const [userSearch, setUserSearch] = useState("");
  const pickerRef = useRef<HTMLDivElement>(null);

  // Close picker on outside click
  useEffect(() => {
    if (!userPickerOpen) return;
    function handleClick(e: MouseEvent) {
      if (pickerRef.current && !pickerRef.current.contains(e.target as Node)) {
        setUserPickerOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, [userPickerOpen]);

  const filteredSegments = useMemo(() => {
    const q = segmentSearch.toLowerCase();
    if (!q) return SEGMENT_ORDER;
    return SEGMENT_ORDER.filter((id) => {
      const seg = SEGMENTS[id];
      return seg && seg.name.toLowerCase().includes(q);
    });
  }, [segmentSearch]);

  const filteredContacts = useMemo(() => {
    const q = userSearch.toLowerCase();
    return CONTACTS.filter(
      (c) =>
        !selectedTargetUsers.includes(c.id) &&
        (c.name.toLowerCase().includes(q) || c.email.toLowerCase().includes(q)),
    );
  }, [userSearch, selectedTargetUsers]);

  const isFilterActive = (type: ActionFilter["type"], value: string) =>
    activeFilter?.type === type && activeFilter?.value === value;

  const toggleSegment = (id: string) => {
    if (selectedTargetSegments.includes(id)) {
      setTargetSegments(selectedTargetSegments.filter((s) => s !== id));
    } else {
      setTargetSegments([...selectedTargetSegments, id]);
    }
  };

  const removeUser = (id: string) => {
    setTargetUsers(selectedTargetUsers.filter((u) => u !== id));
  };

  const addUser = (id: string) => {
    setTargetUsers([...selectedTargetUsers, id]);
    setUserSearch("");
  };

  return (
    <div className="flex h-full w-[240px] shrink-0 flex-col overflow-y-auto border-r border-border bg-surface">
      {/* Targeting section */}
      <div className="px-3 pt-4">
        <SectionLabel>Targeting</SectionLabel>

        {/* Segments */}
        <div className="mt-3">
          <SubLabel>Segments</SubLabel>
          <input
            type="text"
            value={segmentSearch}
            onChange={(e) => setSegmentSearch(e.target.value)}
            placeholder="Search segments..."
            className="mt-1.5 w-full rounded-[6px] border border-border bg-white px-2.5 py-1.5 text-[12px] text-text-primary placeholder:text-text-tertiary outline-none focus:border-brand-300"
          />
          <div className="mt-1.5 flex flex-col gap-0.5">
            {filteredSegments.map((id) => {
              const seg = SEGMENTS[id]!;
              const active = selectedTargetSegments.includes(id);
              return (
                <button
                  key={id}
                  type="button"
                  onClick={() => toggleSegment(id)}
                  className={cn(
                    "flex w-full items-center gap-2 rounded-[8px] px-2 py-1.5 text-left transition-colors",
                    active
                      ? "bg-brand-50 text-brand"
                      : "text-text-secondary hover:bg-surface-hover hover:text-text-primary",
                  )}
                >
                  <span className="flex h-3.5 w-3.5 shrink-0 items-center justify-center">
                    {active ? <CheckIcon /> : <CircleIcon />}
                  </span>
                  <span className="min-w-0 flex-1 truncate text-[13px] font-medium">
                    {seg.name}
                  </span>
                  <span className="text-[10px] text-text-tertiary">
                    {seg.userCount.toLocaleString()}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Specific users */}
        <div className="mt-4">
          <SubLabel>Specific Users</SubLabel>
          <div className="mt-1">
            {selectedTargetUsers.length > 0 && (
              <div className="mb-1.5 flex flex-wrap gap-1">
                {selectedTargetUsers.map((uid) => {
                  const contact = CONTACTS.find((c) => c.id === uid);
                  if (!contact) return null;
                  return (
                    <span
                      key={uid}
                      className="inline-flex items-center gap-1 rounded-full bg-brand-50 px-2 py-0.5 text-[10px] font-medium text-brand"
                    >
                      {contact.name.split(" ")[0]}
                      <button
                        type="button"
                        onClick={() => removeUser(uid)}
                        className="ml-0.5 text-brand/60 transition-colors hover:text-brand"
                      >
                        <svg className="h-3 w-3" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M6 18 18 6M6 6l12 12" />
                        </svg>
                      </button>
                    </span>
                  );
                })}
              </div>
            )}

            {/* Inline picker */}
            <div ref={pickerRef} className="relative">
              <button
                type="button"
                onClick={() => setUserPickerOpen(!userPickerOpen)}
                className="flex items-center gap-1.5 rounded-[8px] px-2 py-1.5 text-[13px] font-medium text-text-tertiary transition-colors hover:bg-surface-hover hover:text-text-secondary"
              >
                <svg className="h-3 w-3" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
                </svg>
                Add user...
              </button>

              {userPickerOpen && (
                <div className="absolute left-0 top-full z-20 mt-1 w-[220px] rounded-[10px] border border-border bg-white shadow-lg">
                  <div className="border-b border-border p-2">
                    <input
                      type="text"
                      value={userSearch}
                      onChange={(e) => setUserSearch(e.target.value)}
                      placeholder="Search name or email..."
                      className="w-full rounded-[6px] border border-border bg-surface px-2.5 py-1.5 text-[13px] text-text-primary placeholder:text-text-tertiary outline-none focus:border-brand-300"
                      autoFocus
                    />
                  </div>
                  <div className="max-h-[200px] overflow-y-auto p-1">
                    {filteredContacts.length === 0 ? (
                      <div className="px-2 py-3 text-center text-[11px] text-text-tertiary">
                        No users found
                      </div>
                    ) : (
                      filteredContacts.slice(0, 8).map((contact) => (
                        <button
                          key={contact.id}
                          type="button"
                          onClick={() => addUser(contact.id)}
                          className="flex w-full items-center gap-2 rounded-[6px] px-2 py-1.5 text-left transition-colors hover:bg-surface-hover"
                        >
                          <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-brand-50 text-[9px] font-bold text-brand">
                            {contact.name.split(" ").map((n) => n[0]).join("")}
                          </div>
                          <div className="min-w-0 flex-1">
                            <div className="truncate text-[11px] font-medium text-text-primary">
                              {contact.name}
                            </div>
                            <div className="truncate text-[10px] text-text-tertiary">
                              {contact.email}
                            </div>
                          </div>
                          <div className="shrink-0 text-right">
                            <div className="text-[10px] font-medium text-text-secondary">
                              ${contact.ltv}
                            </div>
                            <div className="flex items-center gap-0.5 justify-end">
                              <span className="text-[9px] text-text-tertiary">{contact.engagementScore}</span>
                              <TrendArrowTiny trend={contact.engagementTrend} />
                            </div>
                          </div>
                        </button>
                      ))
                    )}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      <Divider />

      {/* Pilots */}
      <div className="px-3">
        <SectionLabel>Pilots</SectionLabel>
        <div className="mt-1.5 flex flex-col gap-0.5">
          {ACTION_PILOTS.map((p) => (
            <FilterButton
              key={p.id}
              label={p.name}
              count={p.count}
              active={isFilterActive("pilot", p.id)}
              onClick={() => setActionFilter({ type: "pilot", value: p.id })}
            />
          ))}
        </div>
      </div>

      {/* Status */}
      <div className="mt-4 px-3">
        <SectionLabel>Status</SectionLabel>
        <div className="mt-1.5 flex flex-col gap-0.5">
          {ACTION_STATUS_FILTERS.map((s) => (
            <FilterButton
              key={s.id}
              label={s.label}
              count={s.count}
              active={isFilterActive("status", s.id)}
              onClick={() => setActionFilter({ type: "status", value: s.id })}
              dot={STATUS_COLORS[s.id]}
            />
          ))}
        </div>
      </div>

      {/* Channels */}
      <div className="mt-4 px-3 pb-4">
        <SectionLabel>Channels</SectionLabel>
        <div className="mt-1.5 flex flex-col gap-0.5">
          {ACTION_CHANNEL_FILTERS.map((ch) => (
            <FilterButton
              key={ch.id}
              label={ch.label}
              count={ch.count}
              active={isFilterActive("channel", ch.id)}
              onClick={() => setActionFilter({ type: "channel", value: ch.id })}
              dot={ch.color}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

const STATUS_COLORS: Record<string, string> = {
  scheduled: "#3B82F6",
  sent: "#10B981",
  draft: "#9CA3AF",
  cancelled: "#EF4444",
};

function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <div className="text-[11px] font-semibold uppercase tracking-wider text-text-tertiary">
      {children}
    </div>
  );
}

function SubLabel({ children }: { children: React.ReactNode }) {
  return (
    <div className="text-[10px] font-medium uppercase tracking-wider text-text-tertiary">
      {children}
    </div>
  );
}

function Divider() {
  return <div className="mx-3 my-3 border-t border-border" />;
}

function FilterButton({
  label,
  count,
  active,
  onClick,
  dot,
}: {
  label: string;
  count: number;
  active: boolean;
  onClick: () => void;
  dot?: string;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        "flex w-full items-center gap-2 rounded-[8px] px-2 py-1.5 text-left transition-colors",
        active
          ? "bg-brand-50 text-brand"
          : "text-text-secondary hover:bg-surface-hover hover:text-text-primary",
      )}
    >
      {dot && (
        <span
          className="h-2 w-2 shrink-0 rounded-full"
          style={{ backgroundColor: dot }}
        />
      )}
      <span className="min-w-0 flex-1 truncate text-[13px] font-medium">{label}</span>
      <span className="shrink-0 text-[10px] text-text-tertiary">{count}</span>
    </button>
  );
}

function CheckIcon() {
  return (
    <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" d="m4.5 12.75 6 6 9-13.5" />
    </svg>
  );
}

function CircleIcon() {
  return (
    <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
      <circle cx="12" cy="12" r="9" />
    </svg>
  );
}

function TrendArrowTiny({ trend }: { trend: "up" | "down" | "flat" }) {
  if (trend === "flat") return null;
  return (
    <svg
      className={cn("h-2 w-2", trend === "up" ? "text-emerald-500" : "text-red-400")}
      fill="none"
      viewBox="0 0 24 24"
      strokeWidth={2.5}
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
