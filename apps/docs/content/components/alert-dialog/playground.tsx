"use client";

import { useState } from "react";
import {
  AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription,
  AlertDialogTitle, AlertDialogTrigger, DialogFooter,
} from "@swirski/ui";
import type { PlaygroundDefinition } from "../../types";

export function DeletePieceExample({ fail = false }: { fail?: boolean }) {
  const [open, setOpen] = useState(false);
  const [pending, setPending] = useState(false);
  const [message, setMessage] = useState("");

  async function remove() {
    setPending(true);
    setMessage("");
    try {
      await new Promise<void>((resolve, reject) => {
        setTimeout(() => fail ? reject(new Error("Delete failed. Try again.")) : resolve(), 400);
      });
      setOpen(false);
      setMessage("Workshop sample deleted.");
    } catch {
      setMessage("Delete failed. Try again.");
    } finally {
      setPending(false);
    }
  }

  return <>
    <AlertDialog open={open} onOpenChange={(next) => {
      if (!pending) {
        setOpen(next);
        if (next) setMessage("");
      }
    }}>
      <AlertDialogTrigger>Delete workshop sample</AlertDialogTrigger>
      <AlertDialogContent>
        <AlertDialogTitle>Delete the workshop sample?</AlertDialogTitle>
        <AlertDialogDescription>This action permanently removes the sample from the catalogue.</AlertDialogDescription>
        <DialogFooter>
          <AlertDialogCancel disabled={pending} />
          <AlertDialogAction closeOnAction={false} loading={pending} onClick={remove}>Delete sample</AlertDialogAction>
        </DialogFooter>
        {open && message && <p role="status">{message}</p>}
      </AlertDialogContent>
    </AlertDialog>
    {!open && message && <p role="status">{message}</p>}
  </>;
}

export const alertDialogPlayground: PlaygroundDefinition = {
  controls: [{ name: "fail", label: "Simulate deletion failure", type: "boolean", defaultValue: false }],
  render: ({ fail }) => <DeletePieceExample fail={Boolean(fail)} />,
  getCode: () => `<AlertDialog open={open} onOpenChange={(next) => !pending && setOpen(next)}>
  <AlertDialogTrigger>Delete workshop sample</AlertDialogTrigger>
  <AlertDialogContent>
    <AlertDialogTitle>Delete the workshop sample?</AlertDialogTitle>
    <AlertDialogDescription>This permanently removes the sample.</AlertDialogDescription>
    <AlertDialogCancel disabled={pending} />
    <AlertDialogAction closeOnAction={false} loading={pending} onClick={remove}>
      Delete sample
    </AlertDialogAction>
  </AlertDialogContent>
</AlertDialog>`,
};
