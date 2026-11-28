"use client";

import { namedComponent } from "../../../shared/contracts";
import { HTMLAttributes, ReactNode, forwardRef, useContext } from "react";
import { CardSizeContext } from "./CardSizeContext";
import type { PolymorphicComponent } from "../../system";
import { Slot, cn, swirskiAttrs } from "../../system";

export type CardTitleSize = "sm" | "md" | "lg";
export type CardTitleTone = "default" | "muted" | "inverted";
export type CardTitleVariant = "default" | "plain";

export type CardTitleProps = {
  asChild?: boolean;
  children?: ReactNode;
  variant?: CardTitleVariant;
  size?: CardTitleSize;
  tone?: CardTitleTone;
} & HTMLAttributes<HTMLHeadingElement>;

const sizeStyles: Record<CardTitleSize, string> = {
  sm: "text-[length:calc(1.5rem*var(--sw-type-scale,1))] leading-[calc(2rem*var(--sw-type-scale,1))]",
  md: "text-[length:calc(2.25rem*var(--sw-type-scale,1))] leading-[calc(2.5rem*var(--sw-type-scale,1))]",
  lg: "text-[length:calc(3rem*var(--sw-type-scale,1))] leading-[calc(3rem*var(--sw-type-scale,1))]",
};

const toneStyles: Record<CardTitleTone, string> = {
  default: "text-current",
  muted: "text-[var(--sw-color-muted)]",
  inverted: "text-white",
};

export const CardTitle = /* @__PURE__ */ namedComponent("CardTitle", () => forwardRef<HTMLHeadingElement, CardTitleProps>(
  function CardTitle(
    {
      asChild = false,
      children,
      className,
      variant = "default",
      size: sizeProp,
      tone = "default",
      ...props
    },
    ref,
  ) {
    const inheritedSize = useContext(CardSizeContext);
    const size = sizeProp ?? inheritedSize ?? "md";
    const Component = asChild ? Slot : "h3";

    return (
      <Component
        ref={ref}
        className={cn(
          "mt-3 font-[family-name:var(--sw-font-heading)] uppercase tracking-normal",
          sizeStyles[size],
          toneStyles[tone],
          variant === "default" && "group-hover:underline",
          className,
        )}
        {...swirskiAttrs("card-title", { size, tone, variant })}
        {...props}
      >
        {children}
      </Component>
    );
  },
) as unknown as PolymorphicComponent<CardTitleProps, HTMLHeadingElement>);
