"use client";

import { namedComponent } from "../../../shared/contracts";
import { HTMLAttributes, ReactNode, forwardRef, useContext } from "react";
import { CardSizeContext } from "./CardSizeContext";
import type { PolymorphicComponent } from "../../system";
import { Slot, cn, swirskiAttrs } from "../../system";

export type CardContentSize = "sm" | "md" | "lg";
export type CardContentVariant = "default" | "flush";

export type CardContentProps = {
  asChild?: boolean;
  children?: ReactNode;
  size?: CardContentSize;
  variant?: CardContentVariant;
} & HTMLAttributes<HTMLDivElement>;

const sizeStyles: Record<CardContentSize, string> = {
  sm: "p-[var(--sw-card-padding,calc(4*var(--sw-spacing-unit,0.25rem)))]",
  md: "p-[var(--sw-card-padding,calc(5*var(--sw-spacing-unit,0.25rem)))]",
  lg: "p-[var(--sw-card-padding,calc(6*var(--sw-spacing-unit,0.25rem)))]",
};

export const CardContent = /* @__PURE__ */ namedComponent("CardContent", () => forwardRef<HTMLDivElement, CardContentProps>(
  function CardContent(
    {
      asChild = false,
      children,
      className,
      size: sizeProp,
      variant = "default",
      ...props
    },
    ref,
  ) {
    const inheritedSize = useContext(CardSizeContext);
    const size = sizeProp ?? inheritedSize ?? "md";
    const Component = asChild ? Slot : "div";

    return (
      <Component
        ref={ref}
        className={cn(
          "min-w-0",
          variant === "default" && sizeStyles[size],
          className,
        )}
        {...swirskiAttrs("card-content", { size, variant })}
        {...props}
      >
        {children}
      </Component>
    );
  },
) as unknown as PolymorphicComponent<CardContentProps, HTMLDivElement>);
