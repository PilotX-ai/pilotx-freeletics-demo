import { useState } from "react";
import { cn } from "../../lib/utils";
import { RELATIONSHIPS, MODELS } from "../../mock/integrations-data";
import type { RelationshipData, RelationshipType } from "../../types/integrations";

const CARDINALITY_LABELS: Record<RelationshipType, string> = {
  one_to_one: "One-to-One",
  one_to_many: "One-to-Many",
  many_to_one: "Many-to-One",
};

const TYPE_STYLES: Record<string, string> = {
  collection: "bg-blue-50 text-blue-700",
  single: "bg-purple-50 text-purple-700",
  group: "bg-teal-50 text-teal-700",
  segment: "bg-amber-50 text-amber-700",
  person: "bg-rose-50 text-rose-700",
  event: "bg-orange-50 text-orange-700",
};

const AVAILABLE_MODELS = [
  { name: "Person", type: "person" as const },
  ...MODELS.map((m) => ({ name: m.name, type: m.type })),
  { name: "Events", type: "event" as const },
];

export function RelationshipsView() {
  const [search, setSearch] = useState("");
  const [showCreate, setShowCreate] = useState(false);

  const explicit = RELATIONSHIPS.filter((r) => !r.isImplicit);
  const filtered = explicit.filter((r) => {
    if (!search) return true;
    const q = search.toLowerCase();
    return (
      r.name.toLowerCase().includes(q) ||
      r.sourceModelName.toLowerCase().includes(q) ||
      r.targetModelName.toLowerCase().includes(q)
    );
  });

  return (
    <div className="mx-auto max-w-4xl px-8 py-8">
      {/* Header */}
      <div className="mb-1 flex items-center justify-between">
        <h1 className="text-[20px] font-semibold text-text-primary">Relationships</h1>
        <button
          type="button"
          onClick={() => setShowCreate(!showCreate)}
          className="flex items-center gap-1.5 rounded-lg border border-border bg-white px-3 py-1.5 text-[13px] font-medium text-text-secondary transition-colors hover:border-brand-200 hover:text-text-primary"
        >
          <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
          </svg>
          Create Relationship
        </button>
      </div>
      <p className="mb-5 text-[13px] text-text-tertiary">
        Explicit relationships between your models, persons, and events.
        Implicit relationships (e.g. all events &rarr; Person) are handled automatically.
      </p>

      {/* Create form */}
      {showCreate && <CreateRelationshipForm onClose={() => setShowCreate(false)} />}

      {/* Search */}
      {!showCreate && (
        <>
          <div className="relative mb-4">
            <svg className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-text-tertiary" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" d="m21 21-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.607 10.607Z" />
            </svg>
            <input
              type="text"
              placeholder="Search relationships..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full rounded-lg border border-border bg-white py-2 pl-9 pr-3 text-[14px] text-text-primary placeholder:text-text-tertiary outline-none transition-colors focus:border-brand-300"
            />
          </div>

          {/* Relationship list */}
          <div className="space-y-3">
            {filtered.length === 0 ? (
              <div className="flex h-32 items-center justify-center rounded-xl border border-border bg-white">
                <p className="text-[13px] text-text-tertiary">
                  {explicit.length === 0 ? "No relationships defined yet" : "No relationships match your search"}
                </p>
              </div>
            ) : (
              filtered.map((rel) => <RelationshipCard key={rel.id} relationship={rel} />)
            )}
          </div>

          <div className="mt-3 text-[12px] text-text-tertiary">
            {filtered.length} of {explicit.length} relationships
          </div>
        </>
      )}
    </div>
  );
}

/* ─── Relationship Card ────────────────────────── */

