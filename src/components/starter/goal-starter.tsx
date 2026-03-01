import { useState, useCallback, type KeyboardEvent } from "react";
import { motion } from "framer-motion";
import { useEngine } from "../../hooks/use-engine";

function ReengageIcon() {
  return (
    <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 12c0-1.232-.046-2.453-.138-3.662a4.006 4.006 0 0 0-3.7-3.7 48.678 48.678 0 0 0-7.324 0 4.006 4.006 0 0 0-3.7 3.7c-.017.22-.032.441-.046.662M19.5 12l3-3m-3 3-3-3m-12 3c0 1.232.046 2.453.138 3.662a4.006 4.006 0 0 0 3.7 3.7 48.656 48.656 0 0 0 7.324 0 4.006 4.006 0 0 0 3.7-3.7c.017-.22.032-.441.046-.662M4.5 12l3 3m-3-3-3 3" />
    </svg>
  );
}

function OnboardIcon() {
  return (
    <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" d="M15.59 14.37a6 6 0 0 1-5.84 7.38v-4.8m5.84-2.58a14.98 14.98 0 0 0 6.16-12.12A14.98 14.98 0 0 0 9.631 8.41m5.96 5.96a14.926 14.926 0 0 1-5.841 2.58m-.119-8.54a6 6 0 0 0-7.381 5.84h4.8m2.581-5.84a14.927 14.927 0 0 0-2.58 5.841m2.699 2.7c-.103.021-.207.041-.311.06a15.09 15.09 0 0 1-2.448-2.448 14.9 14.9 0 0 1 .06-.312m-2.24 2.39a4.493 4.493 0 0 0-1.757 4.306 4.493 4.493 0 0 0 4.306-1.758M16.5 9a1.5 1.5 0 1 1-3 0 1.5 1.5 0 0 1 3 0Z" />
    </svg>
  );
}

function UpsellIcon() {
  return (
    <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 18 9 11.25l4.306 4.306a11.95 11.95 0 0 1 5.814-5.518l2.74-1.22m0 0-5.94-2.281m5.94 2.28-2.28 5.941" />
    </svg>
  );
}

const PRESETS = [
  {
    label: "Re-engage dropped athletes",
    icon: ReengageIcon,
    description: "Win back athletes showing signs of disengagement before they cancel",
  },
  {
    label: "Activate new athletes",
    icon: OnboardIcon,
    description: "Guide new athletes through their first workout to the aha moment",
  },
  {
    label: "Upsell to AI Coach",
    icon: UpsellIcon,
    description: "Convert free-tier athletes into paying subscribers",
  },
];

export function GoalStarter() {
  const [customGoal, setCustomGoal] = useState("");
  const { startCreation } = useEngine();

  const handlePreset = useCallback(
    (label: string) => {
      startCreation(label);
    },
    [startCreation],
  );

  const handleSubmit = useCallback(() => {
    const trimmed = customGoal.trim();
    if (!trimmed) return;
    startCreation(trimmed);
    setCustomGoal("");
  }, [customGoal, startCreation]);

  const handleKeyDown = useCallback(
    (e: KeyboardEvent<HTMLTextAreaElement>) => {
      if (e.key === "Enter" && !e.shiftKey) {
        e.preventDefault();
        handleSubmit();
      }
    },
    [handleSubmit],
  );

  return (
    <div className="flex h-full items-center justify-center px-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, ease: "easeOut" }}
        className="w-full max-w-2xl space-y-10"
      >
        {/* Branding */}
        <div className="text-center">
          <h1 className="font-heading text-3xl font-bold text-text-primary">
            Create a Pilot
          </h1>
          <p className="mt-2 text-base text-text-secondary">
            Choose a goal to get started, or describe your own.
          </p>
        </div>

        {/* Preset cards — horizontal row */}
        <div className="grid grid-cols-3 gap-4">
          {PRESETS.map((preset, i) => (
            <motion.button
              key={preset.label}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.12 + i * 0.08, duration: 0.35 }}
              onClick={() => handlePreset(preset.label)}
              className="group flex flex-col items-start gap-3 rounded-[14px] border border-border bg-white p-5 text-left shadow-card transition-all hover:shadow-hover hover:-translate-y-0.5"
            >
              <div className="flex h-10 w-10 items-center justify-center rounded-[10px] bg-brand-50 text-brand">
                <preset.icon />
              </div>
              <div>
                <p className="font-heading text-[14px] font-semibold leading-snug text-text-primary group-hover:text-brand">
                  {preset.label}
                </p>
                <p className="mt-1.5 text-[13px] leading-relaxed text-text-secondary">
                  {preset.description}
                </p>
              </div>
            </motion.button>
          ))}
        </div>

        {/* Custom input */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.45, duration: 0.3 }}
          className="space-y-3"
        >
          <p className="text-center text-[11px] font-medium uppercase tracking-widest text-text-tertiary">
            Or describe your own goal
          </p>
          <div className="flex items-end gap-2">
            <textarea
              value={customGoal}
              onChange={(e) => setCustomGoal(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="e.g., Increase trial-to-paid conversion by 20% for users in their first week..."
              rows={2}
              className="flex-1 resize-none rounded-[12px] border border-border bg-surface px-4 py-3 text-sm text-text-primary placeholder:text-text-tertiary focus:border-brand focus:outline-none"
            />
            <button
              onClick={handleSubmit}
              disabled={!customGoal.trim()}
              className="flex h-11 w-11 shrink-0 items-center justify-center rounded-[10px] bg-brand text-white transition-colors hover:bg-brand-dark disabled:opacity-40"
            >
              <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M6 12 3.269 3.125A59.769 59.769 0 0 1 21.485 12 59.768 59.768 0 0 1 3.27 20.875L5.999 12Zm0 0h7.5"
                />
              </svg>
            </button>
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
}
