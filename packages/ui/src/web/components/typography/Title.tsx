import { namedComponent } from "../../../shared/contracts";
import { ElementType, HTMLAttributes, ReactNode, forwardRef } from "react";
import type { PolymorphicComponent } from "../../system";
import { Slot, cn, swirskiAttrs } from "../../system";

export type TitleOrder = 1 | 2 | 3 | 4 | 5 | 6;
export type TitleSize = "display" | "h1" | "h2" | "h3" | "h4" | "h5" | "h6";
export type TitleTone = "default" | "muted" | "inverted";
export type TitleVariant =
  | "default"
  | "plain"
  | "outline"
  | "offset"
  | "highlight"
  | "inverse"
  | "underline";

export type TitleProps = {
  as?: ElementType;
  asChild?: boolean;
  children?: ReactNode;
  /** Semantic heading level. Defaults to 1. */
  order?: TitleOrder;
  variant?: TitleVariant;
  /** Visual size. Defaults to the size matching order, such as h2 for order={2}. */
  size?: TitleSize;
  tone?: TitleTone;
} & HTMLAttributes<HTMLHeadingElement>;

const sizeStyles: Record<TitleSize, string> = {
  display: "text-[length:calc(3.75rem*var(--sw-type-scale,1))] leading-[0.9] md:text-[length:calc(6rem*var(--sw-type-scale,1))]",
  h1: "text-[length:calc(3rem*var(--sw-type-scale,1))] leading-none md:text-[length:calc(4.5rem*var(--sw-type-scale,1))]",
  h2: "text-[length:calc(2.25rem*var(--sw-type-scale,1))] leading-none md:text-[length:calc(3.75rem*var(--sw-type-scale,1))]",
  h3: "text-[length:calc(1.875rem*var(--sw-type-scale,1))] leading-tight md:text-[length:calc(3rem*var(--sw-type-scale,1))]",
  h4: "text-[length:calc(1.5rem*var(--sw-type-scale,1))] leading-tight md:text-[length:calc(2.25rem*var(--sw-type-scale,1))]",
  h5: "text-[length:calc(1.25rem*var(--sw-type-scale,1))] leading-tight md:text-[length:calc(1.5rem*var(--sw-type-scale,1))]",
  h6: "text-[length:calc(1.125rem*var(--sw-type-scale,1))] leading-tight",
};

const toneStyles: Record<TitleTone, string> = {
  default: "text-[var(--sw-color-ink)]",
  muted: "text-[var(--sw-color-muted)]",
  inverted: "text-[color:var(--sw-color-white)]",
};

const graphicVariantStyles: Partial<Record<TitleVariant, string>> = {
  outline: "sw-title-outline",
  offset: "sw-title-offset",
  highlight: "sw-title-highlight",
  inverse: "sw-title-inverse",
  underline: "sw-title-underline",
};

function sizeForOrder(order: TitleOrder): TitleSize {
  return `h${order}` as TitleSize;
}

export const Title = /* @__PURE__ */ namedComponent("Title", () => forwardRef<HTMLHeadingElement, TitleProps>(function Title(
  {
    as,
    asChild = false,
    children,
    className,
    order = 1,
    variant = "default",
    size,
    tone = "default",
    ...props
  }: TitleProps,
  ref,
) {
  const resolvedSize = size ?? sizeForOrder(order);
  const Component = (asChild ? Slot : (as ?? `h${order}`)) as ElementType;

  return (
    <Component
      ref={ref}
      className={cn(
        variant !== "plain" && "font-[family-name:var(--sw-font-heading)] uppercase tracking-normal",
        sizeStyles[size ?? sizeForOrder(order)],
        variant !== "outline" && variant !== "highlight" && variant !== "inverse" && toneStyles[tone],
        graphicVariantStyles[variant],
        className,
      )}
      {...swirskiAttrs("title", { size: resolvedSize, tone, variant })}
      {...props}
    >
      {children}
    </Component>
  );
}) as unknown as PolymorphicComponent<TitleProps, HTMLHeadingElement>);
