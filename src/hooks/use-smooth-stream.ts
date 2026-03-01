import { useState, useEffect, useRef } from "react";

/**
 * Smoothly reveals text character by character.
 * Adapted from Suna's streaming pattern.
 */
export function useSmoothStream(fullText: string, charsPerFrame = 10, intervalMs = 16) {
  const [displayed, setDisplayed] = useState("");
  const indexRef = useRef(0);
  const prevTextRef = useRef("");

  useEffect(() => {
    // If the full text changed, pick up from where we left off
    if (fullText !== prevTextRef.current) {
      prevTextRef.current = fullText;
    }

    if (indexRef.current >= fullText.length) return;

    const timer = setInterval(() => {
      indexRef.current = Math.min(indexRef.current + charsPerFrame, fullText.length);
      setDisplayed(fullText.slice(0, indexRef.current));

      if (indexRef.current >= fullText.length) {
        clearInterval(timer);
      }
    }, intervalMs);

    return () => clearInterval(timer);
  }, [fullText, charsPerFrame, intervalMs]);

  // Reset when fullText is empty (new stream)
  useEffect(() => {
    if (fullText === "") {
      indexRef.current = 0;
      prevTextRef.current = "";
      setDisplayed("");
    }
  }, [fullText]);

  const isStreaming = indexRef.current < fullText.length;

  return { displayed, isStreaming };
}
