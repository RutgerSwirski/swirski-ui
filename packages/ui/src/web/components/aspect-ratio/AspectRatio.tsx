import { forwardRef, type HTMLAttributes } from "react";
import { cn, swirskiAttrs } from "../../system/presentation";

export type AspectRatioProps = HTMLAttributes<HTMLDivElement> & { ratio?: number | string };

export const AspectRatio = /* @__PURE__ */ forwardRef<HTMLDivElement, AspectRatioProps>(function AspectRatio({ ratio = 1, className, style, ...props }, ref) {
  return <div ref={ref} className={cn(
    "relative min-w-0 overflow-hidden [&>img]:size-full [&>img]:object-cover [&>video]:size-full [&>video]:object-cover [&>iframe]:size-full",
    className,
  )} style={{ aspectRatio: ratio, ...style }} {...swirskiAttrs("aspect-ratio")} {...props} />;
});
