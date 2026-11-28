"use client";

import { Dispatch, SetStateAction, useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";

export type UseControllableStateProps<T> = {
  value?: T;
  defaultValue: T;
  onChange?: (value: T) => void;
};

const useCommitEffect = typeof window === "undefined" ? useEffect : useLayoutEffect;

declare const process: { env: { NODE_ENV?: string } };

function canWarn() {
  try {
    return process.env.NODE_ENV !== "production";
  } catch {
    return false;
  }
}

/** Build a component that accepts either a controlled value or an uncontrolled default. */
export function useControllableState<T>({
  value,
  defaultValue,
  onChange,
}: UseControllableStateProps<T>): [T, Dispatch<SetStateAction<T>>] {
  const [internalValue, setInternalValue] = useState(() => defaultValue);
  const pending = useRef(internalValue);
  const committed = useRef({ value, onChange });
  const warned = useRef(false);

  useCommitEffect(() => {
    if (!warned.current && (committed.current.value === undefined) !== (value === undefined) && canWarn()) {
      warned.current = true;
      console.warn("Swirski useControllableState changed control mode. Keep value defined or undefined for the lifetime of the component.");
    }
    committed.current = { value, onChange };
  }, [value, onChange]);

  const setValue = useCallback<Dispatch<SetStateAction<T>>>((nextValue) => {
    const { value, onChange } = committed.current;
    const previous = value === undefined ? pending.current : value;
    const resolved = typeof nextValue === "function" ? (nextValue as (value: T) => T)(previous) : nextValue;
    if (value === undefined) {
      // Resolve once at dispatch so batched calls accumulate and React can replay
      // the state update without replaying the caller's function or callback.
      pending.current = resolved;
      setInternalValue(() => resolved);
    }
    onChange?.(resolved);
  }, []);

  return [value === undefined ? internalValue : value, setValue];
}