function RelationshipCard({ relationship: r }: { relationship: RelationshipData }) {
  const [expanded, setExpanded] = useState(false);

  return (
    <div className="overflow-hidden rounded-xl border border-border bg-white">
      <button
        type="button"
        onClick={() => setExpanded(!expanded)}
        className={cn("flex w-full items-start gap-3 p-4 text-left transition-colors hover:bg-surface-hover", expanded && "bg-surface-hover")}
      >
        {/* Icon */}
        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-surface-secondary text-text-tertiary">
          <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" d="M13.19 8.688a4.5 4.5 0 0 1 1.242 7.244l-4.5 4.5a4.5 4.5 0 0 1-6.364-6.364l1.757-1.757m13.35-.622 1.757-1.757a4.5 4.5 0 0 0-6.364-6.364l-4.5 4.5a4.5 4.5 0 0 0 1.242 7.244" />
          </svg>
        </span>

        <div className="min-w-0 flex-1">
          {/* Source → Target */}
          <div className="flex items-center gap-2 text-[14px]">
            <span className="font-semibold text-text-primary">{r.sourceModelName}</span>
            <span className={cn("rounded-md px-1.5 py-0.5 text-[10px] font-medium capitalize", TYPE_STYLES[r.sourceModelType])}>
              {r.sourceModelType}
            </span>
            <svg className="h-3.5 w-3.5 text-text-tertiary" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5 21 12m0 0-7.5 7.5M21 12H3" />
            </svg>
            <span className="font-semibold text-text-primary">{r.targetModelName}</span>
            <span className={cn("rounded-md px-1.5 py-0.5 text-[10px] font-medium capitalize", TYPE_STYLES[r.targetModelType])}>
              {r.targetModelType}
            </span>
          </div>

          {/* Name & cardinality */}
          <div className="mt-1 flex items-center gap-3 text-[12px] text-text-tertiary">
            <span className="font-mono">{r.name}</span>
            <span>&middot;</span>
            <span>{CARDINALITY_LABELS[r.relationshipType]}</span>
            {r.description && (
              <>
                <span>&middot;</span>
                <span className="text-text-secondary">{r.description}</span>
              </>
            )}
          </div>
        </div>

        <svg
          className={cn("mt-1 h-4 w-4 shrink-0 text-text-tertiary transition-transform", expanded && "rotate-180")}
          fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor"
        >
          <path strokeLinecap="round" strokeLinejoin="round" d="m19.5 8.25-7.5 7.5-7.5-7.5" />
        </svg>
      </button>

      {expanded && (
        <div className="border-t border-border px-4 py-3">
          <div className="grid grid-cols-2 gap-4 text-[12px]">
            <div>
              <div className="mb-1 text-[11px] font-semibold uppercase tracking-wider text-text-tertiary">Forward</div>
              <div className="font-mono text-text-primary">
                {r.sourceModelName}.<span className="text-brand">{r.name}</span>
              </div>
              <div className="mt-0.5 text-text-tertiary">
                Join: <span className="font-mono">{r.sourceProperty}</span> &rarr; <span className="font-mono">{r.targetProperty}</span>
              </div>
            </div>
            <div>
              <div className="mb-1 text-[11px] font-semibold uppercase tracking-wider text-text-tertiary">Reverse</div>
              <div className="font-mono text-text-primary">
                {r.targetModelName}.<span className="text-brand">{r.reverseName}</span>
              </div>
              <div className="mt-0.5 text-text-tertiary">
                Join: <span className="font-mono">{r.targetProperty}</span> &rarr; <span className="font-mono">{r.sourceProperty}</span>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

/* ─── Create Relationship Form ─────────────────── */

function CreateRelationshipForm({ onClose }: { onClose: () => void }) {
  const [sourceIdx, setSourceIdx] = useState(0);
  const [targetIdx, setTargetIdx] = useState(1);
  const [cardinality, setCardinality] = useState<RelationshipType>("one_to_many");

  return (
    <div className="mb-6 rounded-xl border border-brand-200 bg-white p-5">
      <div className="mb-1 flex items-center justify-between">
        <h2 className="text-[14px] font-semibold text-text-primary">New Relationship</h2>
        <button type="button" onClick={onClose} className="text-text-tertiary hover:text-text-primary">
          <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" d="M6 18 18 6M6 6l12 12" />
          </svg>
        </button>
      </div>
      <p className="mb-4 text-[13px] text-text-tertiary">Define how two models are related.</p>

      <div className="space-y-3">
        {/* Source model */}
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="mb-1 block text-[13px] font-medium text-text-primary">Source Model</label>
            <select
              value={sourceIdx}
              onChange={(e) => setSourceIdx(Number(e.target.value))}
              className="w-full rounded-lg border border-border bg-surface-secondary px-3 py-2 text-[14px] text-text-primary outline-none transition-colors focus:border-brand-300"
            >
              {AVAILABLE_MODELS.map((m, i) => (
                <option key={m.name} value={i}>{m.name} ({m.type})</option>
              ))}
            </select>
          </div>
          <div>
            <label className="mb-1 block text-[13px] font-medium text-text-primary">Target Model</label>
            <select
              value={targetIdx}
              onChange={(e) => setTargetIdx(Number(e.target.value))}
              className="w-full rounded-lg border border-border bg-surface-secondary px-3 py-2 text-[14px] text-text-primary outline-none transition-colors focus:border-brand-300"
            >
              {AVAILABLE_MODELS.map((m, i) => (
                <option key={m.name} value={i}>{m.name} ({m.type})</option>
              ))}
            </select>
          </div>
        </div>

        {/* Cardinality */}
        <div>
          <div className="mb-2 text-[13px] font-medium text-text-primary">Cardinality</div>
          <div className="flex gap-2">
            {(["one_to_one", "one_to_many", "many_to_one"] as const).map((c) => (
              <label
                key={c}
                className={cn(
                  "flex cursor-pointer items-center gap-1.5 rounded-lg border px-3 py-2 text-[12px] transition-colors",
                  cardinality === c
                    ? "border-brand-200 bg-brand-50 text-brand"
                    : "border-border hover:bg-surface-hover text-text-secondary",
                )}
              >
                <input
                  type="radio"
                  name="cardinality"
                  checked={cardinality === c}
                  onChange={() => setCardinality(c)}
                  className="hidden"
                />
                {CARDINALITY_LABELS[c]}
              </label>
            ))}
          </div>
        </div>

        {/* Join properties */}
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="mb-1 block text-[13px] font-medium text-text-primary">Source Property</label>
            <input
              type="text"
              placeholder="e.g. id"
              className="w-full rounded-lg border border-border bg-surface-secondary px-3 py-2 text-[14px] font-mono text-text-primary placeholder:text-text-tertiary outline-none transition-colors focus:border-brand-300"
            />
          </div>
          <div>
            <label className="mb-1 block text-[13px] font-medium text-text-primary">Target Property</label>
            <input
              type="text"
              placeholder="e.g. person_id"
              className="w-full rounded-lg border border-border bg-surface-secondary px-3 py-2 text-[14px] font-mono text-text-primary placeholder:text-text-tertiary outline-none transition-colors focus:border-brand-300"
            />
          </div>
        </div>

        {/* Names */}
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="mb-1 block text-[13px] font-medium text-text-primary">Relationship Name</label>
            <input
              type="text"
              placeholder="e.g. orders"
              className="w-full rounded-lg border border-border bg-surface-secondary px-3 py-2 text-[14px] font-mono text-text-primary placeholder:text-text-tertiary outline-none transition-colors focus:border-brand-300"
            />
          </div>
          <div>
            <label className="mb-1 block text-[13px] font-medium text-text-primary">Reverse Name</label>
            <input
              type="text"
              placeholder="e.g. customer"
              className="w-full rounded-lg border border-border bg-surface-secondary px-3 py-2 text-[14px] font-mono text-text-primary placeholder:text-text-tertiary outline-none transition-colors focus:border-brand-300"
            />
          </div>
        </div>

        {/* Description */}
        <div>
          <label className="mb-1 block text-[13px] font-medium text-text-primary">Description (optional)</label>
          <input
            type="text"
            placeholder="What does this relationship represent?"
            className="w-full rounded-lg border border-border bg-surface-secondary px-3 py-2 text-[14px] text-text-primary placeholder:text-text-tertiary outline-none transition-colors focus:border-brand-300"
          />
        </div>

        {/* Actions */}
        <div className="flex items-center gap-2 pt-2">
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg bg-brand px-4 py-2 text-[13px] font-medium text-white transition-colors hover:bg-brand-600"
          >
            Create Relationship
          </button>
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg border border-border px-4 py-2 text-[13px] font-medium text-text-secondary transition-colors hover:bg-surface-hover"
          >
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
}
