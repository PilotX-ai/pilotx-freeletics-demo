import { useState } from "react";
import { cn } from "../../lib/utils";
import { MODELS, DATA_SOURCES, DEFINITIONS } from "../../mock/integrations-data";
import type { ModelData, ModelType } from "../../types/integrations";

type ModelFilter = "all" | ModelType;

const FILTER_OPTIONS: { key: ModelFilter; label: string }[] = [
  { key: "all", label: "All" },
  { key: "collection", label: "Collection" },
  { key: "single", label: "Single" },
  { key: "group", label: "Group" },
  { key: "person", label: "Person" },
];

const TYPE_STYLES: Record<string, string> = {
  collection: "bg-blue-50 text-blue-700",
  single: "bg-purple-50 text-purple-700",
  group: "bg-teal-50 text-teal-700",
  segment: "bg-amber-50 text-amber-700",
  person: "bg-rose-50 text-rose-700",
};

const STATE_DOT: Record<string, string> = {
  active: "bg-emerald-500",
  draft: "bg-amber-400",
  archived: "bg-gray-400",
};

const INDEX_LABELS: Record<string, string> = {
  none: "None",
  searchable: "Searchable",
  semantic: "Semantic",
  hybrid: "Hybrid",
};

type WizardStep = null | "pick-type" | "pick-source" | "define-schema";

export function ModelsView() {
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState<ModelFilter>("all");
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [wizardStep, setWizardStep] = useState<WizardStep>(null);
  const [wizardModelType, setWizardModelType] = useState<ModelType | null>(null);

  const filtered = MODELS.filter((m) => {
    if (filter !== "all" && m.type !== filter) return false;
    if (search && !m.name.toLowerCase().includes(search.toLowerCase())) return false;
    return true;
  });

  return (
    <div className="mx-auto max-w-4xl px-8 py-8">
      {/* Header */}
      <div className="mb-1 flex items-center justify-between">
        <h1 className="text-[20px] font-semibold text-text-primary">Models</h1>
        <button
          type="button"
          onClick={() => setWizardStep(wizardStep ? null : "pick-type")}
          className="flex items-center gap-1.5 rounded-lg border border-border bg-white px-3 py-1.5 text-[13px] font-medium text-text-secondary transition-colors hover:border-brand-200 hover:text-text-primary"
        >
          <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
          </svg>
          Create Model
        </button>
      </div>
      <p className="mb-5 text-[13px] text-text-tertiary">
        Data models that structure your collections, singles, and custom person types.
        Person (Traits) and Events have dedicated tabs.
      </p>

      {/* ─── Wizard ─────────────────────────── */}
      {wizardStep === "pick-type" && (
        <WizardPickType
          onSelect={(type) => { setWizardModelType(type); setWizardStep("pick-source"); }}
          onClose={() => setWizardStep(null)}
        />
      )}

      {wizardStep === "pick-source" && wizardModelType && (
        <WizardPickSource
          modelType={wizardModelType}
          onBack={() => setWizardStep("pick-type")}
          onSelect={() => setWizardStep("define-schema")}
          onClose={() => setWizardStep(null)}
        />
      )}

      {wizardStep === "define-schema" && wizardModelType && (
        <WizardDefineSchema
          modelType={wizardModelType}
          onBack={() => setWizardStep("pick-source")}
          onClose={() => setWizardStep(null)}
        />
      )}

      {/* ─── Filters ────────────────────────── */}
      {!wizardStep && (
        <>
          <div className="relative mb-4">
            <svg className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-text-tertiary" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" d="m21 21-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.607 10.607Z" />
            </svg>
            <input
              type="text"
              placeholder="Search models..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full rounded-lg border border-border bg-white py-2 pl-9 pr-3 text-[14px] text-text-primary placeholder:text-text-tertiary outline-none transition-colors focus:border-brand-300"
            />
          </div>

          <div className="mb-4 flex items-center gap-1.5">
            {FILTER_OPTIONS.map((f) => (
              <button
                key={f.key}
                type="button"
                onClick={() => setFilter(f.key)}
                className={cn(
                  "rounded-full px-3 py-1 text-[12px] font-medium transition-colors",
                  filter === f.key
                    ? "bg-brand text-white"
                    : "bg-white border border-border text-text-secondary hover:border-brand-200",
                )}
              >
                {f.label}
              </button>
            ))}
          </div>

          {/* ─── Model list ──────────────────── */}
          <div className="space-y-3">
            {filtered.length === 0 ? (
              <div className="flex h-32 items-center justify-center rounded-xl border border-border bg-white">
                <p className="text-[13px] text-text-tertiary">No models match your filter</p>
              </div>
            ) : (
              filtered.map((model) => (
                <ModelCard
                  key={model.id}
                  model={model}
                  expanded={expandedId === model.id}
                  onToggle={() => setExpandedId(expandedId === model.id ? null : model.id)}
                />
              ))
            )}
          </div>

          <div className="mt-3 text-[12px] text-text-tertiary">
            {filtered.length} of {MODELS.length} models
          </div>
        </>
      )}
    </div>
  );
}

