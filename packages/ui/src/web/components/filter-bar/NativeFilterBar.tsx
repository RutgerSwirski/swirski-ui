import { forwardRef, type HTMLAttributes, type ReactNode } from "react";
import { cn, focusVisibleStyles, swirskiAttrs } from "../../system";
import { filterBarClass, filterPanelClass } from "./filter-bar-presentation";

export type NativeFilterBarProps = HTMLAttributes<HTMLDivElement> & {
  search?: ReactNode;
  disclosure?: "static" | "native";
  activeCount?: number;
  defaultExpanded?: boolean;
  filtersLabel?: string;
  clearHref?: string;
  reset?: boolean;
  resetLabel?: string;
};

export const NativeFilterBar = /* @__PURE__ */ forwardRef<HTMLDivElement, NativeFilterBarProps>(
  function NativeFilterBar({ search, children, disclosure = "native", activeCount = 0, defaultExpanded = false,
    filtersLabel = "Filters", clearHref, reset, resetLabel = "Reset", className, ...props }, ref) {
    const actionClass = cn("w-fit underline underline-offset-4", focusVisibleStyles);
    const panel = <div className={cn("grid", filterPanelClass, disclosure === "native" && "mt-3")}>
      {children}
      {clearHref !== undefined ? <a href={clearHref} className={actionClass}>{resetLabel}</a> :
        reset && <button type="reset" className={actionClass}>{resetLabel}</button>}
    </div>;
    const label = activeCount > 0 ? `${filtersLabel} (${activeCount})` : filtersLabel;
    return (
      <div ref={ref} className={cn(filterBarClass, className)} {...swirskiAttrs("filter-bar", { variant: disclosure })} {...props}>
        {search && <div>{search}</div>}
        {disclosure === "native"
          ? <details className={search ? undefined : "col-span-full"} open={defaultExpanded}><summary className={cn("w-fit cursor-pointer font-black uppercase", focusVisibleStyles)}>{label}</summary>{panel}</details>
          : <div className={search ? undefined : "col-span-full"} role="group" aria-label={label}>{panel}</div>}
      </div>
    );
  },
);
