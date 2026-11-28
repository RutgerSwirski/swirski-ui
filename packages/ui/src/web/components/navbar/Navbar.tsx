"use client";

import { namedComponent } from "../../../shared/contracts";
import {
  AnchorHTMLAttributes,
  ButtonHTMLAttributes,
  ElementType,
  HTMLAttributes,
  createContext,
  forwardRef,
  useContext,
} from "react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  type DropdownMenuContentProps,
  type DropdownMenuItemProps,
  type DropdownMenuProps,
} from "../dropdown-menu/DropdownMenu";
import { useDropdownMenu } from "../dropdown-menu/DropdownMenuContext";
import type { PolymorphicComponent } from "../../system";
import {
  Slot,
  cn,
  composeRefs,
  disabledInteractiveStyles,
  focusVisibleStyles,
  swirskiAttrs,
} from "../../system";

export type NavbarVariant = "default" | "compact";
export type NavbarSize = "sm" | "md" | "lg";
export type NavbarTone = "default";

const NavbarStyles = /* @__PURE__ */ createContext<{
  variant: NavbarVariant;
  size: NavbarSize;
  tone: NavbarTone;
} | null>(null);

export function useNavbarStyles() {
  return useContext(NavbarStyles);
}

function navbarLinkStyles({
  active,
  variant,
  size,
}: {
  active: boolean;
  variant: NavbarVariant;
  size: NavbarSize;
}) {
  return cn(
    "inline-flex items-center justify-center border-[length:var(--sw-border-width)] border-[color:var(--sw-color-border,var(--sw-color-ink))] font-black uppercase no-underline outline-none sw-motion-shift transition-all duration-[var(--sw-motion-fast,150ms)] ease-[var(--sw-motion-ease,cubic-bezier(0.4,0,0.2,1))] hover:-translate-y-0.5 hover:bg-[var(--sw-color-yellow)] hover:text-[color:var(--sw-color-on-yellow)] active:translate-y-0 active:scale-[0.98] disabled:hover:bg-[var(--sw-color-surface)]",
    focusVisibleStyles,
    disabledInteractiveStyles,
    active
      ? "bg-[var(--sw-color-yellow)] text-[color:var(--sw-color-on-yellow)] shadow-[var(--sw-shadow-sm)]"
      : "bg-[var(--sw-color-surface)] text-[color:var(--sw-color-ink)]",
    variant === "compact" ? "min-h-10" : "min-h-11",
    size === "sm" || (size === "md" && variant === "compact")
      ? "px-[calc(3*var(--sw-spacing-unit,0.25rem))] py-[calc(1.5*var(--sw-spacing-unit,0.25rem))] text-xs"
      : size === "lg" ? "px-[calc(5*var(--sw-spacing-unit,0.25rem))] py-[calc(2.5*var(--sw-spacing-unit,0.25rem))] text-base" : "px-[calc(4*var(--sw-spacing-unit,0.25rem))] py-[calc(2*var(--sw-spacing-unit,0.25rem))] text-sm",
  );
}

export type NavbarProps = {
  asChild?: boolean;
  variant?: NavbarVariant;
  size?: NavbarSize;
  /** @deprecated Omit this prop. The component uses the only supported value by default. */
  tone?: NavbarTone;
} & HTMLAttributes<HTMLElement>;

export const Navbar = /* @__PURE__ */ namedComponent("Navbar", () => forwardRef<HTMLElement, NavbarProps>(function Navbar(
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
  const Component = asChild ? Slot : "header";

  return (
    <NavbarStyles.Provider value={{ variant, size, tone }}>
      <Component
        ref={ref}
        className={cn(
          "flex min-h-20 items-center justify-between gap-4 border-b-[length:var(--sw-border-width)] border-[color:var(--sw-color-border,var(--sw-color-ink))] px-[calc(4*var(--sw-spacing-unit,0.25rem))] py-[calc(4*var(--sw-spacing-unit,0.25rem))] text-[var(--sw-color-ink)] sm:px-[calc(6*var(--sw-spacing-unit,0.25rem))]",
          variant === "compact" && "min-h-16 py-[calc(3*var(--sw-spacing-unit,0.25rem))]",
          className,
        )}
        {...swirskiAttrs("navbar", { size, tone, variant })}
        {...props}
      />
    </NavbarStyles.Provider>
  );
}) as unknown as PolymorphicComponent<NavbarProps, HTMLElement>);

