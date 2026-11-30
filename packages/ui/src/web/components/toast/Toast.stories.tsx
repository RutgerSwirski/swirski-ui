import type { Meta, StoryObj } from "@storybook/react-vite";
import { Button } from "../button";
import { ToastProvider, ToastViewport, useToastActions, type ToastPosition } from "./Toast";

const meta = { title: "Components/Toast", component: ToastViewport } satisfies Meta<typeof ToastViewport>;
export default meta;

function Controls() {
  const toast = useToastActions();
  return <div className="flex flex-wrap gap-3">
    <Button onClick={() => toast.success("Account settings saved")}>Save settings</Button>
    <Button onClick={() => toast.error("Check the required fields")}>Failed submission</Button>
    <Button onClick={() => toast.success({
      title: "Project archived",
      action: { label: "Undo", onClick: () => toast.info("Project restored") },
    })}>Archive project</Button>
    <Button onClick={() => {
      void toast.promise(Promise.resolve("image"), {
        loading: "Uploading image", success: (value) => `Uploaded ${value}`, error: "Upload failed",
      });
    }}>Upload image</Button>
    <Button onClick={toast.dismissAll}>Dismiss all</Button>
  </div>;
}

function Notifications({ position }: { position: ToastPosition }) {
  return <ToastProvider maxVisible={2}>
    <Controls />
    <ToastViewport position={position} />
  </ToastProvider>;
}

export const BottomRight: StoryObj<typeof meta> = { render: () => <Notifications position="bottom-right" /> };
export const TopCenter: StoryObj<typeof meta> = { render: () => <Notifications position="top-center" /> };
