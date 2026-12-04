import { namedComponent } from "../../../shared/contracts";
import {
  forwardRef,
  type CSSProperties,
  type HTMLAttributes,
  type ReactNode,
} from "react";
import { cn, swirskiAttrs } from "../../system";

export type MarqueeTone = "blue" | "yellow" | "red" | "paper" | "ink";
export type MarqueeDirection = "left" | "right";

export type MarqueeProps = Omit<HTMLAttributes<HTMLDivElement>, "children"> & {
  children: ReactNode;
  direction?: MarqueeDirection;
  speed?: number;
  gap?: number | string;
  tone?: MarqueeTone;
  withBorder?: boolean;
  animated?: boolean;
  pauseLabel?: string;
  resumeLabel?: string;
};

const tones: Record<MarqueeTone, string> = {
  blue: "bg-[var(--sw-color-blue)] text-[color:var(--sw-color-on-blue)]",
  yellow: "bg-[var(--sw-color-yellow)] text-[color:var(--sw-color-on-yellow)]",
  red: "bg-[var(--sw-color-red)] text-[color:var(--sw-color-on-red)]",
  paper: "bg-[var(--sw-color-paper)] text-[var(--sw-color-ink)]",
  ink: "bg-[var(--sw-color-ink)] text-[var(--sw-color-paper)]",
};

export const Marquee = /* @__PURE__ */ namedComponent("Marquee", () =>
  forwardRef<HTMLDivElement, MarqueeProps>(function Marquee(
    {
      animated = true,
      children,
      className,
      direction = "left",
      gap = "2rem",
      pauseLabel = "Pause moving text",
      resumeLabel = "Resume moving text",
      speed = 40,
      style,
      tone = "yellow",
      withBorder = true,
      ...props
    },
    ref,
  ) {
    const resolvedGap = typeof gap === "number" ? `${gap}px` : gap;
    const moving =
      animated &&
      Number.isFinite(speed) &&
      speed > 0 &&
      (typeof children === "string" || typeof children === "number");
    const duration = `${moving ? 800 / speed : 20}s`;
    return (
      <div
        ref={ref}
        className={cn(
          "sw-marquee",
          tones[tone],
          withBorder && "sw-marquee-bordered",
          !moving && "sw-marquee-static",
          className,
        )}
        style={
          {
            "--sw-marquee-gap": resolvedGap,
            "--sw-marquee-duration": duration,
            ...style,
          } as CSSProperties
        }
        {...swirskiAttrs("marquee", {
          tone,
          variant: moving ? direction : "static",
        })}
        {...props}
      >
        {moving && (
          <label className="sw-marquee-control">
            <input
              aria-label={pauseLabel}
              className="sw-marquee-toggle"
              type="checkbox"
            />
            <span className="sw-marquee-pause">{pauseLabel}</span>
            <span className="sw-marquee-resume">{resumeLabel}</span>
          </label>
        )}
        <div className="sw-marquee-viewport">
          <div
            className={cn(
              "sw-marquee-track sw-motion-loop",
              direction === "right" && "sw-marquee-right",
            )}
          >
            <div className="sw-marquee-group">{children}</div>
            {moving && (
              <div className="sw-marquee-group" aria-hidden="true">
                {children}
              </div>
            )}
          </div>
        </div>
      </div>
    );
  }),
);
