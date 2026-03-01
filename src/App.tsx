import { Routes, Route, Navigate } from "react-router-dom";
import { AppShell } from "./components/shell/app-shell";
import { HomePage } from "./components/home/home-page";
import { ActionsPage } from "./components/actions/actions-page";
import { AudiencePage } from "./components/audience/audience-page";
import { IntegrationsPage } from "./components/integrations/integrations-page";
import { CreatePilotView } from "./components/shell/create-pilot-view";
import { PilotDetailView } from "./components/pilot/pilot-detail-view";
import { SettingsPage } from "./components/settings/settings-page";
import { SetupWizard } from "./components/setup/setup-wizard";

export default function App() {
  return (
    <Routes>
      <Route path="setup" element={<SetupWizard />} />
      <Route element={<AppShell />}>
        <Route index element={<HomePage />} />
        <Route path="actions" element={<ActionsPage />} />
        <Route path="audience" element={<AudiencePage />} />
        <Route path="integrations" element={<Navigate to="/integrations/install" replace />} />
        <Route path="integrations/:category" element={<IntegrationsPage />} />
        <Route path="pilots/new" element={<CreatePilotView />} />
        <Route path="pilots/:pilotId" element={<PilotDetailView />} />
        <Route path="settings" element={<SettingsPage />} />
      </Route>
    </Routes>
  );
}
