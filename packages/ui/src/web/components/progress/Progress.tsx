import { namedComponent } from "../../../shared/contracts";
import { HTMLAttributes, forwardRef } from "react";
import { cn, swirskiAttrs } from "../../system/presentation";

export type ProgressVariant = "solid" | "striped";
export type ProgressSize = "sm" | "md" | "lg";
export type ProgressTone = "blue" | "yellow" | "red" | "black";

export type ProgressProps = {
  value?: number;
  max?: number;
  variant?: ProgressVariant;
  size?: ProgressSize;
  tone?: ProgressTone;
} & HTMLAttributes<HTMLDivElement>;

const sizeStyles: Record<ProgressSize, string> = {
  sm: "h-3",
  md: "h-6",
  lg: "h-8",
};

const toneStyles: Record<ProgressTone, string> = {
  blue: "bg-[var(--sw-color-blue)]",
  yellow: "bg-[var(--sw-color-yellow)]",
  red: "bg-[var(--sw-color-red)]",
  black: "bg-[var(--sw-color-ink)]",
};

export const Progress = /* @__PURE__ */ namedComponent("Progress", () => forwardRef<HTMLDivElement, ProgressProps>(
  function Progress(
    {
      value = 0,
      max = 100,
      variant = "solid",
      size = "md",
      tone = "blue",
      className,
      ...props
    },
    ref,
  ) {
    const safeMax = max <= 0 ? 100 : max;
    const percentage = Math.min(100, Math.max(0, (value / safeMax) * 100));

    return (
      <div
        ref={ref}
        className={cn(
          "overflow-hidden border-[length:var(--sw-border-width)] border-[color:var(--sw-color-border,#000)] bg-[var(--sw-color-surface)]",
          sizeStyles[size],
          className,
        )}
        role="progressbar"
        aria-valuemin={0}
        aria-valuemax={max}
        aria-valuenow={value}
        {...swirskiAttrs("progress", { size, tone, variant })}
        {...props}
      >
        <div
          className={cn(
            "h-full",
            toneStyles[tone],
            variant === "striped" &&
              "bg-[repeating-linear-gradient(45deg,currentColor_0,currentColor_6px,transparent_6px,transparent_12px)]",
          )}
          style={{ width: `${percentage}%` }}
        />
      </div>
    );
  },
));
