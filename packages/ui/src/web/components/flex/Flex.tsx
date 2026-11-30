import { forwardRef, type ComponentPropsWithoutRef, type ComponentRef, type CSSProperties, type ElementType, type HTMLAttributes, type ReactNode, type Ref } from "react";
import { cn, swirskiAttrs } from "../../system/presentation";

export type LayoutComponent<Props> = <As extends ElementType = "div">(
  props: Omit<Props, "as"> & Omit<ComponentPropsWithoutRef<As>, keyof Props> & { as?: As; ref?: Ref<ComponentRef<As>> },
) => ReactNode;

const spacing = { none: 0, xs: 2, sm: 3, md: 4, lg: 5, xl: 8, "2xl": 10 } as const;
type Space = keyof typeof spacing | (string & {}) | number;
type Responsive<T> = T | { base?: T; sm?: T; lg?: T };
export type FlexProps = HTMLAttributes<HTMLElement> & {
  as?: ElementType;
  direction?: Responsive<NonNullable<CSSProperties["flexDirection"]>>;
  align?: Responsive<NonNullable<CSSProperties["alignItems"]>>;
  justify?: Responsive<NonNullable<CSSProperties["justifyContent"]>>;
  wrap?: Responsive<boolean | NonNullable<CSSProperties["flexWrap"]>>;
  gap?: Responsive<Space>;
  rowGap?: Responsive<Space>;
  columnGap?: Responsive<Space>;
};

export function resolveSpace(value: Space) {
  return typeof value === "string" && Object.prototype.hasOwnProperty.call(spacing, value)
    ? `calc(${spacing[value as keyof typeof spacing]} * var(--sw-spacing-unit, 0.25rem))`
    : typeof value === "number" ? `${value}px` : value;
}

function responsive<T>(key: string, value: Responsive<T> | undefined, resolve: (value: T) => string, vars: Record<string, string>, fallback: string) {
  const values = typeof value === "object" ? value as { base?: T; sm?: T; lg?: T } : { base: value };
  let current = fallback;
  for (const breakpoint of ["base", "sm", "lg"] as const) {
    const item = values[breakpoint];
    if (item !== undefined) current = resolve(item);
    vars[`--sw-flex-${key}-${breakpoint}`] = current;
  }
}

export const Flex = /* @__PURE__ */ forwardRef<HTMLElement, FlexProps>(function Flex(
  { as: Component = "div", className, style, direction = "row", align = "stretch", justify = "flex-start", wrap = false, gap = 0, rowGap, columnGap, ...props }, ref,
) {
  const vars: Record<string, string> = {};
  responsive("direction", direction, String, vars, "row");
  responsive("align", align, String, vars, "stretch");
  responsive("justify", justify, String, vars, "flex-start");
  responsive("wrap", wrap, (value) => typeof value === "boolean" ? value ? "wrap" : "nowrap" : value, vars, "nowrap");
  responsive("gap", gap, resolveSpace, vars, "0px");
  responsive("row", rowGap, resolveSpace, vars, "var(--sw-flex-gap)");
  responsive("column", columnGap, resolveSpace, vars, "var(--sw-flex-gap)");
  return <Component ref={ref} className={cn(
    "flex [flex-direction:var(--sw-flex-direction)] [align-items:var(--sw-flex-align)] [justify-content:var(--sw-flex-justify)]",
    "[flex-wrap:var(--sw-flex-wrap)] [row-gap:var(--sw-flex-row,var(--sw-flex-gap,0px))] [column-gap:var(--sw-flex-column,var(--sw-flex-gap,0px))]",
    "[--sw-flex-direction:var(--sw-flex-direction-base)] [--sw-flex-align:var(--sw-flex-align-base)] [--sw-flex-justify:var(--sw-flex-justify-base)] [--sw-flex-wrap:var(--sw-flex-wrap-base)] [--sw-flex-gap:var(--sw-flex-gap-base)] [--sw-flex-row:var(--sw-flex-row-base)] [--sw-flex-column:var(--sw-flex-column-base)]",
    "sm:[--sw-flex-direction:var(--sw-flex-direction-sm)] sm:[--sw-flex-align:var(--sw-flex-align-sm)] sm:[--sw-flex-justify:var(--sw-flex-justify-sm)] sm:[--sw-flex-wrap:var(--sw-flex-wrap-sm)] sm:[--sw-flex-gap:var(--sw-flex-gap-sm)] sm:[--sw-flex-row:var(--sw-flex-row-sm)] sm:[--sw-flex-column:var(--sw-flex-column-sm)]",
    "lg:[--sw-flex-direction:var(--sw-flex-direction-lg)] lg:[--sw-flex-align:var(--sw-flex-align-lg)] lg:[--sw-flex-justify:var(--sw-flex-justify-lg)] lg:[--sw-flex-wrap:var(--sw-flex-wrap-lg)] lg:[--sw-flex-gap:var(--sw-flex-gap-lg)] lg:[--sw-flex-row:var(--sw-flex-row-lg)] lg:[--sw-flex-column:var(--sw-flex-column-lg)]",
    className,
  )} style={{ ...vars, ...style }} {...swirskiAttrs("flex")} {...props} />;
}) as unknown as LayoutComponent<FlexProps>;
