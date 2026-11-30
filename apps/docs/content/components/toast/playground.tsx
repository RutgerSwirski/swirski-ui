"use client";

import {
  Button, ToastProvider, ToastViewport, useToastActions, type ToastPosition, type ToastType,
} from "@swirski/ui";
import type { PlaygroundDefinition, PlaygroundValues } from "../../types";

function Trigger({ values }: { values: PlaygroundValues }) {
  const toast = useToastActions();
  return <div className="flex flex-wrap gap-3">
    <Button onClick={() => toast[values.type as ToastType]({
      title: String(values.title), description: String(values.description),
      duration: values.persistent ? 0 : undefined,
    })}>Show notification</Button>
    <Button variant="outline" onClick={toast.dismissAll}>Dismiss all</Button>
  </div>;
}

export const toastPlayground: PlaygroundDefinition = {
  controls: [
    {
      name: "title",
      label: "title",
      type: "text",
      defaultValue: "Saved",
    },
    {
      name: "description",
      label: "description",
      type: "text",
      defaultValue: "Your changes are live.",
    },
    {
      name: "type",
      label: "Type",
      type: "select",
      defaultValue: "success",
      options: ["success", "error", "warning", "info", "loading", "neutral"],
    },
    { name: "position", label: "Position", type: "select", defaultValue: "bottom-right", options: ["top-left", "top-center", "top-right", "bottom-left", "bottom-center", "bottom-right"] },
    { name: "persistent", label: "Persistent", type: "boolean", defaultValue: false },
  ],
  render: (values) => (
    <ToastProvider maxVisible={2}>
      <Trigger values={values} />
      <ToastViewport position={values.position as ToastPosition} />
    </ToastProvider>
  ),
  getCode: (values) => `<ToastProvider maxVisible={2}>
  <App />
  <ToastViewport position=${JSON.stringify(values.position)} />
</ToastProvider>

// Inside App:
toast.${values.type}({ title: ${JSON.stringify(values.title)}, description: ${JSON.stringify(values.description)}${values.persistent ? ", duration: 0" : ""} });`,
};
