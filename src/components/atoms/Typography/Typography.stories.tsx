import type { Meta, StoryObj } from "@storybook/react";
import { Typography } from "./Typography";

const meta: Meta<typeof Typography> = {
  title: "Atoms/Typography",
  component: Typography,
  parameters: {
    layout: "centered",
  },
  argTypes: {
    size: { control: "select", options: ["h1", "h2", "h3", "h4", "h5", "h6"] },
    weight: {
      control: "select",
      options: [
        "thin",
        "light",
        "regular",
        "medium",
        "semibold",
        "bold",
        "heavy",
        "black",
      ],
    },
    as: { control: "select", options: ["div", "span", "p"] },
  },
  tags: ["autodocs"],
};

export default meta;

type Story = StoryObj<typeof meta>;

export const XLBold: Story = {
  args: {
    size: "h1",
    weight: "bold",
    breakpoints: {
      xs: "h3",
      sm: "h2",
      md: "h1",
    },
    children: "ExtraLarge bold",
  },
};

export const XLMedium: Story = {
  args: {
    size: "h1",
    weight: "medium",
    children: "ExtraLarge medium",
  },
};

export const LGBold: Story = {
  args: {
    size: "h2",
    weight: "bold",
    children: "Large bold",
  },
};

export const LGMedium: Story = {
  args: {
    size: "h2",
    weight: "medium",
    children: "Large medium",
  },
};

export const MediumBold: Story = {
  args: {
    size: "h3",
    weight: "bold",
    children: "Medium bold",
  },
};

export const MediumMedium: Story = {
  args: {
    size: "h3",
    weight: "medium",
    children: "Medium medium",
  },
};

export const SmallBold: Story = {
  args: {
    size: "h4",
    weight: "bold",
    children: "Small bold",
  },
};

export const SmallMedium: Story = {
  args: {
    size: "h4",
    weight: "medium",
    children: "Small medium",
  },
};

export const XSBold: Story = {
  args: {
    size: "h5",
    weight: "bold",
    children: "ExtraSmall bold",
  },
};

export const XSMedium: Story = {
  args: {
    size: "h5",
    weight: "medium",
    children: "ExtraSmall medium",
  },
};
