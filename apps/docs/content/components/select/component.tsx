import {
  Field,
  FieldError,
  FieldHint,
  Label,
  Select,
  Text,
} from "@swirski/ui";
import type { ComponentDoc } from "../../types";

export const selectComponentDoc: ComponentDoc = {
  slug: "select",
  title: "Select",
  description:
    "A custom dropdown picker and a styled native control for forms that submit without JavaScript.",
  category: "Forms & Controls",
  importCode: `import { Select } from "@swirski/ui";`,
  usageCode: `<Select
  aria-label="Tone"
  placeholder="Pick a tone"
  options={[
    { value: "yellow", label: "Yellow" },
    { value: "blue", label: "Blue" },
    { value: "red", label: "Red" },
  ]}
/>`,
  compositionCode: `<label htmlFor="category">Category</label>
<NativeSelect id="category" name="category" defaultValue="" variant="filled">
  <option value="">All categories</option>
  <option value="jackets">Jackets</option>
</NativeSelect>`,
  preview: (
    <div className="max-w-sm">
      <Select
        aria-label="Tone"
        defaultValue="yellow"
        options={[
          { value: "yellow", label: "Yellow" },
          { value: "blue", label: "Blue" },
          { value: "red", label: "Red" },
          { value: "white", label: "White" },
        ]}
      />
    </div>
  ),
  props: [
    {
      name: "triggerRef",
      type: "Ref<HTMLButtonElement>",
      description: "References the visible combobox for form-library focus and registration.",
    },
    {
      name: "options",
      type: "SelectOption[]",
      required: true,
      description: "Options shown in the dropdown list.",
    },
    {
      name: "value",
      type: "string",
      description: "Controlled selected option value.",
    },
    {
      name: "defaultValue",
      type: "string",
      description: "Initial selected option value when uncontrolled.",
    },
    {
      name: "onValueChange",
      type: "(value: string) => void",
      description: "Called when a new option is selected.",
    },
    {
      name: "placeholder",
      type: "string",
      defaultValue: '"Select an option"',
      description: "Text shown when no option is selected.",
    },
    {
      name: "id",
      type: "string",
      description: "ID of the focusable combobox. Use with a Label’s htmlFor.",
    },
    {
      name: "open",
      type: "boolean",
      description: "Controlled popup state.",
    },
    {
      name: "defaultOpen",
      type: "boolean",
      description: "Initial popup state when uncontrolled.",
    },
    {
      name: "onOpenChange",
      type: "(open: boolean) => void",
      description: "Called when the component requests a popup state change.",
    },
    {
      name: "disabled",
      type: "boolean",
      defaultValue: "false",
      description: "Disables the trigger and omits its value from form submission.",
    },
    {
      name: "name",
      type: "string",
      description: "Field name submitted with the owning form.",
    },
    {
      name: "form",
      type: "string",
      description: "ID of the owning form when Select is rendered outside it.",
    },
    {
      name: "required",
      type: "boolean",
      defaultValue: "false",
      description: 'Blocks submission when no option is selected. Set defaultValue="" to start with no selection.',
    },
    {
      name: "triggerClassName",
      type: "string",
      description: "Adds classes to the dropdown trigger.",
    },
    {
      name: "contentClassName",
      type: "string",
      description: "Adds classes to the dropdown content panel.",
    },
    {
      name: "optionClassName",
      type: "string",
      description: "Adds classes to each dropdown option.",
    },
  ],
};
