import { StoryObj } from "@storybook/react";
import { TokenNetworkLogos } from "./TokenNetworkLogos";

const meta = {
  title: "Molecules/TokenNetworkLogos",
  component: TokenNetworkLogos,
  parameters: {
    layout: "centered",
  },
};

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    tokenLogo: "https://garden-finance.imgix.net/token-images/wbtc.svg",
    chainLogo:
      "https://garden-finance.imgix.net/chain_images/arbitrumSepolia.svg",
    className: "!gf-h-4 !gf-w-7",
    iconStyle: "!gf-h-4 !gf-w-4",
  },
};

export const OnlyBitcoin: Story = {
  args: {
    chainLogo: "https://garden-finance.imgix.net/token-images/bitcoin.svg",
    tokenLogo: "https://garden-finance.imgix.net/token-images/bitcoin.svg",
  },
};

export const WbtcBase: Story = {
  args: {
    tokenLogo: "https://garden-finance.imgix.net/token-images/wbtc.svg",
    chainLogo: "https://garden-finance.imgix.net/chain_images/base.svg",
  },
};
