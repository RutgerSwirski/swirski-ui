"use client";

import { namedComponent } from "../../../shared/contracts";
import {
  DetailsHTMLAttributes,
  HTMLAttributes,
  ReactNode,
  createContext,
  forwardRef,
  useContext,
  useRef,
} from "react";
import type { PolymorphicComponent } from "../../system";
import { Slot, cn, focusVisibleStyles, swirskiAttrs } from "../../system";

export type AccordionVariant = "default" | "compact";
export type AccordionSize = "sm" | "md" | "lg";
export type AccordionTone = "default";

const AccordionStyles = /* @__PURE__ */ createContext<{
  variant: AccordionVariant;
  size: AccordionSize;
  tone: AccordionTone;
} | null>(null);

export type AccordionProps = {
  asChild?: boolean;
  variant?: AccordionVariant;
  size?: AccordionSize;
  /** @deprecated Omit this prop. The component uses the only supported value by default. */
  tone?: AccordionTone;
} & HTMLAttributes<HTMLDivElement>;

const gapStyles: Record<AccordionSize, string> = {
  sm: "gap-2",
  md: "gap-3",
  lg: "gap-4",
};

export const Accordion = /* @__PURE__ */ namedComponent("Accordion", () => forwardRef<HTMLDivElement, AccordionProps>(
  function Accordion(
    {
      asChild = false,
      className,
      variant = "default",
      size = "md",
      tone = "default",
      ...props
    },
    ref,
  ) {
    const Component = asChild ? Slot : "div";

    return (
      <AccordionStyles.Provider value={{ variant, size, tone }}>
        <Component
          ref={ref}
          className={cn("grid", gapStyles[size], className)}
          {...swirskiAttrs("accordion", { size, tone, variant })}
          {...props}
        />
      </AccordionStyles.Provider>
    );
  },
) as unknown as PolymorphicComponent<AccordionProps, HTMLDivElement>);

export type AccordionItemProps = {
  /** Initially open in uncontrolled mode. */
  defaultOpen?: boolean;
  /** Reports native disclosure changes. Pair with open for controlled mode. */
  onOpenChange?: (open: boolean) => void;
  variant?: AccordionVariant;
  size?: AccordionSize;
  /** @deprecated Omit this prop. The component uses the only supported value by default. */
  tone?: AccordionTone;
} & DetailsHTMLAttributes<HTMLDetailsElement>;

export const AccordionItem = /* @__PURE__ */ namedComponent("AccordionItem", () => forwardRef<HTMLDetailsElement, AccordionItemProps>(
  function AccordionItem(
    {
      className, variant: variantProp, size: sizeProp, tone: toneProp,
      open, defaultOpen, onOpenChange, onToggle, onClick, ...props
    },
    ref,
  ) {
    const styles = useContext(AccordionStyles);
    const variant = variantProp ?? styles?.variant ?? "default";
    const size = sizeProp ?? styles?.size ?? "md";
    const tone = toneProp ?? styles?.tone ?? "default";
    const initialOpen = useRef(defaultOpen);
    const lastUncontrolledOpen = useRef(open ?? defaultOpen ?? false);
    const controlled = open !== undefined && onOpenChange !== undefined;

    return (
      <AccordionStyles.Provider value={{ variant, size, tone }}>
        <details
          ref={ref}
          className={cn(
            "group border-[length:var(--sw-border-width)] border-[color:var(--sw-color-border,var(--sw-color-ink))] bg-[var(--sw-color-surface)] sw-motion-transition transition duration-[var(--sw-motion-fast,150ms)] ease-[var(--sw-motion-ease,cubic-bezier(0.4,0,0.2,1))] open:bg-[var(--sw-color-paper)]",
            variant === "compact" ? "shadow-[calc(3px*var(--sw-shadow-scale,1))_calc(3px*var(--sw-shadow-scale,1))_0_var(--sw-color-shadow)]" : "shadow-[calc(5px*var(--sw-shadow-scale,1))_calc(5px*var(--sw-shadow-scale,1))_0_var(--sw-color-shadow)]",
            className,
          )}
          open={open ?? initialOpen.current}
          onClick={(event) => {
            onClick?.(event);
            if (!controlled || event.defaultPrevented) return;
            const target = event.target as Element;
            const summary = target.closest?.("summary");
            if (!summary || summary !== event.currentTarget.querySelector(":scope > summary")) return;
            if (target.closest("a[href],button,input,select,textarea")) return;
            // Let the owner accept the request before native details can flip,
            // coalesce toggle events or close a sibling in a named group.
            event.preventDefault();
            onOpenChange?.(!open);
          }}
          onToggle={(event) => {
            const details = event.currentTarget;
            const nextOpen = details.open;
            onToggle?.(event);
            if (controlled) {
              if (nextOpen === open) return;
              details.open = open;
            } else {
              if (nextOpen === lastUncontrolledOpen.current) return;
              lastUncontrolledOpen.current = nextOpen;
            }
            onOpenChange?.(nextOpen);
          }}
          {...swirskiAttrs("accordion-item", { size, tone, variant })}
          {...props}
        />
      </AccordionStyles.Provider>
    );
  },
));

