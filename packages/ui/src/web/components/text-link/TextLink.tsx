import { forwardRef, type AnchorHTMLAttributes, type ReactElement, type RefAttributes } from "react";
import { cn, focusVisibleStyles, swirskiAttrs } from "../../system";

type LinkAttributes = AnchorHTMLAttributes<HTMLAnchorElement> & { href: string };
export type TextLinkProps = LinkAttributes & {
  tone?: "default" | "blue" | "red" | "yellow";
  underline?: "always" | "hover" | "none";
  variant?: "inline" | "standalone";
  renderLink?: (props: LinkAttributes & RefAttributes<HTMLAnchorElement>) => ReactElement;
};

const tones = {
  default: "text-[color:var(--sw-color-ink)]",
  blue: "text-[color:var(--sw-color-blue-text)]",
  red: "text-[color:var(--sw-color-red-text)]",
  yellow: "text-[color:var(--sw-color-yellow-text)]",
};

export const TextLink = /* @__PURE__ */ forwardRef<HTMLAnchorElement, TextLinkProps>(
  function TextLink({ tone = "default", underline = "always", variant = "inline", className, renderLink, ...props }, ref) {
    const link = {
      ...props, ref,
      className: cn(tones[tone], "underline-offset-4", focusVisibleStyles,
        underline === "always" && "underline",
        underline === "hover" && "hover:underline focus-visible:underline",
        underline === "none" && "no-underline",
        variant === "standalone" && "inline-block font-bold", className),
      ...swirskiAttrs("text-link", { tone, variant }),
    };
    return renderLink ? renderLink(link) : <a {...link} />;
  },
);
