/* ─── Setup Profile Types ─────────────────────── */

export type ProductType = "web" | "mobile" | "both" | "none";
export type UserRole = "founder_dev" | "marketer" | "growth_product";
export type DeployCapability = "easily" | "takes_time" | "no";

export type DataSourceKey =
  | "customer_io" | "segment" | "postgres" | "supabase"
  | "bigquery" | "snowflake" | "mixpanel" | "csv" | "none";

export type ChannelKey = "email" | "sms" | "push" | "none";

export type SetupPath =
  | "developer"
  | "express_cdp"
  | "express_db"
  | "express_analytics"
  | "quickstart_csv"
  | "quickstart_empty"
  | "hybrid";

export interface SetupProfile {
  product_url?: string;
  product_type: ProductType;
  role: UserRole;
  can_deploy: DeployCapability;
  data_sources: DataSourceKey[];
  channels: ChannelKey[];
}

export interface ResolvedSetup {
  path: SetupPath;
  steps: SetupStepConfig[];
  /** Integration definition IDs to pre-highlight in Sources step */
  highlighted_sources: string[];
  /** Channel keys to pre-expand in Channels step */
  highlighted_channels: ChannelKey[];
}

export type SetupStepKey = "install" | "sources" | "channels" | "mcps" | "skills";

export interface SetupStepConfig {
  key: SetupStepKey;
  title: string;
  context: string;
  hint: string;
  /** Whether this is the primary/highlighted step */
  primary?: boolean;
  /** Whether this step is optional/deferred */
  optional?: boolean;
}

/* ─── Step Definitions ────────────────────────── */

const STEP_INSTALL: SetupStepConfig = {
  key: "install",
  title: "Install SDK",
  context: "Connect your app",
  hint: "Install the PilotX SDK to start sending events",
};

const STEP_INSTALL_DEFERRED: SetupStepConfig = {
  key: "install",
  title: "SDK Install",
  context: "Install when ready",
  hint: "Add real-time tracking — send this guide to your engineering team or do it yourself",
  optional: true,
};

const STEP_SOURCES: SetupStepConfig = {
  key: "sources",
  title: "Sources",
  context: "Bring in your data",
  hint: "Connect databases and inbound integrations",
};

const STEP_SOURCES_PRIMARY: SetupStepConfig = {
  key: "sources",
  title: "Sources",
  context: "Connect your data",
  hint: "Connect your existing tools — no code needed",
  primary: true,
};

const STEP_CHANNELS: SetupStepConfig = {
  key: "channels",
  title: "Channels",
  context: "Set up delivery",
  hint: "Configure email, SMS, push, and other outbound channels",
};

const STEP_MCPS: SetupStepConfig = {
  key: "mcps",
  title: "MCPs",
  context: "Add external tools",
  hint: "Register Model Context Protocol servers for your agents",
};

const STEP_SKILLS: SetupStepConfig = {
  key: "skills",
  title: "Skills",
  context: "Teach your pilots",
  hint: "Create prompts and instructions for your AI agents",
};

/* ─── Source Key → Definition ID mapping ──────── */

const SOURCE_KEY_TO_DEF_ID: Record<string, string> = {
  customer_io: "customerio-webhook",
  segment: "segment-webhook",
  postgres: "postgres-jdbc",
  supabase: "postgres-jdbc",  // Supabase uses Postgres under the hood
  bigquery: "bigquery-jdbc",
  snowflake: "snowflake-jdbc",
  mixpanel: "mixpanel-webhook",
  csv: "csv-upload",
};

/* ─── Channel Key → Channel type mapping ──────── */

export const CHANNEL_KEY_TO_TYPE: Record<string, string> = {
  email: "EMAIL",
  sms: "SMS",
  push: "PUSH",
};

/* ─── Decision Engine ─────────────────────────── */

