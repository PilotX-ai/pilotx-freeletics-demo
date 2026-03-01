# PilotX Dynamic Setup — Adaptive Onboarding Decision Tree

## Problem Statement

The current setup flow starts every user at "Install SDK" — a developer-only task that requires code changes and a production deploy. This creates a hard wall for non-technical users (solo founders without dev skills, lifecycle marketers, product managers) who have existing data sources they could connect in minutes.

The fix: profile the user first, then route them to the setup path with the least friction.

---

## How It Works

1. **Signup** — We collect the product URL (already happening today).
2. **AI Pre-fill** — An AI analyzes the product URL to pre-fill a setup profile JSON (product type, likely stack, detected tools).
3. **Setup Profiler** — When the user clicks "Setup," they see 2 quick screens with pre-filled options. They review, adjust, and click Continue.
4. **Decision Engine** — The profiler answers are run through a decision tree that resolves to one of 7 setup paths.
5. **Adaptive Wizard** — The setup wizard renders only the steps relevant to their resolved path, with their known tools pre-highlighted.

---

## Target Personas

| Persona | Description | Can Deploy Code? | Typical Data Sources |
|---------|-------------|-----------------|---------------------|
| Solo Founder (Non-tech) | Built on no-code/low-code or hired a freelancer. Runs everything. | No | Supabase, CSV |
| Solo Founder (Techy) | Built the product themselves. Full-stack dev. | Yes, easily | Postgres |
| Lifecycle Marketer | Works at a B2C company. Uses CRM/CDP daily. Files Jira tickets for code changes. | No | Customer.io, Segment |
| Developer / CTO | Senior technical leader evaluating PilotX. Wants full architecture depth. | Yes, easily | Postgres, BigQuery |
| Product Manager | Technically literate, doesn't write code. Can ask engineering but it takes a sprint. | Yes, but takes time | Mixpanel, Postgres |

---

## Phase 1: Setup Profiler UI

This replaces the current immediate jump to SDK install. Two screens, pre-filled by AI.

### Screen 1: About You

```
┌─────────────────────────────────────────────────────────────────┐
│  PilotX Setup                                            [X]   │
│                                                                 │
│  ┌───────────────────────────────────────────────────────────┐  │
│  │          Let's personalize your setup                     │  │
│  │                                                           │  │
│  │  We detected your product: "acme.io"                      │  │
│  │  We've pre-filled some answers. Adjust anything wrong.    │  │
│  └───────────────────────────────────────────────────────────┘  │
│                                                                 │
│  ── ABOUT YOUR PRODUCT ──────────────────────────────────────  │
│                                                                 │
│  What kind of product do you run?                               │
│  ┌──────────┐  ┌──────────┐  ┌──────────┐  ┌──────────────┐   │
│  │ Web App  │  │Mobile App│  │   Both   │  │ No product   │   │
│  │   [●]    │  │   [ ]    │  │   [ ]    │  │  yet  [ ]    │   │
│  └──────────┘  └──────────┘  └──────────┘  └──────────────┘   │
│                                                                 │
│  ── ABOUT YOU ───────────────────────────────────────────────  │
│                                                                 │
│  What best describes your role?                                 │
│  ┌────────────────┐  ┌────────────────┐  ┌────────────────┐   │
│  │   Founder /    │  │   Marketer /   │  │   Growth /     │   │
│  │   Developer    │  │   Ops          │  │   Product      │   │
│  │     [●]        │  │     [ ]        │  │     [ ]        │   │
│  └────────────────┘  └────────────────┘  └────────────────┘   │
│                                                                 │
│  Can you make code changes and deploy to production?            │
│  ┌────────────────┐  ┌────────────────┐  ┌────────────────┐   │
│  │  Yes, easily   │  │  Yes, but it   │  │   No, I can't  │   │
│  │                │  │  takes time    │  │   right now    │   │
│  │     [ ]        │  │     [●]        │  │     [ ]        │   │
│  └────────────────┘  └────────────────┘  └────────────────┘   │
│                                                                 │
│                                                    [Continue →] │
└─────────────────────────────────────────────────────────────────┘
```

