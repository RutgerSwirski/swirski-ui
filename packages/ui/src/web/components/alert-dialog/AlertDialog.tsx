"use client";

import { forwardRef, type ForwardRefExoticComponent, type RefAttributes } from "react";
import { namedComponent } from "../../../shared/contracts";
import { Button, type ButtonProps } from "../button";
import { createDialogContent, type DialogContentProps } from "../dialog/DialogContent";
import { useDialog, type DialogProps } from "../dialog/DialogContext";
import type { DialogDescriptionProps, DialogTitleProps } from "../dialog/DialogSections";
import type { DialogTriggerProps } from "../dialog/DialogTrigger";

export type AlertDialogProps = DialogProps;
export type AlertDialogTriggerProps = DialogTriggerProps;
export type AlertDialogTitleProps = DialogTitleProps;
export type AlertDialogDescriptionProps = DialogDescriptionProps;
export type AlertDialogContentProps = Omit<DialogContentProps, "role" | "aria-modal" | "tabIndex">;
export const AlertDialogContent: ForwardRefExoticComponent<AlertDialogContentProps & RefAttributes<HTMLDivElement>> =
  /* @__PURE__ */ namedComponent("AlertDialogContent", () => createDialogContent("[data-alert-dialog-cancel]"));

export type AlertDialogCancelProps = Omit<Extract<ButtonProps, { href?: undefined }>, "as" | "asChild" | "href" | "type">;
export type AlertDialogActionProps = AlertDialogCancelProps & {
  /** Set false when dismissal depends on the outcome of an operation. */
  closeOnAction?: boolean;
};

function isAriaDisabled(value: ButtonProps["aria-disabled"]) {
  return value === true || value === "true";
}

export const AlertDialogCancel = /* @__PURE__ */ forwardRef<HTMLButtonElement, AlertDialogCancelProps>(
  function AlertDialogCancel({ children = "Cancel", disabled, onClick, variant = "outline", ...props }, ref) {
    const { setOpen } = useDialog();
    return <Button {...props} ref={ref} as="button" asChild={false} href={undefined} type="button" variant={variant}
      disabled={disabled || isAriaDisabled(props["aria-disabled"])}
      data-alert-dialog-cancel="" onClick={(event) => {
        onClick?.(event);
        if (!event.defaultPrevented) setOpen(false);
      }}>{children}</Button>;
  },
);

export const AlertDialogAction = /* @__PURE__ */ forwardRef<HTMLButtonElement, AlertDialogActionProps>(
  function AlertDialogAction({ closeOnAction = true, disabled, onClick, tone = "red", ...props }, ref) {
    const { setOpen } = useDialog();
    return <Button {...props} ref={ref} as="button" asChild={false} href={undefined} type="button" tone={tone}
      disabled={disabled || isAriaDisabled(props["aria-disabled"])}
      onClick={(event) => {
        onClick?.(event);
        if (closeOnAction && !event.defaultPrevented) setOpen(false);
      }} />;
  },
);
