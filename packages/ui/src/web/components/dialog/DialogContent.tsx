"use client";

import { namedComponent } from "../../../shared/contracts";
import type { HTMLAttributes } from "react";
import { forwardRef, useRef } from "react";
import { createPortal } from "react-dom";
import { cn, composeRefs, swirskiAttrs } from "../../system";
import { OverlayParentContext, useModalOverlay } from "../../system/overlay";
import { usePortalRoot } from "../../hooks/use-portal-root/usePortalRoot";
import { useDialog } from "./DialogContext";
import type { DialogSize, DialogTone, DialogVariant } from "./dialog-types";
import { dialogContentSizeStyles } from "./dialog-utils";

export type DialogContentProps = {
  variant?: DialogVariant;
  size?: DialogSize;
  /** @deprecated Omit this prop. The component uses the only supported value by default. */
  tone?: DialogTone;
} & HTMLAttributes<HTMLDivElement>;

export function createDialogContent(initialFocusSelector?: string) {
  const alert = initialFocusSelector !== undefined;
  return forwardRef<HTMLDivElement, DialogContentProps>(
  function DialogContent(
    {
      className,
      children,
      variant: variantProp,
      size: sizeProp,
      tone: toneProp,
      ...props
    },
    ref,
  ) {
    const styles = useDialog();
    const variant = variantProp ?? styles.variant ?? "default";
    const size = sizeProp ?? styles.size ?? "md";
    const tone = toneProp ?? styles.tone ?? "default";
    const { describedById, labelledById, open, setOpen } = styles;
    const portalRoot = usePortalRoot();
    const contentRef = useRef<HTMLDivElement>(null);

    useModalOverlay({
      contentRef,
      dismissOnBackdrop: !alert,
      initialFocusSelector,
      onEscape: () => setOpen(false),
      open: open && Boolean(portalRoot),
    });

    if (!open || !portalRoot) {
      return null;
    }

    return createPortal(
      <div className="fixed inset-0 z-50 grid place-items-center bg-[var(--sw-color-overlay,rgba(0,0,0,0.45))] p-[calc(4*var(--sw-spacing-unit,0.25rem))]">
        <div
          aria-hidden="true"
          data-swirski-backdrop=""
          className="absolute inset-0"
        />
        <div
          ref={composeRefs(contentRef, ref)}
          className={cn(
            "relative z-10 w-full rounded-[var(--sw-radius-lg,0px)] border-[length:var(--sw-border-width)] border-[color:var(--sw-color-border,var(--sw-color-ink))] bg-[var(--sw-color-surface)] text-[var(--sw-color-ink)]",
            dialogContentSizeStyles[size],
            variant === "compact" ? "shadow-[calc(8px*var(--sw-shadow-scale,1))_calc(8px*var(--sw-shadow-scale,1))_0_var(--sw-color-shadow)]" : "shadow-[calc(12px*var(--sw-shadow-scale,1))_calc(12px*var(--sw-shadow-scale,1))_0_var(--sw-color-shadow)]",
            className,
          )}
          role="dialog"
          aria-modal="true"
          aria-labelledby={labelledById ?? props["aria-labelledby"]}
          aria-describedby={describedById ?? props["aria-describedby"]}
          tabIndex={-1}
          data-state="open"
          {...swirskiAttrs("dialog-content", { size, tone, variant })}
          {...props}
          {...(alert ? { role: "alertdialog", "aria-modal": true, tabIndex: -1 } : undefined)}
        >
          <OverlayParentContext.Provider value={contentRef}>
            {children}
          </OverlayParentContext.Provider>
        </div>
      </div>,
      portalRoot,
    );
  },
  );
}

export const DialogContent = /* @__PURE__ */ namedComponent("DialogContent", () => createDialogContent());
