import { forwardRef, type CSSProperties, type ElementType, type HTMLAttributes } from "react";
import { swirskiAttrs } from "../../system/presentation";
import { resolveSpace, type LayoutComponent } from "../flex/Flex";

type BoxStyles = Pick<CSSProperties, "width" | "height" | "minWidth" | "minHeight" | "maxWidth" | "maxHeight" | "background" | "border" | "borderRadius" | "display">;
export type BoxProps = HTMLAttributes<HTMLElement> & BoxStyles & {
  as?: ElementType;
  padding?: string | number;
  margin?: string | number;
};

export const Box = /* @__PURE__ */ forwardRef<HTMLElement, BoxProps>(function Box(
  { as: Component = "div", padding, margin, width, height, minWidth, minHeight, maxWidth, maxHeight, background, border, borderRadius, display, style, ...props }, ref,
) {
  return <Component ref={ref} {...swirskiAttrs("box")} {...props} style={{
    padding: padding === undefined ? undefined : resolveSpace(padding),
    margin: margin === undefined ? undefined : resolveSpace(margin),
    width, height, minWidth, minHeight, maxWidth, maxHeight, background, border, borderRadius, display, ...style,
  }} />;
}) as unknown as LayoutComponent<BoxProps>;
