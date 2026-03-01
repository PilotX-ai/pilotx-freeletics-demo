import { useRef, useEffect, useCallback } from "react";

/**
 * Smart auto-scroll: scrolls to bottom when new content arrives,
 * but stops if the user has scrolled up manually.
 * Only auto-scrolls when `enabled` is true (e.g., when chat messages exist).
 */
export function useAutoScroll(deps: unknown[], enabled = true) {
  const containerRef = useRef<HTMLDivElement>(null);
  const userScrolledUp = useRef(false);

  const handleScroll = useCallback(() => {
    const el = containerRef.current;
    if (!el) return;
    const threshold = 80;
    const atBottom = el.scrollHeight - el.scrollTop - el.clientHeight < threshold;
    userScrolledUp.current = !atBottom;
  }, []);

  useEffect(() => {
    if (!enabled || userScrolledUp.current) return;
    const el = containerRef.current;
    if (el) {
      el.scrollTop = el.scrollHeight;
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);

  const scrollToBottom = useCallback(() => {
    const el = containerRef.current;
    if (el) {
      el.scrollTop = el.scrollHeight;
      userScrolledUp.current = false;
    }
  }, []);

  const scrollToTop = useCallback(() => {
    const el = containerRef.current;
    if (el) {
      el.scrollTop = 0;
      userScrolledUp.current = true;
    }
  }, []);

  return { containerRef, handleScroll, scrollToBottom, scrollToTop };
}
