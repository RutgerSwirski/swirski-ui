import { namedComponent } from "../../../shared/contracts";
import { HTMLAttributes, ReactNode, forwardRef } from "react";
import type { PolymorphicComponent } from "../../system";
import { Slot, cn, swirskiAttrs } from "../../system";

export type CardBadgeTone = "white" | "yellow" | "blue" | "red" | "black";
export type CardBadgeVariant = "solid" | "outline";
export type CardBadgeSize = "sm" | "md";
export type CardBadgePosition =
  | "top-left"
  | "top-right"
  | "bottom-left"
  | "bottom-right";

export type CardBadgeProps = {
  asChild?: boolean;
  children?: ReactNode;
  variant?: CardBadgeVariant;
  size?: CardBadgeSize;
  tone?: CardBadgeTone;
  position?: CardBadgePosition;
} & Omit<HTMLAttributes<HTMLSpanElement>, "color">;

const toneStyles: Record<CardBadgeTone, string> = {
  white: "bg-[var(--sw-color-surface)] text-[color:var(--sw-color-ink)]",
  yellow: "bg-[var(--sw-color-yellow)] text-[color:var(--sw-color-on-yellow)]",
  blue: "bg-[var(--sw-color-blue)] text-[color:var(--sw-color-on-blue)]",
  red: "bg-[var(--sw-color-red)] text-[color:var(--sw-color-on-red)]",
  black: "bg-[var(--sw-color-ink)] text-[color:var(--sw-color-surface)]",
};

const sizeStyles: Record<CardBadgeSize, string> = {
  sm: "px-2 py-1 text-sm",
  md: "px-3 py-1.5 text-base",
};

const positionStyles: Record<CardBadgePosition, string> = {
  "top-left": "left-3 top-3",
  "top-right": "right-3 top-3",
  "bottom-left": "bottom-3 left-3",
  "bottom-right": "bottom-3 right-3",
};

export const CardBadge = /* @__PURE__ */ namedComponent("CardBadge", () => forwardRef<HTMLSpanElement, CardBadgeProps>(
  function CardBadge(
    {
      asChild = false,
      children,
      className,
      variant = "solid",
      size = "sm",
      tone = "white",
      position = "top-left",
      ...props
    },
    ref,
  ) {
    const Component = asChild ? Slot : "span";

    return (
      <Component
        ref={ref}
        className={cn(
          "absolute z-20 inline-flex w-fit max-w-[calc(100%-1.5rem)] -rotate-3 items-center border-2 border-[color:var(--sw-color-border,#000)] font-[family-name:var(--sw-font-heading)] uppercase tracking-normal shadow-[calc(2px*var(--sw-shadow-scale,1))_calc(2px*var(--sw-shadow-scale,1))_0_var(--sw-color-shadow)]",
          positionStyles[position],
          variant === "solid"
            ? toneStyles[tone]
            : "bg-transparent text-current",
          sizeStyles[size],
          className,
        )}
        {...swirskiAttrs("card-badge", { size, tone, variant })}
        {...props}
      >
        {children}
      </Component>
    );
  },
) as unknown as PolymorphicComponent<CardBadgeProps, HTMLSpanElement>);
