import { forwardRef, type HTMLAttributes, type Ref } from "react";
import { cn, swirskiAttrs } from "../../system/presentation";

export type SectionProps = HTMLAttributes<HTMLElement> & {
  as?: "section" | "article" | "aside" | "div";
  spacing?: "none" | "sm" | "md" | "lg";
  width?: "full" | "reading";
};

const padding = { none: "", sm: "py-4 sm:py-6", md: "py-6 sm:py-10", lg: "py-10 sm:py-16" };

export const Section = /* @__PURE__ */ forwardRef<HTMLElement, SectionProps>(
  function Section({ as: Element = "section", spacing = "md", width = "full", className, ...props }, ref) {
    return <Element {...props} ref={ref as Ref<HTMLDivElement>}
      className={cn("min-w-0", padding[spacing], width === "reading" && "mx-auto w-full max-w-prose", className)}
      {...swirskiAttrs("section", { variant: width })} />;
  },
);
