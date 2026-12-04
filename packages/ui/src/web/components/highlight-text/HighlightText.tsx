import { namedComponent } from "../../../shared/contracts";
import { forwardRef, type HTMLAttributes } from "react";
import { cn, swirskiAttrs } from "../../system";

export type HighlightTextTone = "blue" | "yellow" | "red" | "ink";
export type HighlightTextVariant = "marker" | "block" | "underline";

export type HighlightTextProps = HTMLAttributes<HTMLSpanElement> & {
  tone?: HighlightTextTone;
  variant?: HighlightTextVariant;
};

const tones: Record<HighlightTextTone, string> = {
  blue: "sw-highlight-blue",
  yellow: "sw-highlight-yellow",
  red: "sw-highlight-red",
  ink: "sw-highlight-ink",
};

export const HighlightText = /* @__PURE__ */ namedComponent(
  "HighlightText",
  () =>
    forwardRef<HTMLSpanElement, HighlightTextProps>(function HighlightText(
      { className, tone = "yellow", variant = "marker", ...props },
      ref,
    ) {
      return (
        <span
          ref={ref}
          className={cn(
            "sw-highlight-text",
            tones[tone],
            `sw-highlight-${variant}`,
            className,
          )}
          {...swirskiAttrs("highlight-text", { tone, variant })}
          {...props}
        />
      );
    }),
);
