import { useThreadStore } from "../../stores/thread-store";
import { useUIStore } from "../../stores/ui-store";
import { SimulationProgress } from "./simulation-progress";
import { SimulationTimeline } from "./simulation-timeline";

export function SimulationView() {
  const simulation = useThreadStore((s) => s.simulation);
  const cancelSimulation = useThreadStore((s) => s.cancelSimulation);
  const activePilotId = useUIStore((s) => s.activePilotId);

  if (simulation.status === "idle") {
    return (
      <div className="flex h-full flex-col items-center justify-center gap-3 text-center">
        <div className="text-[32px]">&#x1f9ea;</div>
        <p className="text-[14px] font-medium text-text-secondary">No simulation running</p>
        {activePilotId ? (
          <button
            type="button"
            className="rounded-[10px] bg-brand px-4 py-2 text-[14px] font-medium text-white transition-colors hover:bg-brand-600"
          >
            Start Simulation
          </button>
        ) : (
          <p className="text-[14px] text-text-tertiary">
            Start a conversation to trigger a simulation
          </p>
        )}
      </div>
    );
  }

  return (
    <div className="flex h-full flex-col gap-4 overflow-hidden p-4">
      <SimulationProgress
        progress={simulation.progress}
        status={simulation.status}
        currentPhase={simulation.currentPhase}
      />

      {simulation.status === "running" && (
        <button
          onClick={cancelSimulation}
          className="self-end rounded-button border border-border px-3 py-1.5 text-[14px] font-medium text-text-secondary transition-colors hover:bg-surface-hover hover:text-error"
        >
          Cancel
        </button>
      )}

      <div className="min-h-0 flex-1 overflow-y-auto">
        <SimulationTimeline events={simulation.events} />
      </div>
    </div>
  );
}
