import { namedComponent } from "../../../shared/contracts";
import { HTMLAttributes, forwardRef } from "react";
import { cn, swirskiAttrs } from "../../system/presentation";

export type LoaderVariant =
  | "pixel-dots"
  | "pixel-bars"
  | "pixel-blocks"
  | "pixel-scan";

export type LoaderTone = "blue" | "yellow" | "red" | "pink" | "green" | "black";
export type LoaderSize = "sm" | "md" | "lg" | "xl" | "2xl";

export type LoaderProps = {
  variant?: LoaderVariant;
  tone?: LoaderTone;
  size?: LoaderSize;
  label?: string;
} & HTMLAttributes<HTMLSpanElement>;

const rootSizeStyles: Record<LoaderSize, string> = {
  sm: "min-h-5",
  md: "min-h-8",
  lg: "min-h-12",
  xl: "min-h-16",
  "2xl": "min-h-20",
};

const pixelSizeStyles: Record<LoaderSize, string> = {
  sm: "[--sw-loader-pixel:0.35rem] [--sw-loader-gap:0.2rem]",
  md: "[--sw-loader-pixel:0.5rem] [--sw-loader-gap:0.3rem]",
  lg: "[--sw-loader-pixel:0.7rem] [--sw-loader-gap:0.4rem]",
  xl: "[--sw-loader-pixel:1rem] [--sw-loader-gap:0.5rem]",
  "2xl": "[--sw-loader-pixel:1.2rem] [--sw-loader-gap:0.6rem]",
};

const barSizeStyles: Record<LoaderSize, string> = {
  sm: "[--sw-loader-bar-w:0.35rem] [--sw-loader-bar-h:1.15rem] [--sw-loader-gap:0.2rem]",
  md: "[--sw-loader-bar-w:0.5rem] [--sw-loader-bar-h:1.75rem] [--sw-loader-gap:0.3rem]",
  lg: "[--sw-loader-bar-w:0.7rem] [--sw-loader-bar-h:2.5rem] [--sw-loader-gap:0.4rem]",
  xl: "[--sw-loader-bar-w:1rem] [--sw-loader-bar-h:3.5rem] [--sw-loader-gap:0.5rem]",
  "2xl":
    "[--sw-loader-bar-w:1.2rem] [--sw-loader-bar-h:4.5rem] [--sw-loader-gap:0.6rem]",
};

const scanSizeStyles: Record<LoaderSize, string> = {
  sm: "h-5 w-20",
  md: "h-7 w-28",
  lg: "h-9 w-36",
  xl: "h-12 w-48",
  "2xl": "h-16 w-64",
};

const toneVars: Record<LoaderTone, string> = {
  blue: "[--sw-loader-main:var(--sw-color-blue)] [--sw-loader-accent:var(--sw-color-yellow)] [--sw-loader-shadow:var(--sw-color-accent,#00D7DF)]",
  yellow:
    "[--sw-loader-main:var(--sw-color-yellow)] [--sw-loader-accent:var(--sw-color-surface)] [--sw-loader-shadow:var(--sw-color-blue)]",
  red: "[--sw-loader-main:var(--sw-color-red)] [--sw-loader-accent:var(--sw-color-yellow)] [--sw-loader-shadow:var(--sw-color-blue)]",
  pink: "[--sw-loader-main:#FF4FD8] [--sw-loader-accent:var(--sw-color-yellow)] [--sw-loader-shadow:var(--sw-color-blue)]",
  green:
    "[--sw-loader-main:var(--sw-color-success,#00D084)] [--sw-loader-accent:var(--sw-color-surface)] [--sw-loader-shadow:#FF4FD8]",
  black:
    "[--sw-loader-main:#0B0B0C] [--sw-loader-accent:var(--sw-color-yellow)] [--sw-loader-shadow:var(--sw-color-accent,#00D7DF)]",
};

function PixelDot({ delay = "0ms", accent = false }) {
  return (
    <span
      className={cn(
        "relative block size-[var(--sw-loader-pixel)] sw-motion-loop animate-[swirski-pixel-bounce_var(--sw-loader-bounce-duration,720ms)_steps(2,end)_infinite]",
        "[animation-delay:var(--sw-loader-delay)]",
        accent ? "bg-[var(--sw-loader-accent)]" : "bg-[var(--sw-loader-main)]",
      )}
      style={{ "--sw-loader-delay": delay } as React.CSSProperties}
    >
      <span className="absolute inset-0 border-2 border-[color:var(--sw-color-border,#000)]" />
      <span className="absolute left-[25%] top-[25%] size-[25%] bg-white/80" />
      <span className="absolute left-[35%] top-[35%] -z-10 size-full bg-[var(--sw-loader-shadow)]" />
    </span>
  );
}

function PixelDotsLoader({ size }: { size: LoaderSize }) {
  return (
    <span
      className={cn(
        "inline-flex items-end gap-[var(--sw-loader-gap)]",
        pixelSizeStyles[size],
      )}
    >
      <PixelDot delay="0ms" />
      <PixelDot delay="120ms" accent />
      <PixelDot delay="240ms" />
    </span>
  );
}

