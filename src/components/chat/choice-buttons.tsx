import type { ChoicePrompt } from "../../types/thread";
import type { ChoiceOption } from "../../types/engine-events";
import { useEngine } from "../../hooks/use-engine";
import { cn } from "../../lib/utils";

function buttonClass(action: ChoiceOption["action"]): string {
  switch (action) {
    case "accept":
      return "bg-brand text-white hover:bg-brand-dark active:bg-brand-700";
    case "reply":
      return "border border-brand text-brand bg-surface hover:bg-brand-50 active:bg-brand-100";
    case "edit":
      return "border border-border text-text-secondary bg-surface hover:bg-surface-hover active:bg-brand-50";
  }
}

export function ChoiceButtons({ choice }: { choice: ChoicePrompt }) {
  const { selectChoice } = useEngine();

  return (
    <div className="space-y-2 py-2">
      <p className="text-[14px] text-text-secondary">{choice.question}</p>
      <div className="flex flex-wrap gap-2">
        {choice.options.map((option, index) => (
          <button
            key={option.label}
            onClick={() => selectChoice(option, index)}
            className={cn(
              "rounded-[10px] px-4 py-2 text-[14px] font-medium transition-colors",
              buttonClass(option.action),
            )}
          >
            {option.label}
          </button>
        ))}
      </div>
    </div>
  );
}
