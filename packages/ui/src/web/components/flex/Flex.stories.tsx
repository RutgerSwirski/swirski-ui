import type { Meta, StoryObj } from "@storybook/react-vite";
import { Flex } from "./Flex";

const meta = { title: "Components/Flex" } satisfies Meta;
export default meta;
export const Default: StoryObj<typeof meta> = {
  render: () => (<Flex direction="row" gap="md"><span>Projects</span><span>Filters</span></Flex>),
};
