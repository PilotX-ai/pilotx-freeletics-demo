/** Lightweight inline markdown → HTML (bold, italic, code, links). */
export function renderInlineMarkdown(text: string): string {
  return text
    .replace(/`([^`]+)`/g, '<code class="text-[0.85em] px-1 py-0.5 rounded bg-surface-secondary font-mono">$1</code>')
    .replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>")
    .replace(/\*([^*]+)\*/g, "<em>$1</em>")
    .replace(
      /\[([^\]]+)\]\(([^)]+)\)/g,
      '<a href="$2" target="_blank" rel="noopener" class="text-brand underline">$1</a>'
    );
}
