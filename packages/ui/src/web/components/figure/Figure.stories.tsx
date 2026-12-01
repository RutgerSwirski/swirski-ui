import type { Meta, StoryObj } from "@storybook/react-vite";
import { Figure, FigureCaption } from "./Figure";

const meta = { title: "Components/Figure" } satisfies Meta;
export default meta;

export const Default: StoryObj<typeof meta> = { render: () => (<Figure><div className="aspect-video bg-[var(--sw-color-paper)]" /><FigureCaption>Workshop material study</FigureCaption></Figure>) };
