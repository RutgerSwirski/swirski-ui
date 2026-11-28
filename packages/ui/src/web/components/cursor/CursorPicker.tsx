"use client";

import { namedComponent } from "../../../shared/contracts";
import { HTMLAttributes, forwardRef } from "react";
import { cn, swirskiAttrs } from "../../system";
import { useSwirskiCursor } from "./CursorProvider";
import { getSwirskiCursor } from "./cursors";

export type CursorPickerProps = {
  buttonTabIndex?: number;
  label?: string;
  showLabels?: boolean;
  /** @deprecated Omit this prop. The component uses the only supported value by default. */
  variant?: "default";
  /** @deprecated Omit this prop. The component uses the only supported value by default. */
  size?: "md";
  /** @deprecated Omit this prop. The component uses the only supported value by default. */
  tone?: "default";
} & HTMLAttributes<HTMLDivElement>;

export const CursorPicker = /* @__PURE__ */ namedComponent("CursorPicker", () => forwardRef<HTMLDivElement, CursorPickerProps>(
  function CursorPicker(
    {
      buttonTabIndex,
      className,
      label = "Cursor",
      showLabels = true,
      onKeyDown,
      variant = "default",
      size = "md",
      tone = "default",
      ...props
    },
    ref,
  ) {
    const { cursorId, cursors, setCursor } = useSwirskiCursor();
    const selectedIndex = cursors.findIndex(({ id }) => id === cursorId);

    return (
      <div
        ref={ref}
        aria-label={label}
        className={cn(
          "inline-flex flex-wrap gap-2 border-[length:var(--sw-border-width)] border-[color:var(--sw-color-border,#000)] bg-[var(--sw-color-paper)] p-2 shadow-[calc(6px*var(--sw-shadow-scale,1))_calc(6px*var(--sw-shadow-scale,1))_0_var(--sw-color-shadow)]",
          className,
        )}
        role="radiogroup"
        onKeyDown={(event) => {
          onKeyDown?.(event);
          if (event.defaultPrevented) return;
          const radios = Array.from(event.currentTarget.querySelectorAll<HTMLButtonElement>('[role="radio"]'));
          const index = radios.indexOf(event.target as HTMLButtonElement);
          if (index < 0) return;
          const direction = event.key === "ArrowRight" || event.key === "ArrowDown" ? 1
            : event.key === "ArrowLeft" || event.key === "ArrowUp" ? -1 : 0;
          if (!direction) return;
          event.preventDefault();
          const next = (index + direction + radios.length) % radios.length;
          setCursor(cursors[next].id);
          radios[next].focus();
        }}
        {...swirskiAttrs("cursor-picker", { size, tone, variant })}
        {...props}
      >
        {cursors.map((cursor, index) => {
          const isSelected = cursor.id === cursorId;

          return (
            <button
              aria-checked={isSelected}
              aria-label={cursor.name}
              className={cn(
                "group relative flex min-h-14 min-w-14 items-center gap-2 border-[length:var(--sw-border-width)] border-[color:var(--sw-color-border,#000)] bg-[var(--sw-color-surface)] px-3 py-2 text-left sw-motion-shift transition-all duration-[var(--sw-motion-fast,150ms)] ease-[var(--sw-motion-ease,cubic-bezier(0.4,0,0.2,1))]",
                "hover:-translate-y-1 hover:shadow-[calc(5px*var(--sw-shadow-scale,1))_calc(5px*var(--sw-shadow-scale,1))_0_var(--sw-color-shadow)]",
                "focus-visible:outline focus-visible:outline-4 focus-visible:outline-offset-2 focus-visible:outline-[var(--sw-color-focus)]",
                isSelected
                  ? "translate-x-1 translate-y-1 shadow-none"
                  : "shadow-[calc(4px*var(--sw-shadow-scale,1))_calc(4px*var(--sw-shadow-scale,1))_0_var(--sw-color-shadow)]",
              )}
              key={cursor.id}
              onClick={() => setCursor(cursor.id)}
              role="radio"
              style={{
                backgroundColor: isSelected ? cursor.swatch : undefined,
              }}
              tabIndex={buttonTabIndex ?? (index === Math.max(selectedIndex, 0) ? 0 : -1)}
              title={cursor.description}
              type="button"
            >
              <span
                aria-hidden="true"
                className="block size-8 shrink-0 bg-contain bg-center bg-no-repeat"
                style={{ backgroundImage: `url("${cursor.preview}")` }}
              />

              {showLabels ? (
                <span
                  className={cn(
                    "pr-1 font-black uppercase leading-none tracking-normal text-[color:var(--sw-color-ink)]",
                    isSelected && getSwirskiCursor(cursor.id)?.swatch !== cursor.swatch &&
                      "bg-[var(--sw-color-surface)] px-1",
                  )}
                >
                  {cursor.name}
                </span>
              ) : null}
            </button>
          );
        })}
      </div>
    );
  },
));
