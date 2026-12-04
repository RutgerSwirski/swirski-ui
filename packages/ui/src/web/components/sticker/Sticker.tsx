import { namedComponent } from "../../../shared/contracts";
import {
  forwardRef,
  type CSSProperties,
  type HTMLAttributes,
  type ReactNode,
} from "react";
import { cn, swirskiAttrs } from "../../system";

export type StickerShape =
  "rectangle" | "circle" | "starburst" | "scalloped" | "polygon";
export type StickerTone = "blue" | "yellow" | "red" | "white" | "black";
export type StickerSize = "sm" | "md" | "lg";
export type StickerVariant = "solid" | "outline" | "stamp";

export type StickerProps = Omit<HTMLAttributes<HTMLSpanElement>, "color"> & {
  children?: ReactNode;
  shape?: StickerShape;
  tone?: StickerTone;
  size?: StickerSize;
  variant?: StickerVariant;
  rotation?: number;
  withShadow?: boolean;
};

const toneClasses: Record<StickerTone, string> = {
  blue: "sw-sticker-blue",
  yellow: "sw-sticker-yellow",
  red: "sw-sticker-red",
  white: "sw-sticker-white",
  black: "sw-sticker-black",
};

export const Sticker = /* @__PURE__ */ namedComponent("Sticker", () =>
  forwardRef<HTMLSpanElement, StickerProps>(function Sticker(
    {
      children,
      className,
      shape = "rectangle",
      size = "md",
      style,
      tone = "yellow",
      rotation = 0,
      variant = "solid",
      withShadow = true,
      ...props
    },
    ref,
  ) {
    return (
      <span
        ref={ref}
        className={cn(
          "sw-sticker",
          `sw-sticker-${shape}`,
          `sw-sticker-${size}`,
          `sw-sticker-${variant}`,
          toneClasses[tone],
          withShadow && "sw-sticker-shadow",
          className,
        )}
        style={
          {
            "--sw-sticker-rotation": `${rotation}deg`,
            ...style,
          } as CSSProperties
        }
        {...swirskiAttrs("sticker", { size, tone, variant })}
        data-swirski-shape={shape}
        {...props}
      >
        <span className="sw-sticker-face">{children}</span>
      </span>
    );
  }),
);
