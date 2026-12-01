import { HTMLAttributes, ReactNode, forwardRef } from "react";
import { cn, swirskiAttrs } from "../../system";

export type KeyValueListProps = HTMLAttributes<HTMLDListElement> & {
  layout?: "stacked" | "aligned";
  size?: "sm" | "md" | "lg";
  tone?: "default" | "muted";
  density?: "comfortable" | "compact";
  valueAlign?: "start" | "end";
};

export const KeyValueList = /* @__PURE__ */ forwardRef<HTMLDListElement, KeyValueListProps>(function KeyValueList(
  { className, layout = "stacked", size = "md", tone = "default", density = "comfortable", valueAlign = "start", ...props }, ref,
) {
  return <dl ref={ref} className={cn(
    "divide-y divide-[var(--sw-color-border,var(--sw-color-ink))]",
    size === "sm" && "text-sm",
    size === "lg" && "text-lg",
    tone === "muted" && "text-[color:var(--sw-color-muted)]",
    className,
  )} {...swirskiAttrs("key-value-list", { size, tone, variant: layout })} data-density={density} data-value-align={valueAlign} {...props} />;
});

export type KeyValueItemProps = Omit<HTMLAttributes<HTMLDivElement>, "children"> & {
  label: ReactNode;
  value: ReactNode;
  emphasis?: boolean;
};

export const KeyValueItem = /* @__PURE__ */ forwardRef<HTMLDivElement, KeyValueItemProps>(function KeyValueItem(
  { className, label, value, emphasis, ...props }, ref,
) {
  return (
    <div ref={ref} className={cn("grid gap-1 py-3 [dl[data-swirski-component=key-value-list][data-density=compact]>&]:py-1.5 [dl[data-swirski-component=key-value-list][data-swirski-variant=aligned]>&]:grid-cols-[minmax(min(7rem,40%),0.4fr)_minmax(0,1fr)] [dl[data-swirski-component=key-value-list][data-swirski-variant=aligned]>&]:items-baseline", className)} {...props}>
      <dt className={cn("min-w-0 break-words text-xs font-black uppercase tracking-wide", !emphasis && "text-[var(--sw-color-muted,var(--sw-color-ink))]")}>{label}</dt>
      <dd className={cn("m-0 min-w-0 break-words [dl[data-swirski-component=key-value-list][data-value-align=end]>div>&]:text-end", emphasis ? "font-black" : "font-bold")}>{value}</dd>
    </div>
  );
});
