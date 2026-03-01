import { useMemo } from "react";
import { cn } from "../../lib/utils";
import { useThreadStore } from "../../stores/thread-store";
import { useUIStore, type RightTab } from "../../stores/ui-store";
import { BLOCK_ORDER, type ArtifactKind, type ArtifactCard as ArtifactCardType } from "../../types/artifacts";
import { PILOTS } from "../../mock/pilot-data";
import { ArtifactCard } from "./artifact-card";
import { ToolPreview } from "./tool-preview";
import { ArtifactPreview } from "./artifact-preview";
import { SimulationView } from "../simulation/simulation-view";
import { IntegrationsPanel } from "../integrations/integrations-panel";
import { ActionsList } from "../actions/actions-list";
import { ActionDetail } from "../actions/action-detail";

const ALL_TABS: { key: RightTab; label: string }[] = [
  { key: "integrations", label: "Integrations" },
  { key: "artifacts", label: "Artifacts" },
  { key: "simulation", label: "Simulation" },
];

const PILOT_TABS: { key: RightTab; label: string }[] = [
  { key: "artifacts", label: "Artifacts" },
  { key: "actions", label: "Actions" },
  { key: "simulation", label: "Simulation" },
];

export function ArtifactsPanel() {
  const activeTab = useUIStore((s) => s.activeRightTab);
  const setActiveTab = useUIStore((s) => s.setActiveRightTab);
  const preview = useUIStore((s) => s.preview);
  const activePilotId = useUIStore((s) => s.activePilotId);
  const threadArtifacts = useThreadStore((s) => s.artifacts);

  const isPilotView = !!activePilotId;
  const tabs = isPilotView ? PILOT_TABS : ALL_TABS;

  // If the active tab isn't available in pilot view, fall back to "artifacts"
  const effectiveTab = isPilotView && !PILOT_TABS.some((t) => t.key === activeTab) ? "artifacts" : activeTab;

  // Build pilot artifacts as ArtifactCard-compatible objects
  const pilotArtifacts = useMemo(() => {
    if (!activePilotId) return [];
    const pilot = PILOTS[activePilotId];
    if (!pilot) return [];
    return pilot.artifacts.map((a) => ({
      kind: a.kind as ArtifactKind,
      card: {
        kind: a.kind as ArtifactKind,
        title: a.title,
        data: a.data,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      } satisfies ArtifactCardType,
    }));
  }, [activePilotId]);

  // For create-new flow, use the thread store artifacts
  const orderedThreadArtifacts = BLOCK_ORDER.reduce<
    { kind: ArtifactKind; card: ArtifactCardType }[]
  >((acc, kind) => {
    const card = threadArtifacts.get(kind);
    if (card) acc.push({ kind, card });
    return acc;
  }, []);

  const displayArtifacts = isPilotView ? pilotArtifacts : orderedThreadArtifacts;

  // Preview mode — full panel takeover
  if (preview) {
    if (preview.type === "tool") {
      return <ToolPreview message={preview.message} />;
    }
    return <ArtifactPreview kind={preview.kind} />;
  }

  // Normal tabbed mode
  return (
    <div className="flex h-full flex-col">
      {/* Tab bar */}
      <div className="flex shrink-0 border-b border-border px-4">
        {tabs.map((tab) => (
          <button
            key={tab.key}
            type="button"
            onClick={() => setActiveTab(tab.key)}
            className={cn(
              "relative px-3 py-3 text-sm font-medium transition-colors",
              effectiveTab === tab.key
                ? "text-brand"
                : "text-text-tertiary hover:text-text-secondary",
            )}
          >
            {tab.label}
            {effectiveTab === tab.key && (
              <div className="absolute inset-x-0 bottom-0 h-0.5 bg-brand" />
            )}
          </button>
        ))}
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto p-4">
        {effectiveTab === "artifacts" && (
          <div className="space-y-3">
            {displayArtifacts.length === 0 ? (
              <div className="flex h-48 items-center justify-center">
                <p className="text-sm text-text-tertiary">
                  Artifacts will appear here as the pilot configures your campaign.
                </p>
              </div>
            ) : (
              displayArtifacts.map(({ kind, card }) => (
                <ArtifactCard key={kind} artifact={card} />
              ))
            )}
          </div>
        )}

        {effectiveTab === "integrations" && <IntegrationsPanel />}

        {effectiveTab === "actions" && activePilotId && (
          <div className="flex h-full -m-4">
            <ActionsList pilotId={activePilotId} />
            <ActionDetail />
          </div>
        )}

        {effectiveTab === "simulation" && <SimulationView />}
      </div>
    </div>
  );
}
