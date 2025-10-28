import { Meta, StoryObj } from "@storybook/react";
import { RollingText } from "./RollingText";

const meta: Meta<typeof RollingText> = {
  title: "Animations/RollingText",
  component: RollingText,
};

export default meta;
type Story = StoryObj<typeof RollingText>;

export const Default: Story = {
  args: {
    value: "Hello",
    isHovered: false,
  },
};
