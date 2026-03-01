import { useNavigate, useLocation } from "react-router-dom";
import { cn } from "../../lib/utils";

export function LeftSidebar() {
  const navigate = useNavigate();
  const location = useLocation();

  const isSettingsActive = location.pathname === "/settings";

  return (
    <div className="flex h-full w-[220px] shrink-0 flex-col border-r border-border bg-surface">
      {/* Workspace header */}
      <button
        type="button"
        className="flex items-center gap-2 px-4 py-3 transition-colors hover:bg-surface-hover"
      >
        <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-[8px] bg-brand text-white">
          <span className="font-heading text-xs font-bold">D</span>
        </div>
        <span className="min-w-0 flex-1 truncate text-left text-[14px] font-semibold text-text-primary">
          Demo Workspace
        </span>
        <svg className="h-4 w-4 shrink-0 text-text-tertiary" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" d="m19.5 8.25-7.5 7.5-7.5-7.5" />
        </svg>
      </button>

      {/* Main nav */}
      <nav className="flex flex-col gap-0.5 px-2 pt-1">
        <NavItem
          icon={<HomeIcon />}
          label="Getting Started"
          badge="1/5"
          active={location.pathname === "/"}
          onClick={() => navigate("/")}
        />
        <NavItem
          icon={<ActionsIcon />}
          label="Actions"
          active={location.pathname === "/actions"}
          onClick={() => navigate("/actions")}
        />
        <NavItem
          icon={<AudienceIcon />}
          label="Audience"
          active={location.pathname === "/audience"}
          onClick={() => navigate("/audience")}
        />
        <NavItem
          icon={<IntegrationsIcon />}
          label="Integrations"
          active={location.pathname.startsWith("/integrations")}
          onClick={() => navigate("/integrations/install")}
        />
      </nav>

      {/* Divider */}
      <div className="mx-4 my-3 border-t border-border" />

      {/* Pilots section */}
      <div className="flex items-center justify-between px-4 pb-1.5">
        <span className="text-[11px] font-semibold uppercase tracking-wider text-text-tertiary">Pilots</span>
        <button
          type="button"
          onClick={() => navigate("/pilots/new")}
          className="flex h-5 w-5 items-center justify-center rounded-[6px] text-text-tertiary transition-colors hover:bg-surface-hover hover:text-text-secondary"
        >
          <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
          </svg>
        </button>
      </div>

      <div className="flex flex-col gap-0.5 px-2">
        <PilotItem
          label="Upsell Premium Features"
          badge="12%"
          active={location.pathname === "/pilots/upsell-premium"}
          onClick={() => navigate("/pilots/upsell-premium")}
        />
        <PilotItem
          label="Win-back Dormant Users"
          badge="4%"
          badgeColor="warning"
          active={location.pathname === "/pilots/winback-dormant"}
          onClick={() => navigate("/pilots/winback-dormant")}
        />
        <PilotItem
          label="Onboarding Activation"
          badge="23%"
          active={location.pathname === "/pilots/onboarding-activation"}
          onClick={() => navigate("/pilots/onboarding-activation")}
        />
      </div>

      {/* Spacer */}
      <div className="flex-1" />

      {/* User avatar */}
      <div className="border-t border-border px-3 py-3">
        <button
          type="button"
          onClick={() => navigate("/settings")}
          className={cn(
            "flex w-full items-center gap-2.5 rounded-[10px] px-2 py-1.5 transition-colors",
            isSettingsActive
              ? "bg-brand-50"
              : "hover:bg-surface-hover",
          )}
        >
          <div className={cn(
            "flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-brand to-teal-400 text-white",
            isSettingsActive && "ring-2 ring-brand/30 ring-offset-1",
          )}>
            <span className="text-[11px] font-bold">ZH</span>
          </div>
          <div className="min-w-0 flex-1 text-left">
            <div className={cn(
              "truncate text-[14px] font-medium",
              isSettingsActive ? "text-brand" : "text-text-primary",
            )}>Zelia Hummer</div>
            <div className={cn(
              "truncate text-[11px]",
              isSettingsActive ? "text-brand/60" : "text-text-tertiary",
            )}>Acme, Inc</div>
          </div>
          <svg className={cn(
            "h-4 w-4 shrink-0",
            isSettingsActive ? "text-brand/50" : "text-text-tertiary",
          )} fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" d="M9.594 3.94c.09-.542.56-.94 1.11-.94h2.593c.55 0 1.02.398 1.11.94l.213 1.281c.063.374.313.686.645.87.074.04.147.083.22.127.325.196.72.257 1.075.124l1.217-.456a1.125 1.125 0 0 1 1.37.49l1.296 2.247a1.125 1.125 0 0 1-.26 1.431l-1.003.827c-.293.241-.438.613-.43.992a7.723 7.723 0 0 1 0 .255c-.008.378.137.75.43.991l1.004.827c.424.35.534.955.26 1.43l-1.298 2.247a1.125 1.125 0 0 1-1.369.491l-1.217-.456c-.355-.133-.75-.072-1.076.124a6.47 6.47 0 0 1-.22.128c-.331.183-.581.495-.644.869l-.213 1.281c-.09.543-.56.94-1.11.94h-2.594c-.55 0-1.019-.398-1.11-.94l-.213-1.281c-.062-.374-.312-.686-.644-.87a6.52 6.52 0 0 1-.22-.127c-.325-.196-.72-.257-1.076-.124l-1.217.456a1.125 1.125 0 0 1-1.369-.49l-1.297-2.247a1.125 1.125 0 0 1 .26-1.431l1.004-.827c.292-.24.437-.613.43-.991a6.932 6.932 0 0 1 0-.255c.007-.38-.138-.751-.43-.992l-1.004-.827a1.125 1.125 0 0 1-.26-1.43l1.297-2.247a1.125 1.125 0 0 1 1.37-.491l1.216.456c.356.133.751.072 1.076-.124.072-.044.146-.086.22-.128.332-.183.582-.495.644-.869l.214-1.28Z" />
            <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z" />
          </svg>
        </button>
      </div>
    </div>
  );
}

