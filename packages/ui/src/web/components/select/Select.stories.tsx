import type { Meta, StoryObj } from "@storybook/react-vite";
import { NativeSelect } from "./NativeSelect";
import { Select } from "./Select";

const options = [
  { value: "yellow", label: "Yellow" },
  { value: "blue", label: "Blue" },
  { value: "red", label: "Red" },
  { value: "white", label: "White" },
];

const meta = {
  title: "Components/Select",
  component: Select,
  args: {
    options,
    defaultValue: "yellow",
  },
} satisfies Meta<typeof Select>;

export default meta;

type Story = StoryObj<typeof Select>;

export const Default: Story = {};

export const Placeholder: Story = {
  args: {
    defaultValue: "",
    placeholder: "Pick a tone",
  },
};

export const Native: Story = {
  render: () => (
    <label className="grid max-w-xs gap-2 font-bold">
      Category
      <NativeSelect name="category" defaultValue="jackets">
        <option value="">All categories</option>
        <optgroup label="Clothing">
          <option value="jackets">Jackets</option>
          <option value="coats">Coats</option>
        </optgroup>
      </NativeSelect>
    </label>
  ),
};
