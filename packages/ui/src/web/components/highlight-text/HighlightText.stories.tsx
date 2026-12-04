import type { Meta, StoryObj } from "@storybook/react-vite";
import { HighlightText } from "./HighlightText";
const meta = {
  title: "Components/HighlightText",
  component: HighlightText,
  args: { children: "creative people" },
} satisfies Meta<typeof HighlightText>;
export default meta;
export const Marker: StoryObj<typeof meta> = {};
export const Underline: StoryObj<typeof meta> = {
  args: { variant: "underline", tone: "red" },
};
