import type { Meta, StoryObj } from "@storybook/react-vite";
import { useState } from "react";
import { DialogFooter } from "../dialog";
import {
  AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent,
  AlertDialogDescription, AlertDialogTitle, AlertDialogTrigger,
} from "./index";

const meta = { title: "Components/AlertDialog" } satisfies Meta;
export default meta;

function Example({ asyncAction = false }: { asyncAction?: boolean }) {
  const [open, setOpen] = useState(false);
  const [pending, setPending] = useState(false);
  const [message, setMessage] = useState("");
  return <AlertDialog open={open} onOpenChange={(next) => { if (!pending) setOpen(next); }}>
    <AlertDialogTrigger>Delete sample</AlertDialogTrigger>
    <AlertDialogContent>
      <AlertDialogTitle>Delete the sample?</AlertDialogTitle>
      <AlertDialogDescription>This permanently removes the sample from the catalogue.</AlertDialogDescription>
      <DialogFooter>
        <AlertDialogCancel disabled={pending} />
        <AlertDialogAction closeOnAction={!asyncAction} loading={pending} onClick={async () => {
          if (!asyncAction) return;
          setPending(true);
          setMessage("");
          await new Promise((resolve) => setTimeout(resolve, 500));
          setMessage("Deletion failed. Try again.");
          setPending(false);
        }}>Delete sample</AlertDialogAction>
      </DialogFooter>
      {message && <p role="status">{message}</p>}
    </AlertDialogContent>
  </AlertDialog>;
}

export const Confirmation: StoryObj<typeof meta> = { render: () => <Example /> };
export const AsyncFailure: StoryObj<typeof meta> = { render: () => <Example asyncAction /> };
