"use client";

import { Dispatch, SetStateAction, useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";

export type UseLocalStorageOptions<T> = {
  serialize?: (value: T) => string;
  deserialize?: (value: string) => T;
};

type Listener = (raw: string | null) => void;
const subscriptions = new Map<string, Set<Listener>>();
const useCommitEffect = typeof window === "undefined" ? useEffect : useLayoutEffect;

function storage() {
  try {
    return window.localStorage;
  } catch {
    return undefined;
  }
}

function read(key: string) {
  try {
    return storage()?.getItem(key) ?? null;
  } catch {
    return null;
  }
}

function publish(key: string, raw: string | null, origin?: Listener) {
  for (const listener of subscriptions.get(key) ?? []) {
    if (listener !== origin) listener(raw);
  }
}

function onStorage(event: StorageEvent) {
  const local = storage();
  if (!local || event.storageArea !== local) return;
  if (event.key !== null) publish(event.key, event.newValue);
  else for (const key of subscriptions.keys()) publish(key, null);
}

function subscribe(key: string, listener: Listener) {
  if (!subscriptions.size) window.addEventListener("storage", onStorage);
  const listeners = subscriptions.get(key) ?? new Set<Listener>();
  subscriptions.set(key, listeners);
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
    if (!listeners.size) subscriptions.delete(key);
    if (!subscriptions.size) window.removeEventListener("storage", onStorage);
  };
}

/** Persist a value in browser storage. Returns the value, setter, and reset action. */
export function useLocalStorage<T>(
  key: string,
  defaultValue: T,
  options: UseLocalStorageOptions<T> = {},
): [T, Dispatch<SetStateAction<T>>, () => void] {
  const serialize = options.serialize ?? JSON.stringify;
  const deserialize = options.deserialize ?? JSON.parse;
  const [state, setState] = useState({ key, value: defaultValue });
  const current = useRef(state);
  const config = useRef({ key, defaultValue, serialize, deserialize });

  useCommitEffect(() => {
    config.current = { key, defaultValue, serialize, deserialize };
  }, [key, defaultValue, serialize, deserialize]);

  const commit = useCallback((value: T) => {
    current.current = { key, value };
    setState(current.current);
  }, [key]);

  const receive = useCallback((raw: string | null) => {
    const { defaultValue, deserialize } = config.current;
    let value = defaultValue;
    if (raw !== null) {
      try {
        value = deserialize(raw);
      } catch {
        // A corrupt or incompatible value does not overwrite storage.
      }
    }
    commit(value);
  }, [commit]);

  useCommitEffect(() => {
    const unsubscribe = subscribe(key, receive);
    receive(read(key));
    return unsubscribe;
  }, [key, receive]);

  const setStoredValue = useCallback<Dispatch<SetStateAction<T>>>((nextValue) => {
    if (config.current.key !== key) return;
    const previous = current.current.key === key ? current.current.value : config.current.defaultValue;
    const resolved = typeof nextValue === "function" ? (nextValue as (value: T) => T)(previous) : nextValue;
    commit(resolved);
    let raw: string;
    try {
      raw = config.current.serialize(resolved);
      if (typeof raw !== "string") return;
    } catch {
      return;
    }
    try {
      storage()?.setItem(key, raw);
    } catch {
      // Same-tab consumers can still use the value if persistence fails.
    }
    publish(key, raw, receive);
  }, [key, commit, receive]);

  const removeValue = useCallback(() => {
    if (config.current.key !== key) return;
    try {
      storage()?.removeItem(key);
    } catch {
      // Reset local state even without browser storage.
    }
    receive(null);
    publish(key, null, receive);
  }, [key, receive]);

  return [state.key === key ? state.value : defaultValue, setStoredValue, removeValue];
}
