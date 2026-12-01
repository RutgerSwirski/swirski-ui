import { MultiSelect } from "@swirski/ui";
import type { ComponentDoc } from "../../types";

export const multiSelectComponentDoc: ComponentDoc = {
  slug: "multi-select",
  title: "MultiSelect",
  category: "Forms & Controls",
  description: "Arrow keys move through choices and Enter toggles the active choice. Tab to remove a token or clear all. Each selected value is submitted under the same name.",
  importCode: 'import { MultiSelect } from "@swirski/ui";',
  usageCode: "<MultiSelect aria-label=\"Materials\" name=\"materials\" options={[{ value: \"linen\", label: \"Linen\" }, { value: \"wool\", label: \"Wool\" }]} clearable selectionLimit={2} />",
  preview: <MultiSelect aria-label="Materials" name="materials" options={[{ value: "linen", label: "Linen" }, { value: "wool", label: "Wool" }]} clearable selectionLimit={2} />,
};
