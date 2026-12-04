import { namedComponent } from "../../../shared/contracts";
import { forwardRef, type CSSProperties, type HTMLAttributes } from "react";
import { cn, swirskiAttrs } from "../../system";

export type CheckerboardProps = Omit<
  HTMLAttributes<HTMLDivElement>,
  "color"
> & {
  color?: string;
  opacity?: CSSProperties["opacity"];
  size?: number | string;
};

export const Checkerboard = /* @__PURE__ */ namedComponent("Checkerboard", () =>
  forwardRef<HTMLDivElement, CheckerboardProps>(function Checkerboard(
    {
      className,
      color = "currentColor",
      opacity = 0.1,
      size = 24,
      style,
      ...props
    },
    ref,
  ) {
    const tile = typeof size === "number" ? `${size}px` : size;
    return (
      <div
        ref={ref}
        aria-hidden="true"
        className={cn("pointer-events-none absolute", className)}
        style={{
          backgroundImage: `conic-gradient(${color} 25%, transparent 0 50%, ${color} 0 75%, transparent 0)`,
          backgroundSize: `${tile} ${tile}`,
          opacity,
          ...style,
        }}
        {...swirskiAttrs("checkerboard")}
        {...props}
      />
    );
  }),
);
