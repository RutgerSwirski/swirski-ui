import { forwardRef, type HTMLAttributes } from "react";
import { cn, swirskiAttrs } from "../../system/presentation";

export type FigureProps = HTMLAttributes<HTMLElement>;
export type FigureCaptionProps = HTMLAttributes<HTMLElement>;

export const Figure = /* @__PURE__ */ forwardRef<HTMLElement, FigureProps>(
  function Figure({ className, ...props }, ref) {
    return <figure {...props} ref={ref} className={cn("m-0 min-w-0", className)} {...swirskiAttrs("figure")} />;
  },
);

export const FigureCaption = /* @__PURE__ */ forwardRef<HTMLElement, FigureCaptionProps>(
  function FigureCaption({ className, ...props }, ref) {
    return <figcaption {...props} ref={ref} className={cn("mt-2 text-sm text-[color:var(--sw-color-muted)]", className)} {...swirskiAttrs("figure-caption")} />;
  },
);
