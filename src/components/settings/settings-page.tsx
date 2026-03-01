import { useState } from "react";
import { cn } from "../../lib/utils";

/* ─── Types ───────────────────────────────────── */

type SettingsPanel = "account" | "security" | "team" | "api-keys";

interface PanelDef {
  key: SettingsPanel;
  label: string;
  description: string;
  icon: React.ReactNode;
}

/* ─── Panel definitions ───────────────────────── */

const PANELS: PanelDef[] = [
  {
    key: "account",
    label: "Account",
    description: "Profile and personal info",
    icon: <UserCircleIcon />,
  },
  {
    key: "security",
    label: "Security",
    description: "Password and 2FA settings",
    icon: <LockClosedIcon />,
  },
  {
    key: "team",
    label: "Team",
    description: "Members and invitations",
    icon: <UsersIcon />,
  },
  {
    key: "api-keys",
    label: "API Keys",
    description: "Manage access tokens",
    icon: <KeyIcon />,
  },
];

/* ─── Main Settings Page ──────────────────────── */

export function SettingsPage() {
  const [activePanel, setActivePanel] = useState<SettingsPanel>("account");

  return (
    <div className="flex h-full">
      {/* Left sidebar */}
      <div className="flex h-full w-[280px] shrink-0 flex-col border-r border-border bg-surface py-6">
        <div className="px-5 pb-5">
          <h1 className="text-[20px] font-semibold text-text-primary">Settings</h1>
          <p className="mt-0.5 text-[13px] text-text-secondary">
            Manage your account and workspace
          </p>
        </div>

        <nav className="flex flex-col gap-1 px-3">
          {PANELS.map((panel) => (
            <button
              key={panel.key}
              type="button"
              onClick={() => setActivePanel(panel.key)}
              className={cn(
                "flex w-full items-start gap-3 rounded-[10px] px-3 py-2.5 text-left transition-colors",
                activePanel === panel.key
                  ? "bg-brand-50 text-brand"
                  : "text-text-secondary hover:bg-surface-hover hover:text-text-primary",
              )}
            >
              <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center">
                {panel.icon}
              </span>
              <div className="min-w-0 flex-1">
                <div className="text-[14px] font-medium">{panel.label}</div>
                <div
                  className={cn(
                    "mt-0.5 text-[12px]",
                    activePanel === panel.key ? "text-brand/70" : "text-text-tertiary",
                  )}
                >
                  {panel.description}
                </div>
              </div>
            </button>
          ))}
        </nav>
      </div>

      {/* Content area */}
      <div className="min-w-0 flex-1 overflow-y-auto">
        <div className="mx-auto max-w-[720px] px-8 py-8">
          {activePanel === "account" && <AccountPanel />}
          {activePanel === "security" && <SecurityPanel />}
          {activePanel === "team" && <TeamPanel />}
          {activePanel === "api-keys" && <ApiKeysPanel />}
        </div>
      </div>
    </div>
  );
}

/* ─── Shared components ───────────────────────── */

function SectionHeader({ title, description }: { title: string; description?: string }) {
  return (
    <div>
      <h2 className="text-[18px] font-semibold text-text-primary">{title}</h2>
      {description && (
        <p className="mt-1 text-[14px] text-text-secondary">{description}</p>
      )}
    </div>
  );
}

function Divider() {
  return <div className="border-t border-border" />;
}

function FormField({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex flex-col gap-1.5">
      <label className="text-[13px] font-medium text-text-primary">{label}</label>
      {children}
    </div>
  );
}

function TextInput({
  value,
  onChange,
  placeholder,
  type = "text",
}: {
  value: string;
  onChange: (val: string) => void;
  placeholder?: string;
  type?: string;
}) {
  return (
    <input
      type={type}
      value={value}
      onChange={(e) => onChange(e.target.value)}
      placeholder={placeholder}
      className="rounded-[10px] border border-border bg-white px-3 py-2.5 text-[14px] text-text-primary outline-none transition-colors placeholder:text-text-tertiary focus:border-brand-200 focus:ring-1 focus:ring-brand-100"
    />
  );
}

