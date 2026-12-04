import { namedComponent } from "../../../shared/contracts";
import { forwardRef, type CSSProperties, type SVGAttributes } from "react";
import { cn, swirskiAttrs } from "../../system";

export type ShapeType =
  | "star"
  | "asterisk"
  | "circle"
  | "diamond"
  | "cross"
  | "arrow"
  | "lightning"
  | "sparkle";
export type ShapeTone = "blue" | "yellow" | "red" | "ink" | "paper";

export type ShapeProps = Omit<
  SVGAttributes<SVGSVGElement>,
  "color" | "type"
> & {
  type: ShapeType;
  size?: number | string;
  rotation?: number;
  tone?: ShapeTone;
  fill?: string;
  stroke?: string;
  withShadow?: boolean;
  label?: string;
};

const paths: Record<Exclude<ShapeType, "circle" | "diamond">, string> = {
  star: "M50 4 61 35 95 36 68 56 77 89 50 70 23 89 32 56 5 36 39 35Z",
  asterisk:
    "M43 4h14l-2 34 29-19 7 12-31 16 31 16-7 12-29-19 2 34H43l2-34-29 19-7-12 31-16L9 31l7-12 29 19Z",
  cross: "M36 5h28v31h31v28H64v31H36V64H5V36h31Z",
  arrow: "M5 38h51V16l39 34-39 34V62H5Z",
  lightning: "M57 3 15 56h30L36 97l49-58H55Z",
  sparkle:
    "M50 2c4 29 19 44 48 48-29 4-44 19-48 48-4-29-19-44-48-48 29-4 44-19 48-48Z",
};

const fills: Record<ShapeTone, string> = {
  blue: "var(--sw-color-blue)",
  yellow: "var(--sw-color-yellow)",
  red: "var(--sw-color-red)",
  ink: "var(--sw-color-ink)",
  paper: "var(--sw-color-paper)",
};

export const Shape = /* @__PURE__ */ namedComponent("Shape", () =>
  forwardRef<SVGSVGElement, ShapeProps>(function Shape(
    {
      className,
      fill,
      label,
      rotation = 0,
      size = 80,
      stroke = "var(--sw-color-border, var(--sw-color-ink))",
      style,
      tone = "yellow",
      type,
      withShadow = false,
      ...props
    },
    ref,
  ) {
    const geometry =
      type === "circle" ? (
        <circle cx="50" cy="50" r="43" />
      ) : type === "diamond" ? (
        <path d="M50 4 96 50 50 96 4 50Z" />
      ) : (
        <path d={paths[type]} />
      );
    return (
      <svg
        ref={ref}
        viewBox="0 0 100 100"
        width={size}
        height={size}
        role={label ? "img" : undefined}
        aria-label={label}
        aria-hidden={label ? undefined : "true"}
        focusable="false"
        className={cn("inline-block shrink-0 overflow-visible", className)}
        style={
          {
            transform: `rotate(${rotation}deg)`,
            ...style,
          } as CSSProperties
        }
        fill={fill ?? fills[tone]}
        stroke={stroke}
        strokeWidth="4"
        strokeLinejoin="round"
        {...swirskiAttrs("shape", { tone, variant: type })}
        {...props}
      >
        {withShadow && (
          <g aria-hidden="true" transform="translate(6 6)" fill="var(--sw-color-shadow)" stroke="var(--sw-color-shadow)">
            {geometry}
          </g>
        )}
        {geometry}
      </svg>
    );
  }),
);
