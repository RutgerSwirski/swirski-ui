"use client";

import { forwardRef } from "react";
import { Button, type ButtonProps } from "../button";
import { cn, swirskiAttrs, type PolymorphicComponent } from "../../system";

type AccessibleName = { "aria-label": string } | { "aria-labelledby": string };
export type IconButtonProps = ButtonProps & AccessibleName;

const widths = {
  sm: "w-[var(--sw-button-height-sm,calc(10*var(--sw-spacing-unit,0.25rem)))]",
  md: "w-[var(--sw-button-height-md,calc(12*var(--sw-spacing-unit,0.25rem)))]",
  lg: "w-[var(--sw-button-height-lg,calc(14*var(--sw-spacing-unit,0.25rem)))]",
} as const;

export const IconButton = /* @__PURE__ */ forwardRef<HTMLElement, IconButtonProps>(function IconButton(
  { size = "md", className, asChild, children, ...props }, ref,
) {
  return <Button ref={ref} size={size} asChild={asChild}
    className={cn("min-h-10! min-w-10 shrink-0 px-0!", widths[size], className)}
    {...swirskiAttrs("icon-button")} {...props}>
    {asChild ? children : <span aria-hidden="true" className="inline-flex">{children}</span>}
  </Button>;
}) as unknown as PolymorphicComponent<IconButtonProps, HTMLButtonElement>;
