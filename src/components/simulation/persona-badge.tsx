import type { Persona } from "../../types/simulation";
import { cn } from "../../lib/utils";

const personaColors: Record<string, string> = {
  Ava: "bg-teal-100 text-teal-700",
  Marco: "bg-indigo-100 text-indigo-700",
};

const avatarColors: Record<string, string> = {
  Ava: "bg-teal-500",
  Marco: "bg-indigo-500",
};

function getInitials(name: string): string {
  return name
    .split(" ")
    .map((w) => w[0])
    .join("")
    .toUpperCase()
    .slice(0, 2);
}

export function PersonaBadge({ persona }: { persona: Persona }) {
  const colorClass = personaColors[persona.name] ?? "bg-gray-100 text-gray-700";
  const avatarClass = avatarColors[persona.name] ?? "bg-gray-500";

  return (
    <span className={cn("inline-flex items-center gap-1.5 rounded-pill px-2 py-0.5 text-[13px] font-medium", colorClass)}>
      <span
        className={cn("flex h-5 w-5 items-center justify-center rounded-full text-[10px] font-semibold text-white", avatarClass)}
      >
        {getInitials(persona.name)}
      </span>
      {persona.name}
    </span>
  );
}
