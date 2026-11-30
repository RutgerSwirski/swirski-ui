import { cn, disabledInteractiveStyles, focusVisibleStyles } from "../../system";
import type { SelectSize, SelectVariant } from "./select-types";
import { triggerSizeStyles } from "./select-utils";

export const selectChevronClass = "grid size-6 shrink-0 place-items-center border-2 border-[color:var(--sw-color-border,var(--sw-color-ink))] bg-[var(--sw-color-yellow)] text-[color:var(--sw-color-on-yellow)] leading-none";

export function selectControlClass(size: SelectSize, variant: SelectVariant, invalid: boolean, className?: string) {
  return cn(
    "flex w-full items-center justify-between gap-3 rounded-[var(--sw-field-radius,var(--sw-radius-sm,0px))] border-[length:var(--sw-border-width)] text-left font-black uppercase text-[var(--sw-color-ink)] shadow-[var(--sw-field-shadow,calc(4px*var(--sw-shadow-scale,1))_calc(4px*var(--sw-shadow-scale,1))_0_var(--sw-color-shadow))] outline-none sw-motion-shift transition-all duration-[var(--sw-motion-fast,150ms)] ease-[var(--sw-motion-ease,cubic-bezier(0.4,0,0.2,1))] hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-[calc(2px*var(--sw-shadow-scale,1))_calc(2px*var(--sw-shadow-scale,1))_0_var(--sw-color-shadow)] active:translate-x-1 active:translate-y-1 disabled:bg-[var(--sw-color-disabled,var(--sw-color-paper))] disabled:text-[color:var(--sw-color-on-disabled,var(--sw-color-muted))] disabled:hover:shadow-[calc(4px*var(--sw-shadow-scale,1))_calc(4px*var(--sw-shadow-scale,1))_0_var(--sw-color-shadow)]",
    invalid ? "border-[color:var(--sw-color-red)]" : "border-[color:var(--sw-color-border,var(--sw-color-ink))]",
    focusVisibleStyles,
    "focus-visible:shadow-[var(--sw-field-focus-shadow,var(--sw-field-shadow,calc(4px*var(--sw-shadow-scale,1))_calc(4px*var(--sw-shadow-scale,1))_0_var(--sw-color-shadow)))]",
    disabledInteractiveStyles,
    variant === "default"
      ? "bg-[var(--sw-color-surface)]"
      : "bg-[var(--sw-color-paper)]",
    triggerSizeStyles[size],
    className,
  );
}
