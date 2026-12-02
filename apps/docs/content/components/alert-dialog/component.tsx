import type { ComponentDoc } from "../../types";
import { DeletePieceExample } from "./playground";

export const alertDialogComponentDoc: ComponentDoc = {
  slug: "alert-dialog",
  title: "Alert Dialog",
  category: "Disclosure & Overlays",
  description: "Confirm an important action with an accessible title, description and initial focus on Cancel. Tab moves between controls, Escape requests dismissal and focus returns to the trigger.",
  importCode: 'import { AlertDialog, AlertDialogTrigger, AlertDialogContent, AlertDialogTitle, AlertDialogDescription, AlertDialogCancel, AlertDialogAction } from "@swirski/ui";',
  usageCode: `<AlertDialog>
  <AlertDialogTrigger>Delete piece</AlertDialogTrigger>
  <AlertDialogContent>
    <AlertDialogTitle>Delete this piece?</AlertDialogTitle>
    <AlertDialogDescription>This action cannot be undone.</AlertDialogDescription>
    <AlertDialogCancel />
    <AlertDialogAction onClick={deletePiece}>Delete piece</AlertDialogAction>
  </AlertDialogContent>
</AlertDialog>`,
  preview: <DeletePieceExample />,
};
