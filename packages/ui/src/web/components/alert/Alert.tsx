import { namedComponent } from "../../../shared/contracts";
import { HTMLAttributes, forwardRef } from "react";
import type { PolymorphicComponent } from "../../system";
import { Slot, cn, swirskiAttrs } from "../../system";

export type AlertTone = "blue" | "yellow" | "red" | "white" | "accent" | "success" | "warning" | "information";
export type AlertVariant = "solid" | "outline" | "soft";
export type AlertSize = "sm" | "md" | "lg";

export type AlertProps = {
  asChild?: boolean;
  variant?: AlertVariant;
  size?: AlertSize;
  tone?: AlertTone;
} & HTMLAttributes<HTMLDivElement>;

const toneStyles: Record<AlertTone, string> = {
  blue: "bg-[var(--sw-color-blue)] text-[color:var(--sw-color-on-blue)]",
  yellow: "bg-[var(--sw-color-yellow)] text-[color:var(--sw-color-on-yellow)]",
  red: "bg-[var(--sw-color-red)] text-[color:var(--sw-color-on-red)]",
  accent: "bg-[var(--sw-color-accent,#00d7df)] text-[color:var(--sw-color-on-accent,#0b0b0c)]",
  success: "bg-[var(--sw-color-success,#00d084)] text-[color:var(--sw-color-on-success,#0b0b0c)]",
  warning: "bg-[var(--sw-color-warning,var(--sw-color-yellow))] text-[color:var(--sw-color-on-warning,var(--sw-color-on-yellow))]",
  information: "bg-[var(--sw-color-information,var(--sw-color-blue))] text-[color:var(--sw-color-on-information,var(--sw-color-on-blue))]",
  white: "bg-[var(--sw-color-surface)] text-[var(--sw-color-ink)]",
};

const outlineToneStyles: Record<AlertTone, string> = {
  blue: "bg-[var(--sw-color-surface)] text-[color:var(--sw-color-blue-text)]",
  yellow: "bg-[var(--sw-color-surface)] text-[var(--sw-color-ink)]",
  red: "bg-[var(--sw-color-surface)] text-[color:var(--sw-color-red-text)]",
  accent: "bg-[var(--sw-color-surface)] text-[color:var(--sw-color-ink)]",
  success: "bg-[var(--sw-color-surface)] text-[color:var(--sw-color-ink)]",
  warning: "bg-[var(--sw-color-surface)] text-[color:var(--sw-color-ink)]",
  information: "bg-[var(--sw-color-surface)] text-[color:var(--sw-color-ink)]",
  white:
    "bg-transparent text-[color:var(--sw-color-ink)] border-[color:var(--sw-color-border,var(--sw-color-ink))]",
};

const softToneStyles: Record<AlertTone, string> = {
  blue: "bg-[var(--sw-color-blue)]/10 text-[var(--sw-color-ink)]",
  yellow: "bg-[var(--sw-color-yellow)]/30 text-[var(--sw-color-ink)]",
  red: "bg-[var(--sw-color-red)]/10 text-[var(--sw-color-ink)]",
  accent: "bg-[var(--sw-color-accent,#00d7df)]/15 text-[color:var(--sw-color-ink)]",
  success: "bg-[var(--sw-color-success,#00d084)]/15 text-[color:var(--sw-color-ink)]",
  warning: "bg-[var(--sw-color-warning,var(--sw-color-yellow))]/15 text-[color:var(--sw-color-ink)]",
  information: "bg-[var(--sw-color-information,var(--sw-color-blue))]/15 text-[color:var(--sw-color-ink)]",
  white: "bg-[var(--sw-color-surface)] text-[color:var(--sw-color-ink)]",
};

const sizeStyles: Record<AlertSize, string> = {
  sm: "p-[calc(4*var(--sw-spacing-unit,0.25rem))]",
  md: "p-[calc(5*var(--sw-spacing-unit,0.25rem))]",
  lg: "p-[calc(6*var(--sw-spacing-unit,0.25rem))]",
};

export const Alert = /* @__PURE__ */ namedComponent("Alert", () => forwardRef<HTMLDivElement, AlertProps>(function Alert(
  {
    asChild = false,
    variant = "solid",
    size = "md",
    tone = "yellow",
    className,
    children,
    role = "status",
    ...props
  },
  ref,
) {
  const Component = asChild ? Slot : "div";

  return (
    <Component
      ref={ref}
      role={role}
      className={cn(
        "border-[length:var(--sw-border-width)] border-[color:var(--sw-color-border,var(--sw-color-ink))] shadow-[var(--sw-shadow-md)]",
        sizeStyles[size],
        variant === "solid" && toneStyles[tone],
        variant === "outline" && outlineToneStyles[tone],
        variant === "soft" && softToneStyles[tone],
        className,
      )}
      {...swirskiAttrs("alert", { size, tone, variant })}
      {...props}
    >
      {children}
    </Component>
  );
}) as unknown as PolymorphicComponent<AlertProps, HTMLDivElement>);