### Screen 2: Your Existing Stack

```
┌─────────────────────────────────────────────────────────────────┐
│  PilotX Setup                                            [X]   │
│                                                                 │
│  ── YOUR EXISTING STACK ─────────────────────────────────────  │
│                                                                 │
│  Where does your customer data live today?                      │
│  (select all that apply)                                        │
│                                                                 │
│  ┌──────────────────┐  ┌──────────────────┐                    │
│  │  Customer.io     │  │  Segment         │                    │
│  │  CDP             │  │  CDP             │                    │
│  │     [✓]          │  │     [ ]          │                    │
│  └──────────────────┘  └──────────────────┘                    │
│  ┌──────────────────┐  ┌──────────────────┐                    │
│  │  PostgreSQL      │  │  Supabase        │                    │
│  │  Database        │  │  BaaS            │                    │
│  │     [ ]          │  │     [ ]          │                    │
│  └──────────────────┘  └──────────────────┘                    │
│  ┌──────────────────┐  ┌──────────────────┐                    │
│  │  BigQuery /      │  │  Mixpanel        │                    │
│  │  Snowflake       │  │  Analytics       │                    │
│  │     [ ]          │  │     [ ]          │                    │
│  └──────────────────┘  └──────────────────┘                    │
│  ┌──────────────────┐  ┌──────────────────┐                    │
│  │  Spreadsheets    │  │  Nowhere yet     │                    │
│  │  / CSV           │  │  Starting fresh  │                    │
│  │     [ ]          │  │     [ ]          │                    │
│  └──────────────────┘  └──────────────────┘                    │
│                                                                 │
│  Do you already send messages to customers?                     │
│  (select all that apply)                                        │
│                                                                 │
│  ┌──────────────┐ ┌──────────────┐ ┌──────────────┐           │
│  │  Email       │ │  SMS         │ │  Push        │           │
│  │  (SES,SG,..) │ │  (Twilio,..) │ │  (FCM,..)   │           │
│  │    [✓]       │ │    [ ]       │ │    [ ]       │           │
│  └──────────────┘ └──────────────┘ └──────────────┘           │
│  ┌──────────────┐                                              │
│  │  Not yet     │                                              │
│  │              │                                              │
│  │    [ ]       │                                              │
│  └──────────────┘                                              │
│                                                                 │
│                                          [← Back] [Continue →] │
└─────────────────────────────────────────────────────────────────┘
```

---

## Phase 2: Decision Tree

### Input Schema

```
SetupProfile {
  product_type:    "web" | "mobile" | "both" | "none"
  role:            "founder_dev" | "marketer" | "growth_product"
  can_deploy:      "easily" | "takes_time" | "no"
  data_sources:    ["customer_io","segment","postgres","supabase",
                    "bigquery","snowflake","mixpanel","csv","none"]
  channels:        ["email","sms","push","none"]
}
```

### Tree Diagram

```
                        ┌─────────────────────┐
                        │   SETUP PROFILER    │
                        │                     │
                        │  product_type       │
                        │  role               │
                        │  can_deploy         │
                        │  data_sources       │
                        │  channels           │
                        └─────────┬───────────┘
                                  │
                    ┌─────────────┼─────────────────┐
                    │             │                   │
                    ▼             ▼                   ▼
            can_deploy?    has_data_source?     has_nothing?
            == "easily"    && !can_deploy        == true
                    │             │                   │
                    ▼             ▼                   ▼
            ┌───────────┐ ┌─────────────┐   ┌──────────────┐
            │ DEVELOPER │ │  EXPRESS    │   │  QUICKSTART  │
            │   PATH    │ │   PATH     │   │    PATH      │
            └───────────┘ └─────────────┘   └──────────────┘
                                  │
                          ┌───────┴────────┐
                    has_cdp?          has_db_only?
                          │                │
                          ▼                ▼
                   ┌───────────┐   ┌───────────┐
                   │  EXPRESS  │   │  EXPRESS   │
                   │  CDP      │   │  DATABASE  │
                   └───────────┘   └───────────┘
```

