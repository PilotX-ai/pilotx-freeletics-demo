import { useState } from "react";

interface ArtifactEditorProps {
  data: Record<string, unknown>;
  onSave?: (data: Record<string, unknown>) => void;
}

export function ArtifactEditor({ data, onSave }: ArtifactEditorProps) {
  const [value, setValue] = useState(() => JSON.stringify(data, null, 2));
  const [error, setError] = useState<string | null>(null);

  function handleSave() {
    try {
      const parsed = JSON.parse(value) as Record<string, unknown>;
      setError(null);
      onSave?.(parsed);
    } catch {
      setError("Invalid JSON");
    }
  }

  return (
    <div className="space-y-2">
      <textarea
        className="w-full rounded-[8px] border border-border bg-surface-secondary p-3 font-mono text-xs text-text-primary focus:border-brand focus:outline-none"
        rows={8}
        value={value}
        onChange={(e) => {
          setValue(e.target.value);
          setError(null);
        }}
      />
      {error && (
        <p className="text-xs text-error">{error}</p>
      )}
      <button
        type="button"
        onClick={handleSave}
        className="rounded-button bg-brand px-3 py-1.5 text-xs font-medium text-white hover:bg-brand-dark"
      >
        Save
      </button>
    </div>
  );
}
