import { Panel } from "react-resizable-panels";
import type { ReactNode } from "react";

interface ResizablePanelProps {
  children: ReactNode;
  defaultSize?: number;
  minSize?: number;
  className?: string;
}

export function ResizablePanel({
  children,
  defaultSize = 50,
  minSize = 30,
  className,
}: ResizablePanelProps) {
  return (
    <Panel defaultSize={defaultSize} minSize={minSize} className={className}>
      {children}
    </Panel>
  );
}