export type NavbarBrandProps = AnchorHTMLAttributes<HTMLAnchorElement> & {
  as?: ElementType;
  asChild?: boolean;
  variant?: NavbarVariant;
  /** @deprecated This only sets a data attribute. Omit it for built-in styling, or use className or style to customize. */
  size?: NavbarSize;
  /** @deprecated Omit this prop. The component uses the only supported value by default. */
  tone?: NavbarTone;
};

export const NavbarBrand = /* @__PURE__ */ namedComponent("NavbarBrand", () => forwardRef<HTMLAnchorElement, NavbarBrandProps>(
  function NavbarBrand(
    {
      as: Component = "a",
      asChild = false,
      className,
      variant: variantProp,
      size: sizeProp,
      tone: toneProp,
      ...props
    },
    ref,
  ) {
    const styles = useNavbarStyles();
    const variant = variantProp ?? styles?.variant ?? "default";
    const size = sizeProp ?? styles?.size ?? "md";
    const tone = toneProp ?? styles?.tone ?? "default";
    const ResolvedComponent = (asChild ? Slot : Component) as ElementType;

    return (
      <ResolvedComponent
        ref={ref}
        className={cn(
          "inline-flex shrink-0 items-center gap-3 font-[family-name:var(--sw-font-heading)] text-2xl uppercase leading-none text-[var(--sw-color-ink)] no-underline",
          variant === "compact" && "text-xl",
          className,
        )}
        {...swirskiAttrs("navbar-brand", { size, tone, variant })}
        {...props}
      />
    );
  },
) as unknown as PolymorphicComponent<NavbarBrandProps, HTMLAnchorElement>);

export type NavbarNavProps = {
  asChild?: boolean;
  /** @deprecated This only sets a data attribute. Omit it for built-in styling, or use className or style to customize. */
  variant?: NavbarVariant;
  /** @deprecated This only sets a data attribute. Omit it for built-in styling, or use className or style to customize. */
  size?: NavbarSize;
  /** @deprecated Omit this prop. The component uses the only supported value by default. */
  tone?: NavbarTone;
} & HTMLAttributes<HTMLElement>;

export const NavbarNav = /* @__PURE__ */ namedComponent("NavbarNav", () => forwardRef<HTMLElement, NavbarNavProps>(
  function NavbarNav(
    {
      asChild = false,
      className,
      variant: variantProp,
      size: sizeProp,
      tone: toneProp,
      ...props
    },
    ref,
  ) {
    const styles = useNavbarStyles();
    const variant = variantProp ?? styles?.variant ?? "default";
    const size = sizeProp ?? styles?.size ?? "md";
    const tone = toneProp ?? styles?.tone ?? "default";
    const Component = asChild ? Slot : "nav";

    return (
      <Component
        ref={ref}
        className={cn("hidden items-center gap-2 md:flex", className)}
        {...swirskiAttrs("navbar-nav", { size, tone, variant })}
        {...props}
      />
    );
  },
) as unknown as PolymorphicComponent<NavbarNavProps, HTMLElement>);

export type NavbarLinkProps = AnchorHTMLAttributes<HTMLAnchorElement> & {
  active?: boolean;
  as?: ElementType;
  asChild?: boolean;
  variant?: NavbarVariant;
  size?: NavbarSize;
  /** @deprecated Omit this prop. The component uses the only supported value by default. */
  tone?: NavbarTone;
};

export const NavbarLink = /* @__PURE__ */ namedComponent("NavbarLink", () => forwardRef<HTMLAnchorElement, NavbarLinkProps>(
  function NavbarLink(
    {
      active = false,
      as: Component = "a",
      asChild = false,
      className,
      variant: variantProp,
      size: sizeProp,
      tone: toneProp,
      ...props
    },
    ref,
  ) {
    const styles = useNavbarStyles();
    const variant = variantProp ?? styles?.variant ?? "default";
    const size = sizeProp ?? styles?.size ?? "md";
    const tone = toneProp ?? styles?.tone ?? "default";
    const ResolvedComponent = (asChild ? Slot : Component) as ElementType;

    return (
      <ResolvedComponent
        ref={ref}
        className={cn(navbarLinkStyles({ active, variant, size }), className)}
        aria-current={active ? "page" : props["aria-current"]}
        {...swirskiAttrs("navbar-link", { size, tone, variant })}
        data-active={active ? "" : undefined}
        {...props}
      />
    );
  },
) as unknown as PolymorphicComponent<NavbarLinkProps, HTMLAnchorElement>);

export type NavbarDropdownProps = DropdownMenuProps & {
  variant?: NavbarVariant;
  size?: NavbarSize;
  tone?: NavbarTone;
};

