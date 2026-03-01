import { motion } from "framer-motion";
import { useThreadStore } from "../../stores/thread-store";
import { useUIStore } from "../../stores/ui-store";
import { ARTIFACT_LABELS, type ArtifactKind } from "../../types/artifacts";
import { getRenderer } from "./renderer-registry";
import { ArtifactEditor } from "./artifact-editor";

export function ArtifactPreview({ kind }: { kind: ArtifactKind }) {
  const artifact = useThreadStore((s) => s.artifacts.get(kind));
  const closePreview = useUIStore((s) => s.closePreview);
  const editingKind = useUIStore((s) => s.editingArtifactKind);
  const setEditingKind = useUIStore((s) => s.setEditingArtifactKind);
  const isEditing = editingKind === kind;

  if (!artifact) {
    return (
      <div className="flex h-full items-center justify-center p-4">
        <p className="text-sm text-text-tertiary">Artifact not found</p>
      </div>
    );
  }

  const Renderer = getRenderer(kind);

  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.2 }}
      className="flex h-full flex-col"
    >
      {/* Header */}
      <div className="flex items-center gap-2 border-b border-border px-4 py-3">
        <button
          type="button"
          onClick={closePreview}
          className="flex h-7 w-7 items-center justify-center rounded-[8px] text-text-tertiary transition-colors hover:bg-surface-hover hover:text-text-primary"
        >
          <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5 8.25 12l7.5-7.5" />
          </svg>
        </button>
        <div className="min-w-0 flex-1">
          <h3 className="truncate font-heading text-sm font-semibold text-text-primary">
            {ARTIFACT_LABELS[kind]}
          </h3>
          <p className="text-[11px] text-text-tertiary">Artifact</p>
        </div>
        <button
          type="button"
          onClick={() => setEditingKind(isEditing ? null : kind)}
          className={
            isEditing
              ? "rounded-[8px] bg-brand-50 px-2.5 py-1 text-[13px] font-medium text-brand"
              : "rounded-[8px] px-2.5 py-1 text-[13px] font-medium text-text-tertiary transition-colors hover:bg-surface-hover hover:text-text-secondary"
          }
        >
          {isEditing ? "View" : "Edit"}
        </button>
      </div>

      {/* Body */}
      <div className="flex-1 overflow-y-auto p-4">
        {isEditing ? (
          <ArtifactEditor data={artifact.data} />
        ) : Renderer ? (
          <Renderer data={artifact.data} />
        ) : (
          <ArtifactEditor data={artifact.data} />
        )}
      </div>
    </motion.div>
  );
}
