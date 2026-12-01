import type { Meta, StoryObj } from "@storybook/react-vite";
import { MultiSelect } from "./MultiSelect";

const meta = { title: "Components/MultiSelect" } satisfies Meta;
export default meta;

export const Form: StoryObj<typeof meta> = {
  render: () => <form onSubmit={(event) => event.preventDefault()}>
    <MultiSelect required aria-label="Materials" name="materials" options={[{ value: "linen", label: "Linen" }, { value: "wool", label: "Wool" }]} clearable selectionLimit={2} />
    <button type="submit">Validate</button>
    <button type="reset">Reset</button>
  </form>,
};
