import type { Meta, StoryObj } from "@storybook/react-vite";
import { MediaUploadField } from "./MediaUploadField";

const meta = {
  title: "Components/MediaUploadField",
} satisfies Meta;

export default meta;

export const Default: StoryObj<typeof meta> = {
  render: () => (
    <MediaUploadField label="Project images" hint="Select or drop one PNG to preview." accept="image/png" multiple={false} maxFiles={1} />
  ),
};