### Full Decision Logic

```
START
  │
  ├─ can_deploy == "easily"
  │   │
  │   └─► PATH = "developer"
  │       Steps: [SDK Install] → [Sources] → [Channels] → [MCPs] → [Skills] → [Launch]
  │       Note: Full setup, SDK first. Sources shown but optional.
  │
  ├─ can_deploy == "no"
  │   │
  │   ├─ data_sources includes CDP (customer_io | segment)
  │   │   │
  │   │   └─► PATH = "express_cdp"
  │   │       Steps: [Sources★] → [Channels] → [Skills] → [Launch]
  │   │       Note: Jump straight to connecting their CDP.
  │   │             SDK Install available as optional side-quest.
  │   │             Sources page pre-filtered to show their CDP first.
  │   │
  │   ├─ data_sources includes DB (postgres | supabase | bigquery | snowflake)
  │   │   │
  │   │   └─► PATH = "express_db"
  │   │       Steps: [Sources★] → [Channels] → [Skills] → [Launch]
  │   │       Note: Sources page pre-filtered to their database.
  │   │             SDK Install available as optional side-quest.
  │   │
  │   ├─ data_sources includes analytics (mixpanel)
  │   │   │
  │   │   └─► PATH = "express_analytics"
  │   │       Steps: [Sources★] → [Channels] → [Skills] → [Launch]
  │   │       Note: Connect analytics tool as primary data source.
  │   │
  │   ├─ data_sources == ["csv"]
  │   │   │
  │   │   └─► PATH = "quickstart_csv"
  │   │       Steps: [CSV Upload★] → [Channels] → [Skills] → [Launch]
  │   │       Note: Simplified upload flow. Get them to value fast.
  │   │
  │   └─ data_sources == ["none"]
  │       │
  │       └─► PATH = "quickstart_empty"
  │           Steps: [Demo Data★] → [Channels] → [Skills] → [Launch]
  │           Note: Offer pre-loaded demo workspace to explore.
  │                 Then prompt to connect real data later.
  │
  └─ can_deploy == "takes_time"
      │
      ├─ data_sources includes ANY source (not "none")
      │   │
      │   └─► PATH = "hybrid"
      │       Steps: [Sources★] → [Channels] → [SDK Install☆] → [Skills] → [Launch]
      │       Note: Start with their existing data (instant value).
      │             SDK Install shown later as "enhance your data"
      │             step (optional, can schedule for later).
      │
      └─ data_sources == ["none"]
          │
          └─► PATH = "developer" (default)
              Steps: [SDK Install] → [Sources] → [Channels] → [Skills] → [Launch]
              Note: No existing data, can eventually deploy.
                    Standard path but with gentler timeline messaging.

LEGEND:
  ★ = Primary/highlighted step (where we direct attention)
  ☆ = Optional/deferred step
  [Step] = Required step in path
```

---

## Phase 3: Resolved Setup Wizard Per Path

### PATH: "express_cdp"

For users who have a CDP (Customer.io, Segment) and cannot deploy code (e.g. lifecycle marketers).

