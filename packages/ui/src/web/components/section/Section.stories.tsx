import type { Meta, StoryObj } from "@storybook/react-vite";
import { Section } from "./Section";

const meta = { title: "Components/Section" } satisfies Meta;
export default meta;

export const Default: StoryObj<typeof meta> = { render: () => (<Section aria-labelledby="sample-heading" width="reading"><h2 id="sample-heading">Workshop notes</h2><p>Made in small batches.</p></Section>) };
