import type { SimulationStatus, SimulationPhase } from "../../types/simulation";
import { cn } from "../../lib/utils";

interface SimulationProgressProps {
  progress: number;
  status: SimulationStatus;
  currentPhase: SimulationPhase | null;
}

const statusLabels: Record<SimulationStatus, string> = {
  idle: "Idle",
  running: "Running",
  paused: "Paused",
  completed: "Completed",
  cancelled: "Cancelled",
};

const statusPillColors: Record<SimulationStatus, string> = {
  idle: "bg-gray-100 text-gray-600",
  running: "bg-brand-100 text-brand-700",
  paused: "bg-amber-100 text-amber-700",
  completed: "bg-green-100 text-green-700",
  cancelled: "bg-red-100 text-red-700",
};

export function SimulationProgress({ progress, status, currentPhase }: SimulationProgressProps) {
  return (
    <div className="rounded-[12px] border border-border bg-surface px-4 py-3">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className={cn("rounded-pill px-2.5 py-0.5 text-[13px] font-medium", statusPillColors[status])}>
            {statusLabels[status]}
          </span>
          {currentPhase && status === "running" && (
            <span className="text-[13px] text-text-tertiary capitalize">
              {currentPhase}
            </span>
          )}
        </div>
        <span className="text-[13px] font-medium text-text-secondary tabular-nums">
          {Math.round(progress)}%
        </span>
      </div>

      <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-surface-secondary">
        <div
          className={cn(
            "h-full rounded-full transition-all duration-500 ease-out",
            status === "completed" && "bg-success",
            status === "cancelled" && "bg-error",
            status !== "completed" && status !== "cancelled" && "bg-brand",
          )}
          style={{ width: `${progress}%` }}
        />
      </div>
    </div>
  );
}
