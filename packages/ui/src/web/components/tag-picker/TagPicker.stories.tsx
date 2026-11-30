import type { Meta, StoryObj } from "@storybook/react-vite";
import { TagPicker } from "./TagPicker";

const meta = {
  title: "Components/TagPicker",
} satisfies Meta;

export default meta;

export const Default: StoryObj<typeof meta> = {
  render: () => (
    <form><TagPicker label="Materials" name="materials" defaultValue={["Denim"]} suggestions={["Canvas", "Wool"]} /><button type="reset">Reset</button></form>
  ),
};
