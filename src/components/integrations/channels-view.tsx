import { useState } from "react";
import { cn } from "../../lib/utils";
import { CHANNEL_CONFIGS, DEFINITIONS } from "../../mock/integrations-data";
import type { Channel, DataSourceDefinition } from "../../types/integrations";

const CHANNEL_ICONS: Record<Channel, string> = {
  EMAIL: "EM",
  SMS: "SM",
  PUSH: "PN",
  ADS: "AD",
  WHATSAPP: "WA",
};

type ConfigureState = null | { channel: Channel };

export function ChannelsView() {
  const [configure, setConfigure] = useState<ConfigureState>(null);
  const [selectedDefId, setSelectedDefId] = useState<string | null>(null);

  const withProviders = CHANNEL_CONFIGS.filter((c) => c.providers.length > 0);
  const withoutProviders = CHANNEL_CONFIGS.filter((c) => c.providers.length === 0);

  const channelDefs = configure
    ? DEFINITIONS.filter((d) => d.channel === configure.channel)
    : [];

  const selectedDef = selectedDefId ? DEFINITIONS.find((d) => d.id === selectedDefId) : null;

  return (
    <div className="mx-auto max-w-4xl px-8 py-8">
      {/* Header */}
      <div className="mb-1">
        <h1 className="text-[20px] font-semibold text-text-primary">Channels</h1>
      </div>
      <p className="mb-6 text-[13px] text-text-tertiary">
        Outbound delivery channels for reaching your audience. Each channel can have multiple providers
        &mdash; for instance, different numbers per region for SMS.
      </p>

      {/* Configure / Add provider flow */}
      {configure && (
        <div className="mb-6 rounded-xl border border-brand-200 bg-white p-5">
          <div className="mb-1 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <ChannelIcon channel={configure.channel} />
              <h2 className="text-[14px] font-semibold text-text-primary">
                Add {CHANNEL_CONFIGS.find((c) => c.channel === configure.channel)?.label} Provider
              </h2>
            </div>
            <button type="button" onClick={() => { setConfigure(null); setSelectedDefId(null); }} className="text-text-tertiary hover:text-text-primary">
              <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18 18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
          <p className="mb-4 text-[12px] text-text-tertiary">
            Pick a provider &mdash; you can add the same provider multiple times (e.g. different numbers per region).
          </p>

          {/* Provider picker */}
          <div className="mb-4 grid grid-cols-2 gap-2">
            {channelDefs.map((def) => (
              <button
                key={def.id}
                type="button"
                onClick={() => setSelectedDefId(def.id)}
                className={cn(
                  "flex items-center gap-2.5 rounded-lg border p-3 text-left transition-colors",
                  selectedDefId === def.id
                    ? "border-brand-300 bg-brand-50"
                    : "border-border hover:border-brand-200 hover:bg-surface-hover",
                )}
              >
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md bg-surface-secondary text-[10px] font-bold text-text-secondary">
                  {def.name.slice(0, 2).toUpperCase()}
                </span>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-1.5">
                    <span className="text-[13px] font-medium text-text-primary">{def.name}</span>
                    {def.status !== "GA" && (
                      <span className="rounded bg-amber-50 px-1 py-0.5 text-[9px] font-semibold text-amber-600">{def.status}</span>
                    )}
                  </div>
                  <div className="text-[11px] text-text-tertiary">{def.description}</div>
                </div>
              </button>
            ))}
          </div>

          {/* Schema form for selected provider */}
          {selectedDef && (
            <>
              <div className="mb-3 border-t border-border pt-3">
                <div className="mb-2 text-[12px] font-semibold text-text-secondary">
                  {selectedDef.name} Configuration
                </div>
                <SchemaForm definition={selectedDef} />
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  className="rounded-lg border border-border bg-white px-4 py-2 text-[13px] font-medium text-text-secondary transition-colors hover:bg-surface-hover"
                >
                  Test
                </button>
                <button
                  type="button"
                  onClick={() => { setConfigure(null); setSelectedDefId(null); }}
                  className="rounded-lg bg-brand px-4 py-2 text-[13px] font-medium text-white transition-colors hover:bg-brand-600"
                >
                  Save Provider
                </button>
              </div>
            </>
          )}
        </div>
      )}

      {/* Channels with providers */}
      {withProviders.length > 0 && (
        <>
          <div className="mb-3 text-[11px] font-semibold uppercase tracking-wider text-text-tertiary">
            Active Channels
          </div>
          <div className="mb-6 space-y-4">
            {withProviders.map((ch) => (
              <div key={ch.channel} className="rounded-xl border border-border bg-white">
                {/* Channel header */}
                <div className="flex items-center justify-between border-b border-border/60 px-5 py-3">
                  <div className="flex items-center gap-2.5">
                    <ChannelIcon channel={ch.channel} />
                    <div>
                      <div className="text-[14px] font-semibold text-text-primary">{ch.label}</div>
                      <div className="text-[12px] text-text-tertiary">{ch.description}</div>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => { setConfigure({ channel: ch.channel }); setSelectedDefId(null); }}
                    className="rounded-md border border-border bg-white px-3 py-1.5 text-[12px] font-medium text-text-secondary transition-colors hover:border-brand-200 hover:text-brand"
                  >
                    + Add Provider
                  </button>
                </div>

                {/* Provider rows */}
                <div className="divide-y divide-border/40">
                  {ch.providers.map((prov) => {
                    const def = DEFINITIONS.find((d) => d.id === prov.definitionId);
                    return (
                      <div key={prov.id} className="flex items-center gap-4 px-5 py-3">
                        <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md bg-surface-secondary text-[9px] font-bold text-text-secondary">
                          {def ? def.name.slice(0, 2).toUpperCase() : "??"}
                        </span>
                        <div className="min-w-0 flex-1">
                          <div className="flex items-center gap-2">
                            <span className="text-[13px] font-medium text-text-primary">{prov.name}</span>
                            {prov.region && (
                              <span className="rounded bg-surface-secondary px-1.5 py-0.5 text-[10px] font-semibold text-text-secondary">
                                {prov.region}
                              </span>
                            )}
                            {def && (
                              <span className="text-[11px] text-text-tertiary">{def.name}</span>
                            )}
                          </div>
                        </div>
                        <div className="flex items-center gap-3 text-[12px] text-text-tertiary">
                          {prov.stats?.sent24h != null && (
                            <span>{prov.stats.sent24h.toLocaleString()} sent</span>
                          )}
                          {prov.stats?.deliveryRate && (
                            <span>{prov.stats.deliveryRate} delivery</span>
                          )}
                        </div>
                        <span className={cn(
                          "h-1.5 w-1.5 shrink-0 rounded-full",
                          prov.isActive ? "bg-emerald-500" : "bg-gray-300",
                        )} />
                      </div>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        </>
      )}

      {/* Channels with no providers */}
      {withoutProviders.length > 0 && (
        <>
          <div className="mb-3 text-[11px] font-semibold uppercase tracking-wider text-text-tertiary">
            Available Channels
          </div>
          <div className="grid grid-cols-2 gap-3">
            {withoutProviders.map((ch) => (
              <div key={ch.channel} className="rounded-xl border border-dashed border-border bg-white p-4">
                <div className="mb-3 flex items-start gap-3">
                  <ChannelIcon channel={ch.channel} muted />
                  <div className="min-w-0 flex-1">
                    <div className="text-[14px] font-semibold text-text-primary">{ch.label}</div>
                    <div className="text-[12px] text-text-tertiary">{ch.description}</div>
                  </div>
                </div>
                <div className="mb-3 flex items-center gap-1.5 text-[12px]">
                  <span className="h-1.5 w-1.5 rounded-full bg-gray-300" />
                  <span className="text-text-tertiary">No providers</span>
                </div>
                <button
                  type="button"
                  onClick={() => { setConfigure({ channel: ch.channel }); setSelectedDefId(null); }}
                  className="rounded-md border border-border bg-white px-3 py-1.5 text-[12px] font-medium text-text-secondary transition-colors hover:border-brand-200 hover:text-brand"
                >
                  Add Provider
                </button>
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  );
}

/* ─── Channel Icon ───────────────────────────────── */

function ChannelIcon({ channel, muted }: { channel: Channel; muted?: boolean }) {
  return (
    <span
      className={cn(
        "flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-[11px] font-bold",
        muted
          ? "bg-surface-secondary text-text-tertiary"
          : "bg-brand-50 text-brand",
      )}
    >
      {CHANNEL_ICONS[channel]}
    </span>
  );
}

/* ─── Schema Form ────────────────────────────────── */

function SchemaForm({ definition }: { definition: DataSourceDefinition }) {
  return (
    <div className="space-y-3">
      <FormField label="Name" placeholder={`e.g. ${definition.name} US`} hint="A label for this provider instance (e.g. region or purpose)" />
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

/* ─── Form Field ─────────────────────────────────── */

function FormField({ label, placeholder, type = "text", hint }: { label: string; placeholder: string; type?: string; hint?: string }) {
  return (
    <div>
      <label className="mb-1 block text-[13px] font-medium text-text-primary">{label}</label>
      {hint && <div className="mb-1 text-[11px] text-text-tertiary">{hint}</div>}
      <input
        type={type}
        placeholder={placeholder}
        className="w-full rounded-lg border border-border bg-surface-secondary px-3 py-2 text-[14px] text-text-primary placeholder:text-text-tertiary outline-none transition-colors focus:border-brand-300"
      />
    </div>
  );
}
