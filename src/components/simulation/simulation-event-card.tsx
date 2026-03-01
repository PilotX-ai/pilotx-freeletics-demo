import type { SimulationEvent, SimulationPhase } from "../../types/simulation";
import { cn } from "../../lib/utils";
import { PersonaBadge } from "./persona-badge";

const phaseStyles: Record<SimulationPhase, string> = {
  synthesis: "bg-purple-100 text-purple-700",
  planning: "bg-blue-100 text-blue-700",
  action: "bg-brand-100 text-brand-700",
  observation: "bg-amber-100 text-amber-700",
};

const impactDot: Record<string, string> = {
  positive: "bg-green-500",
  neutral: "bg-gray-400",
  negative: "bg-red-500",
};

export function SimulationEventCard({ event }: { event: SimulationEvent }) {
  return (
    <div className="rounded-[12px] border border-border bg-surface px-3.5 py-3 shadow-card">
      <div className="flex items-center gap-2">
        <PersonaBadge persona={event.persona} />
        <span className={cn("rounded-pill px-2 py-0.5 text-[11px] font-medium", phaseStyles[event.phase])}>
          {event.phase}
        </span>
        {event.impact && (
          <span className={cn("ml-auto h-2 w-2 rounded-full", impactDot[event.impact])} />
        )}
      </div>

      <p className="mt-2 text-[14px] leading-relaxed text-text-primary">{event.content}</p>

      {event.metric && event.metricDelta && (
        <span
          className={cn(
            "mt-2 inline-flex items-center gap-1 rounded-pill px-2 py-0.5 text-[11px] font-medium",
            event.impact === "positive" && "bg-green-50 text-green-700",
            event.impact === "negative" && "bg-red-50 text-red-700",
            (!event.impact || event.impact === "neutral") && "bg-gray-100 text-gray-600",
          )}
        >
          {event.metric} {event.metricDelta}
        </span>
      )}
    </div>
  );
}
