import type { Meta, StoryObj } from "@storybook/react-vite";
import { NumberInput } from "./NumberInput";

const meta = { title: "Components/NumberInput" } satisfies Meta;
export default meta;

export const Form: StoryObj<typeof meta> = {
  render: () => <form onSubmit={(event) => event.preventDefault()}>
    <NumberInput required aria-label="Weight in kilograms" name="weight" min={-10} max={10} step={0.1} precision={1} steppers />
    <button type="submit">Validate</button>
    <button type="reset">Reset</button>
  </form>,
};