```
┌─────────────────────────────────────────────────────────────────┐
│  PilotX Setup                                            [X]   │
│                                                                 │
│  Based on your profile, here's your fastest path to value:      │
│                                                                 │
│   ● Sources        ○ Channels       ○ Skills       ○ Launch    │
│   Connect your     Set up           Teach your     Ready!      │
│   Customer.io      delivery         pilots                     │
│                                                                 │
│  ┌───────────────────────────────────────────────────────────┐  │
│  │  ★ RECOMMENDED FIRST STEP                                 │  │
│  │                                                           │  │
│  │  Connect Customer.io                                      │  │
│  │  We'll import your users, segments, and event history     │  │
│  │  so you can start running pilots immediately.             │  │
│  │                                                           │  │
│  │  ┌─────────────────────────────────────────────────────┐  │  │
│  │  │  Customer.io API Key                                │  │  │
│  │  │  ┌───────────────────────────────────────────────┐  │  │  │
│  │  │  │                                               │  │  │  │
│  │  │  └───────────────────────────────────────────────┘  │  │  │
│  │  │                                                     │  │  │
│  │  │  Site ID                                            │  │  │
│  │  │  ┌───────────────────────────────────────────────┐  │  │  │
│  │  │  │                                               │  │  │  │
│  │  │  └───────────────────────────────────────────────┘  │  │  │
│  │  │                                                     │  │  │
│  │  │  [Test Connection]              [Connect →]         │  │  │
│  │  └─────────────────────────────────────────────────────┘  │  │
│  │                                                           │  │
│  │  ┌─ Other sources ──────────────────────────────────────┐ │  │
│  │  │  PostgreSQL  │  Segment  │  Mixpanel  │  CSV Upload  │ │  │
│  │  └──────────────────────────────────────────────────────┘ │  │
│  └───────────────────────────────────────────────────────────┘  │
│                                                                 │
│  ┌───────────────────────────────────────────────────────────┐  │
│  │  Optional: Install SDK for real-time event tracking       │  │
│  │  You can add this later when you're ready.         [→]    │  │
│  └───────────────────────────────────────────────────────────┘  │
│                                                                 │
│                              [I'll do this later] [Continue →]  │
└─────────────────────────────────────────────────────────────────┘
```

### PATH: "developer"

For technical founders and developers/CTOs who can deploy code easily.

```
┌─────────────────────────────────────────────────────────────────┐
│  PilotX Setup                                            [X]   │
│                                                                 │
│   ● Install SDK    ○ Sources       ○ Channels    ○ MCPs        │
│   Connect your     Bring in        Set up        Add           │
│   app              your data       delivery      tools         │
│                                                                 │
│              ○ Skills       ○ Launch                            │
│              Teach your     Ready!                              │
│              pilots                                             │
│                                                                 │
│  (Full 6-step setup wizard — same as current flow)              │
│  SDK install with platform tabs, code snippets, verify step.    │
│  Known data sources pre-highlighted in Sources step.            │
│                                                                 │
└─────────────────────────────────────────────────────────────────┘
```

### PATH: "hybrid"

For users who can eventually deploy code but have existing data to connect now (e.g. product managers).

```
┌──────────────────────────────────────────────────────────────┐
│  PilotX Setup                                          [X]   │
│                                                               │
│   ● Sources★    ○ Channels    ○ SDK Install☆   ○ Skills     │
│   Connect       Set up        Install when     Teach your   │
│   your data     delivery      ready            pilots       │
│                                                               │
│                       ○ Launch                                │
│                       Ready!                                  │
│                                                               │
│  ┌─────────────────────────────────────────────────────────┐  │
│  │  ★ CONNECT YOUR DATABASE                                │  │
│  │                                                         │  │
│  │  Connect PostgreSQL                                     │  │
│  │  We'll sync your customer data so you can start         │  │
│  │  running pilots while you plan your SDK integration.    │  │
│  │                                                         │  │
│  │  ┌───────────────────────────────────────────────────┐  │  │
│  │  │  Host  ┌───────────────────────────────────────┐  │  │  │
│  │  │        │ db.example.com                        │  │  │  │
│  │  │        └───────────────────────────────────────┘  │  │  │
│  │  │  Port  ┌────────┐  Database ┌──────────────────┐  │  │  │
│  │  │        │ 5432   │           │ myapp_production │  │  │  │
│  │  │        └────────┘           └──────────────────┘  │  │  │
│  │  │  User  ┌───────────────────────────────────────┐  │  │  │
│  │  │        │ readonly_user                         │  │  │  │
│  │  │        └───────────────────────────────────────┘  │  │  │
│  │  │  Pass  ┌───────────────────────────────────────┐  │  │  │
│  │  │        │ ************                          │  │  │  │
│  │  │        └───────────────────────────────────────┘  │  │  │
│  │  │                                                   │  │  │
│  │  │  [Test Connection]            [Connect →]         │  │  │
│  │  └───────────────────────────────────────────────────┘  │  │
│  └─────────────────────────────────────────────────────────┘  │
│                                                               │
│                            [I'll do this later] [Continue →]  │
└──────────────────────────────────────────────────────────────┘
```

