import { namedComponent } from "../../../shared/contracts";
import { forwardRef, type CSSProperties, type HTMLAttributes } from "react";
import { cn, swirskiAttrs } from "../../system";

type LineGridDirection = "both" | "horizontal" | "vertical";
export type LineGridVariant = "default" | "accent";
export type LineGridSize = "sm" | "md" | "lg";
export type LineGridTone = "default";

export type LineGridProps = Omit<HTMLAttributes<HTMLDivElement>, "color"> & {
  color?: string;
  opacity?: CSSProperties["opacity"];
  spacing?: number | string;
  thickness?: number | string;
  direction?: LineGridDirection;
  horizontalColor?: string;
  horizontalSpacing?: number | string;
  horizontalThickness?: number | string;
  verticalColor?: string;
  verticalSpacing?: number | string;
  verticalThickness?: number | string;
  accentColor?: string;
  accentEvery?: number;
  accentThickness?: number | string;
  /** @deprecated This only sets a data attribute. Omit it for built-in styling, or use className or style to customize. */
  variant?: LineGridVariant;
  size?: LineGridSize;
  /** @deprecated Omit this prop. The component uses the only supported value by default. */
  tone?: LineGridTone;
};

function toCssLength(value: number | string) {
  return typeof value === "number" ? `${value}px` : value;
}

function multiplyCssLength(value: number | string, multiplier: number) {
  return typeof value === "number"
    ? `${value * multiplier}px`
    : `calc(${value} * ${multiplier})`;
}

function getLineLayers({
  direction,
  horizontalColor,
  horizontalSpacing,
  horizontalThickness,
  verticalColor,
  verticalSpacing,
  verticalThickness,
}: {
  direction: LineGridDirection;
  horizontalColor: string;
  horizontalSpacing: string;
  horizontalThickness: string;
  verticalColor: string;
  verticalSpacing: string;
  verticalThickness: string;
}) {
  const layers: Array<{ image: string; size: string }> = [];

  if (direction === "both" || direction === "vertical") {
    layers.push({
      image: `linear-gradient(to right, ${verticalColor} ${verticalThickness}, transparent ${verticalThickness})`,
      size: `${verticalSpacing} ${horizontalSpacing}`,
    });
  }

  if (direction === "both" || direction === "horizontal") {
    layers.push({
      image: `linear-gradient(to bottom, ${horizontalColor} ${horizontalThickness}, transparent ${horizontalThickness})`,
      size: `${verticalSpacing} ${horizontalSpacing}`,
    });
  }

  return layers;
}

export const LineGrid = /* @__PURE__ */ namedComponent("LineGrid", () => forwardRef<HTMLDivElement, LineGridProps>(
  function LineGrid(
    {
      className,
      color = "currentColor",
      opacity = 0.2,
      spacing = 18,
      thickness = 1,
      direction = "both",
      horizontalColor,
      horizontalSpacing,
      horizontalThickness,
      verticalColor,
      verticalSpacing,
      verticalThickness,
      accentColor,
      accentEvery,
      accentThickness = 3,
      variant = "default",
      size = "md",
      tone = "default",
      style,
      ...props
    },
    ref,
  ) {
    const lineSettings = {
      direction,
      horizontalColor: horizontalColor ?? color,
      horizontalSpacing: toCssLength(horizontalSpacing ?? spacing),
      horizontalThickness: toCssLength(horizontalThickness ?? thickness),
      verticalColor: verticalColor ?? color,
      verticalSpacing: toCssLength(verticalSpacing ?? spacing),
      verticalThickness: toCssLength(verticalThickness ?? thickness),
    };
    const layers = getLineLayers(lineSettings);

    if (accentEvery && accentEvery > 1) {
      const accentLayers = getLineLayers({
        direction,
        horizontalColor: accentColor ?? lineSettings.horizontalColor,
        horizontalSpacing: multiplyCssLength(
          horizontalSpacing ?? spacing,
          accentEvery,
        ),
        horizontalThickness: toCssLength(accentThickness),
        verticalColor: accentColor ?? lineSettings.verticalColor,
        verticalSpacing: multiplyCssLength(
          verticalSpacing ?? spacing,
          accentEvery,
        ),
        verticalThickness: toCssLength(accentThickness),
      });

      layers.unshift(...accentLayers);
    }

    return (
      <div
        ref={ref}
        aria-hidden="true"
        className={cn("pointer-events-none absolute", className)}
        style={{
          opacity,
          backgroundImage: layers.map(({ image }) => image).join(", "),
          backgroundSize: layers.map(({ size }) => size).join(", "),
          ...style,
        }}
        {...swirskiAttrs("line-grid", { size, tone, variant })}
        {...props}
      />
    );
  },
));
