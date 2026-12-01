import { Combobox } from "@swirski/ui";
import type { ComponentDoc } from "../../types";

export const comboboxComponentDoc: ComponentDoc = {
  slug: "combobox",
  title: "Combobox",
  category: "Forms & Controls",
  description: "Arrow keys move through enabled choices, Enter selects and Escape closes the list. Use filter={false} with application-filtered asynchronous options.",
  importCode: 'import { Combobox } from "@swirski/ui";',
  usageCode: "<Combobox aria-label=\"Material\" name=\"material\" options={[{ value: \"linen\", label: \"Linen\" }, { value: \"wool\", label: \"Wool\" }]} clearable />",
  preview: <Combobox aria-label="Material" name="material" options={[{ value: "linen", label: "Linen" }, { value: "wool", label: "Wool" }]} clearable />,
};
