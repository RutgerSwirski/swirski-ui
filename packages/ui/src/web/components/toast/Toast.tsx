"use client";

import { namedComponent } from "../../../shared/contracts";
import { forwardRef, useCallback, useLayoutEffect, useRef, type ButtonHTMLAttributes, type CSSProperties, type HTMLAttributes } from "react";
import { createPortal } from "react-dom";
import { cn, focusVisibleStyles, swirskiAttrs } from "../../system";
import { usePortalRoot } from "../../hooks/use-portal-root/usePortalRoot";

import { Button } from "../button";
import { useToastActions, useToastState, type ToastSize, type ToastTone, type ToastType, type ToastVariant } from "./toast-state";
import { useToastTimer } from "./use-toast-timer";

export { ToastProvider, useToast, useToastActions } from "./toast-state";
export type { ToastAction, ToastActions, ToastInput, ToastItem, ToastMessage, ToastPromiseMessages, ToastProviderProps, ToastSize, ToastTone, ToastType, ToastVariant } from "./toast-state";

const toneStyles: Record<ToastTone, string> = {
  blue: "bg-[var(--sw-color-blue)] text-[color:var(--sw-color-on-blue)]",
  yellow: "bg-[var(--sw-color-yellow)] text-[color:var(--sw-color-on-yellow)]",
  red: "bg-[var(--sw-color-red)] text-[color:var(--sw-color-on-red)]",
  white: "bg-[var(--sw-color-surface)] text-[color:var(--sw-color-ink)]",
};

const semanticStyles: Record<ToastType, string> = {
  success: "bg-[var(--sw-color-success,var(--sw-color-surface))] text-[color:var(--sw-color-on-success,var(--sw-color-ink))]",
  error: toneStyles.red,
  warning: "bg-[var(--sw-color-warning,var(--sw-color-yellow))] text-[color:var(--sw-color-on-warning,var(--sw-color-on-yellow))]",
  info: "bg-[var(--sw-color-information,var(--sw-color-blue))] text-[color:var(--sw-color-on-information,var(--sw-color-on-blue))]",
  loading: toneStyles.white,
  neutral: toneStyles.white,
};

export type ToastProps = HTMLAttributes<HTMLDivElement> & {
  variant?: ToastVariant;
  size?: ToastSize;
  tone?: ToastTone;
  type?: ToastType;
};

const sizeStyles: Record<ToastSize, string> = {
  sm: "p-[calc(3*var(--sw-spacing-unit,0.25rem))]",
  md: "p-[calc(4*var(--sw-spacing-unit,0.25rem))]",
  lg: "p-[calc(5*var(--sw-spacing-unit,0.25rem))]",
};

export const Toast = /* @__PURE__ */ namedComponent("Toast", () => forwardRef<HTMLDivElement, ToastProps>(function Toast(
  { variant = "solid", size = "md", tone, type, className, ...props },
  ref,
) {
  return (
    <div
      ref={ref}
      className={cn(
        "rounded-[var(--sw-radius-lg,0px)] border-[length:var(--sw-border-width)] border-[color:var(--sw-color-border,#000)] shadow-[calc(6px*var(--sw-shadow-scale,1))_calc(6px*var(--sw-shadow-scale,1))_0_var(--sw-color-shadow)]",
        sizeStyles[size],
        variant === "solid" ? tone ? toneStyles[tone] : type ? semanticStyles[type] : toneStyles.yellow : "bg-[var(--sw-color-surface)] text-[color:var(--sw-color-ink)]",
        className,
      )}
      role="status"
      data-type={type}
      {...swirskiAttrs("toast", { size, tone: tone ?? (type ? undefined : "yellow"), variant })}
      {...props}
    />
  );
}));

export type ToastTitleProps = HTMLAttributes<HTMLHeadingElement> & {
  /** @deprecated This only sets a data attribute. Omit it for built-in styling, or use className or style to customize. */
  variant?: ToastVariant;
  /** @deprecated This only sets a data attribute. Omit it for built-in styling, or use className or style to customize. */
  size?: ToastSize;
  /** @deprecated This only sets a data attribute. Omit it for built-in styling, or use className or style to customize. */
  tone?: ToastTone;
};

