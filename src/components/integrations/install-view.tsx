import { useState } from "react";
import { cn } from "../../lib/utils";

type Platform = "web" | "ios" | "android" | "backend";

const PLATFORMS: { key: Platform; label: string; sublabel: string }[] = [
  { key: "web", label: "Web", sublabel: "JavaScript" },
  { key: "ios", label: "iOS", sublabel: "Swift" },
  { key: "android", label: "Android", sublabel: "Kotlin" },
  { key: "backend", label: "Backend", sublabel: "Node / Python" },
];

const CODE_SNIPPETS: Record<Platform, { install: string; init: string; identify: string; track: string }> = {
  web: {
    install: `npm install @pilotx/browser-sdk`,
    init: `import PilotX from '@pilotx/browser-sdk';

PilotX.init({
  writeKey: 'pk_live_xxxxxxxxxxxxxxxx',
  // Get your key from Organization Settings
});`,
    identify: `PilotX.identify('user-123', {
  email: 'user@example.com',
  name: 'Jane Doe',
  plan: 'pro',
});`,
    track: `PilotX.track('purchase_made', {
  product: 'Premium Plan',
  amount: 99.00,
  currency: 'USD',
});`,
  },
  ios: {
    install: `// Add to your Podfile
pod 'PilotXSDK', '~> 2.0'

# or with Swift Package Manager
# https://github.com/pilotx/ios-sdk`,
    init: `import PilotXSDK

PilotX.configure(
  writeKey: "pk_live_xxxxxxxxxxxxxxxx"
  // Get your key from Organization Settings
)`,
    identify: `PilotX.shared.identify(
  userId: "user-123",
  traits: [
    "email": "user@example.com",
    "name": "Jane Doe",
    "plan": "pro"
  ]
)`,
    track: `PilotX.shared.track(
  event: "purchase_made",
  properties: [
    "product": "Premium Plan",
    "amount": 99.00,
    "currency": "USD"
  ]
)`,
  },
  android: {
    install: `// Add to your build.gradle
implementation 'io.pilotx:android-sdk:2.0.0'`,
    init: `import io.pilotx.sdk.PilotX

PilotX.init(
  context = applicationContext,
  writeKey = "pk_live_xxxxxxxxxxxxxxxx"
  // Get your key from Organization Settings
)`,
    identify: `PilotX.identify(
  userId = "user-123",
  traits = mapOf(
    "email" to "user@example.com",
    "name" to "Jane Doe",
    "plan" to "pro"
  )
)`,
    track: `PilotX.track(
  event = "purchase_made",
  properties = mapOf(
    "product" to "Premium Plan",
    "amount" to 99.00,
    "currency" to "USD"
  )
)`,
  },
  backend: {
    install: `# Node.js
npm install @pilotx/node-sdk

# Python
pip install pilotx-sdk`,
    init: `// Node.js
import PilotX from '@pilotx/node-sdk';

const pilotx = new PilotX({
  writeKey: 'pk_live_xxxxxxxxxxxxxxxx',
  // Get your key from Organization Settings
});

# Python
from pilotx import PilotX

pilotx = PilotX(write_key='pk_live_xxxxxxxxxxxxxxxx')`,
    identify: `// Node.js
pilotx.identify({
  userId: 'user-123',
  traits: {
    email: 'user@example.com',
    name: 'Jane Doe',
    plan: 'pro',
  },
});`,
    track: `// Node.js
pilotx.track({
  userId: 'user-123',
  event: 'purchase_made',
  properties: {
    product: 'Premium Plan',
    amount: 99.00,
    currency: 'USD',
  },
});`,
  },
};

