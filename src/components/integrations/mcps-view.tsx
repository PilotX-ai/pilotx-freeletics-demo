import { useState } from "react";
import { cn } from "../../lib/utils";
import { MCP_SERVERS } from "../../mock/integrations-data";

type CapabilityTab = "tool" | "resource" | "prompt";

export function McpsView() {
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [capTab, setCapTab] = useState<CapabilityTab>("tool");

  return (
    <div className="mx-auto max-w-4xl px-8 py-8">
      {/* Header */}
      <div className="mb-1 flex items-center justify-between">
        <h1 className="text-[20px] font-semibold text-text-primary">MCP Servers</h1>
        <button
          type="button"
          className="flex items-center gap-1.5 rounded-lg border border-border bg-white px-3 py-1.5 text-[13px] font-medium text-text-secondary transition-colors hover:border-brand-200 hover:text-text-primary"
        >
          <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
          </svg>
          Register
        </button>
      </div>
      <p className="mb-5 text-[13px] text-text-tertiary">
        Model Context Protocol servers available to agents
      </p>

      {/* Server list */}
      <div className="space-y-3">
        {MCP_SERVERS.map((server) => {
          const isExpanded = expandedId === server.id;
          const filteredCaps = server.capabilities.filter((c) => c.type === capTab);

          return (
            <div
              key={server.id}
              className="overflow-hidden rounded-xl border border-border bg-white"
            >
              {/* Server row */}
              <button
                type="button"
                onClick={() => {
                  setExpandedId(isExpanded ? null : server.id);
                  setCapTab("tool");
                }}
                className={cn(
                  "flex w-full items-start gap-3 p-4 text-left transition-colors hover:bg-surface-hover",
                  isExpanded && "bg-surface-hover",
                )}
              >
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-surface-secondary text-[11px] font-bold text-text-secondary">
                  {server.name.slice(0, 2).toUpperCase()}
                </span>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2">
                    <span className="text-[14px] font-semibold text-text-primary">{server.name}</span>
                    <span className={cn(
                      "flex items-center gap-1 text-[11px] font-medium",
                      server.isActive ? "text-emerald-600" : "text-text-tertiary",
                    )}>
                      <span className={cn("h-1.5 w-1.5 rounded-full", server.isActive ? "bg-emerald-500" : "bg-gray-400")} />
                      {server.isActive ? "Active" : "Inactive"}
                    </span>
                  </div>
                  <div className="text-[12px] text-text-tertiary">{server.url}</div>
                  <div className="mt-1 text-[12px] text-text-secondary">
                    {server.toolCount} tools &middot; {server.resourceCount} resources &middot; {server.promptCount} prompts
                  </div>
                  <div className="mt-1 text-[12px] text-text-tertiary">
                    Used by: {server.usedBy.join(", ")}
                  </div>
                </div>
                <svg
                  className={cn("h-4 w-4 shrink-0 text-text-tertiary transition-transform", isExpanded && "rotate-180")}
                  fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" d="m19.5 8.25-7.5 7.5-7.5-7.5" />
                </svg>
              </button>

              {/* Expanded capabilities */}
              {isExpanded && (
                <div className="border-t border-border px-4 py-3">
                  <div className="mb-3 text-[11px] font-semibold uppercase tracking-wider text-text-tertiary">
                    Capabilities
                  </div>

                  {/* Capability type tabs */}
                  <div className="mb-3 flex gap-1">
                    {(["tool", "resource", "prompt"] as CapabilityTab[]).map((tab) => {
                      const count = server.capabilities.filter((c) => c.type === tab).length;
                      return (
                        <button
                          key={tab}
                          type="button"
                          onClick={() => setCapTab(tab)}
                          className={cn(
                            "rounded-full px-3 py-1 text-[12px] font-medium capitalize transition-colors",
                            capTab === tab
                              ? "bg-brand text-white"
                              : "bg-surface-secondary text-text-secondary hover:text-text-primary",
                          )}
                        >
                          {tab}s ({count})
                        </button>
                      );
                    })}
                  </div>

                  {/* Capability rows */}
                  <div className="overflow-hidden rounded-lg border border-border">
                    {filteredCaps.length === 0 ? (
                      <div className="px-3 py-4 text-center text-[12px] text-text-tertiary">
                        No {capTab}s registered
                      </div>
                    ) : (
                      filteredCaps.map((cap) => (
                        <div
                          key={cap.name}
                          className="flex items-center gap-3 border-b border-border px-3 py-2.5 last:border-b-0"
                        >
                          <span className={cn(
                            "flex h-5 w-5 shrink-0 items-center justify-center",
                            cap.enabled ? "text-emerald-500" : "text-red-400",
                          )}>
                            {cap.enabled ? (
                              <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" d="m4.5 12.75 6 6 9-13.5" />
                              </svg>
                            ) : (
                              <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18 18 6M6 6l12 12" />
                              </svg>
                            )}
                          </span>
                          <span className="min-w-0 flex-1 text-[13px] font-mono text-text-primary">{cap.name}</span>
                          <span className={cn(
                            "text-[11px] font-medium",
                            cap.enabled ? "text-emerald-600" : "text-text-tertiary",
                          )}>
                            {cap.enabled ? "ENABLED" : "DISABLED"}
                          </span>
                          <span className="text-[11px] text-text-tertiary">{cap.scope}</span>
                        </div>
                      ))
                    )}
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
