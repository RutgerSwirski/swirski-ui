import { namedComponent } from "../../../shared/contracts";
import { forwardRef, type CSSProperties, type HTMLAttributes } from "react";
import { cn, swirskiAttrs } from "../../system";

export type HalftoneProps = Omit<HTMLAttributes<HTMLDivElement>, "color"> & {
  angle?: number;
  color?: string;
  dotSize?: number | string;
  opacity?: CSSProperties["opacity"];
  spacing?: number | string;
  density?: "uniform" | "fade";
};

const length = (value: number | string) =>
  typeof value === "number" ? `${value}px` : value;

export const Halftone = /* @__PURE__ */ namedComponent("Halftone", () =>
  forwardRef<HTMLDivElement, HalftoneProps>(function Halftone(
    {
      angle = 20,
      className,
      color = "currentColor",
      density = "fade",
      dotSize = 4,
      opacity = 0.15,
      spacing = 12,
      style,
      ...props
    },
    ref,
  ) {
    const gap = length(spacing);
    const dot = length(dotSize);
    const halfGap =
      typeof spacing === "number" ? `${spacing / 2}px` : `calc(${spacing} / 2)`;
    return (
      <div
        ref={ref}
        aria-hidden="true"
        className={cn("pointer-events-none absolute sw-halftone", className)}
        style={{
          backgroundImage: `radial-gradient(circle, ${color} 0 ${dot}, transparent calc(${dot} + .5px)), radial-gradient(circle, ${color} 0 calc(${dot} * .58), transparent calc(${dot} * .58 + .5px))`,
          backgroundPosition: `0 0, ${halfGap} ${halfGap}`,
          backgroundSize: `${gap} ${gap}`,
          maskImage:
            density === "fade"
              ? `linear-gradient(${angle}deg, #000 12%, transparent 92%)`
              : undefined,
          opacity,
          ...style,
        }}
        {...swirskiAttrs("halftone", { variant: density })}
        {...props}
      />
    );
  }),
);
