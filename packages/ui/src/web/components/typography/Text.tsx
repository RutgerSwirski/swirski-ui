import { namedComponent } from "../../../shared/contracts";
import { ElementType, HTMLAttributes, ReactNode, forwardRef } from "react";
import type { PolymorphicComponent } from "../../system";
import { Slot, cn, swirskiAttrs } from "../../system";

export type TextSize = "xs" | "sm" | "md" | "lg" | "xl" | "2xl";
export type TextTone = "default" | "muted" | "subtle" | "inverted";
export type TextWeight = "regular" | "medium" | "bold" | "black";
export type TextElement = "p" | "span" | "div";
export type TextVariant = "default" | "lead" | "caption";

export type TextProps = {
  /** Element or component to render. Defaults to a paragraph. */
  as?: ElementType;
  /** Apply Text styling to a single existing child element. */
  asChild?: boolean;
  children?: ReactNode;
  /** @deprecated Use as to choose the element. */
  component?: TextElement;
  variant?: TextVariant;
  size?: TextSize;
  tone?: TextTone;
  weight?: TextWeight;
} & HTMLAttributes<HTMLElement>;

const sizeStyles: Record<TextSize, string> = {
  xs: "text-[length:calc(.75rem*var(--sw-type-scale,1))] leading-5",
  sm: "text-[length:calc(.875rem*var(--sw-type-scale,1))] leading-6",
  md: "text-[length:calc(1rem*var(--sw-type-scale,1))] leading-7",
  lg: "text-[length:calc(1.125rem*var(--sw-type-scale,1))] leading-8",
  xl: "text-[length:calc(1.25rem*var(--sw-type-scale,1))] leading-9",

  "2xl": "text-[length:calc(1.5rem*var(--sw-type-scale,1))] leading-10",
};

const toneStyles: Record<TextTone, string> = {
  default: "text-[var(--sw-color-ink)]",
  muted: "text-[var(--sw-color-muted)]",
  subtle: "text-[var(--sw-color-muted)] opacity-80",
  inverted: "text-[color:var(--sw-color-white)]",
};

const weightStyles: Record<TextWeight, string> = {
  regular: "font-normal",
  medium: "font-medium",
  bold: "font-bold",
  black: "font-black",
};

const variantStyles: Record<TextVariant, string> = {
  default: "",
  lead: "max-w-prose",
  caption: "uppercase tracking-normal",
};

export const Text = /* @__PURE__ */ namedComponent("Text", () => forwardRef<HTMLElement, TextProps>(function Text(
  {
    as,
    asChild = false,
    children,
    className,
    component = "p",
    variant = "default",
    size = "md",
    tone = "default",
    weight = "regular",
    ...props
  }: TextProps,
  ref,
) {
  const Component = (asChild ? Slot : (as ?? component)) as ElementType;

  return (
    <Component
      ref={ref}
      className={cn(
        sizeStyles[size],
        toneStyles[tone],
        weightStyles[weight],
        variantStyles[variant],
        className,
      )}
      {...swirskiAttrs("text", { size, tone, variant })}
      {...props}
    >
      {children}
    </Component>
  );
}) as unknown as PolymorphicComponent<TextProps, HTMLElement>);
