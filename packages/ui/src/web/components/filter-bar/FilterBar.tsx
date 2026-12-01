"use client";

import { HTMLAttributes, ReactNode, forwardRef, useId, useState } from "react";
import { Button } from "../button";
import { cn, swirskiAttrs } from "../../system";
import { filterBarClass, filterPanelClass } from "./filter-bar-presentation";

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
    <div ref={ref} className={cn(filterBarClass, className)} {...swirskiAttrs("filter-bar", { variant: "responsive" })} {...props}>
      <div className="grid gap-3">
        {search}
        <Button type="button" size="sm" tone="yellow" className="w-fit sm:hidden" aria-expanded={expanded} aria-controls={panelId} onClick={() => setExpanded((value) => !value)}>
          {filtersLabel}{activeCount > 0 ? ` (${activeCount})` : ""}
        </Button>
      </div>
      <div id={panelId} className={cn(filterPanelClass, expanded ? "grid" : "hidden sm:grid")}>
        {children}
        {onReset && <Button type="button" variant="outline" disabled={activeCount === 0} onClick={onReset}>{resetLabel}</Button>}
      </div>
    </div>
  );
});
