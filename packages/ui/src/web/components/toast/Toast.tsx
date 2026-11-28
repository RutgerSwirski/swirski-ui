"use client";

import { namedComponent } from "../../../shared/contracts";
import {
  ButtonHTMLAttributes,
  HTMLAttributes,
  ReactNode,
  createContext,
  forwardRef,
  useCallback,
  useContext,
  useMemo,
  useState,
} from "react";
import { createPortal } from "react-dom";
import { cn, swirskiAttrs } from "../../system";
import { usePortalRoot } from "../../hooks/use-portal-root/usePortalRoot";

export type ToastTone = "blue" | "yellow" | "red" | "white";
export type ToastVariant = "solid" | "outline";
export type ToastSize = "sm" | "md" | "lg";
export type ToastItem = {
  id: string;
  title: ReactNode;
  description?: ReactNode;
  tone?: ToastTone;
};

type ToastContextValue = {
  toasts: ToastItem[];
  addToast: (toast: Omit<ToastItem, "id"> & { id?: string }) => void;
  removeToast: (id: string) => void;
};

const ToastContext = /* @__PURE__ */ createContext<ToastContextValue | null>(null);

const toneStyles: Record<ToastTone, string> = {
  blue: "bg-[var(--sw-color-blue)] text-[color:var(--sw-color-on-blue)]",
  yellow: "bg-[var(--sw-color-yellow)] text-[color:var(--sw-color-on-yellow)]",
  red: "bg-[var(--sw-color-red)] text-[color:var(--sw-color-on-red)]",
  white: "bg-[var(--sw-color-surface)] text-[color:var(--sw-color-ink)]",
};

export type ToastProviderProps = {
  children: ReactNode;
  /** @deprecated This only sets a data attribute. Omit it for built-in styling, or use className or style to customize. */
  variant?: ToastVariant;
  /** @deprecated This only sets a data attribute. Omit it for built-in styling, or use className or style to customize. */
  size?: ToastSize;
  /** @deprecated This only sets a data attribute. Omit it for built-in styling, or use className or style to customize. */
  tone?: ToastTone;
};

export function ToastProvider({
  children,
  variant: _variant = "solid",
  size: _size = "md",
  tone: _tone = "yellow",
}: ToastProviderProps) {
  const [toasts, setToasts] = useState<ToastItem[]>([]);

  const addToast = useCallback<ToastContextValue["addToast"]>((toast) => {
    const id = toast.id ?? `${Date.now()}-${Math.random()}`;
    setToasts((currentToasts) => [...currentToasts, { ...toast, id }]);
  }, []);

  const removeToast = useCallback((id: string) => {
    setToasts((currentToasts) =>
      currentToasts.filter((toast) => toast.id !== id),
    );
  }, []);
  const context = useMemo(() => ({ toasts, addToast, removeToast }), [toasts, addToast, removeToast]);

  return (
    <ToastContext.Provider value={context}>
      {children}
    </ToastContext.Provider>
  );
}

export function useToast() {
  const context = useContext(ToastContext);

  if (!context) {
    throw new Error("useToast must be used inside ToastProvider.");
  }

  return context;
}

export type ToastProps = HTMLAttributes<HTMLDivElement> & {
  variant?: ToastVariant;
  size?: ToastSize;
  tone?: ToastTone;
};

const sizeStyles: Record<ToastSize, string> = {
  sm: "p-[calc(3*var(--sw-spacing-unit,0.25rem))]",
  md: "p-[calc(4*var(--sw-spacing-unit,0.25rem))]",
  lg: "p-[calc(5*var(--sw-spacing-unit,0.25rem))]",
};

export const Toast = /* @__PURE__ */ namedComponent("Toast", () => forwardRef<HTMLDivElement, ToastProps>(function Toast(
  { variant = "solid", size = "md", tone = "yellow", className, ...props },
  ref,
) {
  return (
    <div
      ref={ref}
      className={cn(
        "rounded-[var(--sw-radius-lg,0px)] border-[length:var(--sw-border-width)] border-[color:var(--sw-color-border,#000)] shadow-[calc(6px*var(--sw-shadow-scale,1))_calc(6px*var(--sw-shadow-scale,1))_0_var(--sw-color-shadow)]",
        sizeStyles[size],
        variant === "solid" ? toneStyles[tone] : "bg-[var(--sw-color-surface)] text-[color:var(--sw-color-ink)]",
        className,
      )}
      role="status"
      {...swirskiAttrs("toast", { size, tone, variant })}
      {...props}
    />
  );
}));