/* ─── Nav Item ─────────────────────────────────── */

function NavItem({
  icon,
  label,
  badge,
  active = false,
  onClick,
}: {
  icon: React.ReactNode;
  label: string;
  badge?: string;
  active?: boolean;
  onClick?: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        "flex w-full items-center gap-2.5 rounded-[10px] px-2.5 py-2 text-[14px] font-medium transition-colors",
        active
          ? "bg-brand-50 text-brand"
          : "text-text-secondary hover:bg-surface-hover hover:text-text-primary",
      )}
    >
      <span className="flex h-5 w-5 shrink-0 items-center justify-center">{icon}</span>
      <span className="min-w-0 flex-1 truncate text-left">{label}</span>
      {badge && (
        <span className={cn(
          "shrink-0 rounded-full px-1.5 py-0.5 text-[10px] font-semibold",
          active ? "bg-brand-100 text-brand" : "bg-surface-secondary text-text-tertiary",
        )}>
          {badge}
        </span>
      )}
    </button>
  );
}

/* ─── Pilot Item ───────────────────────────────── */

const BADGE_STYLES = {
  success: "bg-emerald-50 text-emerald-600",
  warning: "bg-amber-50 text-amber-600",
} as const;

function PilotItem({
  label,
  badge,
  badgeColor = "success",
  active = false,
  onClick,
}: {
  label: string;
  badge?: string;
  badgeColor?: keyof typeof BADGE_STYLES;
  active?: boolean;
  onClick?: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        "group flex w-full items-center gap-2 rounded-[10px] px-2.5 py-2 text-[14px] font-medium transition-colors",
        active
          ? "bg-brand-50 text-brand"
          : "text-text-secondary hover:bg-surface-hover hover:text-text-primary",
      )}
    >
      <span className="flex h-5 w-5 shrink-0 items-center justify-center">
        <PilotIcon />
      </span>
      <span className="min-w-0 flex-1 truncate text-left">{label}</span>
      {badge && (
        <span className={cn("shrink-0 rounded-full px-1.5 py-0.5 text-[10px] font-semibold", BADGE_STYLES[badgeColor])}>
          {badge}
        </span>
      )}
    </button>
  );
}

/* ─── Icons ────────────────────────────────────── */

function HomeIcon() {
  return (
    <svg className="h-[18px] w-[18px]" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" d="m2.25 12 8.954-8.955c.44-.439 1.152-.439 1.591 0L21.75 12M4.5 9.75v10.125c0 .621.504 1.125 1.125 1.125H9.75v-4.875c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21h4.125c.621 0 1.125-.504 1.125-1.125V9.75M8.25 21h8.25" />
    </svg>
  );
}

