import { useState } from "react";
import { cn } from "../../lib/utils";
import { DEFINITIONS, DATA_SOURCES } from "../../mock/integrations-data";
import type { DataSourceDefinition, DataSourceData, SourceState, TransportType } from "../../types/integrations";

const STATE_STYLES: Record<SourceState, { dot: string; label: string }> = {
  connected: { dot: "bg-emerald-500", label: "Connected" },
  error: { dot: "bg-red-500", label: "Error" },
  paused: { dot: "bg-amber-500", label: "Paused" },
  draft: { dot: "bg-gray-400", label: "Draft" },
};

const TRANSPORT_ABBR: Record<TransportType, string> = {
  HTTP: "HTTP", JDBC: "JDBC", SMTP: "SMTP", FCM: "FCM",
  APNS: "APN", MCP: "MCP", WEBHOOK: "WH", FILE: "FL",
};

type Tab = "INBOUND" | "OUTBOUND";
type SetupState = null | { definitionId: string };

export function SourcesView() {
  const [tab, setTab] = useState<Tab>("INBOUND");
  const [setup, setSetup] = useState<SetupState>(null);
  const [catalogOpen, setCatalogOpen] = useState(false);

  const configuredDefIds = new Set(DATA_SOURCES.map((ds) => ds.definitionId));

  const connected = DATA_SOURCES.filter((ds) => {
    const def = DEFINITIONS.find((d) => d.id === ds.definitionId);
    return def?.direction === tab;
  });

  const available = DEFINITIONS.filter(
    (d) => d.direction === tab && !configuredDefIds.has(d.id),
  );

  const setupDef = setup ? DEFINITIONS.find((d) => d.id === setup.definitionId) : null;

  return (
    <div className="mx-auto max-w-4xl px-8 py-8">
      {/* Header */}
      <div className="mb-1 flex items-center justify-between">
        <h1 className="text-[20px] font-semibold text-text-primary">Sources</h1>
        <button
          type="button"
          onClick={() => { setCatalogOpen(true); setSetup(null); }}
          className="flex items-center gap-1.5 rounded-lg border border-border bg-white px-3 py-1.5 text-[13px] font-medium text-text-secondary transition-colors hover:border-brand-200 hover:text-text-primary"
        >
          <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
          </svg>
          Add Source
        </button>
      </div>
      <p className="mb-5 text-[13px] text-text-tertiary">
        External data connections and delivery providers
      </p>

      {/* Tabs */}
      <div className="mb-5 flex items-center gap-1">
        {(["INBOUND", "OUTBOUND"] as Tab[]).map((t) => (
          <button
            key={t}
            type="button"
            onClick={() => { setTab(t); setSetup(null); setCatalogOpen(false); }}
            className={cn(
              "rounded-full px-3 py-1 text-[12px] font-medium transition-colors",
              tab === t
                ? "bg-brand text-white"
                : "border border-border bg-white text-text-secondary hover:border-brand-200",
            )}
          >
            {t === "INBOUND" ? "Inbound" : "Outbound"}
          </button>
        ))}
      </div>

      {/* Setup form */}
      {setupDef && (
        <div className="mb-6 rounded-xl border border-brand-200 bg-white p-5">
          <div className="mb-1 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <DefinitionIcon def={setupDef} />
              <h2 className="text-[14px] font-semibold text-text-primary">Set Up {setupDef.name}</h2>
              {setupDef.status !== "GA" && (
                <span className="rounded-md bg-amber-50 px-1.5 py-0.5 text-[10px] font-medium text-amber-600">{setupDef.status}</span>
              )}
            </div>
            <button type="button" onClick={() => setSetup(null)} className="text-text-tertiary hover:text-text-primary">
              <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18 18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
          <p className="mb-4 text-[12px] text-text-tertiary">{setupDef.description}</p>
          <SchemaForm definition={setupDef} />
          <div className="mt-4 flex items-center gap-2">
            <button
              type="button"
              className="rounded-lg border border-border bg-white px-4 py-2 text-[13px] font-medium text-text-secondary transition-colors hover:bg-surface-hover"
            >
              Test Connection
            </button>
            <button
              type="button"
              onClick={() => setSetup(null)}
              className="rounded-lg bg-brand px-4 py-2 text-[13px] font-medium text-white transition-colors hover:bg-brand-600"
            >
              Connect
            </button>
          </div>
        </div>
      )}

      {/* Connected sources */}
      {connected.length > 0 ? (
        <div className="mb-6 grid grid-cols-2 gap-3">
          {connected.map((ds) => (
            <DataSourceCard key={ds.id} dataSource={ds} />
          ))}
        </div>
      ) : (
        <div className="mb-6 flex h-24 items-center justify-center rounded-xl border border-dashed border-border bg-white">
          <p className="text-[13px] text-text-tertiary">
            No {tab === "INBOUND" ? "inbound" : "outbound"} sources configured
          </p>
        </div>
      )}

      {/* Browse catalog — collapsible */}
      {available.length > 0 && (
        <div>
          <button
            type="button"
            onClick={() => setCatalogOpen(!catalogOpen)}
            className="flex items-center gap-1.5 text-[13px] font-medium text-text-secondary transition-colors hover:text-brand"
          >
            <svg
              className={cn("h-3.5 w-3.5 transition-transform", catalogOpen && "rotate-90")}
              fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor"
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="m8.25 4.5 7.5 7.5-7.5 7.5" />
            </svg>
            Browse {available.length} more {tab === "INBOUND" ? "inbound" : "outbound"} {available.length === 1 ? "source" : "sources"}
          </button>

          {catalogOpen && (
            <div className="mt-3 grid grid-cols-2 gap-2">
              {available.map((def) => (
                <div
                  key={def.id}
                  className="flex items-center gap-3 rounded-lg border border-border bg-white p-3 transition-colors hover:border-brand-200"
                >
                  <DefinitionIcon def={def} />
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-1.5">
                      <span className="text-[13px] font-medium text-text-primary">{def.name}</span>
                      {def.status !== "GA" && (
                        <span className="rounded bg-amber-50 px-1 py-0.5 text-[9px] font-semibold text-amber-600">{def.status}</span>
                      )}
                    </div>
                    <div className="text-[11px] text-text-tertiary">{def.description}</div>
                  </div>
                  <button
                    type="button"
                    onClick={() => { setSetup({ definitionId: def.id }); setCatalogOpen(false); }}
                    className="shrink-0 rounded-md border border-border bg-white px-2.5 py-1 text-[11px] font-medium text-text-secondary transition-colors hover:border-brand-200 hover:text-brand"
                  >
                    Set Up
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}

/* ─── DataSource Card ────────────────────────────── */

function DataSourceCard({ dataSource }: { dataSource: DataSourceData }) {
  const def = DEFINITIONS.find((d) => d.id === dataSource.definitionId);
  const state = STATE_STYLES[dataSource.state];

  return (
    <div className="rounded-xl border border-border bg-white p-4 transition-colors hover:border-brand-200 cursor-pointer">
      <div className="mb-3 flex items-start gap-3">
        {def && <DefinitionIcon def={def} />}
        <div className="min-w-0 flex-1">
          <div className="text-[14px] font-semibold text-text-primary">{dataSource.name}</div>
          <div className="text-[12px] text-text-tertiary">{def?.name}</div>
        </div>
      </div>
      <div className="space-y-1.5 text-[12px]">
        <div className="flex items-center gap-1.5">
          <span className={cn("h-1.5 w-1.5 rounded-full", state.dot)} />
          <span className="text-text-secondary">{state.label}</span>
          {def && (
            <>
              <span className="text-text-tertiary">&middot;</span>
              <span className="rounded bg-surface-secondary px-1 py-0.5 text-[10px] font-medium text-text-tertiary">
                {TRANSPORT_ABBR[def.transportType]}
              </span>
            </>
          )}
        </div>
        {dataSource.modelCount != null && (
          <div className="text-text-tertiary">{dataSource.modelCount} models synced</div>
        )}
        {dataSource.recordCount != null && (
          <div className="text-text-tertiary">{dataSource.recordCount.toLocaleString()} records</div>
        )}
        {dataSource.lastSync && (
          <div className="text-text-tertiary">Last sync: {dataSource.lastSync}</div>
        )}
      </div>
    </div>
  );
}

/* ─── Schema Form ────────────────────────────────── */

function SchemaForm({ definition }: { definition: DataSourceDefinition }) {
  return (
    <div className="space-y-3">
      <FormField label="Name" placeholder={`My ${definition.name}`} />
      {Object.entries(definition.inputsSchema.properties).map(([key, prop]) => (
        <FormField
          key={key}
          label={prop.title}
          placeholder={prop.placeholder ?? prop.description}
          type={prop.secret ? "password" : "text"}
        />
      ))}
    </div>
  );
}

/* ─── Definition Icon ────────────────────────────── */

function DefinitionIcon({ def }: { def: DataSourceDefinition }) {
  return (
    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-surface-secondary text-[11px] font-bold text-text-secondary">
      {def.name.slice(0, 2).toUpperCase()}
    </span>
  );
}

/* ─── Form Field ─────────────────────────────────── */

function FormField({ label, placeholder, type = "text" }: { label: string; placeholder: string; type?: string }) {
  return (
    <div>
      <label className="mb-1 block text-[13px] font-medium text-text-primary">{label}</label>
      <input
        type={type}
        placeholder={placeholder}
        className="w-full rounded-lg border border-border bg-surface-secondary px-3 py-2 text-[14px] text-text-primary placeholder:text-text-tertiary outline-none transition-colors focus:border-brand-300"
      />
    </div>
  );
}
