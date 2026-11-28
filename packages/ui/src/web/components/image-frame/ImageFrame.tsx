import { namedComponent } from "../../../shared/contracts";
import { HTMLAttributes, ReactNode, forwardRef } from "react";
import type { PolymorphicComponent } from "../../system";
import { Slot, cn, swirskiAttrs } from "../../system";

export type ImageFrameVariant = "default" | "plain";
export type ImageFrameSize = "sm" | "md" | "lg";
export type ImageFrameTone = "paper" | "white" | "black";

export type ImageFrameProps = {
  asChild?: boolean;
  children?: ReactNode;
  caption?: ReactNode;
  variant?: ImageFrameVariant;
  /** @deprecated This only sets a data attribute. Omit it for built-in styling, or use className or style to customize. */
  size?: ImageFrameSize;
  tone?: ImageFrameTone;
} & HTMLAttributes<HTMLDivElement>;

const toneStyles: Record<ImageFrameTone, string> = {
  paper: "bg-[var(--sw-color-paper)]",
  white: "bg-[var(--sw-color-surface)]",
  black: "bg-[var(--sw-color-ink)] text-[color:var(--sw-color-surface)]",
};

export const ImageFrame = /* @__PURE__ */ namedComponent("ImageFrame", () => forwardRef<HTMLDivElement, ImageFrameProps>(
  function ImageFrame(
    {
      asChild = false,
      children,
      className,
      caption,
      variant = "default",
      size = "md",
      tone = "paper",
      ...props
    },
    ref,
  ) {
    const Component = asChild ? Slot : "div";

    return (
      <Component
        ref={ref}
        className={cn(
          "relative overflow-hidden",
          variant === "default" &&
            "border-2 border-[color:var(--sw-color-border,#000)] shadow-[calc(5px*var(--sw-shadow-scale,1))_calc(5px*var(--sw-shadow-scale,1))_0_var(--sw-color-shadow)]",
          toneStyles[tone],
          className,
        )}
        {...swirskiAttrs("image-frame", { size, tone, variant })}
        {...props}
      >
        {children}

        {caption && (
          <p
            className="absolute bottom-2 left-2 right-2 w-fit border-2 border-[color:var(--sw-color-border,#000)] bg-[var(--sw-color-paper)] p-2 text-center text-xs font-black uppercase"
            {...swirskiAttrs("image-frame-caption", { size, tone, variant })}
          >
            {caption}
          </p>
        )}
      </Component>
    );
  },
) as unknown as PolymorphicComponent<ImageFrameProps, HTMLDivElement>);