SDK Install step (when they reach it) is framed differently:

```
┌─────────────────────────────────────────────────────────────┐
│  ENHANCE: Real-time event tracking                          │
│                                                             │
│  You're already getting data from Mixpanel and Postgres.    │
│  Adding the SDK gives you real-time events and richer       │
│  user identification.                                       │
│                                                             │
│  [Send setup guide to engineering →]                        │
│  [I'll do this myself]                                      │
│  [Skip for now]                                             │
└─────────────────────────────────────────────────────────────┘
```

### PATH: "quickstart_empty"

For users with no existing data sources and no ability to deploy code.

```
┌─────────────────────────────────────────────────────────────────┐
│  PilotX Setup                                            [X]   │
│                                                                 │
│   ● Explore         ○ Channels       ○ Skills       ○ Launch   │
│   Try with          Set up           Teach your     Ready!     │
│   demo data         delivery         pilots                    │
│                                                                 │
│  ┌───────────────────────────────────────────────────────────┐  │
│  │                                                           │  │
│  │  Start with a demo workspace                              │  │
│  │                                                           │  │
│  │  We've loaded a sample e-commerce dataset so you can      │  │
│  │  explore PilotX right away. You'll see real segments,     │  │
│  │  audiences, and campaign flows in action.                 │  │
│  │                                                           │  │
│  │  ┌─────────────────────────────────────────────────────┐  │  │
│  │  │  Demo workspace includes:                           │  │  │
│  │  │                                                     │  │  │
│  │  │  2,500 sample users with traits & behaviors         │  │  │
│  │  │  12 event types (purchases, signups, pageviews)     │  │  │
│  │  │  3 pre-built segments                               │  │  │
│  │  │  1 example pilot ready to simulate                  │  │  │
│  │  └─────────────────────────────────────────────────────┘  │  │
│  │                                                           │  │
│  │  [Load Demo Data →]                                       │  │
│  │                                                           │  │
│  │  ── Or connect your own data ──────────────────────────── │  │
│  │                                                           │  │
│  │  ┌────────┐ ┌────────┐ ┌────────┐ ┌────────┐            │  │
│  │  │  CSV   │ │Postgres│ │Customer│ │ Segment│            │  │
│  │  │ Upload │ │        │ │  .io   │ │        │            │  │
│  │  └────────┘ └────────┘ └────────┘ └────────┘            │  │
│  └───────────────────────────────────────────────────────────┘  │
│                                                                 │
│                                                    [Continue →] │
└─────────────────────────────────────────────────────────────────┘
```

---

## Persona Walkthroughs

### 1. Solo Founder (Non-tech)

**Context:** Built their product on no-code/low-code (Bubble, Webflow + Memberstack, or hired a freelancer). They run everything — marketing, support, product. They can't touch code and don't want to.

**Profile:**

| Field | Value |
|-------|-------|
| product_type | `web` |
| role | `founder_dev` |
| can_deploy | `no` |
| data_sources | `["supabase"]` |
| channels | `["email"]` |

**Decision path:**

```
START → can_deploy == "no"
      → data_sources includes DB (supabase)
      → PATH = "express_db"
```

**Resolved setup:**

| Step | What They See |
|------|---------------|
| 1. Sources | Supabase connector shown first and prominent. Paste URL + anon key. Done. |
| 2. Channels | Connect their email provider. |
| 3. Skills | Write plain-language instructions for pilots. |
| 4. Launch | Create first pilot. |

SDK Install is collapsed at the bottom as: "Optional: Add real-time tracking later (requires a developer)."

