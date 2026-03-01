import { motion, AnimatePresence } from "framer-motion";
import type { SimulationEvent, SimulationPhase } from "../../types/simulation";
import { cn } from "../../lib/utils";
import { SimulationEventCard } from "./simulation-event-card";

const phaseOrder: SimulationPhase[] = ["synthesis", "planning", "action", "observation"];

const phaseChipColors: Record<SimulationPhase, string> = {
  synthesis: "bg-purple-100 text-purple-700",
  planning: "bg-blue-100 text-blue-700",
  action: "bg-brand-100 text-brand-700",
  observation: "bg-amber-100 text-amber-700",
};

function groupByPhase(events: SimulationEvent[]): Map<SimulationPhase, SimulationEvent[]> {
  const map = new Map<SimulationPhase, SimulationEvent[]>();
  for (const event of events) {
    const list = map.get(event.phase) ?? [];
    list.push(event);
    map.set(event.phase, list);
  }
  return map;
}

export function SimulationTimeline({ events }: { events: SimulationEvent[] }) {
  const grouped = groupByPhase(events);

  return (
    <div className="flex flex-col gap-4">
      {phaseOrder.map((phase) => {
        const phaseEvents = grouped.get(phase);
        if (!phaseEvents?.length) return null;

        return (
          <div key={phase}>
            <div className="sticky top-0 z-10 pb-2">
              <span
                className={cn(
                  "inline-block rounded-pill px-2.5 py-0.5 text-[13px] font-semibold capitalize",
                  phaseChipColors[phase],
                )}
              >
                {phase}
              </span>
            </div>

            <div className="flex flex-col gap-2">
              <AnimatePresence initial={false}>
                {phaseEvents.map((event) => (
                  <motion.div
                    key={event.id}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.25, ease: "easeOut" }}
                  >
                    <SimulationEventCard event={event} />
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
          </div>
        );
      })}
    </div>
  );
}
