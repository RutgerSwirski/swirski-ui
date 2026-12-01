import type { Meta, StoryObj } from "@storybook/react-vite";
import { Combobox } from "./Combobox";

const meta = { title: "Components/Combobox" } satisfies Meta;
export default meta;

export const Form: StoryObj<typeof meta> = {
  render: () => <form onSubmit={(event) => event.preventDefault()}>
    <Combobox required aria-label="Material" name="material" options={[{ value: "linen", label: "Linen" }, { value: "wool", label: "Wool" }]} clearable />
    <button type="submit">Validate</button>
    <button type="reset">Reset</button>
  </form>,
};
