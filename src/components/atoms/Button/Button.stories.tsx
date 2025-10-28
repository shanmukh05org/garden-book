import type { Meta, StoryObj } from "@storybook/react";
import { Button } from "./Button";

const meta: Meta<typeof Button> = {
  title: "Atoms/Button",
  component: Button,
  parameters: {
    layout: "centered",
  },
  argTypes: {
    variant: { control: "select", options: ["primary", "secondary"] },
    size: { control: "select", options: ["sm", "md", "lg"] },
  },
  tags: ["autodocs"],
};

export default meta;

type Story = StoryObj<typeof meta>;

export const PrimaryLarge: Story = {
  args: {
    variant: "primary",
    size: "lg",
    children: "Swap",
  },
};

export const PrimaryMedium: Story = {
  args: {
    variant: "primary",
    size: "md",
    children: "Swap",
  },
};

export const PrimarySmall: Story = {
  args: {
    variant: "primary",
    size: "sm",
    children: "Swap",
    breakpoints: {
      lg: "lg",
    },
  },
};

export const SecondaryLarge: Story = {
  args: {
    variant: "secondary",
    size: "lg",
    children: "Swap",
  },
};

export const SecondaryMedium: Story = {
  args: {
    variant: "secondary",
    size: "md",
    children: "Swap",
  },
};

export const SecondarySmall: Story = {
  args: {
    variant: "secondary",
    size: "sm",
    children: "Swap",
  },
};

export const DisabledLargeLoading: Story = {
  args: {
    variant: "disabled",
    size: "lg",
    children: "Swap",
    loading: true,
  },
};

export const DisabledMedium: Story = {
  args: {
    variant: "disabled",
    size: "md",
    children: "Swap",
  },
};

export const DisabledSmall: Story = {
  args: {
    variant: "disabled",
    size: "sm",
    children: "Swap",
  },
};
