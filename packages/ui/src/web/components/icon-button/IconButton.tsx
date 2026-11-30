"use client";

import { forwardRef } from "react";
import { Button, type ButtonProps } from "../button";
import { cn, swirskiAttrs, type PolymorphicComponent } from "../../system";

type AccessibleName = { "aria-label": string } | { "aria-labelledby": string };
export type IconButtonProps = ButtonProps & AccessibleName;

const sizeSteps = { sm: 10, md: 12, lg: 14 } as const;

export const IconButton = /* @__PURE__ */ forwardRef<HTMLElement, IconButtonProps>(function IconButton(
  { size = "md", className, style, asChild, children, ...props }, ref,
) {
  const dimension = `max(40px, var(--sw-button-height-${size}, calc(${sizeSteps[size]} * var(--sw-spacing-unit, 0.25rem))))`;
  return <Button ref={ref} size={size} asChild={asChild}
    className={cn("min-w-10 shrink-0 p-0!", className)}
    style={{ width: dimension, height: dimension, maxWidth: "none", ...style }}
    {...swirskiAttrs("icon-button")} {...props}>
    {asChild ? children : <span aria-hidden="true" className="inline-flex">{children}</span>}
  </Button>;
}) as unknown as PolymorphicComponent<IconButtonProps, HTMLButtonElement>;
