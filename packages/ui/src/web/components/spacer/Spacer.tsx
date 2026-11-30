import { forwardRef, type HTMLAttributes } from "react";
import { swirskiAttrs } from "../../system/presentation";
import { resolveSpace } from "../flex/Flex";

export type SpacerProps = Omit<HTMLAttributes<HTMLDivElement>, "children"> & {
  /** Fixed size on the flex container’s main axis. Omit to distribute available space. */
  size?: string | number;
};

export const Spacer = /* @__PURE__ */ forwardRef<HTMLDivElement, SpacerProps>(function Spacer({ size, style, ...props }, ref) {
  return <div ref={ref} {...swirskiAttrs("spacer")} {...props} aria-hidden="true"
    style={{ flex: size === undefined ? "1 1 0%" : `0 0 ${resolveSpace(size)}`, ...style }} />;
});
