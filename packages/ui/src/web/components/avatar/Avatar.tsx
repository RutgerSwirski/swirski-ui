import { namedComponent } from "../../../shared/contracts";
import {
  HTMLAttributes,
  ImgHTMLAttributes,
  ReactNode,
  forwardRef,
} from "react";
import type { PolymorphicComponent } from "../../system";
import { Slot, cn, swirskiAttrs } from "../../system";

export type AvatarVariant = "square" | "rounded";
export type AvatarSize = "sm" | "md" | "lg";
export type AvatarTone = "yellow" | "blue" | "red" | "white" | "black";

export type AvatarProps = {
  asChild?: boolean;
  variant?: AvatarVariant;
  size?: AvatarSize;
  tone?: AvatarTone;
} & HTMLAttributes<HTMLDivElement>;

const sizeStyles: Record<AvatarSize, string> = {
  sm: "size-9 text-xs",
  md: "size-12 text-sm",
  lg: "size-16 text-base",
};

const toneStyles: Record<AvatarTone, string> = {
  yellow: "bg-[var(--sw-color-yellow)] text-[color:var(--sw-color-on-yellow)]",
  blue: "bg-[var(--sw-color-blue)] text-[color:var(--sw-color-on-blue)]",
  red: "bg-[var(--sw-color-red)] text-[color:var(--sw-color-on-red)]",
  white: "bg-[var(--sw-color-surface)] text-[color:var(--sw-color-ink)]",
  black: "bg-[var(--sw-color-ink)] text-[color:var(--sw-color-surface)]",
};

export const Avatar = /* @__PURE__ */ namedComponent("Avatar", () => forwardRef<HTMLDivElement, AvatarProps>(function Avatar(
  {
    asChild = false,
    className,
    variant = "square",
    size = "md",
    tone = "yellow",
    ...props
  },
  ref,
) {
  const Component = asChild ? Slot : "div";

  return (
    <Component
      ref={ref}
      className={cn(
        "relative grid shrink-0 place-items-center overflow-hidden border-[length:var(--sw-border-width)] border-[color:var(--sw-color-border,#000)] font-black uppercase shadow-[calc(4px*var(--sw-shadow-scale,1))_calc(4px*var(--sw-shadow-scale,1))_0_var(--sw-color-shadow)]",
        sizeStyles[size],
        toneStyles[tone],
        variant === "rounded" && "rounded-full",
        className,
      )}
      {...swirskiAttrs("avatar", { size, tone, variant })}
      {...props}
    />
  );
}) as unknown as PolymorphicComponent<AvatarProps, HTMLDivElement>);

export type AvatarImageProps = {
  /** @deprecated Omit this prop. The component uses the only supported value by default. */
  variant?: "default";
  /** @deprecated This only sets a data attribute. Omit it for built-in styling, or use className or style to customize. */
  size?: AvatarSize;
  /** @deprecated This only sets a data attribute. Omit it for built-in styling, or use className or style to customize. */
  tone?: AvatarTone;
} & ImgHTMLAttributes<HTMLImageElement>;

export const AvatarImage = /* @__PURE__ */ namedComponent("AvatarImage", () => forwardRef<HTMLImageElement, AvatarImageProps>(
  function AvatarImage(
    {
      className,
      alt = "",
      variant = "default",
      size = "md",
      tone = "yellow",
      ...props
    },
    ref,
  ) {
    return (
      <img
        ref={ref}
        alt={alt}
        className={cn("size-full object-cover", className)}
        {...swirskiAttrs("avatar-image", { size, tone, variant })}
        {...props}
      />
    );
  },
));

export type AvatarFallbackProps = {
  asChild?: boolean;
  children?: ReactNode;
  /** @deprecated Omit this prop. The component uses the only supported value by default. */
  variant?: "default";
  /** @deprecated This only sets a data attribute. Omit it for built-in styling, or use className or style to customize. */
  size?: AvatarSize;
  /** @deprecated This only sets a data attribute. Omit it for built-in styling, or use className or style to customize. */
  tone?: AvatarTone;
} & HTMLAttributes<HTMLSpanElement>;

export const AvatarFallback = /* @__PURE__ */ namedComponent("AvatarFallback", () => forwardRef<HTMLSpanElement, AvatarFallbackProps>(
  function AvatarFallback(
    {
      asChild = false,
      className,
      children,
      variant = "default",
      size = "md",
      tone = "yellow",
      ...props
    },
    ref,
  ) {
    const Component = asChild ? Slot : "span";

    return (
      <Component
        ref={ref}
        className={cn("leading-none", className)}
        {...swirskiAttrs("avatar-fallback", { size, tone, variant })}
        {...props}
      >
        {children}
      </Component>
    );
  },
) as unknown as PolymorphicComponent<AvatarFallbackProps, HTMLSpanElement>);