export function InstallView() {
  const [platform, setPlatform] = useState<Platform>("web");
  const snippets = CODE_SNIPPETS[platform];

  return (
    <div className="mx-auto max-w-3xl px-8 py-8">
      {/* Header */}
      <h1 className="mb-1 text-[20px] font-semibold text-text-primary">Connect Your Systems</h1>
      <p className="mb-6 text-[13px] text-text-tertiary">
        Send events from your app to PilotX
      </p>

      {/* Platform tabs */}
      <div className="mb-6 flex gap-2">
        {PLATFORMS.map((p) => (
          <button
            key={p.key}
            type="button"
            onClick={() => setPlatform(p.key)}
            className={cn(
              "flex flex-col items-center rounded-lg border px-5 py-3 transition-colors",
              platform === p.key
                ? "border-brand-300 bg-brand-50 text-brand"
                : "border-border bg-white text-text-secondary hover:border-brand-200",
            )}
          >
            <span className="text-[14px] font-semibold">{p.label}</span>
            <span className="text-[11px]">{p.sublabel}</span>
          </button>
        ))}
      </div>

      {/* Steps */}
      <div className="space-y-6">
        <Step number={1} title="Install the SDK">
          <CodeBlock code={snippets.install} />
        </Step>

        <Step number={2} title="Initialize">
          <CodeBlock code={snippets.init} />
        </Step>

        <Step number={3} title="Identify Users">
          <CodeBlock code={snippets.identify} />
        </Step>

        <Step number={4} title="Track Events">
          <CodeBlock code={snippets.track} />
        </Step>

        <Step number={5} title="Verify">
          <div className="rounded-lg border border-border bg-white p-4">
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-1.5">
                <span className="h-2 w-2 animate-pulse rounded-full bg-amber-400" />
                <span className="h-2 w-2 animate-pulse rounded-full bg-amber-400" style={{ animationDelay: "0.2s" }} />
                <span className="h-2 w-2 animate-pulse rounded-full bg-amber-400" style={{ animationDelay: "0.4s" }} />
              </div>
              <span className="text-[13px] text-text-secondary">Waiting for first event...</span>
            </div>
            <button
              type="button"
              className="mt-3 rounded-lg border border-border bg-surface-secondary px-3 py-1.5 text-[13px] font-medium text-text-secondary transition-colors hover:bg-surface-hover hover:text-text-primary"
            >
              Send Test Event
            </button>
          </div>
        </Step>
      </div>

      {/* Note about API keys */}
      <div className="mt-6 flex items-start gap-2 rounded-lg border border-border bg-surface-secondary/50 px-4 py-3">
        <svg className="mt-0.5 h-4 w-4 shrink-0 text-text-tertiary" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" d="m11.25 11.25.041-.02a.75.75 0 0 1 1.063.852l-.708 2.836a.75.75 0 0 0 1.063.853l.041-.021M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Zm-9-3.75h.008v.008H12V8.25Z" />
        </svg>
        <p className="text-[12px] text-text-secondary">
          API keys are managed in <span className="font-medium text-text-primary">Organization Settings</span>. You can create separate keys for each environment (development, staging, production).
        </p>
      </div>
    </div>
  );
}

/* ─── Helpers ──────────────────────────────────── */

function Step({ number, title, children }: { number: number; title: string; children: React.ReactNode }) {
  return (
    <div>
      <div className="mb-2 flex items-center gap-2">
        <span className="flex h-5 w-5 items-center justify-center rounded-full bg-brand text-[11px] font-bold text-white">
          {number}
        </span>
        <span className="text-[14px] font-semibold text-text-primary">{title}</span>
      </div>
      {children}
    </div>
  );
}

function CodeBlock({ code }: { code: string }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="relative overflow-hidden rounded-lg border border-border bg-[#1e1e2e]">
      <button
        type="button"
        onClick={handleCopy}
        className="absolute right-2 top-2 rounded-md bg-white/10 px-2 py-1 text-[11px] font-medium text-white/60 transition-colors hover:bg-white/20 hover:text-white/80"
      >
        {copied ? "Copied" : "Copy"}
      </button>
      <pre className="overflow-x-auto p-4 text-[12px] leading-relaxed text-[#cdd6f4]">
        <code>{code}</code>
      </pre>
    </div>
  );
}
