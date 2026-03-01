import { useState } from "react";
import { cn } from "../../lib/utils";
import { TRAITS } from "../../mock/integrations-data";
import type { TraitOrigin } from "../../types/integrations";

const ORIGIN_FILTERS: { key: TraitOrigin | "all"; label: string }[] = [
  { key: "all", label: "All" },
  { key: "default", label: "Default" },
  { key: "discovered", label: "Discovered" },
  { key: "computed", label: "Computed" },
];

const TYPE_STYLES: Record<string, string> = {
  string: "bg-blue-50 text-blue-700",
  number: "bg-emerald-50 text-emerald-700",
  boolean: "bg-purple-50 text-purple-700",
  datetime: "bg-amber-50 text-amber-700",
  enum: "bg-rose-50 text-rose-700",
};

const ORIGIN_STYLES: Record<string, string> = {
  default: "bg-surface-secondary text-text-secondary",
  discovered: "bg-blue-50 text-blue-600",
  computed: "bg-emerald-50 text-emerald-600",
};

export function TraitsView() {
  const [search, setSearch] = useState("");
  const [originFilter, setOriginFilter] = useState<TraitOrigin | "all">("all");
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const filtered = TRAITS.filter((t) => {
    if (originFilter !== "all" && t.origin !== originFilter) return false;
    if (search && !t.name.toLowerCase().includes(search.toLowerCase()) && !t.description.toLowerCase().includes(search.toLowerCase())) return false;
    return true;
  });

  return (
    <div className="mx-auto max-w-4xl px-8 py-8">
      {/* Header */}
      <div className="mb-1 flex items-center justify-between">
        <h1 className="text-[20px] font-semibold text-text-primary">Traits</h1>
        <button
          type="button"
          className="flex items-center gap-1.5 rounded-lg border border-border bg-white px-3 py-1.5 text-[13px] font-medium text-text-secondary transition-colors hover:border-brand-200 hover:text-text-primary"
        >
          <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
          </svg>
          Add Trait
        </button>
      </div>
      <p className="mb-5 text-[13px] text-text-tertiary">
        Properties that define your Person model
      </p>

      {/* Search */}
      <div className="relative mb-4">
        <svg className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-text-tertiary" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" d="m21 21-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.607 10.607Z" />
        </svg>
        <input
          type="text"
          placeholder="Search traits..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full rounded-lg border border-border bg-white py-2 pl-9 pr-3 text-[14px] text-text-primary placeholder:text-text-tertiary outline-none transition-colors focus:border-brand-300"
        />
      </div>

      {/* Filter pills */}
      <div className="mb-4 flex items-center gap-1.5">
        {ORIGIN_FILTERS.map((f) => (
          <button
            key={f.key}
            type="button"
            onClick={() => setOriginFilter(f.key)}
            className={cn(
              "rounded-full px-3 py-1 text-[12px] font-medium transition-colors",
              originFilter === f.key
                ? "bg-brand text-white"
                : "bg-white border border-border text-text-secondary hover:border-brand-200",
            )}
          >
            {f.label}
          </button>
        ))}
      </div>

      {/* Table */}
      <div className="overflow-hidden rounded-xl border border-border bg-white">
        {/* Header row */}
        <div className="grid grid-cols-[1fr_80px_100px_1fr] gap-3 border-b border-border bg-surface-secondary/50 px-4 py-2.5">
          <span className="text-[11px] font-semibold uppercase tracking-wider text-text-tertiary">Name</span>
          <span className="text-[11px] font-semibold uppercase tracking-wider text-text-tertiary">Type</span>
          <span className="text-[11px] font-semibold uppercase tracking-wider text-text-tertiary">Origin</span>
          <span className="text-[11px] font-semibold uppercase tracking-wider text-text-tertiary">Description</span>
        </div>

        {/* Rows */}
        {filtered.length === 0 ? (
          <div className="flex h-32 items-center justify-center">
            <p className="text-[13px] text-text-tertiary">No traits match your filter</p>
          </div>
        ) : (
          filtered.map((trait) => (
            <div key={trait.id}>
              <button
                type="button"
                onClick={() => setExpandedId(expandedId === trait.id ? null : trait.id)}
                className={cn(
                  "grid w-full grid-cols-[1fr_80px_100px_1fr] gap-3 border-b border-border px-4 py-3 text-left transition-colors hover:bg-surface-hover",
                  expandedId === trait.id && "bg-surface-hover",
                )}
              >
                <span className="truncate text-[13px] font-medium text-text-primary font-mono">{trait.name}</span>
                <span>
                  <span className={cn("inline-block rounded-md px-1.5 py-0.5 text-[11px] font-medium", TYPE_STYLES[trait.type])}>
                    {trait.type}
                  </span>
                </span>
                <span>
                  <span className={cn("inline-block rounded-md px-1.5 py-0.5 text-[11px] font-medium capitalize", ORIGIN_STYLES[trait.origin])}>
                    {trait.origin}
                  </span>
                </span>
                <span className="truncate text-[13px] text-text-secondary">{trait.description}</span>
              </button>

              {/* Expanded detail */}
              {expandedId === trait.id && (
                <div className="border-b border-border bg-surface-secondary/30 px-4 py-3">
                  <div className="grid grid-cols-2 gap-4 text-[13px]">
                    <div>
                      <span className="text-text-tertiary">Property name:</span>{" "}
                      <span className="font-mono text-text-primary">{trait.name}</span>
                    </div>
                    <div>
                      <span className="text-text-tertiary">Data type:</span>{" "}
                      <span className="text-text-primary">{trait.type}</span>
                    </div>
                    <div>
                      <span className="text-text-tertiary">Origin:</span>{" "}
                      <span className="capitalize text-text-primary">{trait.origin}</span>
                    </div>
                    {trait.examples && (
                      <div>
                        <span className="text-text-tertiary">Values:</span>{" "}
                        <span className="text-text-primary">{trait.examples.join(", ")}</span>
                      </div>
                    )}
                  </div>
                </div>
              )}
            </div>
          ))
        )}
      </div>

      {/* Footer */}
      <div className="mt-3 text-[12px] text-text-tertiary">
        Showing {filtered.length} of {TRAITS.length} traits
      </div>
    </div>
  );
}
