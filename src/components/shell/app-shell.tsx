import { useEffect, useRef } from "react";
import { Outlet, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { useThreadStore } from "../../stores/thread-store";
import { useUIStore } from "../../stores/ui-store";
import { LeftSidebar } from "./left-sidebar";
import { ArtifactsPanel } from "../artifacts/artifacts-panel";

export function AppShell() {
  const messages = useThreadStore((s) => s.messages);
  const artifactCount = useThreadStore((s) => s.artifacts.size);
  const hasStarted = messages.length > 0;
  const rightPanelOpen = useUIStore((s) => s.rightPanelOpen);
  const toggleRightPanel = useUIStore((s) => s.toggleRightPanel);
  const setRightPanelOpen = useUIStore((s) => s.setRightPanelOpen);
  const setActiveRightTab = useUIStore((s) => s.setActiveRightTab);
  const activePilotId = useUIStore((s) => s.activePilotId);
  const syncPilotId = useUIStore((s) => s.syncPilotId);

  const location = useLocation();
  const artifactTabSwitched = useRef(false);

  // Sync route → store: keep activePilotId in sync for right-panel consumers
  // Also close right panel and reset tab on navigation so it doesn't persist across pages
  useEffect(() => {
    const match = location.pathname.match(/^\/pilots\/(?!new$)(.+)$/);
    if (match?.[1]) {
      syncPilotId(match[1]);
    } else {
      syncPilotId(null);
    }
    setRightPanelOpen(false);
    setActiveRightTab("integrations");
    artifactTabSwitched.current = false;
  }, [location.pathname, syncPilotId, setRightPanelOpen, setActiveRightTab]);

  // Derive whether we're on a pilot or create route (for panel button visibility)
  const isPilotRoute = location.pathname.startsWith("/pilots/");

  // Auto-open right panel and switch to artifacts tab when first artifact arrives
  useEffect(() => {
    if (artifactCount > 0 && !artifactTabSwitched.current) {
      artifactTabSwitched.current = true;
      setActiveRightTab("artifacts");
      setRightPanelOpen(true);
    }
  }, [artifactCount, setActiveRightTab, setRightPanelOpen]);

  return (
    <div className="flex h-screen bg-surface-secondary">
      {/* Left sidebar nav */}
      <LeftSidebar />

      {/* Main content area */}
      <div className="relative flex min-w-0 flex-1 flex-col bg-surface">
        <Outlet />

        {/* Open panel button — visible when panel is closed and on pilot/create routes */}
        {!rightPanelOpen && (hasStarted || activePilotId) && isPilotRoute && (
          <button
            type="button"
            onClick={toggleRightPanel}
            className="absolute right-4 top-4 z-10 flex items-center gap-1.5 rounded-[10px] border border-border bg-surface px-3 py-1.5 text-[13px] font-medium text-text-secondary shadow-card transition-colors hover:border-brand-200 hover:bg-surface-hover hover:text-text-primary"
          >
            <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6A2.25 2.25 0 0 1 6 3.75h2.25A2.25 2.25 0 0 1 10.5 6v2.25a2.25 2.25 0 0 1-2.25 2.25H6a2.25 2.25 0 0 1-2.25-2.25V6Zm0 9.75A2.25 2.25 0 0 1 6 13.5h2.25a2.25 2.25 0 0 1 2.25 2.25V18a2.25 2.25 0 0 1-2.25 2.25H6A2.25 2.25 0 0 1 3.75 18v-2.25ZM13.5 6a2.25 2.25 0 0 1 2.25-2.25H18A2.25 2.25 0 0 1 20.25 6v2.25A2.25 2.25 0 0 1 18 10.5h-2.25a2.25 2.25 0 0 1-2.25-2.25V6Zm0 9.75a2.25 2.25 0 0 1 2.25-2.25H18a2.25 2.25 0 0 1 2.25 2.25V18A2.25 2.25 0 0 1 18 20.25h-2.25a2.25 2.25 0 0 1-2.25-2.25v-2.25Z" />
            </svg>
            {artifactCount > 0 ? `Artifacts (${artifactCount})` : "Panel"}
          </button>
        )}
      </div>

      {/* Right panel — Collapsible artifacts / preview */}
      <AnimatePresence>
        {rightPanelOpen && (
          <motion.div
            initial={{ width: 0, opacity: 0 }}
            animate={{ width: 720, opacity: 1 }}
            exit={{ width: 0, opacity: 0 }}
            transition={{ duration: 0.25, ease: [0.4, 0, 0.2, 1] }}
            className="relative flex h-full shrink-0 flex-col overflow-hidden border-l border-border bg-surface-panel"
          >
            {/* Close button */}
            <button
              type="button"
              onClick={toggleRightPanel}
              className="absolute right-3 top-3 z-10 flex h-7 w-7 items-center justify-center rounded-[8px] text-text-tertiary transition-colors hover:bg-surface-hover hover:text-text-primary"
            >
              <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18 18 6M6 6l12 12" />
              </svg>
            </button>

            <ArtifactsPanel />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
