"use client";

import { useCallback, useEffect, useRef, useState } from "react";

export type UseClipboardOptions = {
  timeout?: number;
};

function copyWithTextarea(value: string) {
  const textarea = document.createElement("textarea");
  const focus = document.activeElement as HTMLElement | null;
  textarea.value = value;
  textarea.setAttribute("readonly", "");
  textarea.style.position = "fixed";
  textarea.style.top = "-9999px";
  document.body.appendChild(textarea);
  try {
    textarea.select();
    if (!document.execCommand?.("copy")) throw new Error("Unable to copy to clipboard.");
  } finally {
    textarea.remove();
    if (focus?.isConnected && document.activeElement !== focus) focus.focus({ preventScroll: true });
  }
}

const idle = { copied: false, error: null };

/** Copy text and expose temporary copied feedback. The default timeout is 1600 ms. */
export function useClipboard({ timeout = 1600 }: UseClipboardOptions = {}) {
  const [status, setStatus] = useState<{ copied: boolean; error: Error | null }>(idle);
  const request = useRef(0);

  useEffect(() => () => { request.current++; }, []);

  useEffect(() => {
    if (!status.copied) return;
    const timeoutId = window.setTimeout(() => setStatus(idle), timeout);
    return () => window.clearTimeout(timeoutId);
  }, [status, timeout]);

  const copy = useCallback(async (value: string) => {
    const id = ++request.current;
    try {
      if (navigator.clipboard) await navigator.clipboard.writeText(value);
      else copyWithTextarea(value);
      if (id === request.current) setStatus({ copied: true, error: null });
    } catch (copyError) {
      const error = copyError instanceof Error ? copyError : new Error("Unable to copy to clipboard.");
      if (id === request.current) setStatus({ copied: false, error });
      throw error;
    }
  }, []);

  const reset = useCallback(() => {
    request.current++;
    setStatus(idle);
  }, []);

  return { ...status, copy, reset };
}
