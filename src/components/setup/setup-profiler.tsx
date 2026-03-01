import { useState } from "react";
import { cn } from "../../lib/utils";
import type {
  ProductType,
  UserRole,
  DeployCapability,
  DataSourceKey,
  ChannelKey,
  SetupProfile,
} from "../../types/setup";

/* ─── Option data ─────────────────────────────── */

const PRODUCT_OPTIONS: { key: ProductType; label: string; icon: string }[] = [
  { key: "web", label: "Web App", icon: "WB" },
  { key: "mobile", label: "Mobile App", icon: "MB" },
  { key: "both", label: "Both", icon: "BT" },
  { key: "none", label: "No product yet", icon: "—" },
];

const ROLE_OPTIONS: { key: UserRole; label: string; sublabel: string }[] = [
  { key: "founder_dev", label: "Founder / Developer", sublabel: "I build the product" },
  { key: "marketer", label: "Marketer / Ops", sublabel: "I run campaigns" },
  { key: "growth_product", label: "Growth / Product", sublabel: "I drive metrics" },
];

const DEPLOY_OPTIONS: { key: DeployCapability; label: string; sublabel: string }[] = [
  { key: "easily", label: "Yes, easily", sublabel: "I can push code today" },
  { key: "takes_time", label: "Yes, but it takes time", sublabel: "Needs a sprint or a ticket" },
  { key: "no", label: "No, I can't", sublabel: "I don't have access" },
];

const DATA_SOURCE_OPTIONS: { key: DataSourceKey; label: string; sublabel: string }[] = [
  { key: "customer_io", label: "Customer.io", sublabel: "CDP" },
  { key: "segment", label: "Segment", sublabel: "CDP" },
  { key: "postgres", label: "PostgreSQL", sublabel: "Database" },
  { key: "supabase", label: "Supabase", sublabel: "BaaS" },
  { key: "bigquery", label: "BigQuery / Snowflake", sublabel: "Warehouse" },
  { key: "mixpanel", label: "Mixpanel", sublabel: "Analytics" },
  { key: "csv", label: "Spreadsheets / CSV", sublabel: "Files" },
  { key: "none", label: "Nowhere yet", sublabel: "Starting fresh" },
];

const CHANNEL_OPTIONS: { key: ChannelKey; label: string; sublabel: string }[] = [
  { key: "email", label: "Email", sublabel: "SES, SendGrid, etc." },
  { key: "sms", label: "SMS", sublabel: "Twilio, Vonage, etc." },
  { key: "push", label: "Push", sublabel: "FCM, APNS, etc." },
  { key: "none", label: "Not yet", sublabel: "No messaging" },
];

/* ─── Component ───────────────────────────────── */

interface SetupProfilerProps {
  onComplete: (profile: SetupProfile) => void;
  onClose: () => void;
}

