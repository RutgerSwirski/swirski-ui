"use client";

import { namedComponent } from "../../../shared/contracts";
import { ButtonHTMLAttributes, HTMLAttributes, forwardRef } from "react";
import {
  cn,
  swirskiAttrs,
} from "../../system";
import { paginationControlClass } from "./pagination-presentation";

export type PaginationVariant = "default" | "compact";
export type PaginationSize = "sm" | "md" | "lg";
export type PaginationTone = "blue" | "yellow" | "black";

export type PaginationProps = {
  page: number;
  total: number;
  onPageChange?: (page: number) => void;
  variant?: PaginationVariant;
  size?: PaginationSize;
  tone?: PaginationTone;
} & HTMLAttributes<HTMLDivElement>;

export const Pagination = /* @__PURE__ */ namedComponent("Pagination", () => forwardRef<HTMLElement, PaginationProps>(
  function Pagination(
    {
      page,
      total,
      onPageChange,
      variant = "default",
      size = "md",
      tone = "blue",
      className,
      ...props
    },
    ref,
  ) {
    const pages = Array.from({ length: total }, (_, index) => index + 1);

    return (
      <nav
        ref={ref}
        className={cn("flex flex-wrap items-center gap-2", className)}
        aria-label="Pagination"
        {...swirskiAttrs("pagination", { size, tone, variant })}
        {...props}
      >
        <PaginationButton
          disabled={page <= 1}
          onClick={() => onPageChange?.(page - 1)}
          size={size}
          tone={tone}
          variant={variant}
        >
          Prev
        </PaginationButton>
        {pages.map((item) => (
          <PaginationButton
            key={item}
            aria-current={item === page ? "page" : undefined}
            active={item === page}
            onClick={() => onPageChange?.(item)}
            size={size}
            tone={tone}
            variant={variant}
          >
            {item}
          </PaginationButton>
        ))}
        <PaginationButton
          disabled={page >= total}
          onClick={() => onPageChange?.(page + 1)}
          size={size}
          tone={tone}
          variant={variant}
        >
          Next
        </PaginationButton>
      </nav>
    );
  },
));

export type PaginationButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  active?: boolean;
  variant?: PaginationVariant;
  size?: PaginationSize;
  tone?: PaginationTone;
};

export const PaginationButton = /* @__PURE__ */ namedComponent("PaginationButton", () => forwardRef<
  HTMLButtonElement,
  PaginationButtonProps
>(function PaginationButton(
  {
    active = false,
    variant = "default",
    size = "md",
    tone = "blue",
    className,
    ...props
  },
  ref,
) {
  return (
    <button
      ref={ref}
      className={paginationControlClass(size, tone, variant, active, className)}
      type="button"
      {...swirskiAttrs("pagination-button", { size, tone, variant })}
      data-active={active ? "" : undefined}
      {...props}
    />
  );
}));
