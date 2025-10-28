import type { Meta, StoryObj } from "@storybook/react";
import { CheckBox } from "./Checkbox";

const meta: Meta<typeof CheckBox> = {
  title: "Atoms/Checkbox",
  component: CheckBox,
  parameters: {
    layout: "centered",
  },
  argTypes: {
    checked: { control: "boolean" },
  },
  tags: ["autodocs"],
};

export default meta;

type Story = StoryObj<typeof meta>;

export const Checkbox: Story = {
  args: {
    checked: true,
  },
};