export function SetupProfiler({ onComplete, onClose }: SetupProfilerProps) {
  const [screen, setScreen] = useState<1 | 2>(1);

  // Screen 1
  const [productType, setProductType] = useState<ProductType | null>(null);
  const [role, setRole] = useState<UserRole | null>(null);
  const [canDeploy, setCanDeploy] = useState<DeployCapability | null>(null);

  // Screen 2
  const [dataSources, setDataSources] = useState<DataSourceKey[]>([]);
  const [channels, setChannels] = useState<ChannelKey[]>([]);

  const screen1Valid = productType !== null && role !== null && canDeploy !== null;
  const screen2Valid = dataSources.length > 0 && channels.length > 0;

  function toggleDataSource(key: DataSourceKey) {
    if (key === "none") {
      setDataSources(["none"]);
      return;
    }
    setDataSources((prev) => {
      const without = prev.filter((s) => s !== "none");
      return without.includes(key) ? without.filter((s) => s !== key) : [...without, key];
    });
  }

  function toggleChannel(key: ChannelKey) {
    if (key === "none") {
      setChannels(["none"]);
      return;
    }
    setChannels((prev) => {
      const without = prev.filter((c) => c !== "none");
      return without.includes(key) ? without.filter((c) => c !== key) : [...without, key];
    });
  }

  function handleComplete() {
    if (!productType || !role || !canDeploy) return;
    onComplete({
      product_type: productType,
      role,
      can_deploy: canDeploy,
      data_sources: dataSources,
      channels,
    });
  }

  return (
    <div className="fixed inset-0 z-50 flex flex-col bg-surface">
      {/* Top bar */}
      <div className="flex shrink-0 items-center justify-between border-b border-border px-6 py-3">
        <span className="text-[15px] font-semibold text-text-primary">PilotX Setup</span>
        <button
          type="button"
          onClick={onClose}
          className="flex h-8 w-8 items-center justify-center rounded-lg text-text-tertiary transition-colors hover:bg-surface-hover hover:text-text-primary"
        >
          <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" d="M6 18 18 6M6 6l12 12" />
          </svg>
        </button>
      </div>

      {/* Progress dots */}
      <div className="flex shrink-0 justify-center gap-2 border-b border-border bg-white py-3">
        <span className={cn("h-2 w-2 rounded-full transition-colors", screen >= 1 ? "bg-brand" : "bg-border")} />
        <span className={cn("h-2 w-2 rounded-full transition-colors", screen >= 2 ? "bg-brand" : "bg-border")} />
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto">
        <div className="mx-auto max-w-xl px-8 py-8">
          {screen === 1 ? (
            <>
              {/* Header */}
              <div className="mb-8 text-center">
                <h1 className="text-[22px] font-bold text-text-primary">Let's personalize your setup</h1>
                <p className="mt-2 text-[14px] text-text-secondary">
                  We'll tailor the onboarding to match your tools and workflow — takes 30 seconds.
                </p>
              </div>

              {/* Product type */}
              <div className="mb-8">
                <label className="mb-3 block text-[13px] font-semibold text-text-primary">
                  What kind of product do you run?
                </label>
                <div className="grid grid-cols-4 gap-2">
                  {PRODUCT_OPTIONS.map((opt) => (
                    <button
                      key={opt.key}
                      type="button"
                      onClick={() => setProductType(opt.key)}
                      className={cn(
                        "flex flex-col items-center gap-1.5 rounded-xl border px-3 py-4 text-center transition-all",
                        productType === opt.key
                          ? "border-brand-300 bg-brand-50 text-brand ring-1 ring-brand-200"
                          : "border-border bg-white text-text-secondary hover:border-brand-200",
                      )}
                    >
                      <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-surface-secondary text-[12px] font-bold">
                        {opt.icon}
                      </span>
                      <span className="text-[13px] font-medium">{opt.label}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Role */}
              <div className="mb-8">
                <label className="mb-3 block text-[13px] font-semibold text-text-primary">
                  What best describes your role?
                </label>
                <div className="grid grid-cols-3 gap-2">
                  {ROLE_OPTIONS.map((opt) => (
                    <button
                      key={opt.key}
                      type="button"
                      onClick={() => setRole(opt.key)}
                      className={cn(
                        "flex flex-col items-start rounded-xl border px-4 py-3 text-left transition-all",
                        role === opt.key
                          ? "border-brand-300 bg-brand-50 ring-1 ring-brand-200"
                          : "border-border bg-white hover:border-brand-200",
                      )}
                    >
                      <span className={cn("text-[13px] font-semibold", role === opt.key ? "text-brand" : "text-text-primary")}>
                        {opt.label}
                      </span>
                      <span className="mt-0.5 text-[11px] text-text-tertiary">{opt.sublabel}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Can deploy */}
              <div className="mb-8">
                <label className="mb-3 block text-[13px] font-semibold text-text-primary">
                  Can you make code changes and deploy to production?
                </label>
                <div className="grid grid-cols-3 gap-2">
                  {DEPLOY_OPTIONS.map((opt) => (
                    <button
                      key={opt.key}
                      type="button"
                      onClick={() => setCanDeploy(opt.key)}
                      className={cn(
                        "flex flex-col items-start rounded-xl border px-4 py-3 text-left transition-all",
                        canDeploy === opt.key
                          ? "border-brand-300 bg-brand-50 ring-1 ring-brand-200"
                          : "border-border bg-white hover:border-brand-200",
                      )}
                    >
                      <span className={cn("text-[13px] font-semibold", canDeploy === opt.key ? "text-brand" : "text-text-primary")}>
                        {opt.label}
                      </span>
                      <span className="mt-0.5 text-[11px] text-text-tertiary">{opt.sublabel}</span>
                    </button>
                  ))}
                </div>
              </div>
            </>
          ) : (
            <>
              {/* Screen 2: Stack */}
              <div className="mb-8 text-center">
                <h1 className="text-[22px] font-bold text-text-primary">Your existing stack</h1>
                <p className="mt-2 text-[14px] text-text-secondary">
                  Tell us what you already use — we'll connect it so you can start immediately.
                </p>
              </div>

              {/* Data sources */}
              <div className="mb-8">
                <label className="mb-3 block text-[13px] font-semibold text-text-primary">
                  Where does your customer data live today?
                </label>
                <p className="mb-3 text-[12px] text-text-tertiary">Select all that apply</p>
                <div className="grid grid-cols-2 gap-2">
                  {DATA_SOURCE_OPTIONS.map((opt) => {
                    const selected = dataSources.includes(opt.key);
                    return (
                      <button
                        key={opt.key}
                        type="button"
                        onClick={() => toggleDataSource(opt.key)}
                        className={cn(
                          "flex items-center gap-3 rounded-xl border px-4 py-3 text-left transition-all",
                          selected
                            ? "border-brand-300 bg-brand-50 ring-1 ring-brand-200"
                            : "border-border bg-white hover:border-brand-200",
                        )}
                      >
                        <span className={cn(
                          "flex h-5 w-5 shrink-0 items-center justify-center rounded",
                          selected ? "bg-brand text-white" : "border border-border",
                        )}>
                          {selected && (
                            <svg className="h-3 w-3" fill="none" viewBox="0 0 24 24" strokeWidth={3} stroke="currentColor">
                              <path strokeLinecap="round" strokeLinejoin="round" d="m4.5 12.75 6 6 9-13.5" />
                            </svg>
                          )}
                        </span>
                        <div>
                          <span className={cn("text-[13px] font-medium", selected ? "text-brand" : "text-text-primary")}>
                            {opt.label}
                          </span>
                          <span className="ml-1.5 text-[11px] text-text-tertiary">{opt.sublabel}</span>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Channels */}
              <div className="mb-8">
                <label className="mb-3 block text-[13px] font-semibold text-text-primary">
                  Do you already send messages to customers?
                </label>
                <p className="mb-3 text-[12px] text-text-tertiary">Select all that apply</p>
                <div className="grid grid-cols-2 gap-2">
                  {CHANNEL_OPTIONS.map((opt) => {
                    const selected = channels.includes(opt.key);
                    return (
                      <button
                        key={opt.key}
                        type="button"
                        onClick={() => toggleChannel(opt.key)}
                        className={cn(
                          "flex items-center gap-3 rounded-xl border px-4 py-3 text-left transition-all",
                          selected
                            ? "border-brand-300 bg-brand-50 ring-1 ring-brand-200"
                            : "border-border bg-white hover:border-brand-200",
                        )}
                      >
                        <span className={cn(
                          "flex h-5 w-5 shrink-0 items-center justify-center rounded",
                          selected ? "bg-brand text-white" : "border border-border",
                        )}>
                          {selected && (
                            <svg className="h-3 w-3" fill="none" viewBox="0 0 24 24" strokeWidth={3} stroke="currentColor">
                              <path strokeLinecap="round" strokeLinejoin="round" d="m4.5 12.75 6 6 9-13.5" />
                            </svg>
                          )}
                        </span>
                        <div>
                          <span className={cn("text-[13px] font-medium", selected ? "text-brand" : "text-text-primary")}>
                            {opt.label}
                          </span>
                          <span className="ml-1.5 text-[11px] text-text-tertiary">{opt.sublabel}</span>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            </>
          )}
        </div>
      </div>

      {/* Footer */}
      <div className="shrink-0 border-t border-border bg-white px-6 py-3">
        <div className="mx-auto flex max-w-xl items-center justify-between">
          <div>
            {screen === 2 && (
              <button
                type="button"
                onClick={() => setScreen(1)}
                className="text-[13px] font-medium text-text-secondary transition-colors hover:text-text-primary"
              >
                &larr; Back
              </button>
            )}
          </div>
          <div>
            {screen === 1 ? (
              <button
                type="button"
                onClick={() => setScreen(2)}
                disabled={!screen1Valid}
                className={cn(
                  "inline-flex items-center gap-1.5 rounded-lg px-5 py-2.5 text-[13px] font-semibold transition-colors",
                  screen1Valid
                    ? "bg-brand text-white hover:bg-brand-600"
                    : "cursor-not-allowed bg-brand/40 text-white/60",
                )}
              >
                Continue
                <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5 21 12m0 0-7.5 7.5M21 12H3" />
                </svg>
              </button>
            ) : (
              <button
                type="button"
                onClick={handleComplete}
                disabled={!screen2Valid}
                className={cn(
                  "inline-flex items-center gap-1.5 rounded-lg px-5 py-2.5 text-[13px] font-semibold transition-colors",
                  screen2Valid
                    ? "bg-brand text-white hover:bg-brand-600"
                    : "cursor-not-allowed bg-brand/40 text-white/60",
                )}
              >
                Start Setup
                <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5 21 12m0 0-7.5 7.5M21 12H3" />
                </svg>
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