export const ToastTitle = /* @__PURE__ */ namedComponent("ToastTitle", () => forwardRef<HTMLHeadingElement, ToastTitleProps>(
  function ToastTitle(
    { className, variant = "solid", size = "md", tone = "yellow", ...props },
    ref,
  ) {
    return (
      <h3
        ref={ref}
        className={cn("font-black uppercase", className)}
        {...swirskiAttrs("toast-title", { size, tone, variant })}
        {...props}
      />
    );
  },
));

export type ToastDescriptionProps = HTMLAttributes<HTMLParagraphElement> & {
  /** @deprecated This only sets a data attribute. Omit it for built-in styling, or use className or style to customize. */
  variant?: ToastVariant;
  /** @deprecated This only sets a data attribute. Omit it for built-in styling, or use className or style to customize. */
  size?: ToastSize;
  /** @deprecated This only sets a data attribute. Omit it for built-in styling, or use className or style to customize. */
  tone?: ToastTone;
};

export const ToastDescription = /* @__PURE__ */ namedComponent("ToastDescription", () => forwardRef<
  HTMLParagraphElement,
  ToastDescriptionProps
>(function ToastDescription(
  { className, variant = "solid", size = "md", tone = "yellow", ...props },
  ref,
) {
  return (
    <p
      ref={ref}
      className={cn("mt-1 text-sm font-bold leading-5", className)}
      {...swirskiAttrs("toast-description", { size, tone, variant })}
      {...props}
    />
  );
}));

export type ToastCloseProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  /** @deprecated This only sets a data attribute. Omit it for built-in styling, or use className or style to customize. */
  variant?: ToastVariant;
  /** @deprecated This only sets a data attribute. Omit it for built-in styling, or use className or style to customize. */
  size?: ToastSize;
  /** @deprecated This only sets a data attribute. Omit it for built-in styling, or use className or style to customize. */
  tone?: ToastTone;
};

export const ToastClose = /* @__PURE__ */ namedComponent("ToastClose", () => forwardRef<HTMLButtonElement, ToastCloseProps>(
  function ToastClose(
    { className, variant = "solid", size = "md", tone = "yellow", ...props },
    ref,
  ) {
    return (
      <button
        ref={ref}
        className={cn("ml-auto shrink-0 self-start font-black uppercase underline", focusVisibleStyles, className)}
        type="button"
        {...swirskiAttrs("toast-close", { size, tone, variant })}
        {...props}
      />
    );
  },
));

export type ToastPosition = "top-left" | "top-center" | "top-right" | "bottom-left" | "bottom-center" | "bottom-right";

export type ToastViewportProps = {
  position?: ToastPosition;
  gap?: CSSProperties["gap"];
  /** @deprecated This only sets a data attribute. Omit it for built-in styling, or use className or style to customize. */
  variant?: ToastVariant;
  /** @deprecated This only sets a data attribute. Omit it for built-in styling, or use className or style to customize. */
  size?: ToastSize;
  /** @deprecated This only sets a data attribute. Omit it for built-in styling, or use className or style to customize. */
  tone?: ToastTone;
} & HTMLAttributes<HTMLDivElement>;

const safeLeft = "max(1rem, env(safe-area-inset-left))";
const safeRight = "max(1rem, env(safe-area-inset-right))";
const safeTop = "max(1rem, env(safe-area-inset-top))";
const safeBottom = "max(1rem, env(safe-area-inset-bottom))";