function SelectInput({
  value,
  onChange,
  options,
}: {
  value: string;
  onChange: (val: string) => void;
  options: { value: string; label: string }[];
}) {
  return (
    <select
      value={value}
      onChange={(e) => onChange(e.target.value)}
      className="rounded-[10px] border border-border bg-white px-3 py-2.5 text-[14px] text-text-primary outline-none transition-colors focus:border-brand-200 focus:ring-1 focus:ring-brand-100"
    >
      {options.map((opt) => (
        <option key={opt.value} value={opt.value}>
          {opt.label}
        </option>
      ))}
    </select>
  );
}

function TextareaInput({
  value,
  onChange,
  placeholder,
  rows = 4,
}: {
  value: string;
  onChange: (val: string) => void;
  placeholder?: string;
  rows?: number;
}) {
  return (
    <textarea
      value={value}
      onChange={(e) => onChange(e.target.value)}
      placeholder={placeholder}
      rows={rows}
      className="resize-none rounded-[10px] border border-border bg-white px-3 py-2.5 text-[14px] text-text-primary outline-none transition-colors placeholder:text-text-tertiary focus:border-brand-200 focus:ring-1 focus:ring-brand-100"
    />
  );
}

function ActionButtons({ onSave, onCancel }: { onSave?: () => void; onCancel?: () => void }) {
  return (
    <div className="flex items-center justify-end gap-3">
      <button
        type="button"
        onClick={onCancel}
        className="rounded-[10px] border border-border bg-white px-4 py-2 text-[14px] font-medium text-text-secondary transition-colors hover:bg-surface-hover hover:text-text-primary"
      >
        Cancel
      </button>
      <button
        type="button"
        onClick={onSave}
        className="rounded-[10px] bg-brand px-4 py-2 text-[14px] font-medium text-white transition-colors hover:bg-brand-dark"
      >
        Save Changes
      </button>
    </div>
  );
}

/* ─── Account Panel ───────────────────────────── */

function AccountPanel() {
  const [firstName, setFirstName] = useState("Zelia");
  const [lastName, setLastName] = useState("Hummer");
  const [title, setTitle] = useState("Growth Lead");
  const [company, setCompany] = useState("Acme, Inc");
  const [about, setAbout] = useState(
    "Growth marketing lead focused on B2C user acquisition and retention strategies.",
  );
  const [email, setEmail] = useState("zelia.hummer@acme.com");
  const [phone, setPhone] = useState("+1 (555) 234-5678");
  const [country, setCountry] = useState("us");
  const [language, setLanguage] = useState("en");

  return (
    <div className="flex flex-col gap-8">
      {/* Profile section */}
      <SectionHeader
        title="Profile"
        description="Your public-facing identity within the workspace."
      />

      <div className="flex items-center gap-5">
        <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-brand to-teal-400 text-white">
          <span className="text-[18px] font-bold">ZH</span>
        </div>
        <div>
          <button
            type="button"
            className="rounded-[10px] border border-border bg-white px-3 py-1.5 text-[13px] font-medium text-text-secondary transition-colors hover:bg-surface-hover hover:text-text-primary"
          >
            Change avatar
          </button>
          <p className="mt-1.5 text-[12px] text-text-tertiary">
            JPG, PNG or GIF. Max 2MB.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <FormField label="First Name">
          <TextInput value={firstName} onChange={setFirstName} />
        </FormField>
        <FormField label="Last Name">
          <TextInput value={lastName} onChange={setLastName} />
        </FormField>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <FormField label="Title">
          <TextInput value={title} onChange={setTitle} />
        </FormField>
        <FormField label="Company">
          <TextInput value={company} onChange={setCompany} />
        </FormField>
      </div>

      <FormField label="About">
        <TextareaInput value={about} onChange={setAbout} placeholder="Tell us about yourself..." />
      </FormField>

      <Divider />

      {/* Personal information section */}
      <SectionHeader
        title="Personal Information"
        description="Contact details and regional preferences."
      />

      <div className="grid grid-cols-2 gap-4">
        <FormField label="Email">
          <TextInput value={email} onChange={setEmail} type="email" />
        </FormField>
        <FormField label="Phone">
          <TextInput value={phone} onChange={setPhone} type="tel" />
        </FormField>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <FormField label="Country">
          <SelectInput
            value={country}
            onChange={setCountry}
            options={[
              { value: "us", label: "United States" },
              { value: "gb", label: "United Kingdom" },
              { value: "de", label: "Germany" },
              { value: "fr", label: "France" },
              { value: "ca", label: "Canada" },
              { value: "au", label: "Australia" },
              { value: "jp", label: "Japan" },
              { value: "br", label: "Brazil" },
            ]}
          />
        </FormField>
        <FormField label="Language">
          <SelectInput
            value={language}
            onChange={setLanguage}
            options={[
              { value: "en", label: "English" },
              { value: "es", label: "Spanish" },
              { value: "fr", label: "French" },
              { value: "de", label: "German" },
              { value: "pt", label: "Portuguese" },
              { value: "ja", label: "Japanese" },
            ]}
          />
        </FormField>
      </div>

      <ActionButtons />
    </div>
  );
}

