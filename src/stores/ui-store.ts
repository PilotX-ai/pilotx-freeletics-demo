import { create } from "zustand";
import type { ArtifactKind } from "../types/artifacts";
import type { ThreadMessage } from "../types/thread";
import type { ActionFilter } from "../types/actions";
export type RightTab = "integrations" | "artifacts" | "simulation" | "actions";

export type Preview =
  | { type: "tool"; message: ThreadMessage }
  | { type: "artifact"; kind: ArtifactKind };

interface UIState {
  activeRightTab: RightTab;
  editingArtifactKind: ArtifactKind | null;
  preview: Preview | null;
  rightPanelOpen: boolean;
  activePilotId: string | null;
  activeSegmentId: string | null;
  activeActionId: string | null;
  activeActionFilter: ActionFilter | null;
  selectedTargetSegments: string[];
  selectedTargetUsers: string[];

  setActiveRightTab: (tab: RightTab) => void;
  setEditingArtifactKind: (kind: ArtifactKind | null) => void;
  openPreview: (preview: Preview) => void;
  closePreview: () => void;
  setRightPanelOpen: (open: boolean) => void;
  toggleRightPanel: () => void;
  syncPilotId: (id: string | null) => void;
  selectSegment: (id: string) => void;
  selectAction: (id: string) => void;
  setActionFilter: (filter: ActionFilter | null) => void;
  setTargetSegments: (ids: string[]) => void;
  setTargetUsers: (ids: string[]) => void;
}

export const useUIStore = create<UIState>((set) => ({
  activeRightTab: "integrations",
  editingArtifactKind: null,
  preview: null,
  rightPanelOpen: false,
  activePilotId: null,
  activeSegmentId: "all-users",
  activeActionId: null,
  activeActionFilter: { type: "pilot", value: "all" },
  selectedTargetSegments: [],
  selectedTargetUsers: [],

  setActiveRightTab: (tab) => set({ activeRightTab: tab, preview: null }),
  setEditingArtifactKind: (kind) => set({ editingArtifactKind: kind }),
  openPreview: (preview) => set({
    preview,
    rightPanelOpen: true,
    activeRightTab: "artifacts",
  }),
  closePreview: () => set({ preview: null }),
  setRightPanelOpen: (open) => set((s) => ({ rightPanelOpen: open, preview: open ? s.preview : null })),
  toggleRightPanel: () => set((s) => ({
    rightPanelOpen: !s.rightPanelOpen,
    preview: s.rightPanelOpen ? null : s.preview,
  })),
  syncPilotId: (id) => set({ activePilotId: id }),
  selectSegment: (id) => set({ activeSegmentId: id }),
  selectAction: (id) => set({ activeActionId: id }),
  setActionFilter: (filter) => set({ activeActionFilter: filter }),
  setTargetSegments: (ids) => set({ selectedTargetSegments: ids }),
  setTargetUsers: (ids) => set({ selectedTargetUsers: ids }),
}));
