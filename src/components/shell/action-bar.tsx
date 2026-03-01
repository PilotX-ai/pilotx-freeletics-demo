import { motion, AnimatePresence } from "framer-motion";
import { useThreadStore } from "../../stores/thread-store";
import { useEngine } from "../../hooks/use-engine";
import { cn } from "../../lib/utils";
import { BLOCK_ORDER } from "../../types/artifacts";

export function ActionBar() {
  const artifacts = useThreadStore((s) => s.artifacts);
  const simulation = useThreadStore((s) => s.simulation);
  const launched = useThreadStore((s) => s.launched);
  const { startSimulation, launchPilot } = useEngine();

  // Only show when we have enough artifacts (at least goal + trigger + 1 more)
  const artifactCount = BLOCK_ORDER.filter((k) => artifacts.has(k)).length;
  const visible = artifactCount >= 3;

  const simRunning = simulation.status === "running";

  if (!visible) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.25, ease: "easeOut" }}
        className={cn(
          "flex items-center justify-end gap-3 border-t border-border px-4 py-3",
          launched && "bg-success/5",
        )}
      >
        {launched ? (
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="flex items-center gap-2 text-sm font-medium text-success"
          >
            <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75 11.25 15 15 9.75M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" />
            </svg>
            Pilot is Live!
          </motion.div>
        ) : (
          <>
            <button
              onClick={startSimulation}
              disabled={simRunning}
              className="rounded-[10px] border border-border px-4 py-2 text-sm font-medium text-text-primary transition-colors hover:bg-surface-hover disabled:opacity-50"
            >
              {simRunning ? "Simulating..." : "Simulate Pilot"}
            </button>
            <button
              onClick={launchPilot}
              disabled={simRunning}
              className="rounded-[10px] bg-brand px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-brand-dark disabled:opacity-50"
            >
              Launch Pilot
            </button>
          </>
        )}
      </motion.div>
    </AnimatePresence>
  );
}
