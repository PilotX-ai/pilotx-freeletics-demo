import { useState } from "react";
import { cn } from "../../lib/utils";
import { EVENTS } from "../../mock/integrations-data";

export function EventsView() {
  const [search, setSearch] = useState("");
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const filtered = EVENTS.filter((e) => {
    if (search && !e.name.toLowerCase().includes(search.toLowerCase())) return false;
    return true;
  });

  const totalVolume = EVENTS.reduce((sum, e) => sum + e.volume24h, 0);

  return (
    <div className="mx-auto max-w-4xl px-8 py-8">
      {/* Header */}
      <h1 className="mb-1 text-[20px] font-semibold text-text-primary">Events</h1>
      <p className="mb-5 text-[13px] text-text-tertiary">
        Auto-discovered event types from your data stream
      </p>

      {/* Search */}
      <div className="relative mb-4">
        <svg className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-text-tertiary" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" d="m21 21-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.607 10.607Z" />
        </svg>
        <input
          type="text"
          placeholder="Search events..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full rounded-lg border border-border bg-white py-2 pl-9 pr-3 text-[14px] text-text-primary placeholder:text-text-tertiary outline-none transition-colors focus:border-brand-300"
        />
      </div>

      {/* Table */}
      <div className="overflow-hidden rounded-xl border border-border bg-white">
        {/* Header row */}
        <div className="grid grid-cols-[1fr_100px_110px_100px] gap-3 border-b border-border bg-surface-secondary/50 px-4 py-2.5">
          <span className="text-[11px] font-semibold uppercase tracking-wider text-text-tertiary">Event Name</span>
          <span className="text-[11px] font-semibold uppercase tracking-wider text-text-tertiary">Properties</span>
          <span className="text-right text-[11px] font-semibold uppercase tracking-wider text-text-tertiary">Volume / 24h</span>
          <span className="text-right text-[11px] font-semibold uppercase tracking-wider text-text-tertiary">Last Seen</span>
        </div>

        {/* Rows */}
        {filtered.length === 0 ? (
          <div className="flex h-32 items-center justify-center">
            <p className="text-[13px] text-text-tertiary">No events match your search</p>
          </div>
        ) : (
          filtered.map((event) => (
            <div key={event.id}>
              <button
                type="button"
                onClick={() => setExpandedId(expandedId === event.id ? null : event.id)}
                className={cn(
                  "grid w-full grid-cols-[1fr_100px_110px_100px] gap-3 border-b border-border px-4 py-3 text-left transition-colors hover:bg-surface-hover",
                  expandedId === event.id && "bg-surface-hover",
                )}
              >
                <span className="flex items-center gap-2">
                  <svg className="h-3.5 w-3.5 shrink-0 text-text-tertiary" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" d={expandedId === event.id ? "m19.5 8.25-7.5 7.5-7.5-7.5" : "m8.25 4.5 7.5 7.5-7.5 7.5"} />
                  </svg>
                  <span className="truncate text-[13px] font-medium font-mono text-text-primary">{event.name}</span>
                </span>
                <span className="text-[13px] text-text-secondary">{event.propertyCount} props</span>
                <span className="text-right text-[13px] font-medium text-text-primary">{event.volume24h.toLocaleString()}</span>
                <span className="text-right text-[13px] text-text-tertiary">{event.lastSeen}</span>
              </button>

              {/* Expanded: property schema */}
              {expandedId === event.id && (
                <div className="border-b border-border bg-surface-secondary/30 px-4 py-3">
                  <div className="mb-2 text-[11px] font-semibold uppercase tracking-wider text-text-tertiary">
                    Properties
                  </div>
                  <div className="overflow-hidden rounded-lg border border-border bg-white">
                    <div className="grid grid-cols-[1fr_80px_1fr] gap-3 border-b border-border bg-surface-secondary/50 px-3 py-1.5">
                      <span className="text-[10px] font-semibold uppercase tracking-wider text-text-tertiary">Name</span>
                      <span className="text-[10px] font-semibold uppercase tracking-wider text-text-tertiary">Type</span>
                      <span className="text-[10px] font-semibold uppercase tracking-wider text-text-tertiary">Example</span>
                    </div>
                    {event.properties.map((prop) => (
                      <div key={prop.name} className="grid grid-cols-[1fr_80px_1fr] gap-3 border-b border-border px-3 py-2 last:border-b-0">
                        <span className="text-[12px] font-mono text-text-primary">{prop.name}</span>
                        <span className="text-[12px] text-text-secondary">{prop.type}</span>
                        <span className="truncate text-[12px] font-mono text-text-tertiary">{prop.example}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          ))
        )}
      </div>

      {/* Footer */}
      <div className="mt-3 text-[12px] text-text-tertiary">
        {filtered.length} event types &middot; {totalVolume.toLocaleString()} events in last 24h
      </div>
    </div>
  );
}
