import { StoryObj } from "@storybook/react";
import { TokenInfo } from "./TokenInfo";

const meta = {
  title: "Molecules/TokenInfo",
  component: TokenInfo,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
  },
};

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    symbol: "WBTC",
    tokenLogo: "https://garden-finance.imgix.net/token-images/wbtc.svg",
    chainLogo: "https://garden-finance.imgix.net/token-images/wbtc.svg",
    onClick: () => {
      console.log("clicked");
    },
  },
};

export const SingleLogo: Story = {
  args: {
    symbol: "BTC",
    tokenLogo: "https://garden-finance.imgix.net/token-images/wbtc.svg",
    onClick: () => {
      console.log("clicked");
    },
  },
};
