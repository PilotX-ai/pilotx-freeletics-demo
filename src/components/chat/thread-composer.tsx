import { useState, useRef, useCallback, useEffect, type KeyboardEvent } from "react";
import { useThreadStore } from "../../stores/thread-store";
import { useEngine } from "../../hooks/use-engine";

export function ThreadComposer() {
  const [value, setValue] = useState("");
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const agentStatus = useThreadStore((s) => s.agentStatus);
  const composerPrefill = useThreadStore((s) => s.composerPrefill);
  const setComposerPrefill = useThreadStore((s) => s.setComposerPrefill);
  const { sendMessage } = useEngine();
  const disabled = agentStatus !== "idle";

  // Handle prefill from store (e.g. "edit" choice action)
  useEffect(() => {
    if (composerPrefill) {
      setValue(composerPrefill);
      setComposerPrefill(null);
      // Focus and adjust height after value is set
      requestAnimationFrame(() => {
        const el = textareaRef.current;
        if (el) {
          el.focus();
          el.style.height = "auto";
          el.style.height = `${Math.min(el.scrollHeight, 160)}px`;
        }
      });
    }
  }, [composerPrefill, setComposerPrefill]);

  const adjustHeight = useCallback(() => {
    const el = textareaRef.current;
    if (!el) return;
    el.style.height = "auto";
    el.style.height = `${Math.min(el.scrollHeight, 160)}px`;
  }, []);

  const handleSend = useCallback(() => {
    const trimmed = value.trim();
    if (!trimmed || disabled) return;
    sendMessage(trimmed);
    setValue("");
    if (textareaRef.current) {
      textareaRef.current.style.height = "auto";
    }
  }, [value, disabled, sendMessage]);

  const handleKeyDown = useCallback(
    (e: KeyboardEvent<HTMLTextAreaElement>) => {
      if (e.key === "Enter" && !e.shiftKey) {
        e.preventDefault();
        handleSend();
      }
    },
    [handleSend],
  );

  return (
    <div className="bg-surface px-4 py-3">
      <div className="flex items-end gap-2">
        <textarea
          ref={textareaRef}
          value={value}
          onChange={(e) => {
            setValue(e.target.value);
            adjustHeight();
          }}
          onKeyDown={handleKeyDown}
          placeholder={disabled ? "Waiting for response..." : "Type a message..."}
          disabled={disabled}
          rows={1}
          className="flex-1 resize-none rounded-[10px] border border-border bg-surface-secondary px-3 py-2.5 text-[14px] text-text-primary placeholder:text-text-tertiary focus:border-brand focus:outline-none disabled:opacity-50"
        />
        <button
          onClick={handleSend}
          disabled={disabled || !value.trim()}
          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[10px] bg-brand text-white transition-colors hover:bg-brand-dark disabled:opacity-40 disabled:hover:bg-brand"
        >
          <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M6 12 3.269 3.125A59.769 59.769 0 0 1 21.485 12 59.768 59.768 0 0 1 3.27 20.875L5.999 12Zm0 0h7.5"
            />
          </svg>
        </button>
      </div>
    </div>
  );
}
