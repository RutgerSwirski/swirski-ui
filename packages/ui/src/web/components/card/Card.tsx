"use client";

import { namedComponent } from "../../../shared/contracts";
import { HTMLAttributes, ReactNode, forwardRef } from "react";
import { CardSizeContext } from "./CardSizeContext";
import type { PolymorphicComponent } from "../../system";
import { Slot, cn, focusVisibleStyles, swirskiAttrs } from "../../system";

export type CardVariant = "elevated" | "flat" | "outline" | "minimal";
export type CardSize = "sm" | "md" | "lg";
export type CardTone = "default" | "white" | "yellow" | "blue" | "black";

export type CardProps = {
  asChild?: boolean;
  children?: ReactNode;
  interactive?: boolean;
  withShadow?: boolean;
  variant?: CardVariant;
  size?: CardSize;
  tone?: CardTone;
} & HTMLAttributes<HTMLElement>;

const base =
  "group relative min-w-0 rounded-[var(--sw-card-radius,var(--sw-radius-lg,0px))] border-[length:var(--sw-border-width)] border-[color:var(--sw-color-border,var(--sw-color-ink))]";

const shadowStyles: Record<CardSize, string> = {
  sm: "shadow-[var(--sw-card-shadow,calc(4px*var(--sw-shadow-scale,1))_calc(4px*var(--sw-shadow-scale,1))_0_var(--sw-color-shadow))]",
  md: "shadow-[var(--sw-card-shadow,calc(8px*var(--sw-shadow-scale,1))_calc(8px*var(--sw-shadow-scale,1))_0_var(--sw-color-shadow))]",
  lg: "shadow-[var(--sw-card-shadow,calc(12px*var(--sw-shadow-scale,1))_calc(12px*var(--sw-shadow-scale,1))_0_var(--sw-color-shadow))]",
};

const toneStyles: Record<CardTone, string> = {
  default: "bg-[var(--sw-color-paper)] text-[color:var(--sw-color-ink)]",
  white: "bg-[var(--sw-color-surface)] text-[color:var(--sw-color-ink)]",
  yellow: "bg-[var(--sw-color-yellow)] text-[color:var(--sw-color-on-yellow)]",
  blue: "bg-[var(--sw-color-blue)] text-[color:var(--sw-color-on-blue)]",
  black: "bg-[var(--sw-color-ink)] text-[var(--sw-color-surface)]",
};

const variantStyles: Record<CardVariant, string> = {
  elevated: "",
  flat: "shadow-none",
  outline: "bg-transparent shadow-none",
  minimal: "border-0 bg-transparent shadow-none",
};

const outlineToneStyles: Partial<Record<CardTone, string>> = {
  blue: "text-[color:var(--sw-color-blue-text)]",
  yellow: "text-[color:var(--sw-color-yellow-text)]",
};

const interactiveStyles =
  "sw-motion-shift transition-all duration-[var(--sw-motion-fast,150ms)] ease-[var(--sw-motion-ease,cubic-bezier(0.4,0,0.2,1))] hover:-translate-y-2 active:translate-y-2";

const interactiveShadowStyles =
  "hover:shadow-[var(--sw-card-shadow,calc(12px*var(--sw-shadow-scale,1))_calc(12px*var(--sw-shadow-scale,1))_0_var(--sw-color-shadow))] active:shadow-[var(--sw-card-shadow,calc(4px*var(--sw-shadow-scale,1))_calc(4px*var(--sw-shadow-scale,1))_0_var(--sw-color-shadow))]";

export const Card = /* @__PURE__ */ namedComponent("Card", () => forwardRef<HTMLElement, CardProps>(function Card(
  {
    asChild = false,
    children,
    className,
    interactive = true,
    variant = "elevated",
    size: sizeProp,
    tone = "default",
    withShadow,
    ...props
  },
  ref,
) {
  const size = sizeProp ?? "md";
  const Component = asChild ? Slot : "article";
  const resolvedWithShadow = withShadow ?? variant === "elevated";

  return (
    <CardSizeContext.Provider value={sizeProp}>
      <Component
        ref={ref}
        className={cn(
          variant === "minimal" ? "group relative min-w-0" : base,
          variant === "outline" || variant === "minimal"
            ? outlineToneStyles[tone] ?? "text-[color:var(--sw-color-ink)]"
            : toneStyles[tone],
          variantStyles[variant],
          asChild && focusVisibleStyles,
          resolvedWithShadow && shadowStyles[size],
          interactive && interactiveStyles,
          interactive && resolvedWithShadow && interactiveShadowStyles,
          className,
        )}
        {...swirskiAttrs("card", { size, tone, variant })}
        {...props}
      >
        {children}
      </Component>
    </CardSizeContext.Provider>
  );
}) as unknown as PolymorphicComponent<CardProps, HTMLElement>);
