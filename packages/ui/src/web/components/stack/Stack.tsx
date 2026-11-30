import { forwardRef } from "react";
import { Flex, type FlexProps } from "../flex";
import { swirskiAttrs } from "../../system/presentation";
import type { LayoutComponent } from "../flex/Flex";

export type StackProps = Omit<FlexProps, "direction">;

export const Stack = /* @__PURE__ */ forwardRef<HTMLElement, StackProps>(function Stack(
  { gap = "md", ...props }, ref,
) {
  return <Flex ref={ref as React.Ref<HTMLDivElement>} direction="column" gap={gap} {...swirskiAttrs("stack")} {...props} />;
}) as unknown as LayoutComponent<StackProps>;