/* ─── Model Card ──────────────────────────────── */

function ModelCard({ model, expanded, onToggle }: { model: ModelData; expanded: boolean; onToggle: () => void }) {
  return (
    <div className="overflow-hidden rounded-xl border border-border bg-white">
      <button
        type="button"
        onClick={onToggle}
        className={cn("flex w-full items-start gap-3 p-4 text-left transition-colors hover:bg-surface-hover", expanded && "bg-surface-hover")}
      >
        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-surface-secondary text-[11px] font-bold uppercase text-text-secondary">
          {model.type.slice(0, 3)}
        </span>
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-2">
            <span className="text-[14px] font-semibold text-text-primary">{model.name}</span>
            <span className={cn("rounded-md px-1.5 py-0.5 text-[11px] font-medium capitalize", TYPE_STYLES[model.type])}>
              {model.type}
            </span>
            <span className="flex items-center gap-1 text-[11px] text-text-tertiary">
              <span className={cn("h-1.5 w-1.5 rounded-full", STATE_DOT[model.state])} />
              <span className="capitalize">{model.state}</span>
            </span>
          </div>
          <div className="mt-0.5 text-[13px] text-text-secondary">{model.description}</div>
          <div className="mt-1.5 flex items-center gap-3 text-[12px] text-text-tertiary">
            <span>{model.propertyCount} properties</span>
            {model.recordCount != null && (
              <>
                <span>&middot;</span>
                <span>{model.recordCount.toLocaleString()} records</span>
              </>
            )}
            {model.sourceName && (
              <>
                <span>&middot;</span>
                <span>Source: {model.sourceName}</span>
              </>
            )}
            <span>&middot;</span>
            <span>Index: {INDEX_LABELS[model.indexingStrategy]}</span>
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
          <div className="mb-2 text-[11px] font-semibold uppercase tracking-wider text-text-tertiary">Properties</div>
          <div className="overflow-hidden rounded-lg border border-border bg-white">
            <div className="grid grid-cols-[1fr_80px_60px] gap-3 border-b border-border bg-surface-secondary/50 px-3 py-1.5">
              <span className="text-[10px] font-semibold uppercase tracking-wider text-text-tertiary">Name</span>
              <span className="text-[10px] font-semibold uppercase tracking-wider text-text-tertiary">Type</span>
              <span className="text-[10px] font-semibold uppercase tracking-wider text-text-tertiary">Req</span>
            </div>
            {model.properties.map((prop) => (
              <div key={prop.name} className="grid grid-cols-[1fr_80px_60px] gap-3 border-b border-border px-3 py-2 last:border-b-0">
                <span className="text-[12px] font-mono text-text-primary">{prop.name}</span>
                <span className="text-[12px] text-text-secondary">{prop.type}</span>
                <span className="text-[12px] text-text-tertiary">{prop.required ? "Yes" : ""}</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

/* ─── Wizard Step 1: Pick Model Type ──────────── */

function WizardPickType({ onSelect, onClose }: { onSelect: (type: ModelType) => void; onClose: () => void }) {
  const MODEL_TYPES: { key: ModelType; label: string; description: string }[] = [
    { key: "collection", label: "Collection", description: "Multiple records — orders, tickets, products, etc." },
    { key: "single", label: "Single", description: "One record — configuration, settings, a knowledge doc" },
    { key: "group", label: "Group", description: "A named group of persons — teams, cohorts, accounts" },
    { key: "person", label: "Person", description: "Additional person model — leads, prospects, contacts" },
  ];

  return (
    <div className="mb-6 rounded-xl border border-brand-200 bg-white p-5">
      <div className="mb-1 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <StepBadge n={1} />
          <h2 className="text-[14px] font-semibold text-text-primary">Choose Model Type</h2>
        </div>
        <CloseButton onClick={onClose} />
      </div>
      <p className="mb-4 text-[13px] text-text-tertiary">What kind of data will this model hold?</p>

      <div className="grid grid-cols-2 gap-2">
        {MODEL_TYPES.map((t) => (
          <button
            key={t.key}
            type="button"
            onClick={() => onSelect(t.key)}
            className="flex flex-col items-start gap-1 rounded-lg border border-border p-3 text-left transition-colors hover:border-brand-200 hover:bg-surface-hover"
          >
            <span className="flex items-center gap-2">
              <span className={cn("rounded-md px-1.5 py-0.5 text-[11px] font-medium capitalize", TYPE_STYLES[t.key])}>{t.key}</span>
            </span>
            <span className="text-[12px] text-text-secondary">{t.description}</span>
          </button>
        ))}
      </div>
    </div>
  );
}

/* ─── Wizard Step 2: Pick / Create Source ──────── */

function WizardPickSource({ modelType, onBack, onSelect, onClose }: { modelType: ModelType; onBack: () => void; onSelect: () => void; onClose: () => void }) {
  return (
    <div className="mb-6 rounded-xl border border-brand-200 bg-white p-5">
      <div className="mb-1 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <BackButton onClick={onBack} />
          <StepBadge n={2} />
          <h2 className="text-[14px] font-semibold text-text-primary">
            Select Data Source
          </h2>
          <span className={cn("rounded-md px-1.5 py-0.5 text-[11px] font-medium capitalize", TYPE_STYLES[modelType])}>{modelType}</span>
        </div>
        <CloseButton onClick={onClose} />
      </div>
      <p className="mb-4 text-[13px] text-text-tertiary">
        Where does this model's data live? Pick an existing source, or store directly in PilotX.
      </p>

      <div className="space-y-2">
        {/* Existing inbound data sources */}
        {DATA_SOURCES.filter((ds) => {
          if (ds.state !== "connected") return false;
          const def = DEFINITIONS.find((d) => d.id === ds.definitionId);
          return def?.direction === "INBOUND";
        }).map((ds) => {
          const def = DEFINITIONS.find((d) => d.id === ds.definitionId);
          return (
            <button
              key={ds.id}
              type="button"
              onClick={onSelect}
              className="flex w-full items-center gap-3 rounded-lg border border-border p-3 text-left transition-colors hover:border-brand-200 hover:bg-surface-hover"
            >
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md bg-surface-secondary text-[10px] font-bold text-text-secondary">
                {(def?.name ?? ds.name).slice(0, 2).toUpperCase()}
              </span>
              <div className="min-w-0 flex-1">
                <div className="text-[13px] font-medium text-text-primary">{ds.name}</div>
                <div className="text-[11px] text-text-tertiary">
                  {def?.name ?? "Unknown"} &middot; {ds.accessMode === "virtual" ? "Virtual" : "Direct"}
                </div>
              </div>
              <span className="flex items-center gap-1 text-[11px] text-emerald-600">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                Connected
              </span>
            </button>
          );
        })}

        <div className="flex items-center gap-3 py-1 text-[12px] text-text-tertiary">
          <div className="flex-1 border-t border-border" />
          OR
          <div className="flex-1 border-t border-border" />
        </div>

        {/* Store in PilotX */}
        <button
          type="button"
          onClick={onSelect}
          className="flex w-full items-center gap-3 rounded-lg border border-dashed border-border p-3 text-left transition-colors hover:border-brand-200 hover:bg-surface-hover"
        >
          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md bg-brand-50 text-[10px] font-bold text-brand">
            PX
          </span>
          <div>
            <div className="text-[13px] font-medium text-text-primary">Store in PilotX</div>
            <div className="text-[11px] text-text-tertiary">Data is stored directly in PilotX. Upload CSV or add via API.</div>
          </div>
        </button>

        {/* Add new source inline */}
        <button
          type="button"
          onClick={onSelect}
          className="flex w-full items-center gap-3 rounded-lg border border-dashed border-border p-3 text-left transition-colors hover:border-brand-200 hover:bg-surface-hover"
        >
          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md bg-surface-secondary text-text-tertiary">
            <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
            </svg>
          </span>
          <div>
            <div className="text-[13px] font-medium text-text-primary">Connect New Integration</div>
            <div className="text-[11px] text-text-tertiary">Set up a new external data source (saved to Integrations).</div>
          </div>
        </button>
      </div>
    </div>
  );
}

/* ─── Wizard Step 3: Define Schema & Mapping ──── */

function WizardDefineSchema({ modelType, onBack, onClose }: { modelType: ModelType; onBack: () => void; onClose: () => void }) {
  return (
    <div className="mb-6 rounded-xl border border-brand-200 bg-white p-5">
      <div className="mb-1 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <BackButton onClick={onBack} />
          <StepBadge n={3} />
          <h2 className="text-[14px] font-semibold text-text-primary">Define Schema</h2>
          <span className={cn("rounded-md px-1.5 py-0.5 text-[11px] font-medium capitalize", TYPE_STYLES[modelType])}>{modelType}</span>
        </div>
        <CloseButton onClick={onClose} />
      </div>
      <p className="mb-4 text-[13px] text-text-tertiary">
        Name your model, define its properties, and configure how it maps to the source.
      </p>

      <div className="space-y-3">
        <FormField label="Model Name" placeholder="e.g. Orders, Support Tickets" />
        <FormField label="Description" placeholder="What does this model represent?" />

        {/* Primary key */}
        <div>
          <label className="mb-1 block text-[13px] font-medium text-text-primary">Primary Key Property</label>
          <input
            type="text"
            placeholder="e.g. order_id"
            className="w-full rounded-lg border border-border bg-surface-secondary px-3 py-2 text-[14px] font-mono text-text-primary placeholder:text-text-tertiary outline-none transition-colors focus:border-brand-300"
          />
        </div>

        {/* Schema / field mapping */}
        <div>
          <div className="mb-2 text-[13px] font-medium text-text-primary">Properties & Mapping</div>
          <div className="overflow-hidden rounded-lg border border-border">
            <div className="grid grid-cols-[1fr_90px_1fr_50px] gap-2 border-b border-border bg-surface-secondary/50 px-3 py-2">
              <span className="text-[10px] font-semibold uppercase tracking-wider text-text-tertiary">Property</span>
              <span className="text-[10px] font-semibold uppercase tracking-wider text-text-tertiary">Type</span>
              <span className="text-[10px] font-semibold uppercase tracking-wider text-text-tertiary">Source Field</span>
              <span />
            </div>
            {[
              { prop: "id", type: "string", source: "order_id" },
              { prop: "amount", type: "number", source: "total_amount" },
              { prop: "status", type: "string", source: "order_status" },
            ].map((row) => (
              <div key={row.prop} className="grid grid-cols-[1fr_90px_1fr_50px] gap-2 border-b border-border px-3 py-2 last:border-b-0">
                <span className="text-[12px] font-mono text-text-primary">{row.prop}</span>
                <span className="text-[12px] text-text-secondary">{row.type}</span>
                <span className="text-[12px] font-mono text-text-tertiary">{row.source}</span>
                <button type="button" className="text-[11px] text-text-tertiary hover:text-red-500">Remove</button>
              </div>
            ))}
            <button
              type="button"
              className="flex w-full items-center gap-1.5 border-t border-dashed border-border px-3 py-2 text-[12px] text-text-tertiary transition-colors hover:text-text-primary"
            >
              <svg className="h-3 w-3" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
              </svg>
              Add Property
            </button>
          </div>
        </div>

        {/* Indexing strategy */}
        <div>
          <div className="mb-2 text-[13px] font-medium text-text-primary">Indexing Strategy</div>
          <div className="flex gap-2">
            {(["none", "searchable", "semantic", "hybrid"] as const).map((strategy) => (
              <label
                key={strategy}
                className="flex items-center gap-1.5 rounded-lg border border-border px-3 py-2 text-[12px] transition-colors hover:bg-surface-hover cursor-pointer"
              >
                <input type="radio" name="indexing" defaultChecked={strategy === "searchable"} className="accent-[var(--color-brand)]" />
                <span className="capitalize text-text-primary">{INDEX_LABELS[strategy]}</span>
              </label>
            ))}
          </div>
        </div>

        <div className="flex items-center gap-2 pt-2">
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg bg-brand px-4 py-2 text-[13px] font-medium text-white transition-colors hover:bg-brand-600"
          >
            Create Model
          </button>
        </div>
      </div>
    </div>
  );
}

/* ─── Shared helpers ──────────────────────────── */

function StepBadge({ n }: { n: number }) {
  return (
    <span className="flex h-5 w-5 items-center justify-center rounded-full bg-brand text-[11px] font-bold text-white">{n}</span>
  );
}

function BackButton({ onClick }: { onClick: () => void }) {
  return (
    <button type="button" onClick={onClick} className="text-text-tertiary hover:text-text-primary">
      <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5 8.25 12l7.5-7.5" />
      </svg>
    </button>
  );
}

function CloseButton({ onClick }: { onClick: () => void }) {
  return (
    <button type="button" onClick={onClick} className="text-text-tertiary hover:text-text-primary">
      <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" d="M6 18 18 6M6 6l12 12" />
      </svg>
    </button>
  );
}

function FormField({ label, placeholder }: { label: string; placeholder: string }) {
  return (
    <div>
      <label className="mb-1 block text-[13px] font-medium text-text-primary">{label}</label>
      <input
        type="text"
        placeholder={placeholder}
        className="w-full rounded-lg border border-border bg-surface-secondary px-3 py-2 text-[14px] text-text-primary placeholder:text-text-tertiary outline-none transition-colors focus:border-brand-300"
      />
    </div>
  );
}
