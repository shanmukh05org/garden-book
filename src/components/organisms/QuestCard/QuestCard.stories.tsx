import { StoryObj } from "@storybook/react";
import { QuestCard } from "./QuestCard";
import { ArbitrumLogo } from "../../atoms";

const meta = {
  title: "Organisms/QuestCard",
  component: QuestCard,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
  },
  argTypes: {
    variant: { control: "select", options: ["locked", "default"] },
  },
};

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    variant: "default",
    title: "GMX",
    description:
      "Deposit WBTC into Radiant and borrow & loop USDC to leverage your deposit and gain enhanced yield.",
    chipContent: "20 SEED",
    logo: <ArbitrumLogo />
  },
};

export const Locked: Story = {
  args: {
    variant: "locked",
    title: "GMX",
    description:
      "Deposit WBTC into Radiant and borrow & loop USDC to leverage your deposit and gain enhanced yield.",
    chipContent: "20 SEED",
    logo: <ArbitrumLogo />
  },
};
