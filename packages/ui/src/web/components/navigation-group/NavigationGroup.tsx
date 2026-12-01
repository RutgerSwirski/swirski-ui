import { forwardRef, type AnchorHTMLAttributes, type HTMLAttributes, type ReactElement, type RefAttributes } from "react";
import { cn, swirskiAttrs } from "../../system";
import { paginationControlClass } from "../pagination/pagination-presentation";
import type { PaginationSize, PaginationTone } from "../pagination/Pagination";

export type NavigationGroupProps = HTMLAttributes<HTMLElement> & { orientation?: "horizontal" | "vertical" };
export const NavigationGroup = /* @__PURE__ */ forwardRef<HTMLElement, NavigationGroupProps>(
  function NavigationGroup({ orientation = "horizontal", className, ...props }, ref) {
    return <nav ref={ref} className={cn("flex gap-2", orientation === "vertical" ? "flex-col items-start" : "flex-wrap items-center", className)}
      {...swirskiAttrs("navigation-group", { variant: orientation })} {...props} />;
  },
);

export type NavigationItemProps = AnchorHTMLAttributes<HTMLAnchorElement> & {
  active?: boolean;
  href: string;
  renderLink?: (link: AnchorHTMLAttributes<HTMLAnchorElement> & RefAttributes<HTMLAnchorElement> & { href: string }) => ReactElement;
  size?: PaginationSize;
  tone?: PaginationTone;
};
export const NavigationItem = /* @__PURE__ */ forwardRef<HTMLAnchorElement, NavigationItemProps>(
  function NavigationItem({ active, renderLink, size = "md", tone = "yellow", className, "aria-current": current, ...props }, ref) {
    const link = {
      ...props,
      ref: ref ?? undefined,
      "aria-current": current ?? (active ? "page" as const : undefined),
      className: paginationControlClass(size, tone, "compact", active ?? (Boolean(current) && current !== "false"), cn("inline-flex items-center", className)),
      ...swirskiAttrs("navigation-item", { size, tone }),
    };
    return renderLink ? renderLink(link) : <a {...link} />;
  },
);