function PixelBar({ delay = "0ms", height = "100%", accent = false }) {
  return (
    <span
      className={cn(
        "relative block w-[var(--sw-loader-bar-w)] sw-motion-loop animate-[swirski-pixel-bars_var(--sw-loader-bars-duration,820ms)_steps(3,end)_infinite]",
        accent ? "bg-[var(--sw-loader-accent)]" : "bg-[var(--sw-loader-main)]",
      )}
      style={
        {
          height,
          "--sw-loader-delay": delay,
          animationDelay: delay,
        } as React.CSSProperties
      }
    >
      <span className="absolute inset-0 border-2 border-[color:var(--sw-color-border,#000)]" />
      <span className="absolute left-[30%] top-[12%] h-[18%] w-[35%] bg-white/80" />
      <span className="absolute left-[35%] top-[10%] -z-10 size-full bg-[var(--sw-loader-shadow)]" />
    </span>
  );
}

function PixelBarsLoader({ size }: { size: LoaderSize }) {
  return (
    <span
      className={cn(
        "inline-flex h-[var(--sw-loader-bar-h)] items-end gap-[var(--sw-loader-gap)]",
        barSizeStyles[size],
      )}
    >
      <PixelBar height="55%" delay="0ms" />
      <PixelBar height="100%" delay="120ms" accent />
      <PixelBar height="70%" delay="240ms" />
      <PixelBar height="85%" delay="360ms" accent />
    </span>
  );
}

function PixelBlocksLoader({ size }: { size: LoaderSize }) {
  return (
    <span
      className={cn(
        "grid grid-cols-3 gap-[var(--sw-loader-gap)]",
        pixelSizeStyles[size],
      )}
    >
      {Array.from({ length: 9 }).map((_, index) => {
        const isAccent = index === 1 || index === 4 || index === 7;

        return (
          <span
            key={index}
            className={cn(
              "relative block size-[var(--sw-loader-pixel)] sw-motion-loop animate-[swirski-pixel-flicker_var(--sw-loader-flicker-duration,900ms)_steps(2,end)_infinite]",
              isAccent
                ? "bg-[var(--sw-loader-accent)]"
                : "bg-[var(--sw-loader-main)]",
            )}
            style={{ animationDelay: `${index * 70}ms` }}
          >
            <span className="absolute inset-0 border-2 border-[color:var(--sw-color-border,#000)]" />
            <span className="absolute left-[35%] top-[35%] -z-10 size-full bg-[var(--sw-loader-shadow)]" />
          </span>
        );
      })}
    </span>
  );
}

function PixelScanLoader({ size }: { size: LoaderSize }) {
  return (
    <span
      className={cn(
        "relative block overflow-hidden border-4 border-[color:var(--sw-color-border,#000)] bg-[var(--sw-color-surface)] shadow-[calc(4px*var(--sw-shadow-scale,1))_calc(4px*var(--sw-shadow-scale,1))_0_var(--sw-color-shadow)]",
        scanSizeStyles[size],
      )}
    >
      <span className="absolute inset-1 bg-[repeating-linear-gradient(90deg,var(--sw-loader-main)_0_8px,var(--sw-loader-accent)_8px_16px,transparent_16px_20px)] opacity-30" />

      <span className="absolute left-1 top-1 h-[calc(100%-0.5rem)] w-3 sw-motion-loop animate-[swirski-pixel-scan_var(--sw-loader-scan-duration,900ms)_steps(6,end)_infinite] border-2 border-[color:var(--sw-color-border,#000)] bg-[var(--sw-loader-main)] shadow-[3px_0_0_var(--sw-loader-shadow)]" />

      <span className="absolute bottom-1 left-1 right-1 h-1 bg-black" />
    </span>
  );
}

export const Loader = /* @__PURE__ */ namedComponent("Loader", () => forwardRef<HTMLSpanElement, LoaderProps>(function Loader(
  {
    variant = "pixel-dots",
    tone = "yellow",
    size = "md",
    label = "Loading",
    className,
    ...props
  },
  ref,
) {
  return (
    <span
      ref={ref}
      aria-label={label}
      role="status"
      className={cn(
        "inline-flex items-center justify-center align-middle",
        rootSizeStyles[size],
        toneVars[tone],
        className,
      )}
      {...swirskiAttrs("loader", { size, tone, variant })}
      {...props}
    >
      {variant === "pixel-dots" && <PixelDotsLoader size={size} />}
      {variant === "pixel-bars" && <PixelBarsLoader size={size} />}
      {variant === "pixel-blocks" && <PixelBlocksLoader size={size} />}
      {variant === "pixel-scan" && <PixelScanLoader size={size} />}

      <span className="sr-only sw-motion-loading-label">{label}</span>
    </span>
  );
}));