**Friction eliminated:**
- No SDK install
- No code changes
- No deploy cycle
- Paste 2 credentials and data flows in

**Edge case:** They selected "founder" as role, which might seem like a developer. But `can_deploy: "no"` overrides — the tree correctly routes them away from SDK.

---

### 2. Solo Founder (Techy)

**Context:** Built the product themselves. Full-stack dev, comfortable with code. Running a Next.js app on Vercel with Postgres. Wants the full integration for maximum data fidelity.

**Profile:**

| Field | Value |
|-------|-------|
| product_type | `web` |
| role | `founder_dev` |
| can_deploy | `easily` |
| data_sources | `["postgres"]` |
| channels | `["email"]` |

**Decision path:**

```
START → can_deploy == "easily"
      → PATH = "developer"
```

**Resolved setup:**

| Step | What They See |
|------|---------------|
| 1. Install SDK | Full developer flow. Platform tabs (Web/iOS/Android/Backend). npm install, init, identify, track, verify. |
| 2. Sources | Postgres pre-highlighted. "Sync your database for historical data alongside real-time SDK events." |
| 3. Channels | Connect email provider. |
| 4. MCPs | Register external tool servers. |
| 5. Skills | Create pilot instructions. |
| 6. Launch | Go. |

**Friction:** None — this person wants to install the SDK. The current flow was built for them.

**Key insight:** The current setup flow isn't broken — it's just only right for this persona. The decision tree keeps it intact for them while routing everyone else around it.

---

### 3. Lifecycle Marketer

**Context:** Works at a B2C company (Series A-C, 20-200 people). Uses Customer.io or Braze daily. Has email + SMS campaigns running. Cannot touch code — has to file a Jira ticket for engineering to add a script tag.

**Profile:**

| Field | Value |
|-------|-------|
| product_type | `web` (or `both` — company has a mobile app) |
| role | `marketer` |
| can_deploy | `no` |
| data_sources | `["customer_io", "segment"]` |
| channels | `["email", "sms"]` |

**Decision path:**

```
START → can_deploy == "no"
      → data_sources includes CDP (customer_io)
      → PATH = "express_cdp"
```

**Resolved setup:**

| Step | What They See |
|------|---------------|
| 1. Sources | Customer.io shown front and center. Paste API Key + Site ID. Segment also highlighted. |
| 2. Channels | Email and SMS pre-expanded. "You said you send email and SMS — let's connect your providers." |
| 3. Skills | This is where they shine. "Write instructions like you'd brief a new hire: tone, audience rules, do's and don'ts." |
| 4. Launch | Create first pilot. |

**What's hidden:**
- SDK Install: NOT in the stepper. Tiny text link at bottom: "Want real-time event tracking? Share this setup guide with your engineering team."
- MCPs: Hidden entirely. A lifecycle marketer doesn't know what MCP servers are and showing that step would create confusion and doubt ("am I in the right product?").

**Friction eliminated:**
- No SDK install
- No code, no deploy, no terminal
- No MCPs (advanced/dev concept hidden entirely)
- Connect tools they already use daily
- They can do this in their lunch break

---

### 4. Developer / CTO

**Context:** Senior technical leader at a startup or mid-size company. Evaluating PilotX for the team. Wants to understand the full architecture — SDK, data pipeline, extensibility. Cares about MCPs and custom skills. Has Postgres, maybe BigQuery.

**Profile:**

| Field | Value |
|-------|-------|
| product_type | `both` (web + mobile) |
| role | `founder_dev` |
| can_deploy | `easily` |
| data_sources | `["postgres", "bigquery"]` |
| channels | `["email", "push"]` |

**Decision path:**

```
START → can_deploy == "easily"
      → PATH = "developer"
```

**Resolved setup:**

