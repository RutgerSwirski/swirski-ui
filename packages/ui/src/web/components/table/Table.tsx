import { namedComponent } from "../../../shared/contracts";
import {
  HTMLAttributes,
  TableHTMLAttributes,
  TdHTMLAttributes,
  ThHTMLAttributes,
  forwardRef,
} from "react";
import { cn, swirskiAttrs } from "../../system";

export type TableVariant = "default" | "compact";
export type TableSize = "sm" | "md" | "lg";
export type TableTone = "default" | "inverted";

export type TableProps = {
  /** @deprecated This only sets a data attribute. Omit it for built-in styling, or use className or style to customize. */
  variant?: TableVariant;
  /** @deprecated This only sets a data attribute. Omit it for built-in styling, or use className or style to customize. */
  size?: TableSize;
  /** @deprecated This only sets a data attribute. Omit it for built-in styling, or use className or style to customize. */
  tone?: TableTone;
  wrapperClassName?: string;
} & TableHTMLAttributes<HTMLTableElement>;

export const Table = /* @__PURE__ */ namedComponent("Table", () => forwardRef<HTMLTableElement, TableProps>(function Table(
  {
    className,
    wrapperClassName,
    variant = "default",
    size = "md",
    tone = "default",
    ...props
  },
  ref,
) {
  return (
    <div
      className={cn(
        "w-full min-w-0 max-w-full overflow-x-auto border-[length:var(--sw-border-width)] border-[color:var(--sw-color-border,var(--sw-color-ink))] bg-[var(--sw-color-surface)] shadow-[calc(5px*var(--sw-shadow-scale,1))_calc(5px*var(--sw-shadow-scale,1))_0_var(--sw-color-shadow)] sm:shadow-[calc(8px*var(--sw-shadow-scale,1))_calc(8px*var(--sw-shadow-scale,1))_0_var(--sw-color-shadow)]",
        wrapperClassName,
      )}
      {...swirskiAttrs("table-wrapper", { size, tone, variant })}
    >
      <table
        ref={ref}
        className={cn("w-full min-w-96 border-collapse text-left", className)}
        {...swirskiAttrs("table", { size, tone, variant })}
        {...props}
      />
    </div>
  );
}));

export type TableHeadProps = {
  /** @deprecated This only sets a data attribute. Omit it for built-in styling, or use className or style to customize. */
  variant?: TableVariant;
  /** @deprecated This only sets a data attribute. Omit it for built-in styling, or use className or style to customize. */
  size?: TableSize;
  /** @deprecated This only sets a data attribute. Omit it for built-in styling, or use className or style to customize. */
  tone?: TableTone;
} & HTMLAttributes<HTMLTableSectionElement>;

export type TableBodyProps = TableHeadProps;

export const TableHead = /* @__PURE__ */ namedComponent("TableHead", () => forwardRef<HTMLTableSectionElement, TableHeadProps>(
  function TableHead(
    { className, variant = "default", size = "md", tone = "default", ...props },
    ref,
  ) {
    return (
      <thead
        ref={ref}
        className={cn("bg-[var(--sw-color-ink)] text-[color:var(--sw-color-surface)]", className)}
        {...swirskiAttrs("table-head", { size, tone, variant })}
        {...props}
      />
    );
  },
));

export const TableBody = /* @__PURE__ */ namedComponent("TableBody", () => forwardRef<HTMLTableSectionElement, TableBodyProps>(
  function TableBody(
    { className, variant = "default", size = "md", tone = "default", ...props },
    ref,
  ) {
    return (
      <tbody
        ref={ref}
        className={className}
        {...swirskiAttrs("table-body", { size, tone, variant })}
        {...props}
      />
    );
  },
));

export type TableRowProps = {
  /** @deprecated This only sets a data attribute. Omit it for built-in styling, or use className or style to customize. */
  variant?: TableVariant;
  /** @deprecated This only sets a data attribute. Omit it for built-in styling, or use className or style to customize. */
  size?: TableSize;
  /** @deprecated This only sets a data attribute. Omit it for built-in styling, or use className or style to customize. */
  tone?: TableTone;
} & HTMLAttributes<HTMLTableRowElement>;

export const TableRow = /* @__PURE__ */ namedComponent("TableRow", () => forwardRef<HTMLTableRowElement, TableRowProps>(
  function TableRow(
    { className, variant = "default", size = "md", tone = "default", ...props },
    ref,
  ) {
    return (
      <tr
        ref={ref}
        className={cn("border-b-[length:var(--sw-border-width)] border-[color:var(--sw-color-border,var(--sw-color-ink))] last:border-b-0", className)}
        {...swirskiAttrs("table-row", { size, tone, variant })}
        {...props}
      />
    );
  },
));

export type TableHeaderProps = {
  /** @deprecated This only sets a data attribute. Omit it for built-in styling, or use className or style to customize. */
  variant?: TableVariant;
  size?: TableSize;
  /** @deprecated This only sets a data attribute. Omit it for built-in styling, or use className or style to customize. */
  tone?: TableTone;
} & ThHTMLAttributes<HTMLTableCellElement>;

const cellSizeStyles: Record<TableSize, string> = {
  sm: "px-3 py-2 text-xs",
  md: "px-4 py-3 text-sm",
  lg: "px-5 py-4 text-base",
};

export const TableHeader = /* @__PURE__ */ namedComponent("TableHeader", () => forwardRef<HTMLTableCellElement, TableHeaderProps>(
  function TableHeader(
    { className, variant = "default", size = "md", tone = "default", ...props },
    ref,
  ) {
    return (
      <th
        ref={ref}
        className={cn("font-black uppercase", cellSizeStyles[size], className)}
        {...swirskiAttrs("table-header", { size, tone, variant })}
        {...props}
      />
    );
  },
));

export type TableCellProps = {
  /** @deprecated This only sets a data attribute. Omit it for built-in styling, or use className or style to customize. */
  variant?: TableVariant;
  size?: TableSize;
  /** @deprecated This only sets a data attribute. Omit it for built-in styling, or use className or style to customize. */
  tone?: TableTone;
} & TdHTMLAttributes<HTMLTableCellElement>;

export const TableCell = /* @__PURE__ */ namedComponent("TableCell", () => forwardRef<HTMLTableCellElement, TableCellProps>(
  function TableCell(
    { className, variant = "default", size = "md", tone = "default", ...props },
    ref,
  ) {
    return (
      <td
        ref={ref}
        className={cn(
          "font-bold text-[color:var(--sw-color-muted)]",
          cellSizeStyles[size],
          className,
        )}
        {...swirskiAttrs("table-cell", { size, tone, variant })}
        {...props}
      />
    );
  },
));
