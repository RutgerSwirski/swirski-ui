import { forwardRef, type SelectHTMLAttributes } from "react";
import { cn, swirskiAttrs } from "../../system";
import { selectChevronClass, selectControlClass } from "./select-presentation";
import type { SelectSize, SelectVariant } from "./select-types";

export type NativeSelectProps = SelectHTMLAttributes<HTMLSelectElement> & {
  controlSize?: SelectSize;
  variant?: SelectVariant;
  invalid?: boolean;
};

export const NativeSelect = /* @__PURE__ */ forwardRef<HTMLSelectElement, NativeSelectProps>(
  function NativeSelect({ controlSize = "md", variant = "default", invalid, className, multiple, size, "aria-invalid": ariaInvalid, ...props }, ref) {
    const invalidState = invalid ?? (ariaInvalid !== undefined && ariaInvalid !== false && ariaInvalid !== "false");
    const dropdown = !multiple && (size === undefined || size <= 1);
    const select = <select {...props} ref={ref} multiple={multiple} size={size} aria-invalid={ariaInvalid ?? (invalid || undefined)}
      className={selectControlClass(controlSize, variant, invalidState, cn(dropdown && "appearance-none pe-12 forced-colors:appearance-auto", className))}
      {...swirskiAttrs("native-select", { size: controlSize, variant })} />;
    return dropdown ? <span className="relative block min-w-0">
      {select}
      <span aria-hidden="true" className={cn(selectChevronClass, "pointer-events-none absolute end-3 top-1/2 -translate-y-1/2 forced-colors:hidden")}>v</span>
    </span> : select;
  },
);
