import { namedComponent } from "../../../shared/contracts";
import { CSSProperties, HTMLAttributes, ReactNode, forwardRef } from "react";
import type { PolymorphicComponent } from "../../system";
import { Slot, cn, swirskiAttrs } from "../../system";

export type CardMediaVariant = "default" | "flush";
export type CardMediaSize = "sm" | "md" | "lg";

export type CardMediaProps = {
  asChild?: boolean;
  children?: ReactNode;
  variant?: CardMediaVariant;
  /** @deprecated Use aspect or style for media dimensions. This prop only sets a data attribute. */
  size?: CardMediaSize;
  aspect?: string; // "4/3", "4/5"
} & Omit<HTMLAttributes<HTMLDivElement>, "color">;

export const CardMedia = /* @__PURE__ */ namedComponent("CardMedia", () => forwardRef<HTMLDivElement, CardMediaProps>(
  function CardMedia(
    {
      asChild = false,
      children,
      className,
      aspect = "4/3",
      variant = "default",
      size = "md",
      style,
      ...props
    },
    ref,
  ) {
    const Component = asChild ? Slot : "div";

    return (
      <Component
        ref={ref}
        className={cn(
          "relative overflow-hidden bg-[var(--sw-color-surface)]",
          variant === "default" && "border-b-4 border-[color:var(--sw-color-border,#000)]",
          className,
        )}
        style={{ aspectRatio: aspect, ...(style as CSSProperties | undefined) }}
        {...swirskiAttrs("card-media", { size, variant })}
        {...props}
      >
        {children}
      </Component>
    );
  },
) as unknown as PolymorphicComponent<CardMediaProps, HTMLDivElement>);
