import type { Meta, StoryObj } from "@storybook/react-vite";
import { TextLink } from "./TextLink";

const meta = { title: "Components/TextLink" } satisfies Meta;
export default meta;

export const Default: StoryObj<typeof meta> = { render: () => (<TextLink href="#details" underline="always">Read the details</TextLink>) };
