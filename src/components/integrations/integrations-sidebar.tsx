import { useNavigate } from "react-router-dom";
import { cn } from "../../lib/utils";
import { INTEGRATION_COUNTS } from "../../mock/integrations-data";
import type { IntegrationCategory } from "../../types/integrations";

interface CategoryItem {
  key: IntegrationCategory;
  label: string;
  count?: number | string;
  isWarning?: boolean;
}

const CONNECT_ITEMS: CategoryItem[] = [
  { key: "install", label: "Install" },
  { key: "sources", label: "Sources", count: INTEGRATION_COUNTS.sources },
  { key: "channels", label: "Channels", count: INTEGRATION_COUNTS.channels },
];

const DATA_ITEMS: CategoryItem[] = [
  { key: "traits", label: "Traits", count: INTEGRATION_COUNTS.traits },
  { key: "events", label: "Events", count: INTEGRATION_COUNTS.events },
  { key: "models", label: "Models", count: INTEGRATION_COUNTS.models },
  { key: "relationships", label: "Relationships", count: INTEGRATION_COUNTS.relationships },
];

const TOOLS_ITEMS: CategoryItem[] = [
  { key: "mcps", label: "MCPs", count: INTEGRATION_COUNTS.mcps },
  { key: "skills", label: "Skills", count: INTEGRATION_COUNTS.skills },
];

const HEALTH_ITEMS: CategoryItem[] = [
  { key: "warnings", label: "Warnings", count: INTEGRATION_COUNTS.warnings, isWarning: true },
];

function SidebarSection({ title, items, active }: { title: string; items: CategoryItem[]; active: IntegrationCategory }) {
  const navigate = useNavigate();

  return (
    <div>
      <div className="px-4 pb-1.5 text-[11px] font-semibold uppercase tracking-wider text-text-tertiary">
        {title}
      </div>
      <div className="flex flex-col gap-0.5 px-2">
        {items.map((item) => (
          <button
            key={item.key}
            type="button"
            onClick={() => navigate(`/integrations/${item.key}`)}
            className={cn(
              "flex w-full items-center gap-2 rounded-[10px] px-2.5 py-2 text-[14px] font-medium transition-colors",
              active === item.key
                ? "bg-brand-50 text-brand"
                : "text-text-secondary hover:bg-surface-hover hover:text-text-primary",
            )}
          >
            <span className="flex h-5 w-5 shrink-0 items-center justify-center">
              <CategoryIcon category={item.key} isWarning={item.isWarning} />
            </span>
            <span className="min-w-0 flex-1 truncate text-left">{item.label}</span>
            {item.count != null && (
              <span
                className={cn(
                  "shrink-0 rounded-full px-1.5 py-0.5 text-[10px] font-semibold",
                  item.isWarning && typeof item.count === "number" && item.count > 0
                    ? "bg-amber-50 text-amber-600"
                    : active === item.key
                      ? "bg-brand-100 text-brand"
                      : "bg-surface-secondary text-text-tertiary",
                )}
              >
                {item.count}
              </span>
            )}
          </button>
        ))}
      </div>
    </div>
  );
}

export function IntegrationsSidebar({ category }: { category: IntegrationCategory }) {
  return (
    <div className="flex h-full w-[200px] shrink-0 flex-col border-r border-border bg-surface py-4">
      <SidebarSection title="Connect" items={CONNECT_ITEMS} active={category} />
      <div className="mx-4 my-3 border-t border-border" />
      <SidebarSection title="Data" items={DATA_ITEMS} active={category} />
      <div className="mx-4 my-3 border-t border-border" />
      <SidebarSection title="Tools" items={TOOLS_ITEMS} active={category} />
      <div className="mx-4 my-3 border-t border-border" />
      <SidebarSection title="Health" items={HEALTH_ITEMS} active={category} />
    </div>
  );
}

/* ─── Icons ────────────────────────────────────── */

