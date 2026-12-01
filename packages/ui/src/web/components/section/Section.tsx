import { forwardRef, type HTMLAttributes, type Ref } from "react";
import { cn, swirskiAttrs } from "../../system/presentation";

export type SectionProps = HTMLAttributes<HTMLElement> & {
  as?: "section" | "article" | "aside" | "div";
  spacing?: "none" | "sm" | "md" | "lg";
  width?: "full" | "reading";
};

const padding = {
  none: "",
  sm: "py-[calc(4*var(--sw-spacing-unit,0.25rem))] sm:py-[calc(6*var(--sw-spacing-unit,0.25rem))]",
  md: "py-[calc(6*var(--sw-spacing-unit,0.25rem))] sm:py-[calc(10*var(--sw-spacing-unit,0.25rem))]",
  lg: "py-[calc(10*var(--sw-spacing-unit,0.25rem))] sm:py-[calc(16*var(--sw-spacing-unit,0.25rem))]",
};

export const Section = /* @__PURE__ */ forwardRef<HTMLElement, SectionProps>(
  function Section({ as: Element = "section", spacing = "md", width = "full", className, ...props }, ref) {
    return <Element {...props} ref={ref as Ref<HTMLDivElement>}
      className={cn("min-w-0", padding[spacing], width === "reading" && "mx-auto w-full max-w-prose", className)}
      {...swirskiAttrs("section", { variant: width })} />;
  },
);
