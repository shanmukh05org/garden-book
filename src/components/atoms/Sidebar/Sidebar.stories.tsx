import { Meta, StoryObj } from "@storybook/react";
import { Sidebar } from "./Sidebar";
import { Typography } from "../Typography/Typography";

const meta: Meta<typeof Sidebar> = {
  title: "Atoms/Sidebar",
  component: Sidebar,
  argTypes: {
    open: { control: "boolean" },
    size: { control: "select", options: ["small", "large"] },
  },
  parameters: {
    backgrounds: {
      default: "green",
      values: [{ name: "green", value: "#c3ece2" }],
    },
  },
};

export default meta;

type Story = StoryObj<typeof meta>;

export const OpenLarge: Story = {
  args: {
    open: true,
    size: "large",
    children: (
      <>
        <Typography size="h2" weight="medium">
          Sidebar Content
        </Typography>
        <Typography size="h3" weight="regular">
          Some content for the sidebar.
        </Typography>
      </>
    ),
  },
};
export const OpenSmall: Story = {
  args: {
    open: true,
    size: "small",
    children: (
      <>
        <Typography size="h2" weight="medium">
          Sidebar Content
        </Typography>
        <Typography size="h3" weight="regular">
          Some content for the sidebar.
        </Typography>
      </>
    ),
  },
};

export const Closed: Story = {
  args: {
    open: false,
    children: (
      <>
        <Typography size="h2" weight="medium">
          Sidebar Content
        </Typography>
        <Typography size="h3" weight="regular">
          Some content for the sidebar.
        </Typography>
      </>
    ),
  },
};
