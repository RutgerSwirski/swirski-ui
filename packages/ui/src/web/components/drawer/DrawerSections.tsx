"use client";

import { namedComponent } from "../../../shared/contracts";
import type { HTMLAttributes } from "react";
import { forwardRef, useEffect } from "react";
import type { PolymorphicComponent } from "../../system";
import { Slot, cn, swirskiAttrs } from "../../system";
import { useDrawer, useDrawerStyles } from "./DrawerContext";
import type { DrawerSize, DrawerTone, DrawerVariant } from "./drawer-types";

export type DrawerHeaderProps = {
  asChild?: boolean;
  /** @deprecated This only sets a data attribute. Omit it for built-in styling, or use className or style to customize. */
  variant?: DrawerVariant;
  /** @deprecated This only sets a data attribute. Omit it for built-in styling, or use className or style to customize. */
  size?: DrawerSize;
  /** @deprecated Omit this prop. The component uses the only supported value by default. */
  tone?: DrawerTone;
} & HTMLAttributes<HTMLDivElement>;

export const DrawerHeader = /* @__PURE__ */ namedComponent("DrawerHeader", () => forwardRef<HTMLDivElement, DrawerHeaderProps>(
  function DrawerHeader(
    {
      asChild = false,
      className,
      variant: variantProp,
      size: sizeProp,
      tone: toneProp,
      ...props
    },
    ref,
  ) {
    const styles = useDrawerStyles();
    const variant = variantProp ?? styles?.variant ?? "default";
    const size = sizeProp ?? styles?.size ?? "md";
    const tone = toneProp ?? styles?.tone ?? "default";
    const Component = asChild ? Slot : "div";

    return (
      <Component
        ref={ref}
        className={cn("grid gap-2", className)}
        {...swirskiAttrs("drawer-header", { size, tone, variant })}
        {...props}
      />
    );
  },
) as unknown as PolymorphicComponent<DrawerHeaderProps, HTMLDivElement>);

export type DrawerTitleProps = {
  asChild?: boolean;
  /** @deprecated This only sets a data attribute. Omit it for built-in styling, or use className or style to customize. */
  variant?: DrawerVariant;
  size?: DrawerSize;
  /** @deprecated Omit this prop. The component uses the only supported value by default. */
  tone?: DrawerTone;
} & HTMLAttributes<HTMLHeadingElement>;

export const DrawerTitle = /* @__PURE__ */ namedComponent("DrawerTitle", () => forwardRef<HTMLHeadingElement, DrawerTitleProps>(
  function DrawerTitle(
    {
      asChild = false,
      className,
      variant: variantProp,
      size: sizeProp,
      tone: toneProp,
      ...props
    },
    ref,
  ) {
    const styles = useDrawer();
    const variant = variantProp ?? styles.variant ?? "default";
    const size = sizeProp ?? styles.size ?? "md";
    const tone = toneProp ?? styles.tone ?? "default";
    const { setLabelledById, titleId } = styles;
    const Component = asChild ? Slot : "h2";
    const id = props.id ?? titleId;

    useEffect(() => {
      setLabelledById(id);
      return () => setLabelledById(undefined);
    }, [id, setLabelledById]);

    return (
      <Component
        ref={ref}
        className={cn(
          "font-[family-name:var(--sw-font-heading)] uppercase leading-none",
          size === "sm" ? "text-[length:calc(1.5rem*var(--sw-type-scale,1))]" : size === "lg" ? "text-[length:calc(3rem*var(--sw-type-scale,1))]" : "text-[length:calc(2.25rem*var(--sw-type-scale,1))]",
          className,
        )}
        id={id}
        {...swirskiAttrs("drawer-title", { size, tone, variant })}
        {...props}
      />
    );
  },
) as unknown as PolymorphicComponent<DrawerTitleProps, HTMLHeadingElement>);

export type DrawerDescriptionProps = {
  asChild?: boolean;
  /** @deprecated This only sets a data attribute. Omit it for built-in styling, or use className or style to customize. */
  variant?: DrawerVariant;
  /** @deprecated This only sets a data attribute. Omit it for built-in styling, or use className or style to customize. */
  size?: DrawerSize;
  /** @deprecated Omit this prop. The component uses the only supported value by default. */
  tone?: DrawerTone;
} & HTMLAttributes<HTMLParagraphElement>;

export const DrawerDescription = /* @__PURE__ */ namedComponent("DrawerDescription", () => forwardRef<
  HTMLParagraphElement,
  DrawerDescriptionProps
>(function DrawerDescription(
  {
    asChild = false,
    className,
    variant: variantProp,
    size: sizeProp,
    tone: toneProp,
    ...props
  },
  ref,
) {
  const styles = useDrawer();
  const variant = variantProp ?? styles.variant ?? "default";
  const size = sizeProp ?? styles.size ?? "md";
  const tone = toneProp ?? styles.tone ?? "default";
  const { descriptionId, setDescribedById } = styles;
  const Component = asChild ? Slot : "p";
  const id = props.id ?? descriptionId;

  useEffect(() => {
    setDescribedById(id);
    return () => setDescribedById(undefined);
  }, [id, setDescribedById]);

  return (
    <Component
      ref={ref}
      className={cn("text-sm font-bold leading-6 text-[color:var(--sw-color-muted)]", className)}
      id={id}
      {...swirskiAttrs("drawer-description", { size, tone, variant })}
      {...props}
    />
  );
}) as unknown as PolymorphicComponent<DrawerDescriptionProps, HTMLParagraphElement>);