export const NavbarDropdown = /* @__PURE__ */ namedComponent("NavbarDropdown", () => forwardRef<HTMLDivElement, NavbarDropdownProps>(
  function NavbarDropdown(
    { className, variant: variantProp, size: sizeProp, tone: toneProp, ...props },
    ref,
  ) {
    const styles = useNavbarStyles();
    const variant = variantProp ?? styles?.variant ?? "default";
    const size = sizeProp ?? styles?.size ?? "md";
    const tone = toneProp ?? styles?.tone ?? "default";
    return (
      <DropdownMenu
        ref={ref}
        className={cn("shrink-0", className)}
        variant={variant}
        size={size}
        tone={tone}
        {...swirskiAttrs("navbar-dropdown", { size, tone, variant })}
        {...props}
      />
    );
  },
));

export type NavbarDropdownTriggerProps =
  ButtonHTMLAttributes<HTMLButtonElement> & {
    active?: boolean;
    asChild?: boolean;
    variant?: NavbarVariant;
    size?: NavbarSize;
    /** @deprecated Omit this prop. The component uses the only supported value by default. */
    tone?: NavbarTone;
  };

export const NavbarDropdownTrigger = /* @__PURE__ */ namedComponent("NavbarDropdownTrigger", () => forwardRef<
  HTMLButtonElement,
  NavbarDropdownTriggerProps
>(function NavbarDropdownTrigger(
  {
    active = false,
    asChild = false,
    children,
    className,
    variant: variantProp,
    size: sizeProp,
    tone: toneProp,
    disabled,
    onClick,
    onKeyDown,
    ...props
  },
  ref,
) {
  const styles = useDropdownMenu();
  const variant = variantProp ?? styles?.variant ?? "default";
  const size = sizeProp ?? styles?.size ?? "md";
  const tone = toneProp ?? styles?.tone ?? "default";
  const { contentId, focusIntentRef, open, setOpen, triggerRef } = styles;
  const isDisabled = disabled || props["aria-disabled"] === true || props["aria-disabled"] === "true";
  const Component = asChild ? Slot : "button";

  return (
    <Component
      ref={composeRefs(triggerRef, ref)}
      className={cn(
        navbarLinkStyles({ active, variant, size }),
        "cursor-pointer gap-2",
        className,
      )}
      onClick={(event) => {
        if (isDisabled) {
          event.preventDefault();
          return;
        }
        onClick?.(event);

        if (!event.defaultPrevented) {
          if (!open) focusIntentRef.current = "first";
          setOpen((current) => !current);
        }
      }}
      onKeyDown={(event) => {
        if (isDisabled) {
          event.preventDefault();
          return;
        }
        onKeyDown?.(event);

        if (event.defaultPrevented) {
          return;
        }

        if (
          event.key === "ArrowDown" ||
          event.key === "Enter" ||
          event.key === " "
        ) {
          event.preventDefault();
          focusIntentRef.current = "first";
          setOpen(true);
          return;
        }

        if (event.key === "ArrowUp") {
          event.preventDefault();
          focusIntentRef.current = "last";
          setOpen(true);
        }
      }}
      type={asChild ? undefined : "button"}
      id={`${contentId}-trigger`}
      aria-controls={open ? contentId : undefined}
      aria-expanded={open}
      aria-haspopup="menu"
      data-state={open ? "open" : "closed"}
      {...swirskiAttrs("navbar-dropdown-trigger", { size, tone, variant })}
      data-active={active ? "" : undefined}
      {...props}
      disabled={asChild ? undefined : disabled}
      aria-disabled={isDisabled || undefined}
      tabIndex={asChild && isDisabled ? -1 : props.tabIndex}
    >
      {asChild ? (
        children
      ) : (
        <>
          {children}
          <span
            aria-hidden="true"
            className="h-0 w-0 border-x-[4px] border-t-[5px] border-x-transparent border-t-current"
          />
        </>
      )}
    </Component>
  );
}) as unknown as PolymorphicComponent<NavbarDropdownTriggerProps, HTMLButtonElement>);

export type NavbarDropdownContentProps = DropdownMenuContentProps & {
  variant?: NavbarVariant;
  size?: NavbarSize;
  tone?: NavbarTone;
};

export const NavbarDropdownContent = /* @__PURE__ */ namedComponent("NavbarDropdownContent", () => forwardRef<
  HTMLDivElement,
  NavbarDropdownContentProps
>(function NavbarDropdownContent(
  { className, variant: variantProp, size: sizeProp, tone: toneProp, ...props },
  ref,
) {
  const styles = useDropdownMenu();
  const variant = variantProp ?? styles?.variant ?? "default";
  const size = sizeProp ?? styles?.size ?? "md";
  const tone = toneProp ?? styles?.tone ?? "default";
  return (
    <DropdownMenuContent
      ref={ref}
      className={cn("min-w-56", className)}
      variant={variant}
      size={size}
      tone={tone}
      {...swirskiAttrs("navbar-dropdown-content", { size, tone, variant })}
      {...props}
    />
  );
}));

