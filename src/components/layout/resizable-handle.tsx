import { PanelResizeHandle } from "react-resizable-panels";

export function ResizableHandle() {
  return (
    <PanelResizeHandle className="group relative flex w-2 items-center justify-center">
      <div className="z-10 flex h-8 w-3.5 items-center justify-center rounded-sm border border-border bg-surface">
        <svg
          width="4"
          height="16"
          viewBox="0 0 4 16"
          fill="none"
          className="text-text-tertiary"
        >
          <circle cx="1" cy="2" r="0.75" fill="currentColor" />
          <circle cx="1" cy="6" r="0.75" fill="currentColor" />
          <circle cx="1" cy="10" r="0.75" fill="currentColor" />
          <circle cx="1" cy="14" r="0.75" fill="currentColor" />
          <circle cx="3" cy="2" r="0.75" fill="currentColor" />
          <circle cx="3" cy="6" r="0.75" fill="currentColor" />
          <circle cx="3" cy="10" r="0.75" fill="currentColor" />
          <circle cx="3" cy="14" r="0.75" fill="currentColor" />
        </svg>
      </div>
    </PanelResizeHandle>
  );
}
