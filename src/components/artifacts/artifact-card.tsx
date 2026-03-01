import { motion } from "framer-motion";
import { cn } from "../../lib/utils";
import { useUIStore } from "../../stores/ui-store";
import type { ArtifactCard as ArtifactCardType } from "../../types/artifacts";
import { getRenderer } from "./renderer-registry";
import { ArtifactEditor } from "./artifact-editor";

interface ArtifactCardProps {
  artifact: ArtifactCardType;
}

export function ArtifactCard({ artifact }: ArtifactCardProps) {
  const editingKind = useUIStore((s) => s.editingArtifactKind);
  const setEditingKind = useUIStore((s) => s.setEditingArtifactKind);
  const isEditing = editingKind === artifact.kind;

  const Renderer = getRenderer(artifact.kind);

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, ease: "easeOut" }}
      className="rounded-card bg-surface p-4 shadow-card"
    >
      <div className="mb-3 flex items-center justify-between">
        <h3 className="font-heading text-sm font-semibold text-text-primary">
          {artifact.title}
        </h3>
        <button
          type="button"
          onClick={() => setEditingKind(isEditing ? null : artifact.kind)}
          className={cn(
            "rounded-button px-2 py-1 text-xs transition-colors",
            isEditing
              ? "bg-brand-50 text-brand"
              : "text-text-tertiary hover:bg-surface-hover hover:text-text-secondary",
          )}
        >
          {isEditing ? "View" : "Edit"}
        </button>
      </div>

      {isEditing ? (
        <ArtifactEditor data={artifact.data} />
      ) : Renderer ? (
        <Renderer data={artifact.data} />
      ) : (
        <ArtifactEditor data={artifact.data} />
      )}
    </motion.div>
  );
}
