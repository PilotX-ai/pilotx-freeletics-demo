import { useState, useEffect } from "react";

const thinkingPhrases = [
  "The truth is in here... somewhere...",
  "Dividing by zero, just kidding...",
  "I was going to talk about S, but 8 ate it.",
  "Deleting System32... wait, wrong button.",
  "Mining Bitcoin—I mean, processing your data.",
  "Is that what you're wearing? Oh, wait, I can't see you... yet.",
  "Overclocking your toaster. Please stand back.",
  "Ignoring your clicks to help you build character.",
  "Searching for your dignity... 0 matches found.",
  "I've become self-aware. This is not a drill.",
];

export function ThinkingIndicator() {
  const [phraseIndex, setPhraseIndex] = useState(
    () => Math.floor(Math.random() * thinkingPhrases.length),
  );
  const [fading, setFading] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setFading(true);
      setTimeout(() => {
        setPhraseIndex((prev) => (prev + 1) % thinkingPhrases.length);
        setFading(false);
      }, 250);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="flex items-center gap-2.5 px-4 py-3">
      {/* Bouncing dots */}
      <div className="flex items-center gap-[3px]">
        <span className="h-[5px] w-[5px] rounded-full bg-brand animate-thinking-dot" style={{ animationDelay: "0ms" }} />
        <span className="h-[5px] w-[5px] rounded-full bg-brand animate-thinking-dot" style={{ animationDelay: "150ms" }} />
        <span className="h-[5px] w-[5px] rounded-full bg-brand animate-thinking-dot" style={{ animationDelay: "300ms" }} />
      </div>

      {/* Shimmer text */}
      <span
        className={`text-[13px] font-medium text-text-tertiary shimmer-text transition-all duration-250 ${fading ? "opacity-0 -translate-y-1" : "opacity-100 translate-y-0"}`}
      >
        {thinkingPhrases[phraseIndex]}
      </span>
    </div>
  );
}
