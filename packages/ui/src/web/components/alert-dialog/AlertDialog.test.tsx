import { fireEvent, render, screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { StrictMode, useState } from "react";
import { expect, it, vi } from "vitest";
import { Dialog, DialogContent, DialogTitle, DialogTrigger } from "../dialog";
import {
  AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent,
  AlertDialogDescription, AlertDialogTitle, AlertDialogTrigger,
} from "./index";

it("names the alert, focuses Cancel before the first action and restores the trigger", async () => {
  const user = userEvent.setup();
  const confirm = vi.fn();
  const submit = vi.fn((event) => event.preventDefault());
  render(<StrictMode><form id="surrounding" onSubmit={submit}>
    <AlertDialog>
      <AlertDialogTrigger>Delete piece</AlertDialogTrigger>
      <AlertDialogContent>
        <AlertDialogTitle>Delete this piece?</AlertDialogTitle>
        <AlertDialogDescription>This action cannot be undone.</AlertDialogDescription>
        <AlertDialogAction form="surrounding" onClick={confirm}>Delete</AlertDialogAction>
        <AlertDialogCancel form="surrounding" />
      </AlertDialogContent>
    </AlertDialog>
  </form></StrictMode>);
  const trigger = screen.getByRole("button", { name: "Delete piece" });
  await user.click(trigger);
  const dialog = screen.getByRole("alertdialog", { name: "Delete this piece?" });
  expect(dialog).toHaveAccessibleDescription("This action cannot be undone.");
  const cancel = within(dialog).getByRole("button", { name: "Cancel" });
  await waitFor(() => expect(cancel).toHaveFocus());
  fireEvent.pointerDown(dialog.parentElement!.querySelector("[data-swirski-backdrop]")!, { button: 0 });
  expect(dialog).toBeInTheDocument();
  await user.keyboard("{Enter}");
  expect(confirm).not.toHaveBeenCalled();
  expect(submit).not.toHaveBeenCalled();
  await waitFor(() => expect(trigger).toHaveFocus());
  await user.keyboard("{Enter}");
  await waitFor(() => expect(screen.getByRole("button", { name: "Cancel" })).toHaveFocus());
  await user.tab();
  expect(screen.getByRole("button", { name: "Delete" })).toHaveFocus();
  await user.keyboard("{Enter}");
  expect(confirm).toHaveBeenCalledOnce();
  expect(submit).not.toHaveBeenCalled();
  await waitFor(() => expect(trigger).toHaveFocus());
});

it("uses the dialog itself when the safe action is unavailable and respects controlled rejection", async () => {
  const user = userEvent.setup();
  const onOpenChange = vi.fn();
  const action = vi.fn();
  render(<AlertDialog open onOpenChange={onOpenChange}>
    <AlertDialogContent>
      <AlertDialogTitle>Remove item?</AlertDialogTitle>
      <AlertDialogDescription>Review before continuing.</AlertDialogDescription>
      <AlertDialogCancel disabled />
      <AlertDialogAction loading onClick={action}>Remove</AlertDialogAction>
    </AlertDialogContent>
  </AlertDialog>);
  const dialog = screen.getByRole("alertdialog");
  await waitFor(() => expect(dialog).toHaveFocus());
  expect(within(dialog).getByRole("button", { name: "Remove" })).toHaveAttribute("aria-busy", "true");
  await user.keyboard("{Enter}{Escape}");
  expect(action).not.toHaveBeenCalled();
  expect(onOpenChange).toHaveBeenCalledExactlyOnceWith(false);
  expect(dialog).toBeInTheDocument();
});

it("keeps a failed async confirmation open and dismisses only on success", async () => {
  const user = userEvent.setup();
  const save = vi.fn().mockRejectedValueOnce(new Error("Try again")).mockResolvedValueOnce(undefined);
  function Example() {
    const [open, setOpen] = useState(true);
    const [error, setError] = useState("");
    return <AlertDialog open={open} onOpenChange={setOpen}>
      <AlertDialogContent>
        <AlertDialogTitle>Remove item?</AlertDialogTitle>
        <AlertDialogDescription>Review before continuing.</AlertDialogDescription>
        <AlertDialogCancel />
        <AlertDialogAction closeOnAction={false} onClick={async () => {
          try { await save(); setOpen(false); }
          catch { setError("Try again"); }
        }}>Remove</AlertDialogAction>
        {error && <p role="status">{error}</p>}
      </AlertDialogContent>
    </AlertDialog>;
  }
  render(<Example />);
  await user.click(screen.getByRole("button", { name: "Remove" }));
  expect(await screen.findByRole("status")).toHaveTextContent("Try again");
  expect(screen.getByRole("alertdialog")).toBeInTheDocument();
  await user.click(screen.getByRole("button", { name: "Remove" }));
  await waitFor(() => expect(screen.queryByRole("alertdialog")).toBeNull());
});

it("dismisses a nested alert before its parent and restores focus inside the parent", async () => {
  const user = userEvent.setup();
  render(<Dialog defaultOpen>
    <DialogContent>
      <DialogTitle>Parent</DialogTitle>
      <AlertDialog>
        <AlertDialogTrigger>Remove item</AlertDialogTrigger>
        <AlertDialogContent>
          <AlertDialogTitle>Remove item?</AlertDialogTitle>
          <AlertDialogDescription>This is permanent.</AlertDialogDescription>
          <AlertDialogCancel />
          <AlertDialogAction>Remove</AlertDialogAction>
        </AlertDialogContent>
      </AlertDialog>
    </DialogContent>
    <DialogTrigger>Parent trigger</DialogTrigger>
  </Dialog>);
  const trigger = screen.getByRole("button", { name: "Remove item" });
  await user.click(trigger);
  await waitFor(() => expect(screen.getByRole("button", { name: "Cancel" })).toHaveFocus());
  await user.keyboard("{Escape}");
  expect(screen.queryByRole("alertdialog")).toBeNull();
  expect(screen.getByRole("dialog", { name: "Parent" })).toBeInTheDocument();
  await waitFor(() => expect(trigger).toHaveFocus());
});