export type ToastTitleProps = HTMLAttributes<HTMLHeadingElement> & {
  /** @deprecated This only sets a data attribute. Omit it for built-in styling, or use className or style to customize. */
  variant?: ToastVariant;
  /** @deprecated This only sets a data attribute. Omit it for built-in styling, or use className or style to customize. */
  size?: ToastSize;
  /** @deprecated This only sets a data attribute. Omit it for built-in styling, or use className or style to customize. */
  tone?: ToastTone;
};

export const ToastTitle = /* @__PURE__ */ namedComponent("ToastTitle", () => forwardRef<HTMLHeadingElement, ToastTitleProps>(
  function ToastTitle(
    { className, variant = "solid", size = "md", tone = "yellow", ...props },
    ref,
  ) {
    return (
      <h3
        ref={ref}
        className={cn("font-black uppercase", className)}
        {...swirskiAttrs("toast-title", { size, tone, variant })}
        {...props}
      />
    );
  },
));

export type ToastDescriptionProps = HTMLAttributes<HTMLParagraphElement> & {
  /** @deprecated This only sets a data attribute. Omit it for built-in styling, or use className or style to customize. */
  variant?: ToastVariant;
  /** @deprecated This only sets a data attribute. Omit it for built-in styling, or use className or style to customize. */
  size?: ToastSize;
  /** @deprecated This only sets a data attribute. Omit it for built-in styling, or use className or style to customize. */
  tone?: ToastTone;
};

export const ToastDescription = /* @__PURE__ */ namedComponent("ToastDescription", () => forwardRef<
  HTMLParagraphElement,
  ToastDescriptionProps
>(function ToastDescription(
  { className, variant = "solid", size = "md", tone = "yellow", ...props },
  ref,
) {
  return (
    <p
      ref={ref}
      className={cn("mt-1 text-sm font-bold leading-5", className)}
      {...swirskiAttrs("toast-description", { size, tone, variant })}
      {...props}
    />
  );
}));

export type ToastCloseProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  /** @deprecated This only sets a data attribute. Omit it for built-in styling, or use className or style to customize. */
  variant?: ToastVariant;
  /** @deprecated This only sets a data attribute. Omit it for built-in styling, or use className or style to customize. */
  size?: ToastSize;
  /** @deprecated This only sets a data attribute. Omit it for built-in styling, or use className or style to customize. */
  tone?: ToastTone;
};

export const ToastClose = /* @__PURE__ */ namedComponent("ToastClose", () => forwardRef<HTMLButtonElement, ToastCloseProps>(
  function ToastClose(
    { className, variant = "solid", size = "md", tone = "yellow", ...props },
    ref,
  ) {
    return (
      <button
        ref={ref}
        className={cn("ml-auto font-black uppercase underline", className)}
        type="button"
        {...swirskiAttrs("toast-close", { size, tone, variant })}
        {...props}
      />
    );
  },
));

export type ToastViewportProps = {
  /** @deprecated This only sets a data attribute. Omit it for built-in styling, or use className or style to customize. */
  variant?: ToastVariant;
  /** @deprecated This only sets a data attribute. Omit it for built-in styling, or use className or style to customize. */
  size?: ToastSize;
  /** @deprecated This only sets a data attribute. Omit it for built-in styling, or use className or style to customize. */
  tone?: ToastTone;
} & HTMLAttributes<HTMLDivElement>;

export const ToastViewport = /* @__PURE__ */ namedComponent("ToastViewport", () => forwardRef<HTMLDivElement, ToastViewportProps>(
  function ToastViewport(
    { className, variant = "solid", size = "md", tone = "yellow", ...props },
    ref,
  ) {
    const { toasts, removeToast } = useToast();
    const portalRoot = usePortalRoot();

    if (!portalRoot) {
      return null;
    }

    return createPortal(
      <div
        ref={ref}
        className={cn("fixed bottom-4 right-4 z-50 grid w-80 gap-3", className)}
        {...swirskiAttrs("toast-viewport", { size, tone, variant })}
        {...props}
      >
        {toasts.map((toast) => (
          <Toast key={toast.id} tone={toast.tone}>
            <div className="flex gap-3">
              <div>
                <ToastTitle>{toast.title}</ToastTitle>
                {toast.description && (
                  <ToastDescription>{toast.description}</ToastDescription>
                )}
              </div>
              <ToastClose onClick={() => removeToast(toast.id)}>
                Close
              </ToastClose>
            </div>
          </Toast>
        ))}
      </div>,
      portalRoot,
    );
  },
));
