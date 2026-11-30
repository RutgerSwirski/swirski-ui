import type { Meta, StoryObj } from "@storybook/react-vite";
import { ImageGallery } from "./ImageGallery";

const meta = {
  title: "Components/ImageGallery",
} satisfies Meta;

export default meta;

export const Default: StoryObj<typeof meta> = {
  render: () => (
    <ImageGallery items={["Front", "Side"]} zoom renderImage={({ item }) => <span className="block p-8">{item}</span>} />
  ),
};
