"use client";

import { RefObject, useEffect } from "react";

export type UseClickOutsideOptions = {
  enabled?: boolean;
  events?: Array<"mousedown" | "pointerdown" | "touchstart">;
};

const defaultEvents: NonNullable<UseClickOutsideOptions["events"]> = ["pointerdown"];

/** Call a handler for pointer events outside the referenced element. */
export function useClickOutside<T extends HTMLElement>(
  ref: RefObject<T | null>,
  handler: (event: Event) => void,
  options: UseClickOutsideOptions = {},
) {
  const { enabled = true, events = defaultEvents } = options;

  useEffect(() => {
    if (!enabled) {
      return;
    }

    const owner = ref.current?.ownerDocument ?? document;
    const listener = (event: Event) => {
      const element = ref.current;

      if (event.defaultPrevented || !element || event.composedPath().includes(element)) {
        return;
      }

      handler(event);
    };

    events.forEach((eventName) => {
      owner.addEventListener(eventName, listener);
    });

    return () => {
      events.forEach((eventName) => {
        owner.removeEventListener(eventName, listener);
      });
    };
  }, [enabled, events, handler, ref]);
}
