import { NumberInput } from "@swirski/ui";
import type { ComponentDoc } from "../../types";

export const numberInputComponentDoc: ComponentDoc = {
  slug: "number-input",
  title: "NumberInput",
  category: "Forms & Controls",
  description: "Enter a decimal with a period and optional sign. With steppers enabled, Arrow Up and Arrow Down step the value. Comma decimals, grouping separators and scientific notation are unsupported.",
  importCode: 'import { NumberInput } from "@swirski/ui";',
  usageCode: "<NumberInput aria-label=\"Weight in kilograms\" name=\"weight\" min={-10} max={10} step={0.1} precision={1} steppers />",
  preview: <NumberInput aria-label="Weight in kilograms" name="weight" min={-10} max={10} step={0.1} precision={1} steppers />,
};
