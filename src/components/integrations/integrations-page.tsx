import { Navigate, useParams } from "react-router-dom";
import type { IntegrationCategory } from "../../types/integrations";
import { IntegrationsSidebar } from "./integrations-sidebar";
import { TraitsView } from "./traits-view";
import { EventsView } from "./events-view";
import { SourcesView } from "./integrations-view";
import { ChannelsView } from "./channels-view";
import { McpsView } from "./mcps-view";
import { SkillsView } from "./skills-view";
import { InstallView } from "./install-view";
import { WarningsView } from "./warnings-view";
import { ModelsView } from "./models-view";
import { RelationshipsView } from "./relationships-view";

const VALID_CATEGORIES: Set<string> = new Set<IntegrationCategory>([
  "traits", "events", "models", "relationships", "sources", "channels", "mcps", "skills", "install", "warnings",
]);

export function IntegrationsPage() {
  const { category } = useParams<{ category: string }>();

  if (!category || !VALID_CATEGORIES.has(category)) {
    return <Navigate to="/integrations/install" replace />;
  }

  return (
    <div className="flex h-full">
      <IntegrationsSidebar category={category as IntegrationCategory} />

      <div className="min-w-0 flex-1 overflow-y-auto">
        {category === "traits" && <TraitsView />}
        {category === "events" && <EventsView />}
        {category === "models" && <ModelsView />}
        {category === "relationships" && <RelationshipsView />}
        {category === "sources" && <SourcesView />}
        {category === "channels" && <ChannelsView />}
        {category === "mcps" && <McpsView />}
        {category === "skills" && <SkillsView />}
        {category === "install" && <InstallView />}
        {category === "warnings" && <WarningsView />}
      </div>
    </div>
  );
}
