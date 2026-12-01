import { namedComponent } from "../../../shared/contracts";
import { HTMLAttributes, forwardRef } from "react";
import { cn, swirskiAttrs } from "../../system/presentation";

export type SkeletonVariant = "default" | "text" | "image" | "rectangle" | "circle";
export type SkeletonSize = "sm" | "md" | "lg";
export type SkeletonTone = "default" | "muted";

export type SkeletonProps = {
  variant?: SkeletonVariant;
  size?: SkeletonSize;
  /** @deprecated This only sets a data attribute. Omit it for built-in styling, or use className or style to customize. */
  tone?: SkeletonTone;
} & HTMLAttributes<HTMLDivElement>;

const sizeStyles: Record<SkeletonSize, string> = {
  sm: "min-h-4",
  md: "min-h-6",
  lg: "min-h-10",
};

export const Skeleton = /* @__PURE__ */ namedComponent("Skeleton", () => forwardRef<HTMLDivElement, SkeletonProps>(
  function Skeleton(
    { className, variant = "default", size = "md", tone = "default", ...props },
    ref,
  ) {
    return (
      <div
        ref={ref}
        className={cn(
          "sw-motion-loop animate-pulse border-[length:var(--sw-border-width)] border-[color:var(--sw-color-border,#000)] bg-[var(--sw-color-disabled,#e5e5e5)] shadow-[calc(4px*var(--sw-shadow-scale,1))_calc(4px*var(--sw-shadow-scale,1))_0_var(--sw-color-shadow)]",
          variant === "circle" ? "rounded-full" : "rounded-[var(--sw-radius-sm,0px)]",
          variant === "text" && "h-4",
          variant === "image" && "aspect-[4/3]",
          variant === "circle" && "aspect-square",
          variant === "circle" ? { sm: "w-4", md: "w-6", lg: "w-10" }[size] : variant !== "image" && sizeStyles[size],
          className,
        )}
        {...swirskiAttrs("skeleton", { size, tone, variant })}
        {...props}
      />
    );
  },
));
