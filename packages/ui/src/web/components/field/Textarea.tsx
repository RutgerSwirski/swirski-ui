"use client";

import { namedComponent } from "../../../shared/contracts";
import { forwardRef, TextareaHTMLAttributes } from "react";
import { useFieldControl } from "../../system/field";
import { cn, swirskiAttrs } from "../../system";

export type TextareaVariant = "default" | "filled";
export type TextareaSize = "sm" | "md" | "lg";
export type TextareaTone = "default" | "danger";

export type TextareaProps = {
  variant?: TextareaVariant;
  size?: TextareaSize;
  tone?: TextareaTone;
} & TextareaHTMLAttributes<HTMLTextAreaElement>;

const sizeStyles: Record<TextareaSize, string> = {
  sm: "min-h-24 px-[calc(3*var(--sw-spacing-unit,0.25rem))] py-[calc(2*var(--sw-spacing-unit,0.25rem))] text-sm",
  md: "min-h-28 px-[calc(4*var(--sw-spacing-unit,0.25rem))] py-[calc(3*var(--sw-spacing-unit,0.25rem))] text-base",
  lg: "min-h-36 px-[calc(5*var(--sw-spacing-unit,0.25rem))] py-[calc(4*var(--sw-spacing-unit,0.25rem))] text-lg",
};

const toneStyles: Record<TextareaTone, string> = {
  default: "border-[color:var(--sw-color-border,var(--sw-color-ink))]",
  danger: "border-[color:var(--sw-color-red)]",
};

export const Textarea = /* @__PURE__ */ namedComponent("Textarea", () => forwardRef<HTMLTextAreaElement, TextareaProps>(
  (
    { className, variant = "default", size: sizeProp, tone: toneProp, ...props },
    ref,
  ) => {
    const { size: inheritedSize, readOnly, ...field } = useFieldControl(props);
    const size = sizeProp ?? inheritedSize ?? "md";
    const invalid = field["aria-invalid"] !== undefined && field["aria-invalid"] !== false && field["aria-invalid"] !== "false";
    const tone = toneProp ?? (invalid ? "danger" : "default");
    return (
      <textarea
        ref={ref}
        className={cn(
          "w-full resize-y rounded-[var(--sw-field-radius,var(--sw-radius-sm,0px))] border-[length:var(--sw-border-width)] font-bold text-[var(--sw-color-ink)] shadow-[var(--sw-field-shadow,calc(4px*var(--sw-shadow-scale,1))_calc(4px*var(--sw-shadow-scale,1))_0_var(--sw-color-shadow))] outline-none sw-motion-shift transition-all duration-[var(--sw-motion-fast,150ms)] ease-[var(--sw-motion-ease,cubic-bezier(0.4,0,0.2,1))] placeholder:text-[color:var(--sw-color-muted)] hover:shadow-[calc(6px*var(--sw-shadow-scale,1))_calc(6px*var(--sw-shadow-scale,1))_0_var(--sw-color-shadow)] focus:-translate-y-0.5 focus:shadow-[var(--sw-field-focus-shadow,6px_6px_0_var(--sw-color-focus))] focus:hover:shadow-[var(--sw-field-focus-shadow,6px_6px_0_var(--sw-color-focus))] disabled:cursor-not-allowed disabled:bg-[var(--sw-color-disabled,var(--sw-color-paper))] disabled:text-[color:var(--sw-color-on-disabled,var(--sw-color-muted))] read-only:bg-[var(--sw-color-paper)] disabled:hover:shadow-[calc(4px*var(--sw-shadow-scale,1))_calc(4px*var(--sw-shadow-scale,1))_0_var(--sw-color-shadow)]",
          variant === "default"
            ? "bg-[var(--sw-color-surface)]"
            : "bg-[var(--sw-color-paper)]",
          sizeStyles[size],
          toneStyles[tone],
          className,
        )}
        {...swirskiAttrs("textarea", { size, tone, variant })}
        {...props}
          {...field}
          readOnly={readOnly}
      />
    );
  },
));
