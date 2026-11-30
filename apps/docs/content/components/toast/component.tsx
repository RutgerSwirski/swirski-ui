import {
  Toast,
  ToastDescription,
  ToastTitle,
} from "@swirski/ui";
import type { ComponentDoc } from "../../types";

export const toastComponentDoc: ComponentDoc = {
  slug: "toast",
  title: "Toast",
  description: "Queued notifications for saves, uploads, confirmations and errors, with timed dismissal, actions and promise updates.",
  category: "Feedback",
  importCode: `import { ToastProvider, ToastViewport, useToastActions } from "@swirski/ui";`,
  usageCode: `// Mount a viewport alongside your app.
<ToastProvider duration={5000} maxVisible={3}>
  <App />
  <ToastViewport position="bottom-right" />
</ToastProvider>

// In a child component:
const toast = useToastActions();
toast.success({ title: "Settings saved", description: "Your changes are live." });`,
  compositionCode: `// Keep an upload in the same notification through settlement.
await toast.promise(uploadImage(), {
  loading: "Uploading image",
  success: (image) => \`Uploaded \${image.name}\`,
  error: "Could not upload the image",
});

toast.success({ title: "Project archived", action: { label: "Undo", onClick: restoreProject } });
toast.info({ title: "Persistent notice", duration: 0 });
// Legacy addToast() remains persistent unless duration or type is supplied.`,
  preview: (
    <Toast tone="yellow">
      <ToastTitle>Saved</ToastTitle>
      <ToastDescription>Your changes are live.</ToastDescription>
    </Toast>
  ),
  props: [
    {
      name: "tone",
      type: '"blue" | "yellow" | "red" | "white"',
      defaultValue: '"yellow"',
      description: "Applies the toast color treatment.",
    },
    {
      name: "ToastProvider",
      type: "ToastProviderProps",
      description: "Sets default duration, visible limit, and visual ordering. Queued notifications are promoted FIFO.",
    },
    {
      name: "useToast",
      type: "() => ToastActions & { toasts: ToastItem[] }",
      description: "Reads all notifications and their actions. Use useToastActions for a stable action-only subscription.",
    },
  ],
};