/* ─── Security Panel ──────────────────────────── */

function SecurityPanel() {
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [twoFactorEnabled, setTwoFactorEnabled] = useState(false);

  return (
    <div className="flex flex-col gap-8">
      <SectionHeader
        title="Change Password"
        description="Update your password to keep your account secure."
      />

      <div className="flex flex-col gap-4">
        <FormField label="Current Password">
          <TextInput
            value={currentPassword}
            onChange={setCurrentPassword}
            type="password"
            placeholder="Enter current password"
          />
        </FormField>
        <FormField label="New Password">
          <TextInput
            value={newPassword}
            onChange={setNewPassword}
            type="password"
            placeholder="Enter new password"
          />
        </FormField>
        <FormField label="Confirm New Password">
          <TextInput
            value={confirmPassword}
            onChange={setConfirmPassword}
            type="password"
            placeholder="Confirm new password"
          />
        </FormField>
      </div>

      <ActionButtons />

      <Divider />

      {/* 2FA section */}
      <SectionHeader
        title="Two-Factor Authentication"
        description="Add an extra layer of security to your account."
      />

      <div className="flex items-center justify-between rounded-[12px] border border-border bg-white p-5">
        <div className="flex items-start gap-4">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[10px] bg-brand-50 text-brand">
            <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75 11.25 15 15 9.75m-3-7.036A11.959 11.959 0 0 1 3.598 6 11.99 11.99 0 0 0 3 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285Z" />
            </svg>
          </div>
          <div>
            <div className="text-[14px] font-medium text-text-primary">
              Authenticator App
            </div>
            <div className="mt-0.5 text-[13px] text-text-secondary">
              Use an authenticator app to generate one-time codes for sign-in verification.
            </div>
          </div>
        </div>

        <button
          type="button"
          onClick={() => setTwoFactorEnabled(!twoFactorEnabled)}
          className={cn(
            "relative inline-flex h-6 w-11 shrink-0 cursor-pointer items-center rounded-full transition-colors",
            twoFactorEnabled ? "bg-brand" : "bg-border-strong",
          )}
        >
          <span
            className={cn(
              "inline-block h-4 w-4 rounded-full bg-white transition-transform",
              twoFactorEnabled ? "translate-x-6" : "translate-x-1",
            )}
          />
        </button>
      </div>

      {twoFactorEnabled && (
        <div className="rounded-[12px] border border-success/20 bg-emerald-50 px-4 py-3">
          <p className="text-[13px] font-medium text-success">
            Two-factor authentication is enabled.
          </p>
          <p className="mt-0.5 text-[12px] text-emerald-600/70">
            Your account is protected with an additional verification step.
          </p>
        </div>
      )}
    </div>
  );
}

/* ─── Team Panel ──────────────────────────────── */

const MOCK_TEAM = [
  { id: "1", name: "Zelia Hummer", email: "zelia.hummer@acme.com", role: "Owner", initials: "ZH" },
  { id: "2", name: "Marcus Chen", email: "marcus.chen@acme.com", role: "Admin", initials: "MC" },
  { id: "3", name: "Sarah Okafor", email: "sarah.okafor@acme.com", role: "Editor", initials: "SO" },
  { id: "4", name: "Liam Torres", email: "liam.torres@acme.com", role: "Viewer", initials: "LT" },
];

