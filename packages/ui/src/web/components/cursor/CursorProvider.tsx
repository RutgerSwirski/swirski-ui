"use client";

import { namedComponent } from "../../../shared/contracts";
import type { HTMLAttributes, ReactNode } from "react";
import { forwardRef, useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useReducedMotion } from "../../hooks/use-reduced-motion";
import { cn, composeRefs, swirskiAttrs } from "../../system";
import { registerBodyCursor } from "./cursor-body";
import { CursorContext } from "./CursorContext";
import { cursorSelectorStyles } from "./cursor-selectors";
import { getPressedCursorState, type PressedCursorState } from "./cursor-state";
import { getCursorStyle } from "./cursor-style";
import { findCursor, getStoredCursor, storeCursor } from "./cursor-storage";
import { swirskiCursors, type CursorId, type SwirskiCursor } from "./cursors";

export { useSwirskiCursor } from "./CursorContext";

export type CursorProviderProps = {
  children: ReactNode;
  cursors?: SwirskiCursor[];
  cursor?: CursorId;
  defaultCursor?: CursorId;
  onCursorChange?: (cursorId: CursorId) => void;
  storageKey?: string | false;
  /** @deprecated Omit this prop. The component uses the only supported value by default. */
  variant?: "default";
  /** @deprecated Omit this prop. The component uses the only supported value by default. */
  size?: "md";
  /** @deprecated Omit this prop. The component uses the only supported value by default. */
  tone?: "default";
} & HTMLAttributes<HTMLDivElement>;

export const CursorProvider = /* @__PURE__ */ namedComponent("CursorProvider", () => forwardRef<HTMLDivElement, CursorProviderProps>(
  function CursorProvider(
    {
      children,
      className,
      cursors = swirskiCursors,
      cursor,
      defaultCursor = "bolt",
      onCursorChange,
      storageKey = "swirski-cursor",
      variant = "default",
      size = "md",
      tone = "default",
      onPointerDownCapture,
      style,
      ...props
    },
    ref,
  ) {
    const isControlled = cursor !== undefined;
    const root = useRef<HTMLDivElement>(null);
    const rootRef = useMemo(() => composeRefs(root, ref), [ref]);
    const reducedMotion = useReducedMotion();

    const [selectedCursor, setSelectedCursor] = useState<CursorId>(() => {
      return defaultCursor;
    });

    const [pressedCursor, setPressedCursor] =
      useState<PressedCursorState | null>(null);

    useEffect(() => {
      if (isControlled) {
        return;
      }

      const storedCursor = getStoredCursor(storageKey, cursors);

      if (storedCursor) {
        setSelectedCursor(storedCursor);
      }
    }, [cursors, isControlled, storageKey]);

    useEffect(() => {
      const ownerWindow = root.current?.ownerDocument.defaultView;
      if (reducedMotion) {
        if (pressedCursor) setPressedCursor(null);
        return;
      }
      if (!pressedCursor || !ownerWindow) {
        return;
      }

      const releaseCursor = () => {
        setPressedCursor(null);
      };

      ownerWindow.addEventListener("pointerup", releaseCursor);
      ownerWindow.addEventListener("pointercancel", releaseCursor);
      ownerWindow.addEventListener("blur", releaseCursor);
      ownerWindow.addEventListener("contextmenu", releaseCursor);

      return () => {
        ownerWindow.removeEventListener("pointerup", releaseCursor);
        ownerWindow.removeEventListener("pointercancel", releaseCursor);
        ownerWindow.removeEventListener("blur", releaseCursor);
        ownerWindow.removeEventListener("contextmenu", releaseCursor);
      };
    }, [pressedCursor, reducedMotion]);

    const cursorId = cursor ?? selectedCursor;

    const activeCursor = useMemo(() => {
      return findCursor(cursors, cursorId);
    }, [cursors, cursorId]);

    const setCursor = useCallback(
      (nextCursor: CursorId) => {
        const cursorExists = cursors.some((cursor) => cursor.id === nextCursor);

        if (!cursorExists) {
          return;
        }

        if (!isControlled) {
          setSelectedCursor(nextCursor);
        }

        storeCursor(storageKey, nextCursor);
        onCursorChange?.(nextCursor);
      },
      [cursors, isControlled, onCursorChange, storageKey],
    );

    const value = useMemo(
      () => ({
        cursor: activeCursor,
        cursorId: activeCursor.id,
        cursors,
        setCursor,
      }),
      [activeCursor, cursors, setCursor],
    );

    const cursorStyle = useMemo(() => {
      return getCursorStyle(activeCursor);
    }, [activeCursor]);

    const bodyCursor = useRef({ id: activeCursor.id, style: cursorStyle });
    const applyBodyCursor = useRef<(() => void) | undefined>(undefined);
    useEffect(() => {
      const body = root.current?.ownerDocument.body;
      if (!body) return;
      const subscription = registerBodyCursor(body, bodyCursor.current);
      applyBodyCursor.current = subscription.apply;
      return () => {
        applyBodyCursor.current = undefined;
        subscription.release();
      };
    }, []);
    useEffect(() => {
      Object.assign(bodyCursor.current, { id: activeCursor.id, style: cursorStyle });
      applyBodyCursor.current?.();
    }, [activeCursor.id, cursorStyle]);

    return (
      <CursorContext.Provider value={value}>
        <style>{cursorSelectorStyles}</style>

        <div
          ref={rootRef}
          className={cn("min-h-full", className)}
          data-swirski-cursor={activeCursor.id}
          data-swirski-cursor-pressed={pressedCursor ? "true" : undefined}
          data-swirski-cursor-pressed-state={pressedCursor ?? undefined}
          {...swirskiAttrs("cursor-provider", { size, tone, variant })}
          style={{ ...cursorStyle, ...style }}
          onPointerDownCapture={(event) => {
            onPointerDownCapture?.(event);

            const target = event.target as Element;
            if (!event.defaultPrevented && !reducedMotion && event.pointerType === "mouse" &&
                !target.closest?.("[data-swirski-reduce-motion]") &&
                target.closest?.('[data-swirski-component="cursor-provider"]') === event.currentTarget) {
              setPressedCursor(getPressedCursorState(event.target));
            }
          }}
          {...props}
        >
          {children}
        </div>
      </CursorContext.Provider>
    );
  },
));
