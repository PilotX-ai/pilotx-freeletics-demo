interface IntegrationItem {
  name: string;
  icon: string;
  color?: string;
}

const SKILLS: IntegrationItem[] = [
  { name: "Find next sales meeting", icon: "search", color: "#4285F4" },
  { name: "Research customer opportunity", icon: "target", color: "#EA4335" },
  { name: "Consider pricing proposals", icon: "circle" },
  { name: "Check salesperson availability", icon: "circle" },
];

const MCP: IntegrationItem[] = [
  { name: "Org memory", icon: "doc", color: "#5F6368" },
  { name: "Google Calendar", icon: "calendar", color: "#4285F4" },
  { name: "Salesforce", icon: "circle" },
  { name: "SAP", icon: "circle" },
];

const KNOWLEDGE: IntegrationItem[] = [
  { name: "Sales Playbooks", icon: "circle" },
];

function ItemIcon({ item }: { item: IntegrationItem }) {
  const fill = item.color ?? "var(--color-text-tertiary)";

  switch (item.icon) {
    case "search":
      return (
        <svg className="h-5 w-5 shrink-0" viewBox="0 0 20 20" fill={fill}>
          <path fillRule="evenodd" d="M9 3.5a5.5 5.5 0 1 0 0 11 5.5 5.5 0 0 0 0-11ZM2 9a7 7 0 1 1 12.452 4.391l3.328 3.329a.75.75 0 1 1-1.06 1.06l-3.329-3.328A7 7 0 0 1 2 9Z" clipRule="evenodd" />
        </svg>
      );
    case "target":
      return (
        <svg className="h-5 w-5 shrink-0" viewBox="0 0 20 20" fill={fill}>
          <path fillRule="evenodd" d="M10 18a8 8 0 1 0 0-16 8 8 0 0 0 0 16Zm.75-11.25a.75.75 0 0 0-1.5 0v2.5h-2.5a.75.75 0 0 0 0 1.5h2.5v2.5a.75.75 0 0 0 1.5 0v-2.5h2.5a.75.75 0 0 0 0-1.5h-2.5v-2.5Z" clipRule="evenodd" />
        </svg>
      );
    case "doc":
      return (
        <svg className="h-5 w-5 shrink-0" viewBox="0 0 20 20" fill={fill}>
          <path fillRule="evenodd" d="M4.5 2A1.5 1.5 0 0 0 3 3.5v13A1.5 1.5 0 0 0 4.5 18h11a1.5 1.5 0 0 0 1.5-1.5V7.621a1.5 1.5 0 0 0-.44-1.06l-4.12-4.122A1.5 1.5 0 0 0 11.378 2H4.5Zm2.25 8.5a.75.75 0 0 0 0 1.5h6.5a.75.75 0 0 0 0-1.5h-6.5Zm0 3a.75.75 0 0 0 0 1.5h6.5a.75.75 0 0 0 0-1.5h-6.5Z" clipRule="evenodd" />
        </svg>
      );
    case "calendar":
      return (
        <svg className="h-5 w-5 shrink-0" viewBox="0 0 20 20" fill={fill}>
          <path fillRule="evenodd" d="M5.75 2a.75.75 0 0 1 .75.75V4h7V2.75a.75.75 0 0 1 1.5 0V4h.25A2.75 2.75 0 0 1 18 6.75v8.5A2.75 2.75 0 0 1 15.25 18H4.75A2.75 2.75 0 0 1 2 15.25v-8.5A2.75 2.75 0 0 1 4.75 4H5V2.75A.75.75 0 0 1 5.75 2Zm-1 5.5c-.69 0-1.25.56-1.25 1.25v6.5c0 .69.56 1.25 1.25 1.25h10.5c.69 0 1.25-.56 1.25-1.25v-6.5c0-.69-.56-1.25-1.25-1.25H4.75Z" clipRule="evenodd" />
        </svg>
      );
    default:
      return (
        <span
          className="inline-block h-5 w-5 shrink-0 rounded-full border-2"
          style={{ borderColor: fill }}
        />
      );
  }
}

function Section({ title, items }: { title: string; items: IntegrationItem[] }) {
  return (
    <div>
      <div className="flex items-center justify-between pb-2">
        <h3 className="text-[14px] font-semibold text-text-primary">{title}</h3>
        <button
          type="button"
          className="flex h-6 w-6 items-center justify-center rounded-[6px] text-text-tertiary transition-colors hover:bg-surface-hover hover:text-text-secondary"
        >
          <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
          </svg>
        </button>
      </div>
      <ul className="space-y-0.5">
        {items.map((item) => (
          <li key={item.name}>
            <button
              type="button"
              className="flex w-full items-center gap-2.5 rounded-[8px] px-2 py-2 text-left text-[14px] text-text-primary transition-colors hover:bg-surface-hover"
            >
              <ItemIcon item={item} />
              {item.name}
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function IntegrationsPanel() {
  return (
    <div className="space-y-6">
      <Section title="Skills" items={SKILLS} />
      <div className="border-t border-border" />
      <Section title="MCP" items={MCP} />
      <div className="border-t border-border" />
      <Section title="Knowledge" items={KNOWLEDGE} />
    </div>
  );
}