export function resolveSetupPath(profile: SetupProfile): ResolvedSetup {
  const cdps: DataSourceKey[] = ["customer_io", "segment"];
  const databases: DataSourceKey[] = ["postgres", "supabase", "bigquery", "snowflake"];
  const analytics: DataSourceKey[] = ["mixpanel"];

  const hasCDP = profile.data_sources.some((s) => cdps.includes(s));
  const hasDB = profile.data_sources.some((s) => databases.includes(s));
  const hasAnalytics = profile.data_sources.some((s) => analytics.includes(s));
  const hasCSVOnly = profile.data_sources.length === 1 && profile.data_sources[0] === "csv";
  const hasNothing = profile.data_sources.length === 0
    || (profile.data_sources.length === 1 && profile.data_sources[0] === "none");

  // Build highlighted sources
  const highlighted_sources = profile.data_sources
    .filter((s) => s !== "none")
    .map((s) => SOURCE_KEY_TO_DEF_ID[s])
    .filter((s): s is string => Boolean(s));

  // Build highlighted channels
  const highlighted_channels = profile.channels.filter((c) => c !== "none") as ChannelKey[];

  let path: SetupPath;
  let steps: SetupStepConfig[];

  if (profile.can_deploy === "easily") {
    // Developer path — full setup
    path = "developer";
    steps = [STEP_INSTALL, STEP_SOURCES, STEP_CHANNELS, STEP_MCPS, STEP_SKILLS];
  } else if (profile.can_deploy === "no") {
    if (hasCDP) {
      path = "express_cdp";
      steps = [STEP_SOURCES_PRIMARY, STEP_CHANNELS, STEP_SKILLS];
    } else if (hasDB) {
      path = "express_db";
      steps = [STEP_SOURCES_PRIMARY, STEP_CHANNELS, STEP_SKILLS];
    } else if (hasAnalytics) {
      path = "express_analytics";
      steps = [STEP_SOURCES_PRIMARY, STEP_CHANNELS, STEP_SKILLS];
    } else if (hasCSVOnly) {
      path = "quickstart_csv";
      steps = [STEP_SOURCES_PRIMARY, STEP_CHANNELS, STEP_SKILLS];
    } else {
      // has nothing, can't deploy
      path = "quickstart_empty";
      steps = [STEP_SOURCES_PRIMARY, STEP_CHANNELS, STEP_SKILLS];
    }
  } else {
    // can_deploy === "takes_time"
    if (!hasNothing) {
      path = "hybrid";
      steps = [STEP_SOURCES_PRIMARY, STEP_CHANNELS, STEP_INSTALL_DEFERRED, STEP_SKILLS];
    } else {
      // Nothing to connect, but can eventually deploy
      path = "developer";
      steps = [STEP_INSTALL, STEP_SOURCES, STEP_CHANNELS, STEP_SKILLS];
    }
  }

  return { path, steps, highlighted_sources, highlighted_channels };
}

/* ─── Path metadata for display ───────────────── */

export const PATH_META: Record<SetupPath, { label: string; description: string; estimatedTime: string }> = {
  developer:         { label: "Developer",     description: "Full SDK-first setup for maximum data fidelity",                    estimatedTime: "~15 min" },
  express_cdp:       { label: "Express",       description: "Connect your CDP and start in minutes — no code needed",            estimatedTime: "~2 min" },
  express_db:        { label: "Express",       description: "Connect your database and start in minutes — no code needed",       estimatedTime: "~3 min" },
  express_analytics: { label: "Express",       description: "Connect your analytics tool and start in minutes — no code needed", estimatedTime: "~2 min" },
  quickstart_csv:    { label: "Quick Start",   description: "Upload a CSV to get started immediately",                           estimatedTime: "~1 min" },
  quickstart_empty:  { label: "Quick Start",   description: "Explore with demo data, connect your own later",                    estimatedTime: "Instant" },
  hybrid:            { label: "Hybrid",        description: "Connect existing data now, add SDK tracking when ready",             estimatedTime: "~5 min" },
};
