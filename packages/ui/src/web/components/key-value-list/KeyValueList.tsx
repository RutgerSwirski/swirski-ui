import { HTMLAttributes, ReactNode, forwardRef } from "react";
import { cn, swirskiAttrs } from "../../system";

export type KeyValueListProps = HTMLAttributes<HTMLDListElement> & {
  layout?: "stacked" | "aligned";
  size?: "sm" | "md" | "lg";
  tone?: "default" | "muted";
};

export const KeyValueList = /* @__PURE__ */ forwardRef<HTMLDListElement, KeyValueListProps>(function KeyValueList(
  { className, layout = "stacked", size = "md", tone = "default", ...props }, ref,
) {
  return <dl ref={ref} className={cn(
    "divide-y divide-[var(--sw-color-border,var(--sw-color-ink))]",
    size === "sm" && "text-sm",
    size === "lg" && "text-lg",
    tone === "muted" && "text-[color:var(--sw-color-muted)]",
    className,
  )} {...swirskiAttrs("key-value-list", { size, tone, variant: layout })} {...props} />;
});

export type KeyValueItemProps = Omit<HTMLAttributes<HTMLDivElement>, "children"> & {
  label: ReactNode;
  value: ReactNode;
};

export const KeyValueItem = /* @__PURE__ */ forwardRef<HTMLDivElement, KeyValueItemProps>(function KeyValueItem(
  { className, label, value, ...props }, ref,
) {
  return (
    <div ref={ref} className={cn("grid gap-1 py-3 [[data-swirski-variant=aligned]_&]:grid-cols-[minmax(7rem,0.4fr)_minmax(0,1fr)] [[data-swirski-variant=aligned]_&]:items-baseline", className)} {...props}>
      <dt className="text-xs font-black uppercase tracking-wide text-[var(--sw-color-muted,var(--sw-color-ink))]">{label}</dt>
      <dd className="min-w-0 font-bold">{value}</dd>
    </div>
  );
});