| Step | What They See |
|------|---------------|
| 1. Install SDK | Since product_type == "both", Web AND Mobile platform tabs are pre-expanded. "Your product runs on web and mobile. Start with one platform, add the others anytime." |
| 2. Sources | Postgres and BigQuery pre-highlighted. "Sync your production database for user profiles and BigQuery for historical analytics." |
| 3. Channels | Email + Push pre-expanded. |
| 4. MCPs | FULLY shown. "Connect your internal tools, APIs, and services so pilots can take actions beyond messaging." |
| 5. Skills | Full skill builder with advanced options. |
| 6. Launch | Go. |

**Friction:** None. They want depth. Give them everything.

**Difference from Solo Founder (Techy):** Same path, but the pre-filled data is richer (both platforms, multiple data sources, multiple channels). The experience adapts even within the same path.

---

### 5. Product Manager

**Context:** Works at a growth-stage company. Technically literate but doesn't write code. Understands APIs conceptually. Has access to tools like Mixpanel. Can ask engineering to install an SDK but it'll take a sprint or two. Wants to evaluate PilotX and show results to leadership ASAP.

**Profile:**

| Field | Value |
|-------|-------|
| product_type | `web` |
| role | `growth_product` |
| can_deploy | `takes_time` |
| data_sources | `["mixpanel", "postgres"]` |
| channels | `["email"]` |

**Decision path:**

```
START → can_deploy == "takes_time"
      → data_sources includes sources (not "none")
      → PATH = "hybrid"
```

**Resolved setup:**

| Step | What They See |
|------|---------------|
| 1. Sources | Mixpanel + Postgres pre-highlighted. "Connect your tools now, add real-time SDK tracking when your team is ready." |
| 2. Channels | Connect email. |
| 3. SDK Install (deferred) | Framed as "Enhance: Real-time event tracking." Options: "Send setup guide to engineering" / "I'll do this myself" / "Skip for now." |
| 4. Skills | Write pilot instructions. |
| 5. Launch | Go. |

**What's hidden:** MCPs — PM doesn't need to configure these during onboarding. Can discover later.

**The "Send to engineering" button is critical.** This persona will eventually want the SDK but can't do it themselves. Giving them a shareable setup guide that their dev can follow independently means the PM unblocks themselves without waiting for a sprint.

**Friction eliminated:**
- SDK is not blocking — they start with existing data
- No need to wait for an engineering sprint
- Can show results to leadership this week
- SDK becomes a follow-up task, not a blocker

---

## Decision Matrix Summary

| Persona | can_deploy | data_sources | resolved_path | steps shown |
|---------|-----------|-------------|---------------|-------------|
| Solo Founder (Non-tech) | no | supabase | express_db | 4 (no SDK, no MCPs) |
| Solo Founder (Techy) | easily | postgres | developer | 6 (full) |
| Lifecycle Marketer | no | customer_io, segment | express_cdp | 4 (no SDK, no MCPs) |
| Developer / CTO | easily | postgres, bigquery | developer | 6 (full) |
| Product Manager | takes_time | mixpanel, postgres | hybrid | 5 (SDK deferred) |

### Time to First Value

| Persona | Time | Why |
|---------|------|-----|
| Lifecycle Marketer | ~2 min | Paste CIO API key |
| Solo Founder (Non-tech) | ~3 min | Paste Supabase creds |
| Product Manager | ~5 min | Connect Mixpanel + DB |
| Solo Founder (Techy) | ~15 min | SDK install + deploy |
| Developer / CTO | ~20 min | SDK + multiple sources |

The three non-developer personas go from "blocked at step 1" to "connected in minutes."

---

## AI Pre-fill Flow

How the JSON profile gets populated before the user even sees the profiler:

```
User signs up → enters product URL "acme.io"
                        │
                        ▼
              ┌─────────────────────┐
              │   AI ANALYSIS       │
              │                     │
              │  Crawl acme.io      │
              │  • Check meta tags  │
              │  • Find app store   │
              │    links → mobile?  │
              │  • Detect scripts   │
              │    (Segment, CIO?)  │
              │  • Check DNS for    │
              │    known services   │
              │  • Job title from   │
              │    signup form      │
              └─────────┬───────────┘
                        │
                        ▼
              ┌─────────────────────┐
              │  PRE-FILLED JSON    │
              │                     │
              │  product_type: web  │
              │  role: marketer     │
              │  can_deploy: no     │
              │  data_sources:      │
              │    [customer_io]    │
              │  channels: [email]  │
              │  resolved_path:     │
              │    express_cdp      │
              └─────────────────────┘
                        │
                        ▼
         User lands on setup profiler
         with fields already filled in
         just reviews and clicks Continue
```

