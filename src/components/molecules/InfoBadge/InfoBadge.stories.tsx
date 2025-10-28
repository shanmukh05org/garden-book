import { StoryObj } from "@storybook/react";
import { InfoBadge } from "./InfoBadge";

const meta = {
  title: "Molecules/InfoBadge",
  component: InfoBadge,
  parameters: {
    layout: "centered",
  },
};

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    children: <>0x3d32...5333</>,
  },
};
