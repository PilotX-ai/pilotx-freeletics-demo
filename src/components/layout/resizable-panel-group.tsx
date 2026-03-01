import { PanelGroup } from "react-resizable-panels";
import type { ReactNode } from "react";

interface ResizablePanelGroupProps {
  children: ReactNode;
}

export function ResizablePanelGroup({ children }: ResizablePanelGroupProps) {
  return (
    <PanelGroup direction="horizontal" autoSaveId="main-layout">
      {children}
    </PanelGroup>
  );
}