export type NavbarDropdownItemProps = DropdownMenuItemProps & {
  variant?: NavbarVariant;
  size?: NavbarSize;
  tone?: NavbarTone;
};

export const NavbarDropdownItem = /* @__PURE__ */ namedComponent("NavbarDropdownItem", () => forwardRef<
  HTMLButtonElement,
  NavbarDropdownItemProps
>(function NavbarDropdownItem(
  { variant: variantProp, size: sizeProp, tone: toneProp, ...props },
  ref,
) {
  const styles = useDropdownMenu();
  const variant = variantProp ?? styles?.variant ?? "default";
  const size = sizeProp ?? styles?.size ?? "md";
  const tone = toneProp ?? styles?.tone ?? "default";
  return (
    <DropdownMenuItem
      ref={ref}
      variant={variant}
      size={size}
      tone={tone}
      {...swirskiAttrs("navbar-dropdown-item", { size, tone, variant })}
      {...props}
    />
  );
}) as unknown as PolymorphicComponent<NavbarDropdownItemProps, HTMLButtonElement>);

export type NavbarDropdownLinkProps =
  AnchorHTMLAttributes<HTMLAnchorElement> & {
    active?: boolean;
    as?: ElementType;
    asChild?: boolean;
    variant?: NavbarVariant;
    size?: NavbarSize;
    /** @deprecated Omit this prop. The component uses the only supported value by default. */
    tone?: NavbarTone;
  };

export const NavbarDropdownLink = /* @__PURE__ */ namedComponent("NavbarDropdownLink", () => forwardRef<
  HTMLAnchorElement,
  NavbarDropdownLinkProps
>(function NavbarDropdownLink(
  {
    active = false,
    as: Component = "a",
    asChild = false,
    className,
    variant: variantProp,
    size: sizeProp,
    tone: toneProp,
    ...props
  },
  ref,
) {
  const styles = useDropdownMenu();
  const variant = variantProp ?? styles?.variant ?? "default";
  const size = sizeProp ?? styles?.size ?? "md";
  const tone = toneProp ?? styles?.tone ?? "default";
  const ResolvedComponent = (asChild ? Slot : Component) as ElementType;

  return (
    <DropdownMenuItem
      asChild
      active={active}
      className={cn("no-underline", className)}
      variant={variant}
      size={size}
      tone={tone}
    >
      <ResolvedComponent
        ref={ref}
        aria-current={active ? "page" : props["aria-current"]}
        data-active={active ? "" : undefined}
        {...swirskiAttrs("navbar-dropdown-link", { size, tone, variant })}
        {...props}
      />
    </DropdownMenuItem>
  );
}) as unknown as PolymorphicComponent<NavbarDropdownLinkProps, HTMLAnchorElement>);

export type NavbarActionsProps = {
  asChild?: boolean;
  /** @deprecated This only sets a data attribute. Omit it for built-in styling, or use className or style to customize. */
  variant?: NavbarVariant;
  /** @deprecated This only sets a data attribute. Omit it for built-in styling, or use className or style to customize. */
  size?: NavbarSize;
  /** @deprecated Omit this prop. The component uses the only supported value by default. */
  tone?: NavbarTone;
} & HTMLAttributes<HTMLDivElement>;

export const NavbarActions = /* @__PURE__ */ namedComponent("NavbarActions", () => forwardRef<HTMLDivElement, NavbarActionsProps>(
  function NavbarActions(
    {
      asChild = false,
      className,
      variant: variantProp,
      size: sizeProp,
      tone: toneProp,
      ...props
    },
    ref,
  ) {
    const styles = useNavbarStyles();
    const variant = variantProp ?? styles?.variant ?? "default";
    const size = sizeProp ?? styles?.size ?? "md";
    const tone = toneProp ?? styles?.tone ?? "default";
    const Component = asChild ? Slot : "div";

    return (
      <Component
        ref={ref}
        className={cn(
          "flex shrink-0 items-center justify-end gap-2",
          className,
        )}
        {...swirskiAttrs("navbar-actions", { size, tone, variant })}
        {...props}
      />
    );
  },
) as unknown as PolymorphicComponent<NavbarActionsProps, HTMLDivElement>);
