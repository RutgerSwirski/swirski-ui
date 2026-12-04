import { namedComponent } from "../../../shared/contracts";
import { HTMLAttributes, forwardRef } from "react";
import { cn, swirskiAttrs } from "../../system/presentation";

export type SeparatorVariant = "solid" | "dashed" | "double" | "zigzag" | "hazard" | "stitch";
export type SeparatorSize = "sm" | "md" | "lg";
export type SeparatorTone = "black" | "muted" | "white" | "blue" | "yellow" | "red";

export type SeparatorProps = {
  orientation?: "horizontal" | "vertical";
  variant?: SeparatorVariant;
  size?: SeparatorSize;
  tone?: SeparatorTone;
  decorative?: boolean;
} & HTMLAttributes<HTMLDivElement>;

const horizontalSizeStyles: Record<SeparatorSize, string> = {
  sm: "h-0.5",
  md: "h-1",
  lg: "h-2",
};

const verticalSizeStyles: Record<SeparatorSize, string> = {
  sm: "w-0.5",
  md: "w-1",
  lg: "w-2",
};

const toneStyles: Record<SeparatorTone, string> = {
  black: "bg-black",
  muted: "bg-black/25",
  white: "bg-[var(--sw-color-surface)]",
  blue: "bg-[var(--sw-color-blue)]",
  yellow: "bg-[var(--sw-color-yellow)]",
  red: "bg-[var(--sw-color-red)]",
};

export const Separator = /* @__PURE__ */ namedComponent("Separator", () => forwardRef<HTMLDivElement, SeparatorProps>(
  function Separator(
    {
      orientation = "horizontal",
      variant = "solid",
      size = "md",
      tone = "black",
      decorative = false,
      className,
      ...props
    },
    ref,
  ) {
    return (
      <div
        ref={ref}
        className={cn(
          (variant === "solid" || variant === "dashed") && toneStyles[tone],
          "sw-separator",
          `sw-separator-${variant}`,
          `sw-separator-${orientation}`,
          variant === "dashed" && "bg-none border-[color:var(--sw-color-border,#000)]",
          orientation === "horizontal"
            ? cn(
                "w-full",
                horizontalSizeStyles[size],
                variant === "dashed" && "border-t-4",
              )
            : cn(
                "h-full min-h-8",
                verticalSizeStyles[size],
                variant === "dashed" && "border-l-4",
              ),
          className,
        )}
        role={decorative ? undefined : "separator"}
        aria-hidden={decorative || undefined}
        aria-orientation={decorative ? undefined : orientation}
        {...swirskiAttrs("separator", { size, tone, variant })}
        {...props}
      />
    );
  },
));