export type AccordionTriggerProps = {
  children?: ReactNode;
  /** @deprecated This only sets a data attribute. Omit it for built-in styling, or use className or style to customize. */
  variant?: AccordionVariant;
  size?: AccordionSize;
  /** @deprecated Omit this prop. The component uses the only supported value by default. */
  tone?: AccordionTone;
} & HTMLAttributes<HTMLElement>;

const triggerSizeStyles: Record<AccordionSize, string> = {
  sm: "px-[calc(4*var(--sw-spacing-unit,0.25rem))] py-[calc(3*var(--sw-spacing-unit,0.25rem))] text-sm",
  md: "px-[calc(5*var(--sw-spacing-unit,0.25rem))] py-[calc(4*var(--sw-spacing-unit,0.25rem))]",
  lg: "px-[calc(6*var(--sw-spacing-unit,0.25rem))] py-[calc(5*var(--sw-spacing-unit,0.25rem))] text-lg",
};

export const AccordionTrigger = /* @__PURE__ */ namedComponent("AccordionTrigger", () => forwardRef<HTMLElement, AccordionTriggerProps>(
  function AccordionTrigger(
    {
      children,
      className,
      variant: variantProp,
      size: sizeProp,
      tone: toneProp,
      ...props
    },
    ref,
  ) {
    const styles = useContext(AccordionStyles);
    const variant = variantProp ?? styles?.variant ?? "default";
    const size = sizeProp ?? styles?.size ?? "md";
    const tone = toneProp ?? styles?.tone ?? "default";
    return (
      <summary
        ref={ref}
        className={cn(
          "flex cursor-pointer list-none items-center justify-between gap-4 font-black uppercase outline-none marker:hidden [&::-webkit-details-marker]:hidden",
          focusVisibleStyles,
          triggerSizeStyles[size],
          className,
        )}
        {...swirskiAttrs("accordion-trigger", { size, tone, variant })}
        {...props}
      >
        <span>{children}</span>
        <span aria-hidden="true" className="grid size-7 shrink-0 place-items-center border-2 border-[color:var(--sw-color-border,var(--sw-color-ink))] bg-[var(--sw-color-yellow)] text-[color:var(--sw-color-on-yellow)] leading-none sw-motion-transition transition duration-[var(--sw-motion-fast,150ms)] ease-[var(--sw-motion-ease,cubic-bezier(0.4,0,0.2,1))] group-open:rotate-45">
          +
        </span>
      </summary>
    );
  },
));

export type AccordionContentProps = {
  /** @deprecated This only sets a data attribute. Omit it for built-in styling, or use className or style to customize. */
  variant?: AccordionVariant;
  size?: AccordionSize;
  /** @deprecated Omit this prop. The component uses the only supported value by default. */
  tone?: AccordionTone;
} & HTMLAttributes<HTMLDivElement>;

const contentSizeStyles: Record<AccordionSize, string> = {
  sm: "px-[calc(4*var(--sw-spacing-unit,0.25rem))] py-[calc(3*var(--sw-spacing-unit,0.25rem))] text-xs leading-5",
  md: "px-[calc(5*var(--sw-spacing-unit,0.25rem))] py-[calc(4*var(--sw-spacing-unit,0.25rem))] text-sm leading-6",
  lg: "px-[calc(6*var(--sw-spacing-unit,0.25rem))] py-[calc(5*var(--sw-spacing-unit,0.25rem))] text-base leading-7",
};

export const AccordionContent = /* @__PURE__ */ namedComponent("AccordionContent", () => forwardRef<
  HTMLDivElement,
  AccordionContentProps
>(function AccordionContent(
  { className, variant: variantProp, size: sizeProp, tone: toneProp, ...props },
  ref,
) {
  const styles = useContext(AccordionStyles);
  const variant = variantProp ?? styles?.variant ?? "default";
  const size = sizeProp ?? styles?.size ?? "md";
  const tone = toneProp ?? styles?.tone ?? "default";
  return (
    <div
      ref={ref}
      className={cn(
        "border-t-[length:var(--sw-border-width)] border-[color:var(--sw-color-border,var(--sw-color-ink))] font-bold text-[color:var(--sw-color-muted)]",
        contentSizeStyles[size],
        className,
      )}
      {...swirskiAttrs("accordion-content", { size, tone, variant })}
      {...props}
    />
  );
}));
