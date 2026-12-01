import { cn, disabledInteractiveStyles, focusVisibleStyles } from "../../system";
import type { PaginationSize, PaginationTone, PaginationVariant } from "./Pagination";

const sizeStyles: Record<PaginationSize, string> = {
  sm: "min-h-9 min-w-9 px-2 py-1 text-xs",
  md: "min-h-10 min-w-10 px-3 py-2 text-xs",
  lg: "min-h-12 min-w-12 px-4 py-3 text-sm",
};

const activeToneStyles: Record<PaginationTone, string> = {
  blue: "bg-[var(--sw-color-blue)] text-[color:var(--sw-color-on-blue)]",
  yellow: "bg-[var(--sw-color-yellow)] text-[color:var(--sw-color-on-yellow)]",
  black: "bg-[var(--sw-color-ink)] text-[var(--sw-color-surface)]",
};


export function paginationControlClass(size: PaginationSize, tone: PaginationTone, variant: PaginationVariant, active: boolean, className?: string) {
  return cn(
    "border-[length:var(--sw-border-width)] border-[color:var(--sw-color-border,var(--sw-color-ink))] font-black uppercase shadow-[var(--sw-shadow-sm)] outline-none sw-motion-shift transition-all duration-[var(--sw-motion-fast,150ms)] ease-[var(--sw-motion-ease,cubic-bezier(0.4,0,0.2,1))] hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-none active:translate-x-1 active:translate-y-1 disabled:bg-[var(--sw-color-disabled,#e5e5e5)] disabled:text-[color:var(--sw-color-on-disabled,rgba(0,0,0,0.4))] disabled:hover:shadow-[var(--sw-shadow-sm)]",
    focusVisibleStyles,
    disabledInteractiveStyles,
    sizeStyles[size],
    active ? activeToneStyles[tone] : "bg-[var(--sw-color-surface)]",
    variant === "compact" && "shadow-none disabled:hover:shadow-none",
    className,
  );
}