function CategoryIcon({ category, isWarning }: { category: IntegrationCategory; isWarning?: boolean }) {
  const cls = "h-[16px] w-[16px]";

  switch (category) {
    case "traits":
      return (
        <svg className={cls} fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 6a3.75 3.75 0 1 1-7.5 0 3.75 3.75 0 0 1 7.5 0ZM4.501 20.118a7.5 7.5 0 0 1 14.998 0A17.933 17.933 0 0 1 12 21.75c-2.676 0-5.216-.584-7.499-1.632Z" />
        </svg>
      );
    case "events":
      return (
        <svg className={cls} fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" d="m3.75 13.5 10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75Z" />
        </svg>
      );
    case "models":
      return (
        <svg className={cls} fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" d="M6.429 9.75 2.25 12l4.179 2.25m0-4.5 5.571 3 5.571-3m-11.142 0L2.25 7.5 12 2.25l9.75 5.25-4.179 2.25m0 0L12 12.75 6.429 9.75m11.142 0 4.179 2.25-9.75 5.25-9.75-5.25 4.179-2.25" />
        </svg>
      );
    case "relationships":
      return (
        <svg className={cls} fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" d="M13.19 8.688a4.5 4.5 0 0 1 1.242 7.244l-4.5 4.5a4.5 4.5 0 0 1-6.364-6.364l1.757-1.757m13.35-.622 1.757-1.757a4.5 4.5 0 0 0-6.364-6.364l-4.5 4.5a4.5 4.5 0 0 0 1.242 7.244" />
        </svg>
      );
    case "sources":
      return (
        <svg className={cls} fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" d="M20.25 6.375c0 2.278-3.694 4.125-8.25 4.125S3.75 8.653 3.75 6.375m16.5 0c0-2.278-3.694-4.125-8.25-4.125S3.75 4.097 3.75 6.375m16.5 0v11.25c0 2.278-3.694 4.125-8.25 4.125s-8.25-1.847-8.25-4.125V6.375m16.5 0v3.75m-16.5-3.75v3.75m16.5 0v3.75C20.25 16.153 16.556 18 12 18s-8.25-1.847-8.25-4.125v-3.75m16.5 0c0 2.278-3.694 4.125-8.25 4.125s-8.25-1.847-8.25-4.125" />
        </svg>
      );
    case "channels":
      return (
        <svg className={cls} fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" d="M6 12 3.269 3.125A59.769 59.769 0 0 1 21.485 12 59.768 59.768 0 0 1 3.27 20.875L5.999 12Zm0 0h7.5" />
        </svg>
      );
    case "mcps":
      return (
        <svg className={cls} fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" d="M14.25 6.087c0-.355.186-.676.401-.959.221-.29.349-.634.349-1.003 0-1.036-1.007-1.875-2.25-1.875s-2.25.84-2.25 1.875c0 .369.128.713.349 1.003.215.283.401.604.401.959v0a.64.64 0 0 1-.657.643 48.39 48.39 0 0 1-4.163-.3c.186 1.613.293 3.25.315 4.907a.656.656 0 0 1-.658.663v0c-.355 0-.676-.186-.959-.401a1.647 1.647 0 0 0-1.003-.349c-1.036 0-1.875 1.007-1.875 2.25s.84 2.25 1.875 2.25c.369 0 .713-.128 1.003-.349.283-.215.604-.401.959-.401v0c.31 0 .555.26.532.57a48.039 48.039 0 0 1-.642 5.056c1.518.19 3.058.309 4.616.354a.64.64 0 0 0 .657-.643v0c0-.355-.186-.676-.401-.959a1.647 1.647 0 0 1-.349-1.003c0-1.035 1.008-1.875 2.25-1.875 1.243 0 2.25.84 2.25 1.875 0 .369-.128.713-.349 1.003-.215.283-.4.604-.4.959v0c0 .333.277.599.61.58a48.1 48.1 0 0 0 5.427-.63 48.05 48.05 0 0 0 .582-4.717.532.532 0 0 0-.533-.57v0c-.355 0-.676.186-.959.401-.29.221-.634.349-1.003.349-1.035 0-1.875-1.007-1.875-2.25s.84-2.25 1.875-2.25c.37 0 .713.128 1.003.349.283.215.604.401.96.401v0a.656.656 0 0 0 .658-.663 48.422 48.422 0 0 0-.37-5.36c-1.886.342-3.81.574-5.766.689a.578.578 0 0 1-.61-.58v0Z" />
        </svg>
      );
    case "skills":
      return (
        <svg className={cls} fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" d="M9.813 15.904 9 18.75l-.813-2.846a4.5 4.5 0 0 0-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 0 0 3.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 0 0 3.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 0 0-3.09 3.09ZM18.259 8.715 18 9.75l-.259-1.035a3.375 3.375 0 0 0-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 0 0 2.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 0 0 2.455 2.456L21.75 6l-1.036.259a3.375 3.375 0 0 0-2.455 2.456ZM16.894 20.567 16.5 21.75l-.394-1.183a2.25 2.25 0 0 0-1.423-1.423L13.5 18.75l1.183-.394a2.25 2.25 0 0 0 1.423-1.423l.394-1.183.394 1.183a2.25 2.25 0 0 0 1.423 1.423l1.183.394-1.183.394a2.25 2.25 0 0 0-1.423 1.423Z" />
        </svg>
      );
    case "install":
      return (
        <svg className={cls} fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" d="M17.25 6.75 22.5 12l-5.25 5.25m-10.5 0L1.5 12l5.25-5.25m7.5-3-4.5 16.5" />
        </svg>
      );
    case "warnings":
      return isWarning ? (
        <svg className={cn(cls, "text-amber-500")} fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126ZM12 15.75h.007v.008H12v-.008Z" />
        </svg>
      ) : (
        <svg className={cls} fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126ZM12 15.75h.007v.008H12v-.008Z" />
        </svg>
      );
    default:
      return null;
  }
}