function ToastRow({ entry, fallback, variant, size, tone, owner }: {
  entry: ReturnType<typeof useToastState>["visible"][number];
  fallback: number;
  variant: ToastVariant;
  size: ToastSize;
  tone?: ToastTone;
  owner: Document;
}) {
  const { expire } = useToastState();
  const { id, sequence, revision } = entry;
  const { removeToast } = useToastActions();
  const ref = useRef<HTMLDivElement>(null);
  const previous = useRef<HTMLElement | null>(null);
  const dismiss = useCallback(() => expire(id, sequence, revision), [expire, id, revision, sequence]);
  const duration = entry.duration ?? (entry.timed && entry.type !== "loading" && !entry.action ? fallback : 0);
  const pause = useToastTimer(owner, duration, `${sequence}:${revision}`, dismiss);

  useLayoutEffect(() => {
    const node = ref.current;
    if (!node?.matches(":focus-within")) pause("focus", false);
    if (typeof owner.elementFromPoint === "function" && !node?.matches(":hover")) pause("hover", false);
  });

  useLayoutEffect(() => {
    const node = ref.current;
    return () => {
      const target = previous.current;
      if (node?.matches(":focus-within") && target?.isConnected &&
          target.ownerDocument === owner && typeof target.focus === "function" &&
          !target.matches(":disabled") && !target.closest("[inert]")) {
        target.focus({ preventScroll: true });
      }
    };
  }, [owner]);

  return <Toast ref={ref} role="group" aria-label="Notification" className="pointer-events-auto min-w-0 wrap-anywhere"
    type={entry.type} tone={entry.tone ?? (entry.type ? undefined : tone)} variant={variant} size={size}
    onPointerEnter={(event) => { if (event.pointerType !== "touch") pause("hover", true); }}
    onPointerLeave={() => pause("hover", false)}
    onPointerCancel={() => pause("hover", false)}
    onFocus={(event) => {
      if (!event.currentTarget.contains(event.relatedTarget)) previous.current = event.relatedTarget as HTMLElement | null;
      pause("focus", true);
    }}
    onBlur={(event) => { if (!event.currentTarget.contains(event.relatedTarget)) pause("focus", false); }}
  >
    <div className="flex items-start gap-3">
      <div className="min-w-0">
        <ToastTitle>{entry.title}</ToastTitle>
        {entry.description != null && <ToastDescription>{entry.description}</ToastDescription>}
        {entry.content}
        {entry.action && <Button size="sm" tone="white" className="mt-2" onClick={() => {
          entry.action?.onClick();
          if (entry.action?.dismiss !== false) dismiss();
        }}>{entry.action.label}</Button>}
      </div>
      <ToastClose aria-label="Dismiss notification" onClick={() => removeToast(id)}>Close</ToastClose>
    </div>
  </Toast>;
}

function announcement(entry: ReturnType<typeof useToastState>["visible"][number]) {
  return entry.announcement ?? [entry.title, entry.description]
    .filter((value) => typeof value === "string" || typeof value === "number").join(". ");
}

export const ToastViewport = /* @__PURE__ */ namedComponent("ToastViewport", () => forwardRef<HTMLDivElement, ToastViewportProps>(
  function ToastViewport(
    { className, variant = "solid", size = "md", tone, position = "bottom-right", gap = 12, style, ...props },
    ref,
  ) {
    const { visible, duration } = useToastState();
    const portalRoot = usePortalRoot();

    if (!portalRoot) return null;
    const [edge, side] = position.split("-");
    const positionStyle: CSSProperties = {
      [edge]: edge === "top" ? safeTop : safeBottom,
      left: side === "left" ? safeLeft : side === "center" ? `calc((100% + ${safeLeft} - ${safeRight}) / 2)` : undefined,
      right: side === "right" ? safeRight : undefined,
      transform: side === "center" ? "translateX(-50%)" : undefined,
      width: `min(20rem, calc(100% - ${safeLeft} - ${safeRight}))`,
      maxHeight: `calc(100dvh - ${safeTop} - ${safeBottom})`,
      gap,
    };

    return createPortal(
      <div
        ref={ref}
        className={cn("pointer-events-none fixed z-40 grid overflow-y-auto p-2", className)}
        style={{ ...positionStyle, ...style }}
        {...swirskiAttrs("toast-viewport", { size, tone: tone ?? "yellow", variant })}
        {...props}
      >
        <div className="sr-only" aria-live="polite" aria-relevant="additions text">
          {visible.filter((entry) => entry.type !== "error").map((entry) => <div key={`${entry.sequence}:${entry.revision}`}>{announcement(entry)}</div>)}
        </div>
        <div className="sr-only" aria-live="assertive" aria-relevant="additions text">
          {visible.filter((entry) => entry.type === "error").map((entry) => <div key={`${entry.sequence}:${entry.revision}`}>{announcement(entry)}</div>)}
        </div>
        {visible.map((entry) => <ToastRow key={entry.id} entry={entry} fallback={duration} variant={variant} size={size} tone={tone} owner={portalRoot.ownerDocument} />)}
      </div>,
      portalRoot,
    );
  },
));
