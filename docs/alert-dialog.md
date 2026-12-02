# Alert Dialog

Install `@swirski/ui` and import `@swirski/ui/styles.css`. For source installation, use `swirski add alert-dialog` or the shadcn registry item at `https://ui.swirski.dev/r/alert-dialog.json`.

Use AlertDialog for consequential confirmations such as permanently deleting a catalogue piece. Provide a short title, a description of the consequence, a clear cancel button, and a specific action label. The dialog initially focuses Cancel, or its container when Cancel is unavailable. Escape requests dismissal and focus returns to the opener when the dialog closes. Tab and Shift+Tab stay within the modal and its nested overlays. The backdrop leaves the dialog open. Action and Cancel are native buttons with `type="button"`, including when associated with an external form.

The uncontrolled Action requests dismissal after a click. For async operations, use `closeOnAction={false}`, represent pending state with `loading`, and close from the controlled owner after success. An owner may reject Escape and Cancel requests while pending. Announce errors and keep the dialog open for retry.

```tsx
<AlertDialog open={open} onOpenChange={(next) => !pending && setOpen(next)}>
  <AlertDialogTrigger>Delete piece</AlertDialogTrigger>
  <AlertDialogContent>
    <AlertDialogTitle>Delete this piece?</AlertDialogTitle>
    <AlertDialogDescription>This action cannot be undone.</AlertDialogDescription>
    <AlertDialogCancel disabled={pending} />
    <AlertDialogAction closeOnAction={false} loading={pending} onClick={async () => {
      setPending(true);
      setError("");
      try {
        await deletePiece();
        setOpen(false);
      } catch {
        setError("The piece could not be deleted. Try again.");
      } finally {
        setPending(false);
      }
    }}>Delete piece</AlertDialogAction>
    {error && <p role="status">{error}</p>}
  </AlertDialogContent>
</AlertDialog>
```

Simple disclosures can use native `details` and `summary`. Use Accordion for coordinated controlled disclosures. Phase 4 defers standalone Collapsible until a consumer needs behavior beyond those options.

Manual screen-reader and physical touch verification remain release-readiness checks.
