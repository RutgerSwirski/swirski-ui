import { forwardRef, type AnchorHTMLAttributes, type HTMLAttributes, type ReactElement } from "react";
import { cn, swirskiAttrs } from "../../system";
import { paginationControlClass } from "./pagination-presentation";
import type { PaginationSize, PaginationTone, PaginationVariant } from "./Pagination";

type LinkItem = Pick<AnchorHTMLAttributes<HTMLAnchorElement>, "rel" | "target"> & { href: string };
export type LinkPaginationProps = HTMLAttributes<HTMLElement> & {
  page: number;
  links: {
    previous?: LinkItem;
    next?: LinkItem;
    pages: readonly (LinkItem & { page: number })[];
  };
  size?: PaginationSize;
  tone?: PaginationTone;
  variant?: PaginationVariant;
  ellipses?: boolean;
  renderLink?: (link: AnchorHTMLAttributes<HTMLAnchorElement> & { href: string }) => ReactElement;
};

export const LinkPagination = /* @__PURE__ */ forwardRef<HTMLElement, LinkPaginationProps>(
  function LinkPagination({ page, links, size = "md", tone = "blue", variant = "default", ellipses = false, renderLink, className, ...props }, ref) {
    function link(item: LinkItem, label: string | number, current = false, direction?: "prev" | "next") {
      const attributes = {
        ...item,
        rel: item.rel ?? direction,
        children: label,
        "aria-current": current ? "page" as const : undefined,
        "aria-label": typeof label === "number" ? `Page ${label}` : undefined,
        className: paginationControlClass(size, tone, variant, current, "inline-grid place-items-center"),
        ...swirskiAttrs("pagination-link", { size, tone, variant }),
      };
      return renderLink ? renderLink(attributes) : <a {...attributes} />;
    }

    return (
      <nav ref={ref} aria-label="Pagination" className={cn("flex flex-wrap items-center gap-2", className)} {...swirskiAttrs("pagination", { size, tone, variant })} {...props}>
        {links.previous && link(links.previous, "Prev", false, "prev")}
        {links.pages.map((item, index) => {
          const previous = links.pages[index - 1];
          return <span key={item.page} className="contents">
            {ellipses && previous && item.page - previous.page > 1 && <span aria-hidden="true">…</span>}
            {link({ href: item.href, rel: item.rel, target: item.target }, item.page, item.page === page)}
          </span>;
        })}
        {links.next && link(links.next, "Next", false, "next")}
      </nav>
    );
  },
);
