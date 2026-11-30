import { forwardRef } from "react";
import { Flex, type FlexProps } from "../flex";
import { swirskiAttrs } from "../../system/presentation";
import type { LayoutComponent } from "../flex/Flex";

export type InlineProps = Omit<FlexProps, "direction"> & { reverse?: boolean };

export const Inline = /* @__PURE__ */ forwardRef<HTMLElement, InlineProps>(function Inline(
  { gap = "md", align = "center", wrap = true, reverse = false, ...props }, ref,
) {
  return <Flex ref={ref as React.Ref<HTMLDivElement>} direction={reverse ? "row-reverse" : "row"} align={align} wrap={wrap} gap={gap} {...swirskiAttrs("inline")} {...props} />;
}) as unknown as LayoutComponent<InlineProps>;
