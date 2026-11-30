"use client";

import { HTMLAttributes, ReactNode, forwardRef, useId, useState } from "react";
import { Button } from "../button";
import { cn, swirskiAttrs } from "../../system";

export type FilterBarProps = HTMLAttributes<HTMLDivElement> & {
  search?: ReactNode;
  children?: ReactNode;
  activeCount?: number;
  onReset?: () => void;
  resetLabel?: string;
  filtersLabel?: string;
  defaultExpanded?: boolean;
};

export const FilterBar = /* @__PURE__ */ forwardRef<HTMLDivElement, FilterBarProps>(function FilterBar(
  { activeCount = 0, children, className, defaultExpanded = false, filtersLabel = "Filters", onReset, resetLabel = "Reset", search, ...props }, ref,
) {
  const [expanded, setExpanded] = useState(defaultExpanded);
  const panelId = useId();
  return (
    <div ref={ref} className={cn("grid gap-4 border-y-[length:var(--sw-border-width)] border-[var(--sw-color-border,var(--sw-color-ink))] py-4 lg:grid-cols-[minmax(14rem,24rem)_1fr] lg:items-end", className)} {...swirskiAttrs("filter-bar", { variant: "responsive" })} {...props}>
      <div className="grid gap-3">
        {search}
        <Button type="button" size="sm" tone="yellow" className="w-fit sm:hidden" aria-expanded={expanded} aria-controls={panelId} onClick={() => setExpanded((value) => !value)}>
          {filtersLabel}{activeCount > 0 ? ` (${activeCount})` : ""}
        </Button>
      </div>
      <div id={panelId} className={cn("gap-3 sm:grid sm:grid-cols-[repeat(auto-fit,minmax(10rem,1fr))] sm:items-end", expanded ? "grid" : "hidden sm:grid")}>
        {children}
        {onReset && <Button type="button" variant="outline" disabled={activeCount === 0} onClick={onReset}>{resetLabel}</Button>}
      </div>
    </div>
  );
});