const ROLE_STYLES: Record<string, string> = {
  Owner: "bg-brand-50 text-brand",
  Admin: "bg-purple-50 text-purple-600",
  Editor: "bg-amber-50 text-amber-600",
  Viewer: "bg-gray-100 text-text-secondary",
};

function TeamPanel() {
  return (
    <div className="flex flex-col gap-8">
      <div className="flex items-start justify-between">
        <SectionHeader
          title="Team Members"
          description="Manage who has access to this workspace."
        />
        <button
          type="button"
          className="rounded-[10px] bg-brand px-4 py-2 text-[14px] font-medium text-white transition-colors hover:bg-brand-dark"
        >
          Invite Member
        </button>
      </div>

      <div className="overflow-hidden rounded-[12px] border border-border">
        {MOCK_TEAM.map((member, idx) => (
          <div
            key={member.id}
            className={cn(
              "flex items-center gap-4 bg-white px-5 py-4",
              idx > 0 && "border-t border-border",
            )}
          >
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-brand to-teal-400 text-white">
              <span className="text-[11px] font-bold">{member.initials}</span>
            </div>
            <div className="min-w-0 flex-1">
              <div className="text-[14px] font-medium text-text-primary">{member.name}</div>
              <div className="text-[12px] text-text-secondary">{member.email}</div>
            </div>
            <span
              className={cn(
                "shrink-0 rounded-full px-2.5 py-1 text-[11px] font-semibold",
                ROLE_STYLES[member.role] ?? ROLE_STYLES.Viewer,
              )}
            >
              {member.role}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ─── API Keys Panel ──────────────────────────── */

const MOCK_API_KEYS = [
  {
    id: "1",
    name: "Production Key",
    key: "px_live_••••••••••••k8f2",
    created: "Jan 12, 2026",
  },
  {
    id: "2",
    name: "Staging Key",
    key: "px_test_••••••••••••m3a9",
    created: "Feb 3, 2026",
  },
  {
    id: "3",
    name: "CI/CD Pipeline",
    key: "px_live_••••••••••••q7j1",
    created: "Feb 18, 2026",
  },
];

function ApiKeysPanel() {
  const [keys, setKeys] = useState(MOCK_API_KEYS);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  function handleCopy(id: string) {
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  }

  function handleDelete(id: string) {
    setKeys((prev) => prev.filter((k) => k.id !== id));
  }

  return (
    <div className="flex flex-col gap-8">
      <div className="flex items-start justify-between">
        <SectionHeader
          title="API Keys"
          description="Manage API keys for programmatic access to the platform."
        />
        <button
          type="button"
          className="rounded-[10px] bg-brand px-4 py-2 text-[14px] font-medium text-white transition-colors hover:bg-brand-dark"
        >
          Create Key
        </button>
      </div>

      <div className="overflow-hidden rounded-[12px] border border-border">
        {keys.length === 0 ? (
          <div className="flex flex-col items-center justify-center bg-white px-5 py-12">
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-brand-50 text-brand">
              <KeyIcon />
            </div>
            <p className="mt-3 text-[14px] font-medium text-text-primary">No API keys</p>
            <p className="mt-1 text-[13px] text-text-secondary">
              Create a key to start using the API.
            </p>
          </div>
        ) : (
          keys.map((apiKey, idx) => (
            <div
              key={apiKey.id}
              className={cn(
                "flex items-center gap-4 bg-white px-5 py-4",
                idx > 0 && "border-t border-border",
              )}
            >
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-[10px] bg-brand-50 text-brand">
                <KeyIcon />
              </div>
              <div className="min-w-0 flex-1">
                <div className="text-[14px] font-medium text-text-primary">{apiKey.name}</div>
                <div className="mt-0.5 flex items-center gap-2">
                  <code className="font-mono text-[12px] text-text-secondary">{apiKey.key}</code>
                  <span className="text-[11px] text-text-tertiary">Created {apiKey.created}</span>
                </div>
              </div>
              <div className="flex shrink-0 items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => handleCopy(apiKey.id)}
                  className={cn(
                    "flex h-8 w-8 items-center justify-center rounded-[8px] transition-colors",
                    copiedId === apiKey.id
                      ? "bg-emerald-50 text-success"
                      : "text-text-tertiary hover:bg-surface-hover hover:text-text-primary",
                  )}
                  title="Copy key"
                >
                  {copiedId === apiKey.id ? <CheckIcon /> : <CopyIcon />}
                </button>
                <button
                  type="button"
                  onClick={() => handleDelete(apiKey.id)}
                  className="flex h-8 w-8 items-center justify-center rounded-[8px] text-text-tertiary transition-colors hover:bg-red-50 hover:text-error"
                  title="Delete key"
                >
                  <TrashIcon />
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

/* ─── Icons ────────────────────────────────────── */

function UserCircleIcon() {
  return (
    <svg className="h-[18px] w-[18px]" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" d="M17.982 18.725A7.488 7.488 0 0 0 12 15.75a7.488 7.488 0 0 0-5.982 2.975m11.963 0a9 9 0 1 0-11.963 0m11.963 0A8.966 8.966 0 0 1 12 21a8.966 8.966 0 0 1-5.982-2.275M15 9.75a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z" />
    </svg>
  );
}

function LockClosedIcon() {
  return (
    <svg className="h-[18px] w-[18px]" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" d="M16.5 10.5V6.75a4.5 4.5 0 1 0-9 0v3.75m-.75 11.25h10.5a2.25 2.25 0 0 0 2.25-2.25v-6.75a2.25 2.25 0 0 0-2.25-2.25H6.75a2.25 2.25 0 0 0-2.25 2.25v6.75a2.25 2.25 0 0 0 2.25 2.25Z" />
    </svg>
  );
}

function UsersIcon() {
  return (
    <svg className="h-[18px] w-[18px]" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" d="M15 19.128a9.38 9.38 0 0 0 2.625.372 9.337 9.337 0 0 0 4.121-.952 4.125 4.125 0 0 0-7.533-2.493M15 19.128v-.003c0-1.113-.285-2.16-.786-3.07M15 19.128v.106A12.318 12.318 0 0 1 8.624 21c-2.331 0-4.512-.645-6.374-1.766l-.001-.109a6.375 6.375 0 0 1 11.964-3.07M12 6.375a3.375 3.375 0 1 1-6.75 0 3.375 3.375 0 0 1 6.75 0Zm8.25 2.25a2.625 2.625 0 1 1-5.25 0 2.625 2.625 0 0 1 5.25 0Z" />
    </svg>
  );
}

function KeyIcon() {
  return (
    <svg className="h-[18px] w-[18px]" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 5.25a3 3 0 0 1 3 3m3 0a6 6 0 0 1-7.029 5.912c-.563-.097-1.159.026-1.563.43L10.5 17.25H8.25v2.25H6v2.25H2.25v-2.818c0-.597.237-1.17.659-1.591l6.499-6.499c.404-.404.527-1 .43-1.563A6 6 0 1 1 21.75 8.25Z" />
    </svg>
  );
}

function CopyIcon() {
  return (
    <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" d="M15.666 3.888A2.25 2.25 0 0 0 13.5 2.25h-3c-1.03 0-1.9.693-2.166 1.638m7.332 0c.055.194.084.4.084.612v0a.75.75 0 0 1-.75.75H9.75a.75.75 0 0 1-.75-.75v0c0-.212.03-.418.084-.612m7.332 0c.646.049 1.288.11 1.927.184 1.1.128 1.907 1.077 1.907 2.185V19.5a2.25 2.25 0 0 1-2.25 2.25H6.75A2.25 2.25 0 0 1 4.5 19.5V6.257c0-1.108.806-2.057 1.907-2.185a48.208 48.208 0 0 1 1.927-.184" />
    </svg>
  );
}

function CheckIcon() {
  return (
    <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" d="m4.5 12.75 6 6 9-13.5" />
    </svg>
  );
}

function TrashIcon() {
  return (
    <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" d="m14.74 9-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 0 1-2.244 2.077H8.084a2.25 2.25 0 0 1-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 0 0-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 0 1 3.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 0 0-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 0 0-7.5 0" />
    </svg>
  );
}
