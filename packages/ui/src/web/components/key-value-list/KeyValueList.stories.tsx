import type { Meta, StoryObj } from "@storybook/react-vite";
import { KeyValueList, KeyValueItem } from "./KeyValueList";

const meta = {
  title: "Components/KeyValueList",
} satisfies Meta;

export default meta;

export const Default: StoryObj<typeof meta> = {
  render: () => (
    <KeyValueList layout="aligned" tone="muted"><KeyValueItem label="Format" value="Print" /><KeyValueItem label="Pages" value={24} /></KeyValueList>
  ),
};
