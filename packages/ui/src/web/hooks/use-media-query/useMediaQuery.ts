"use client";

import { useCallback, useSyncExternalStore } from "react";

type Query = {
  media: MediaQueryList;
  listeners: Set<() => void>;
  remove: () => void;
};

const queries = new Map<string, Query>();

function match(query: string) {
  try {
    return window.matchMedia?.(query);
  } catch {
    return undefined;
  }
}

function subscribe(query: string, listener: () => void) {
  let entry = queries.get(query);
  if (!entry) {
    const media = match(query);
    if (!media) return () => {};
    const listeners = new Set<() => void>();
    const changed = () => listeners.forEach((notify) => notify());
    const modern = typeof media.addEventListener === "function";
    if (modern) media.addEventListener("change", changed);
    else media.addListener?.(changed);
    entry = {
      media,
      listeners,
      remove: () => {
        if (modern) media.removeEventListener("change", changed);
        else media.removeListener?.(changed);
      },
    };
    queries.set(query, entry);
  }
  const { listeners, remove } = entry;
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
    if (!listeners.size) {
      remove();
      queries.delete(query);
    }
  };
}

/** Track a CSS media query. Returns the initial value on the server and during hydration. */
export function useMediaQuery(query: string, initialValue = false) {
  const listen = useCallback((listener: () => void) => subscribe(query, listener), [query]);
  const snapshot = useCallback(() => queries.get(query)?.media.matches ?? initialValue, [query, initialValue]);
  return useSyncExternalStore(listen, snapshot, () => initialValue);
}
