import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { cn } from "../../lib/utils";
import { SetupProfiler } from "./setup-profiler";
import { InstallView } from "../integrations/install-view";
import { SourcesView } from "../integrations/integrations-view";
import { ChannelsView } from "../integrations/channels-view";
import { McpsView } from "../integrations/mcps-view";
import { SkillsView } from "../integrations/skills-view";
import {
  DATA_SOURCES,
  CHANNEL_CONFIGS,
  MCP_SERVERS,
  SKILLS,
} from "../../mock/integrations-data";
import type { SetupProfile, ResolvedSetup, SetupStepKey } from "../../types/setup";
import { resolveSetupPath, PATH_META } from "../../types/setup";

/* ─── Step key → Component ───────────────────── */

const STEP_COMPONENTS: Record<SetupStepKey, React.ComponentType> = {
  install: InstallView,
  sources: SourcesView,
  channels: ChannelsView,
  mcps: McpsView,
  skills: SkillsView,
};

/* ─── Wizard ─────────────────────────────────── */

export function SetupWizard() {
  const navigate = useNavigate();
  const [profile, setProfile] = useState<SetupProfile | null>(null);
  const [resolved, setResolved] = useState<ResolvedSetup | null>(null);
  const [currentStep, setCurrentStep] = useState(0);

  /* ── Still in profiler ──────────────────── */
  if (!profile || !resolved) {
    return (
      <SetupProfiler
        onComplete={(p) => {
          const r = resolveSetupPath(p);
          setProfile(p);
          setResolved(r);
        }}
        onClose={() => navigate("/")}
      />
    );
  }

  /* ── Adaptive wizard ────────────────────── */
  const steps = resolved.steps;
  const pathMeta = PATH_META[resolved.path];
  const isLaunch = currentStep === steps.length;
  const activeStep = !isLaunch ? steps[currentStep] : null;
  const StepContent = activeStep ? STEP_COMPONENTS[activeStep.key] : null;

  return (
    <div className="fixed inset-0 z-50 flex flex-col bg-surface">
      {/* ── Top bar ────────────────────────────── */}
      <div className="flex shrink-0 items-center justify-between border-b border-border px-6 py-3">
        <div className="flex items-center gap-3">
          <span className="text-[15px] font-semibold text-text-primary">PilotX Setup</span>
          <span className="rounded-full bg-brand-50 px-2.5 py-0.5 text-[11px] font-semibold text-brand">
            {pathMeta.label} &middot; {pathMeta.estimatedTime}
          </span>
        </div>
        <button
          type="button"
          onClick={() => navigate("/")}
          className="flex h-8 w-8 items-center justify-center rounded-lg text-text-tertiary transition-colors hover:bg-surface-hover hover:text-text-primary"
        >
          <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" d="M6 18 18 6M6 6l12 12" />
          </svg>
        </button>
      </div>

      {/* ── Stepper ────────────────────────────── */}
      <div className="shrink-0 border-b border-border bg-white px-6 py-4">
        <div className="mx-auto flex max-w-2xl items-center justify-between">
          {steps.map((step, i) => {
            const completed = i < currentStep;
            const active = i === currentStep;
            return (
              <div key={`${step.key}-${i}`} className="flex items-center gap-2">
                {i > 0 && (
                  <div className={cn("mx-2 hidden h-px w-8 sm:block", completed ? "bg-brand" : "bg-border")} />
                )}
                <button
                  type="button"
                  onClick={() => i <= currentStep && setCurrentStep(i)}
                  className={cn(
                    "flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[13px] font-medium transition-colors",
                    completed && "cursor-pointer text-brand",
                    active && "bg-brand-50 text-brand",
                    !completed && !active && "cursor-default text-text-tertiary",
                  )}
                >
                  {/* Indicator */}
                  {completed ? (
                    <span className="flex h-5 w-5 items-center justify-center rounded-full bg-brand text-white">
                      <svg className="h-3 w-3" fill="none" viewBox="0 0 24 24" strokeWidth={3} stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" d="m4.5 12.75 6 6 9-13.5" />
                      </svg>
                    </span>
                  ) : (
                    <span
                      className={cn(
                        "flex h-5 w-5 items-center justify-center rounded-full text-[11px] font-bold",
                        active ? "bg-brand text-white" : "border border-border text-text-tertiary",
                      )}
                    >
                      {i + 1}
                    </span>
                  )}
                  <span className="hidden sm:inline">
                    {step.title}
                    {step.optional && <span className="ml-1 text-[10px] text-text-tertiary">(optional)</span>}
                  </span>
                </button>
              </div>
            );
          })}
        </div>
      </div>

      {/* ── Context banner ──────────────────── */}
      {!isLaunch && activeStep && (
        <div className={cn(
          "shrink-0 border-b px-6 py-3",
          activeStep.primary
            ? "border-brand-200 bg-brand-50"
            : activeStep.optional
              ? "border-amber-100 bg-amber-50/60"
              : "border-brand-100 bg-brand-50/60",
        )}>
          <div className="mx-auto max-w-2xl">
            <div className="flex items-center gap-2">
              <div className="text-[15px] font-semibold text-text-primary">
                {activeStep.context}
              </div>
              {activeStep.primary && (
                <span className="rounded-full bg-brand px-2 py-0.5 text-[10px] font-bold text-white">
                  RECOMMENDED
                </span>
              )}
              {activeStep.optional && (
                <span className="rounded-full bg-amber-100 px-2 py-0.5 text-[10px] font-bold text-amber-700">
                  OPTIONAL
                </span>
              )}
            </div>
            <div className="mt-0.5 text-[13px] text-text-secondary">
              {activeStep.hint}
            </div>
          </div>
        </div>
      )}

      {/* ── Content ────────────────────────────── */}
      <div className="flex-1 overflow-y-auto">
        {isLaunch ? (
          <LaunchSummary resolvedPath={resolved.path} steps={steps} />
        ) : (
          <>
            {StepContent && <StepContent />}

            {/* SDK side-quest banner for non-developer paths */}
            {activeStep?.key === "sources" && resolved.path !== "developer" && (
              <div className="mx-auto max-w-4xl px-8 pb-8">
                <div className="mt-2 rounded-xl border border-border bg-surface-secondary/50 p-4">
                  <div className="flex items-start gap-3">
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-surface-secondary text-[12px] font-bold text-text-tertiary">
                      SDK
                    </span>
                    <div className="flex-1">
                      <div className="text-[13px] font-medium text-text-primary">
                        Want real-time event tracking?
                      </div>
                      <div className="mt-0.5 text-[12px] text-text-tertiary">
                        Install the PilotX SDK for richer user identification and live event streams. You can add this anytime.
                      </div>
                    </div>
                    <button
                      type="button"
                      className="shrink-0 rounded-lg border border-border bg-white px-3 py-1.5 text-[12px] font-medium text-text-secondary transition-colors hover:border-brand-200 hover:text-brand"
                    >
                      Learn more
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* Deferred SDK install — "Send to engineering" option */}
            {activeStep?.key === "install" && activeStep.optional && (
              <div className="mx-auto max-w-3xl px-8 pb-8">
                <div className="mt-4 rounded-xl border border-amber-200 bg-amber-50/60 p-5">
                  <div className="text-[14px] font-semibold text-text-primary">
                    Not ready to install now?
                  </div>
                  <p className="mt-1 text-[13px] text-text-secondary">
                    You're already getting data from your connected sources. The SDK adds real-time events and richer user identification — you can set it up whenever it's convenient.
                  </p>
                  <div className="mt-4 flex items-center gap-2">
                    <button
                      type="button"
                      className="inline-flex items-center gap-1.5 rounded-lg border border-border bg-white px-4 py-2 text-[13px] font-medium text-text-secondary transition-colors hover:border-brand-200 hover:text-brand"
                    >
                      <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M6 12 3.269 3.125A59.769 59.769 0 0 1 21.485 12 59.768 59.768 0 0 1 3.27 20.875L5.999 12Zm0 0h7.5" />
                      </svg>
                      Send setup guide to engineering
                    </button>
                    <button
                      type="button"
                      onClick={() => setCurrentStep(currentStep + 1)}
                      className="rounded-lg px-4 py-2 text-[13px] font-medium text-text-tertiary transition-colors hover:text-text-secondary"
                    >
                      Skip for now
                    </button>
                  </div>
                </div>
              </div>
            )}
          </>
        )}
      </div>

      {/* ── Footer ─────────────────────────────── */}
      <div className="shrink-0 border-t border-border bg-white px-6 py-3">
        <div className="mx-auto flex max-w-2xl items-center justify-between">
          {/* Left */}
          <div>
            {currentStep > 0 && !isLaunch && (
              <button
                type="button"
                onClick={() => setCurrentStep(currentStep - 1)}
                className="text-[13px] font-medium text-text-secondary transition-colors hover:text-text-primary"
              >
                &larr; Back
              </button>
            )}
          </div>

          {/* Right */}
          <div className="flex items-center gap-3">
            {isLaunch ? (
              <button
                type="button"
                onClick={() => navigate("/")}
                className="text-[13px] font-medium text-text-secondary transition-colors hover:text-text-primary"
              >
                Go to Dashboard
              </button>
            ) : (
              <>
                <button
                  type="button"
                  onClick={() => setCurrentStep(currentStep + 1)}
                  className="text-[13px] font-medium text-text-tertiary transition-colors hover:text-text-secondary"
                >
                  I'll do this later
                </button>
                <button
                  type="button"
                  onClick={() => setCurrentStep(currentStep + 1)}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-brand px-4 py-2 text-[13px] font-semibold text-white transition-colors hover:bg-brand-600"
                >
                  Continue
                  <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5 21 12m0 0-7.5 7.5M21 12H3" />
                  </svg>
                </button>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

/* ─── Launch summary ────────────────────────────── */

function LaunchSummary({ resolvedPath, steps }: { resolvedPath: string; steps: { key: SetupStepKey }[] }) {
  const navigate = useNavigate();

  const stepKeys = new Set(steps.map((s) => s.key));

  const cards = [
    stepKeys.has("install") && { label: "SDK installed", done: true },
    stepKeys.has("sources") && {
      label: `${DATA_SOURCES.filter((d) => d.state === "connected").length} Sources connected`,
      done: DATA_SOURCES.length > 0,
    },
    stepKeys.has("channels") && {
      label: `${CHANNEL_CONFIGS.reduce((n, c) => n + c.providers.length, 0)} Providers across ${CHANNEL_CONFIGS.filter((c) => c.providers.length > 0).length} channels`,
      done: CHANNEL_CONFIGS.some((c) => c.providers.length > 0),
    },
    stepKeys.has("mcps") && {
      label: `${MCP_SERVERS.length} MCPs registered`,
      done: MCP_SERVERS.length > 0,
    },
    stepKeys.has("skills") && {
      label: `${SKILLS.length} Skills created`,
      done: SKILLS.length > 0,
    },
  ].filter(Boolean) as { label: string; done: boolean }[];

  const isExpress = resolvedPath.startsWith("express") || resolvedPath.startsWith("quickstart");

  return (
    <div className="mx-auto max-w-2xl px-8 py-12 text-center">
      <div className="text-[40px]">&#127881;</div>
      <h2 className="mt-3 text-[24px] font-bold text-text-primary">You're all set!</h2>
      <p className="mt-2 text-[14px] text-text-secondary">
        {isExpress
          ? "Your workspace is ready — no code needed. Create your first Pilot to start automating growth."
          : "Your workspace is configured and ready to go. Create your first Pilot to start automating growth."}
      </p>

      {/* Summary grid */}
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        {cards.map((c) => (
          <div
            key={c.label}
            className={cn(
              "flex items-center gap-2 rounded-xl border px-4 py-3 text-left text-[13px] font-medium",
              c.done
                ? "border-brand-200 bg-brand-50 text-brand"
                : "border-border bg-surface-secondary text-text-tertiary",
            )}
          >
            {c.done ? (
              <svg className="h-4 w-4 shrink-0" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" d="m4.5 12.75 6 6 9-13.5" />
              </svg>
            ) : (
              <span className="h-4 w-4 shrink-0 rounded-full border border-current" />
            )}
            {c.label}
          </div>
        ))}
      </div>

      {/* CTAs */}
      <div className="mt-10 flex flex-col items-center gap-3">
        <button
          type="button"
          onClick={() => navigate("/pilots/new")}
          className="inline-flex items-center gap-2 rounded-xl bg-brand px-6 py-3 text-[15px] font-semibold text-white transition-colors hover:bg-brand-600"
        >
          Create Your First Pilot
          <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5 21 12m0 0-7.5 7.5M21 12H3" />
          </svg>
        </button>
        <button
          type="button"
          onClick={() => navigate("/")}
          className="text-[13px] font-medium text-text-secondary transition-colors hover:text-text-primary"
        >
          Go to Dashboard
        </button>
      </div>
    </div>
  );
}