function ActionsIcon() {
  return (
    <svg className="h-[18px] w-[18px]" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" d="m3.75 13.5 10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75Z" />
    </svg>
  );
}

function AudienceIcon() {
  return (
    <svg className="h-[18px] w-[18px]" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" d="M18 18.72a9.094 9.094 0 0 0 3.741-.479 3 3 0 0 0-4.682-2.72m.94 3.198.001.031c0 .225-.012.447-.037.666A11.944 11.944 0 0 1 12 21c-2.17 0-4.207-.576-5.963-1.584A6.062 6.062 0 0 1 6 18.719m12 0a5.971 5.971 0 0 0-.941-3.197m0 0A5.995 5.995 0 0 0 12 12.75a5.995 5.995 0 0 0-5.058 2.772m0 0a3 3 0 0 0-4.681 2.72 8.986 8.986 0 0 0 3.74.477m.94-3.197a5.971 5.971 0 0 0-.94 3.197M15 6.75a3 3 0 1 1-6 0 3 3 0 0 1 6 0Zm6 3a2.25 2.25 0 1 1-4.5 0 2.25 2.25 0 0 1 4.5 0Zm-13.5 0a2.25 2.25 0 1 1-4.5 0 2.25 2.25 0 0 1 4.5 0Z" />
    </svg>
  );
}

function IntegrationsIcon() {
  return (
    <svg className="h-[18px] w-[18px]" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" d="M14.25 6.087c0-.355.186-.676.401-.959.221-.29.349-.634.349-1.003 0-1.036-1.007-1.875-2.25-1.875s-2.25.84-2.25 1.875c0 .369.128.713.349 1.003.215.283.401.604.401.959v0a.64.64 0 0 1-.657.643 48.39 48.39 0 0 1-4.163-.3c.186 1.613.293 3.25.315 4.907a.656.656 0 0 1-.658.663v0c-.355 0-.676-.186-.959-.401a1.647 1.647 0 0 0-1.003-.349c-1.036 0-1.875 1.007-1.875 2.25s.84 2.25 1.875 2.25c.369 0 .713-.128 1.003-.349.283-.215.604-.401.959-.401v0c.31 0 .555.26.532.57a48.039 48.039 0 0 1-.642 5.056c1.518.19 3.058.309 4.616.354a.64.64 0 0 0 .657-.643v0c0-.355-.186-.676-.401-.959a1.647 1.647 0 0 1-.349-1.003c0-1.035 1.008-1.875 2.25-1.875 1.243 0 2.25.84 2.25 1.875 0 .369-.128.713-.349 1.003-.215.283-.4.604-.4.959v0c0 .333.277.599.61.58a48.1 48.1 0 0 0 5.427-.63 48.05 48.05 0 0 0 .582-4.717.532.532 0 0 0-.533-.57v0c-.355 0-.676.186-.959.401-.29.221-.634.349-1.003.349-1.035 0-1.875-1.007-1.875-2.25s.84-2.25 1.875-2.25c.37 0 .713.128 1.003.349.283.215.604.401.96.401v0a.656.656 0 0 0 .658-.663 48.422 48.422 0 0 0-.37-5.36c-1.886.342-3.81.574-5.766.689a.578.578 0 0 1-.61-.58v0Z" />
    </svg>
  );
}

function PilotIcon() {
  return (
    <svg className="h-[18px] w-[18px]" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" d="M15.59 14.37a6 6 0 0 1-5.84 7.38v-4.8m5.84-2.58a14.98 14.98 0 0 0 6.16-12.12A14.98 14.98 0 0 0 9.631 8.41m5.96 5.96a14.926 14.926 0 0 1-5.841 2.58m-.119-8.54a6 6 0 0 0-7.381 5.84h4.8m2.581-5.84a14.927 14.927 0 0 0-2.58 5.841m2.699 2.7c-.103.021-.207.041-.311.06a15.09 15.09 0 0 1-2.448-2.448 14.9 14.9 0 0 1 .06-.312m-2.24 2.39a4.493 4.493 0 0 0-1.757 4.306 4.493 4.493 0 0 0 4.306-1.758M16.5 9a1.5 1.5 0 1 1-3 0 1.5 1.5 0 0 1 3 0Z" />
    </svg>
  );
}
