import { forwardRef, type HTMLAttributes } from "react";
import { cn, swirskiAttrs } from "../../system/presentation";

export type EmptyStateProps = HTMLAttributes<HTMLDivElement>;
export type EmptyStateIconProps = HTMLAttributes<HTMLSpanElement>;
export type EmptyStateTitleProps = HTMLAttributes<HTMLHeadingElement> & { as?: "h2" | "h3" | "h4" | "h5" | "h6" };
export type EmptyStateDescriptionProps = HTMLAttributes<HTMLParagraphElement>;
export type EmptyStateActionsProps = HTMLAttributes<HTMLDivElement>;

export const EmptyState = /* @__PURE__ */ forwardRef<HTMLDivElement, EmptyStateProps>(function EmptyState({ className, ...props }, ref) {
  return <div ref={ref} className={cn("grid justify-items-center gap-3 p-6 text-center text-[color:var(--sw-color-ink)]", className)} {...swirskiAttrs("empty-state")} {...props} />;
});

export const EmptyStateIcon = /* @__PURE__ */ forwardRef<HTMLSpanElement, EmptyStateIconProps>(function EmptyStateIcon({ className, ...props }, ref) {
  return <span ref={ref} className={cn("inline-flex text-[color:var(--sw-color-blue-text)]", className)} {...swirskiAttrs("empty-state-icon")} {...props} aria-hidden="true" />;
});

export const EmptyStateTitle = /* @__PURE__ */ forwardRef<HTMLHeadingElement, EmptyStateTitleProps>(function EmptyStateTitle({ as: Component = "h2", className, ...props }, ref) {
  return <Component ref={ref} className={cn("font-[family-name:var(--sw-font-heading)] text-xl font-black", className)} {...swirskiAttrs("empty-state-title")} {...props} />;
});

export const EmptyStateDescription = /* @__PURE__ */ forwardRef<HTMLParagraphElement, EmptyStateDescriptionProps>(function EmptyStateDescription({ className, ...props }, ref) {
  return <p ref={ref} className={cn("max-w-prose text-sm text-[color:var(--sw-color-muted)]", className)} {...swirskiAttrs("empty-state-description")} {...props} />;
});

export const EmptyStateActions = /* @__PURE__ */ forwardRef<HTMLDivElement, EmptyStateActionsProps>(function EmptyStateActions({ className, ...props }, ref) {
  return <div ref={ref} className={cn("flex flex-wrap justify-center gap-2", className)} {...swirskiAttrs("empty-state-actions")} {...props} />;
});
