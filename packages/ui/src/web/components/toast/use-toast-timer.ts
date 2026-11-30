import { useEffect, useRef } from "react";

export function useToastTimer(owner: Document, duration: number, version: string, dismiss: () => void) {
  const interaction = useRef({ hover: false, focus: false });
  const sync = useRef<() => void>(() => {});

  useEffect(() => {
    if (!Number.isFinite(duration) || duration <= 0) return;
    let remaining = duration;
    let started = 0;
    let timer: ReturnType<typeof setTimeout> | undefined;

    const update = () => {
      if (interaction.current.hover || interaction.current.focus || owner.hidden) {
        if (timer !== undefined) {
          clearTimeout(timer);
          timer = undefined;
          remaining = Math.max(0, remaining - Math.max(0, Date.now() - started));
        }
      } else if (timer === undefined) {
        started = Date.now();
        const delay = Math.min(remaining, 2_147_483_647);
        timer = setTimeout(() => {
          timer = undefined;
          remaining -= delay;
          if (remaining <= 0) dismiss();
          else update();
        }, delay);
      }
    };
    sync.current = update;
    owner.addEventListener("visibilitychange", update);
    update();
    return () => {
      clearTimeout(timer);
      owner.removeEventListener("visibilitychange", update);
      sync.current = () => {};
    };
  }, [owner, duration, version, dismiss]);

  return (reason: "hover" | "focus", paused: boolean) => {
    interaction.current[reason] = paused;
    sync.current();
  };
}