---

## JSON Schema

The schema backing the setup profile. AI generates values conforming to this schema from the product URL analysis at signup.

```json
{
  "$schema": "http://json-schema.org/draft-07/schema#",
  "title": "SetupProfile",
  "type": "object",
  "properties": {
    "product_url": {
      "type": "string",
      "description": "Product URL collected at signup"
    },
    "product_type": {
      "type": "string",
      "enum": ["web", "mobile", "both", "none"],
      "description": "AI-inferred from product URL (app store links = mobile, etc.)"
    },
    "role": {
      "type": "string",
      "enum": ["founder_dev", "marketer", "growth_product"],
      "description": "Collected at signup or inferred from job title"
    },
    "can_deploy": {
      "type": "string",
      "enum": ["easily", "takes_time", "no"],
      "description": "Inferred: founder_dev → easily, marketer → no"
    },
    "detected_stack": {
      "type": "object",
      "description": "AI-detected from product URL / public info",
      "properties": {
        "has_sdk_potential": { "type": "boolean" },
        "likely_database": {
          "type": "string",
          "enum": ["postgres", "mysql", "supabase", "firebase", "unknown"]
        },
        "detected_tools": {
          "type": "array",
          "items": { "type": "string" },
          "description": "Tools detected from DNS, scripts, public integrations"
        }
      }
    },
    "data_sources": {
      "type": "array",
      "items": {
        "type": "string",
        "enum": [
          "customer_io", "segment", "postgres", "supabase",
          "bigquery", "snowflake", "mixpanel", "csv", "none"
        ]
      },
      "description": "Where customer data lives. AI pre-fills, user confirms."
    },
    "channels": {
      "type": "array",
      "items": {
        "type": "string",
        "enum": ["email", "sms", "push", "none"]
      },
      "description": "Active messaging channels. AI pre-fills from detected providers."
    },
    "resolved_path": {
      "type": "string",
      "enum": [
        "developer", "express_cdp", "express_db", "express_analytics",
        "quickstart_csv", "quickstart_empty", "hybrid"
      ],
      "description": "Computed by the decision engine from above fields"
    },
    "setup_steps": {
      "type": "array",
      "items": { "type": "string" },
      "description": "Ordered list of steps for the resolved path"
    }
  },
  "required": ["product_type", "role", "can_deploy", "data_sources", "channels"]
}
```

---

## What Changes (Before vs After)

| Aspect | Before | After |
|--------|--------|-------|
| First screen | SDK install (developer-only) | Profiler with pre-filled options |
| Steps shown | Same 5 for everyone | 3-6 steps based on profile |
| Non-dev users | Stuck at step 1 | Start at Sources or Demo |
| Time to value | Minutes to hours (needs deploy) | Minutes (connect existing tool) |
| Data backing | None | JSON schema, AI pre-fillable |
| SDK install | Mandatory first step | Optional side-quest for non-devs |

## All 7 Paths (Ranked by Friction, Lowest First)

| # | Path | Entry Condition | Time to Value |
|---|------|----------------|---------------|
| 1 | `quickstart_empty` | No data, can't code | Instant (demo data) |
| 2 | `quickstart_csv` | Has CSVs only | ~1 min |
| 3 | `express_cdp` | Has CDP, can't code | ~2 min |
| 4 | `express_analytics` | Has analytics tool, can't code | ~2 min |
| 5 | `express_db` | Has database, can't code | ~3 min |
| 6 | `hybrid` | Has data, deploy takes time | ~5 min |
| 7 | `developer` | Can deploy easily | ~15-20 min |
