import type { Meta, StoryObj } from "@storybook/react-vite";
import { Marquee } from "./Marquee";

const meta = {
  title: "Components/Marquee",
  component: Marquee,
  args: { children: "Reclaimed materials ✳ Made by hand ✳ One of one ✳" },
} satisfies Meta<typeof Marquee>;
export default meta;
export const Moving: StoryObj<typeof meta> = {};
export const Static: StoryObj<typeof meta> = {
  args: { animated: false, tone: "paper" },
};
