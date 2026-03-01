import { useState } from "react";
import { cn } from "../../lib/utils";
import { SKILLS } from "../../mock/integrations-data";

export function SkillsView() {
  const [expandedId, setExpandedId] = useState<string | null>(null);

  return (
    <div className="mx-auto max-w-4xl px-8 py-8">
      {/* Header */}
      <div className="mb-1 flex items-center justify-between">
        <h1 className="text-[20px] font-semibold text-text-primary">Skills</h1>
        <button
          type="button"
          className="flex items-center gap-1.5 rounded-lg border border-border bg-white px-3 py-1.5 text-[13px] font-medium text-text-secondary transition-colors hover:border-brand-200 hover:text-text-primary"
        >
          <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
          </svg>
          Add Skill
        </button>
      </div>
      <p className="mb-5 text-[13px] text-text-tertiary">
        Prompts and instructions available to agents
      </p>

      {/* Skill list */}
      <div className="space-y-3">
        {SKILLS.map((skill) => {
          const isExpanded = expandedId === skill.id;

          return (
            <div
              key={skill.id}
              className="overflow-hidden rounded-xl border border-border bg-white"
            >
              <button
                type="button"
                onClick={() => setExpandedId(isExpanded ? null : skill.id)}
                className={cn(
                  "w-full p-4 text-left transition-colors hover:bg-surface-hover",
                  isExpanded && "bg-surface-hover",
                )}
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0 flex-1">
                    <div className="text-[14px] font-semibold text-text-primary">{skill.name}</div>
                    <div className="mt-0.5 text-[13px] text-text-secondary line-clamp-2">{skill.description}</div>
                    <div className="mt-2 flex items-center gap-3 text-[12px] text-text-tertiary">
                      <span>Used by: {skill.usedBy.join(", ")}</span>
                      <span>&middot;</span>
                      <span>Modified: {skill.modifiedAt}</span>
                    </div>
                  </div>
                  <svg
                    className={cn("mt-1 h-4 w-4 shrink-0 text-text-tertiary transition-transform", isExpanded && "rotate-180")}
                    fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" d="m19.5 8.25-7.5 7.5-7.5-7.5" />
                  </svg>
                </div>
              </button>

              {/* Expanded: content preview */}
              {isExpanded && (
                <div className="border-t border-border px-4 py-3">
                  <div className="mb-2 flex items-center justify-between">
                    <span className="text-[11px] font-semibold uppercase tracking-wider text-text-tertiary">
                      Prompt Content
                    </span>
                    <button
                      type="button"
                      className="text-[12px] font-medium text-brand transition-colors hover:text-brand-600"
                    >
                      Edit
                    </button>
                  </div>
                  <div className="rounded-lg border border-border bg-surface-secondary/50 p-3">
                    <pre className="whitespace-pre-wrap text-[12px] leading-relaxed text-text-secondary font-mono">
                      {skill.content}
                    </pre>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
