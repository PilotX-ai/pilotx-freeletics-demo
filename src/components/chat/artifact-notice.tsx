import type { ThreadMessage } from "../../types/thread";
import { ARTIFACT_LABELS } from "../../types/artifacts";
import { useUIStore } from "../../stores/ui-store";

export function ArtifactNotice({ message }: { message: ThreadMessage }) {
  const label = message.artifactKind
    ? ARTIFACT_LABELS[message.artifactKind]
    : "Artifact";
  const openPreview = useUIStore((s) => s.openPreview);

  return (
    <div className="flex items-center gap-2 py-1">
      <button
        type="button"
        onClick={() => {
          if (message.artifactKind) {
            openPreview({ type: "artifact", kind: message.artifactKind });
          }
        }}
        className="inline-flex items-center gap-1.5 rounded-full bg-brand-50 px-3 py-1 text-[13px] font-medium text-brand transition-colors hover:bg-brand-100"
      >
        <svg
          className="h-3.5 w-3.5"
          fill="none"
          viewBox="0 0 24 24"
          strokeWidth={2}
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M19.5 14.25v-2.625a3.375 3.375 0 0 0-3.375-3.375h-1.5A1.125 1.125 0 0 1 13.5 7.125v-1.5a3.375 3.375 0 0 0-3.375-3.375H8.25m2.25 0H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 0 0-9-9Z"
          />
        </svg>
        {label}
        <svg
          className="h-3 w-3 text-brand/60"
          fill="none"
          viewBox="0 0 24 24"
          strokeWidth={2}
          stroke="currentColor"
        >
          <path strokeLinecap="round" strokeLinejoin="round" d="m8.25 4.5 7.5 7.5-7.5 7.5" />
        </svg>
      </button>
    </div>
  );
}
